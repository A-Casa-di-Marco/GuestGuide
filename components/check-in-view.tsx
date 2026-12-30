"use client";

import { useEffect, useRef, useState } from "react";
import { Handshake, KeyRound } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { CheckinCarousel, type CheckinSlide } from "@/components/checkin-carousel";
import { KEYBOX_CODE, MAPS_URL, PARKING_IMG_BY_LANG, WHATSAPP_ASJA } from "@/lib/site";
import { checkin, tCheckin } from "@/lib/content-checkin";
import { ui, type Lang } from "@/lib/i18n";
import { TCheckin } from "@/components/t-checkin";
import { PageHead } from "@/components/page-head";
import { RulesReader, waAckHref } from "@/components/rules-reader";
import { cn } from "@/lib/utils";
import "@/app/permanenza/legacy-compat.css";

function bullets(keys: readonly string[], lang: Lang): string[] {
  return keys.map((k) => tCheckin(k, lang));
}

function presenzaCard(lang: Lang): CheckinSlide[] {
  return [
    {
      id: "presenza",
      eyebrow: tCheckin(checkin.choiceInTitle, lang),
      title: tCheckin(checkin.inSection2, lang),
      image: "/assets/cancello-check-in.jpg",
      imageAlt: tCheckin(checkin.inBadgeGate, lang),
      bullets: bullets(
        [checkin.inB3, checkin.inB4, checkin.inB5, checkin.inB6, checkin.inB7],
        lang,
      ),
    },
  ];
}

const ACK_KEY = "marco-rules-ack";
const ACK_DAYS = 30;

/** Regole già accettate su questo telefono, durante questo soggiorno. */
function hasAccepted(): boolean {
  try {
    return Date.now() - Number(localStorage.getItem(ACK_KEY) || 0) < ACK_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

function saveAccepted() {
  try {
    localStorage.setItem(ACK_KEY, String(Date.now()));
  } catch {
    // senza memoria del browser vale solo per questa visita
  }
}

/** Le regole vengono prima: finché non sono accettate, i passi con il codice non ci sono. */
function selfSlides(lang: Lang, accepted: boolean, onAccept: () => void): CheckinSlide[] {
  const all: CheckinSlide[] = [
    {
      id: "regole",
      title: ui.regoleSlideTitle[lang],
      bullets: accepted ? [] : [ui.regoleSlideLead[lang]],
      content: <RulesReader lang={lang} accepted={accepted} onAccept={onAccept} />,
    },
    {
      id: "chiavi",
      title: tCheckin(checkin.s1Title, lang),
      image: "/assets/cancello-check-in.jpg",
      imageAlt: tCheckin(checkin.inBadgeGate, lang),
      bullets: [tCheckin(checkin.s1Lead, lang)],
      belowImages: [{ src: "/assets/keyboxcancello.jpeg", alt: "KeyBox", contain: true }],
    },
    {
      id: "keybox",
      title: tCheckin(checkin.keyboxTitle, lang),
      image: "/assets/keybox.webp",
      imageAlt: "KeyBox",
      contain: true,
      bullets: bullets(checkin.keyboxSteps, lang),
      note: tCheckin(checkin.keyboxNote, lang),
    },
    {
      id: "condominiale",
      title: tCheckin(checkin.s2Title, lang),
      image: "/assets/giraasinistra.webp",
      imageAlt: tCheckin(checkin.s2Title, lang),
      contain: true,
      bullets: bullets([checkin.s2B1, checkin.s2B2], lang),
    },
    {
      id: "destra",
      title: tCheckin(checkin.s3Title, lang),
      image: "/assets/giraadestra.webp",
      imageAlt: tCheckin(checkin.s3Title, lang),
      contain: true,
      bullets: bullets([checkin.s3B1], lang),
    },
    {
      id: "cancello-casa",
      title: tCheckin(checkin.s4Title, lang),
      image: "/assets/cancellocerchiato.webp",
      imageAlt: tCheckin(checkin.s4Title, lang),
      contain: true,
      bullets: bullets([checkin.s4B1], lang),
    },
    {
      id: "apri-casa",
      title: tCheckin(checkin.s5Title, lang),
      image: "/assets/cancello-casa.jpeg",
      imageAlt: tCheckin(checkin.s5Title, lang),
      bullets: bullets([checkin.s5B1], lang),
    },
    {
      id: "parcheggio",
      title: tCheckin(checkin.s6Title, lang),
      image: PARKING_IMG_BY_LANG[lang] ?? PARKING_IMG_BY_LANG.it,
      imageAlt: tCheckin(checkin.s6Title, lang),
      contain: true,
      bullets: bullets([checkin.s6B1], lang),
    },
    {
      id: "chiavi-telecomando",
      title: tCheckin(checkin.keysTitle, lang),
      image: "/assets/manuale-chiavi.jpg",
      imageAlt: tCheckin(checkin.keysTitle, lang),
      contain: true,
      bullets: [
        ui.regoleSlideHint[lang]
          .replace(
            "<strong>",
            `<a href="/permanenza/manuale?lang=${lang}" class="font-semibold underline underline-offset-2">`,
          )
          .replace("</strong>", "</a>"),
      ],
      sections: [
        {
          title: tCheckin(checkin.remoteTitle, lang),
          bullets: bullets([checkin.remoteA, checkin.remoteB, checkin.remoteCD], lang),
        },
        { title: tCheckin(checkin.longKeyTitle, lang), bullets: bullets([checkin.longKey1, checkin.longKey2], lang) },
        {
          title: tCheckin(checkin.otherKeyTitle, lang),
          bullets: bullets([checkin.otherKey1], lang),
          imageBefore: { src: "/assets/serratura.jpeg", alt: "Serratura", contain: true },
        },
      ],
      note: tCheckin(checkin.keysNote, lang),
    },
  ];
  const steps = all.map((slide, n) => ({ ...slide, eyebrow: `${n + 1} · ${tCheckin(checkin.selfTitle, lang)}` }));
  return accepted ? steps : steps.slice(0, 1);
}

export function CheckInView({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<"presenza" | "self" | null>(null);
  const [accepted, setAccepted] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const accept = () => {
    // Salvata subito: aprendo WhatsApp il telefono può sospendere o ricaricare la pagina.
    saveAccepted();
    // Il cambio di scheda aspetta il clic, così il link a WhatsApp fa in tempo ad aprirsi.
    window.setTimeout(() => setAccepted(true), 0);
  };
  const choose = (id: "presenza" | "self") => {
    setMode(id);
    // Con l'ancora, se la pagina si ricarica si riapre nello stesso punto.
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#${id}`);
  };
  const slides = mode === "presenza" ? presenzaCard(lang) : mode === "self" ? selfSlides(lang, accepted, accept) : [];

  // Link diretti dalla chat di Marco: /check-in#self e /check-in#presenza.
  useEffect(() => {
    const openFromHash = () => {
      if (hasAccepted()) setAccepted(true);
      const key = window.location.hash.slice(1);
      if (key === "self" || key === "presenza") setMode(key);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    // Al ritorno da WhatsApp la pagina può essere ripresa dalla memoria del browser.
    window.addEventListener("pageshow", openFromHash);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("pageshow", openFromHash);
    };
  }, []);

  useEffect(() => {
    if (!mode) return;
    const header = document.querySelector("header");
    const offset = header ? Math.round(header.getBoundingClientRect().height) + 8 : 0;
    if (contentRef.current) contentRef.current.style.scrollMarginTop = `${offset}px`;
    // dopo la conferma aspetta che la finestra si chiuda, altrimenti lo scorrimento si interrompe
    const id = window.setTimeout(
      () => contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      accepted ? 350 : 0,
    );
    return () => window.clearTimeout(id);
  }, [mode, accepted]);

  return (
    <>
      <SiteHeader lang={lang} />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6">
        <PageHead section="check-in" title="Check-in" />

        <div className="mt-6 flex">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] sm:w-auto bg-primary px-5 py-3 text-[15px] font-semibold text-primary-foreground no-underline"
          >
            <TCheckin k={checkin.mapsCta} lang={lang} />
          </a>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {(
            [
              { id: "presenza", icon: Handshake, title: checkin.choiceInTitle, desc: checkin.choiceInDesc },
              { id: "self", icon: KeyRound, title: checkin.choiceSelfTitle, desc: checkin.choiceSelfDesc },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => choose(c.id)}
              aria-pressed={mode === c.id}
              className={cn(
                "rounded-[14px] border p-5 text-left",
                mode === c.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-card-foreground",
              )}
            >
              <c.icon className="h-7 w-7" strokeWidth={1.6} aria-hidden />
              <strong className="mt-3 block font-serif text-xl font-normal leading-tight">
                <TCheckin k={c.title} lang={lang} />
              </strong>
              <span className="block text-sm opacity-85">
                <TCheckin k={c.desc} lang={lang} />
              </span>
            </button>
          ))}
        </div>

        <div className="mt-6 flex">
          <a
            href={WHATSAPP_ASJA}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] sm:w-auto border border-border bg-card px-5 py-3 text-center text-[15px] font-semibold text-card-foreground no-underline"
          >
            <TCheckin k={checkin.helpCta} lang={lang} />
          </a>
        </div>

        <div ref={contentRef}>
          {mode === "presenza" ? (
            <div className="mt-6">
              <h2 className="text-center font-serif text-xl text-foreground sm:text-left sm:text-2xl">
                <TCheckin k={checkin.inSection1} lang={lang} />
              </h2>
              <ul className="mt-3 grid list-none gap-3 p-0">
                {[checkin.inB1, checkin.inB2].map((k) => (
                  <li
                    key={k}
                    className="rounded-[18px] bg-secondary px-4 py-3 text-[15px] text-secondary-foreground"
                    dangerouslySetInnerHTML={{ __html: tCheckin(k, lang) }}
                  />
                ))}
              </ul>
              <div className="mt-6">
                <CheckinCarousel
                  slides={slides}
                  ariaLabel={tCheckin(checkin.choiceInTitle, lang)}
                  prevLabel={tCheckin(checkin.prev, lang)}
                  nextLabel={tCheckin(checkin.next, lang)}
                  lang={lang}
                />
              </div>
            </div>
          ) : null}
          {mode === "self" ? (
            <div className="mt-6">
              {accepted ? (
                <div className="mb-4 rounded-[14px] bg-primary p-5 text-primary-foreground">
                  <p className="m-0 text-[15px]">{ui.rulesCode[lang]}</p>
                  <p className="m-0 text-4xl font-bold leading-tight tracking-widest">{KEYBOX_CODE}</p>
                  <p className="m-0 mt-3 text-[15px]">{ui.rulesResendHint[lang]}</p>
                  {/* Stessa finestra: funziona anche dove le nuove schede sono bloccate. */}
                  <a
                    href={waAckHref(lang)}
                    className="mt-2 flex min-h-[48px] w-full items-center justify-center rounded-[10px] bg-card px-5 py-3 text-[15px] font-semibold text-card-foreground no-underline sm:w-auto sm:max-w-sm"
                  >
                    {ui.rulesResend[lang]}
                  </a>
                </div>
              ) : null}
              <CheckinCarousel
                key={accepted ? "passi" : "regole"}
                initialSlide={accepted ? 1 : 0}
                slides={slides}
                ariaLabel={tCheckin(checkin.selfTitle, lang)}
                prevLabel={tCheckin(checkin.prev, lang)}
                nextLabel={tCheckin(checkin.next, lang)}
                lang={lang}
              />
            </div>
          ) : null}
        </div>
      </main>
    </>
  );
}
