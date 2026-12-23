"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BedDouble, Car, House, MapPin, Moon, Navigation, RefreshCw, TrainFront, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Lang } from "@/lib/i18n";
import { DAYS, SPECIALTY, ZONE_MAPS } from "@/lib/itinerario-days";
import { clock, generate, type Itinerary, type ItineraryValues, type PlanItem } from "@/lib/itinerario-engine";
import { categories as food } from "@/lib/legacy/mangiare-data.generated";
import { placeCategories } from "@/lib/legacy/luoghi-data.generated";
import { linkFor } from "@/lib/marco-sections.mjs";
import { cn } from "@/lib/utils";

const DATA = { days: DAYS, specialty: SPECIALTY, zoneMaps: ZONE_MAPS, food, places: placeCategories.flatMap((c) => c.places) };
const STORE_KEY = "guideItinerary";

const COPY: Record<Lang, Record<string, string>> = {
  it: { title: "Il vostro itinerario", swap: "Cambia questa giornata", noSwap: "Non ci sono altre giornate adatte alle vostre risposte.", route: "Percorso su Maps", copy: "Copia", copied: "Copiato!", share: "Invia su WhatsApp", places: "Luoghi da visitare", eat: "Dove mangiare", ask: "Chiedete a noi" },
  en: { title: "Your itinerary", swap: "Change this day", noSwap: "There are no other days that fit your answers.", route: "Route on Maps", copy: "Copy", copied: "Copied!", share: "Send on WhatsApp", places: "Places to visit", eat: "Where to eat", ask: "Ask us" },
  es: { title: "Vuestro itinerario", swap: "Cambiar este día", noSwap: "No hay otros días que encajen con vuestras respuestas.", route: "Ruta en Maps", copy: "Copiar", copied: "¡Copiado!", share: "Enviar por WhatsApp", places: "Lugares que visitar", eat: "Dónde comer", ask: "Preguntadnos" },
  fr: { title: "Votre itinéraire", swap: "Changer cette journée", noSwap: "Aucune autre journée ne correspond à vos réponses.", route: "Trajet sur Maps", copy: "Copier", copied: "Copié !", share: "Envoyer sur WhatsApp", places: "Lieux à visiter", eat: "Où manger", ask: "Demandez-nous" },
  de: { title: "Euer Reiseplan", swap: "Diesen Tag ändern", noSwap: "Es gibt keine weiteren Tage, die zu euren Antworten passen.", route: "Route in Maps", copy: "Kopieren", copied: "Kopiert!", share: "Per WhatsApp senden", places: "Sehenswürdigkeiten", eat: "Essen gehen", ask: "Fragt uns" },
};

const FIELDS = ["days", "startDate", "firstDay", "lastDay", "transport", "pace", "walking", "children", "returnTime", "budget", "crowd", "season", "seaType", "experience", "alreadySeen"] as const;
const field = (form: HTMLFormElement, id: string) => form.querySelector(`#${id}`) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null;

function readValues(form: HTMLFormElement): ItineraryValues {
  const checked = (name: string) => Array.from(form.querySelectorAll<HTMLInputElement>(`input[name="${name}"]:checked`)).map((el) => el.value);
  const simple = Object.fromEntries(FIELDS.map((id) => [id, field(form, id)?.value || ""])) as Record<(typeof FIELDS)[number], string>;
  const moods = checked("foodMood");
  return { ...simple, interests: checked("interest"), foodMoods: moods.length ? moods : ["typical"] };
}

function writeValues(form: HTMLFormElement, v: ItineraryValues) {
  for (const id of FIELDS) {
    const el = field(form, id);
    if (el && typeof v[id] === "string") el.value = v[id];
  }
  form.querySelectorAll<HTMLInputElement>('input[name="interest"]').forEach((el) => (el.checked = v.interests.includes(el.value)));
  form.querySelectorAll<HTMLInputElement>('input[name="foodMood"]').forEach((el) => (el.checked = v.foodMoods.includes(el.value)));
}

/** Quello che serve per ricostruire l'itinerario, in qualsiasi lingua. */
type Saved = { values: ItineraryValues; banned: string[]; pinned?: (string | null)[] };

const ICONS = { travel: Car, stop: MapPin, meal: Utensils, home: House, evening: Moon };

function Item({ item, pub }: { item: PlanItem; pub: boolean }) {
  const [err, setErr] = useState(false);
  const Icon = item.kind === "travel" && pub ? TrainFront : item.kind === "home" && item.end - item.start > 60 ? BedDouble : ICONS[item.kind];
  const main = item.kind === "stop" && item.links.length > 0;
  return (
    <li className="grid grid-cols-[52px_minmax(0,1fr)] gap-3 border-t border-border py-3.5 first:border-t-0">
      <div className="text-sm font-semibold tabular-nums text-foreground">
        {clock(item.start)}
        <Icon className="mt-1.5 h-4 w-4 text-primary" aria-hidden />
      </div>
      <div className="min-w-0">
        <p className={cn("m-0 leading-snug text-foreground", main ? "font-serif text-lg" : "text-[15px] font-semibold")}>{item.title}</p>
        {item.image && !err ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image.startsWith("http") ? item.image : `/${item.image}`}
            alt=""
            loading="lazy"
            onError={() => setErr(true)}
            className="mt-2 aspect-[16/9] w-full rounded-[10px] object-cover sm:max-w-[420px]"
          />
        ) : null}
        {item.text ? <p className="m-0 mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p> : null}
        {item.links.length ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {item.links.map((l) => (
              <a
                key={l.href + l.label}
                href={l.href}
                {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-border bg-card px-3 py-1.5 text-[13px] font-medium text-card-foreground no-underline hover:border-primary"
              >
                {l.label}
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </li>
  );
}

/** Collega il form della pagina al motore del planner e mostra il risultato. */
export function ItinerarioIsland({ lang }: { lang: Lang }) {
  const [saved, setSaved] = useState<Saved | null>(null);
  const [copied, setCopied] = useState(false);
  const [stuck, setStuck] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const c = COPY[lang];

  const plan: Itinerary | null = useMemo(
    () => (saved ? generate(saved.values, lang, DATA, { banned: saved.banned, pinned: saved.pinned }) : null),
    [saved, lang],
  );

  const store = useCallback((next: Saved | null) => {
    setSaved(next);
    setStuck(null);
    try {
      if (next) window.localStorage.setItem(STORE_KEY, JSON.stringify(next));
      else window.localStorage.removeItem(STORE_KEY);
    } catch {
      /* storage non disponibile */
    }
  }, []);

  useEffect(() => {
    const form = document.getElementById("itineraryForm") as HTMLFormElement | null;
    if (!form) return;
    // Ritrova l'itinerario già creato, anche dopo aver cambiato lingua o pagina.
    try {
      const old = JSON.parse(window.localStorage.getItem(STORE_KEY) || "null") as Saved | null;
      if (old?.values?.days && Array.isArray(old.values.interests)) {
        writeValues(form, old.values);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSaved(old);
      }
    } catch {
      /* dati vecchi o illeggibili: si riparte da zero */
    }
    const onSubmit = (event: Event) => {
      event.preventDefault();
      store({ values: readValues(form), banned: [] });
      window.setTimeout(() => ref.current?.scrollIntoView({ block: "start", behavior: "smooth" }), 60);
    };
    const onReset = () => store(null);
    form.addEventListener("submit", onSubmit);
    form.addEventListener("reset", onReset);
    return () => {
      form.removeEventListener("submit", onSubmit);
      form.removeEventListener("reset", onReset);
    };
  }, [lang, store]);

  if (!saved || !plan) return null;

  const swap = (index: number) => {
    const ids = plan.days.map((d) => d.id);
    const next: Saved = { values: saved.values, banned: [...saved.banned, ids[index]], pinned: ids.map((id, i) => (i === index ? null : id)) };
    const out = generate(next.values, lang, DATA, next);
    // Finite le alternative: si ricomincia il giro dalle giornate già scartate.
    if (!out.days[index].swappable) {
      const again: Saved = { ...next, banned: [ids[index]] };
      const retry = generate(again.values, lang, DATA, again);
      if (!retry.days[index].swappable) setStuck(index);
      else store(again);
      return;
    }
    store(next);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plan.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard non disponibile */
    }
  };

  return (
    <section ref={ref} className="scroll-mt-32" aria-live="polite">
      <h2 className="font-serif text-2xl text-foreground sm:text-[28px]">{c.title}</h2>
      <p className="mt-2 text-[15px] text-muted-foreground">{plan.summary}</p>
      {plan.notes.length ? (
        <ul className="mt-3 list-none space-y-1.5 rounded-[12px] bg-secondary p-4 text-sm text-secondary-foreground">
          {plan.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 space-y-5">
        {plan.days.map((day, i) => (
          <article key={`${i}-${day.id}`} className="rounded-[14px] border border-border bg-card p-4 sm:p-6">
            <p className="m-0 text-sm font-semibold text-primary">{day.heading}</p>
            <h3 className="m-0 mt-0.5 font-serif text-[22px] leading-tight text-foreground">{day.title}</h3>
            <p className="m-0 mt-2 text-sm text-muted-foreground">
              {day.modeText}
              {day.why ? (
                <>
                  <br />
                  {day.why}
                </>
              ) : null}
            </p>
            <ol className="m-0 mt-3 list-none p-0">
              {day.items.map((item, k) => (
                <Item key={`${k}-${item.title}`} item={item} pub={day.mode === "pub"} />
              ))}
            </ol>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button asChild className="min-h-[44px]">
                <a href={day.route} target="_blank" rel="noreferrer">
                  <Navigation aria-hidden />
                  {c.route}
                </a>
              </Button>
              {day.swappable ? (
                <Button type="button" variant="outline" className="min-h-[44px]" onClick={() => swap(i)}>
                  <RefreshCw aria-hidden />
                  {c.swap}
                </Button>
              ) : null}
            </div>
            {stuck === i ? <p className="m-0 mt-2 text-sm text-muted-foreground">{c.noSwap}</p> : null}
          </article>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <Button asChild className="min-h-[44px]">
          <a href={`https://wa.me/?text=${encodeURIComponent(plan.text)}`} target="_blank" rel="noreferrer">
            {c.share}
          </a>
        </Button>
        <Button type="button" variant="outline" className="min-h-[44px]" onClick={copy}>
          {copied ? c.copied : c.copy}
        </Button>
        {(["luoghi", "mangiare", "whatsapp"] as const).map((k) => (
          <Button key={k} asChild variant="outline" className="min-h-[44px]">
            <a href={linkFor(k, lang).href}>{k === "luoghi" ? c.places : k === "mangiare" ? c.eat : c.ask}</a>
          </Button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {plan.tips.map(([title, text]) => (
          <div key={title} className="rounded-[12px] bg-secondary p-4 text-sm leading-relaxed text-secondary-foreground">
            <strong className="block">{title}</strong>
            {text}
          </div>
        ))}
      </div>
    </section>
  );
}
