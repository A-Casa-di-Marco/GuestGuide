"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { Lang } from "@/lib/i18n";

const PHOTOS: Record<Lang, string>[] = [
  { it: "Il giardino con il salottino e il tavolo", en: "The garden with lounge seats and table", es: "El jardín con los sillones y la mesa", fr: "Le jardin avec le salon et la table", de: "Der Garten mit Sitzecke und Tisch" },
  { it: "La casa vista dal giardino, con l’ombrellone aperto", en: "The house seen from the garden, with the umbrella open", es: "La casa desde el jardín, con la sombrilla abierta", fr: "La maison vue du jardin, parasol ouvert", de: "Das Haus vom Garten aus, mit offenem Sonnenschirm" },
  { it: "La bouganville e le montagne dal giardino", en: "Bougainvillea and mountains from the garden", es: "La buganvilla y las montañas desde el jardín", fr: "Le bougainvillier et les montagnes depuis le jardin", de: "Bougainvillea und Berge vom Garten aus" },
  { it: "Il giardino di sera con le luci accese", en: "The garden in the evening with the lights on", es: "El jardín de noche con las luces encendidas", fr: "Le jardin le soir, lumières allumées", de: "Der Garten am Abend mit eingeschalteten Lichtern" },
  { it: "I lettini sul prato", en: "Sun loungers on the lawn", es: "Las tumbonas en el césped", fr: "Les transats sur la pelouse", de: "Sonnenliegen auf dem Rasen" },
  { it: "La veranda e il salottino di sera", en: "The veranda and lounge seats in the evening", es: "La veranda y los sillones de noche", fr: "La véranda et le salon le soir", de: "Veranda und Sitzecke am Abend" },
  { it: "Il cancello con la targa A Casa di Marco", en: "The gate with the A Casa di Marco sign", es: "La puerta con el cartel A Casa di Marco", fr: "Le portail avec le panneau A Casa di Marco", de: "Das Tor mit dem Schild A Casa di Marco" },
];

const LABEL: Record<Lang, { region: string; prev: string; next: string; pause: string; play: string }> = {
  it: { region: "Foto del giardino", prev: "Foto precedente", next: "Foto successiva", pause: "Ferma le foto", play: "Fai scorrere le foto" },
  en: { region: "Garden photos", prev: "Previous photo", next: "Next photo", pause: "Pause the photos", play: "Play the photos" },
  es: { region: "Fotos del jardín", prev: "Foto anterior", next: "Foto siguiente", pause: "Parar las fotos", play: "Pasar las fotos" },
  fr: { region: "Photos du jardin", prev: "Photo précédente", next: "Photo suivante", pause: "Arrêter les photos", play: "Faire défiler les photos" },
  de: { region: "Fotos vom Garten", prev: "Vorheriges Foto", next: "Nächstes Foto", pause: "Fotos anhalten", play: "Fotos abspielen" },
};

const BTN = "inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/75";

/** Foto del giardino che scorrono da sole; si fermano appena l'ospite le tocca. */
export function GardenCarousel({ lang }: { lang: Lang }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const t = LABEL[lang];

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: ((i + PHOTOS.length) % PHOTOS.length) * el.clientWidth, behavior: smooth ? "smooth" : "auto" });
  };

  // Parte da solo, tranne per chi ha chiesto meno animazioni.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setTimeout(() => setPlaying(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) go(index + 1);
    }, 5000);
    return () => window.clearTimeout(id);
  }, [playing, index]);

  const move = (step: number) => {
    setPlaying(false);
    go(index + step);
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={t.region} className="relative">
      <div
        ref={track}
        tabIndex={0}
        onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        onPointerDown={() => setPlaying(false)}
        onKeyDown={(e) => {
          if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
          e.preventDefault();
          move(e.key === "ArrowRight" ? 1 : -1);
        }}
        className="garden-track flex h-[48vh] max-h-[560px] min-h-[320px] snap-x snap-mandatory overflow-x-auto overflow-y-hidden bg-secondary"
      >
        {PHOTOS.map((alt, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={`/assets/giardino-${i + 1}-1536.webp`}
            srcSet={`/assets/giardino-${i + 1}-900.webp 900w, /assets/giardino-${i + 1}-1536.webp 1536w`}
            sizes="(max-width: 767px) 160vw, 100vw"
            alt={alt[lang]}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            draggable={false}
            className="h-full w-full shrink-0 snap-center object-cover"
          />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-3 mx-auto flex max-w-6xl items-center justify-end gap-2 px-4 md:px-6">
        <span className="pointer-events-auto rounded-full bg-black/55 px-3 py-1.5 text-sm font-semibold tabular-nums text-white">
          {index + 1} / {PHOTOS.length}
        </span>
        <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? t.pause : t.play} className={`pointer-events-auto ${BTN}`}>
          {playing ? <Pause className="h-5 w-5" aria-hidden /> : <Play className="h-5 w-5" aria-hidden />}
        </button>
      </div>
      <button type="button" onClick={() => move(-1)} aria-label={t.prev} className={`absolute left-3 top-[42%] ${BTN}`}>
        <ChevronLeft className="h-6 w-6" aria-hidden />
      </button>
      <button type="button" onClick={() => move(1)} aria-label={t.next} className={`absolute right-3 top-[42%] ${BTN}`}>
        <ChevronRight className="h-6 w-6" aria-hidden />
      </button>
    </div>
  );
}
