import type { Lang } from "@/lib/i18n";
import { linkFor } from "@/lib/marco-sections.mjs";

const TITLE: Record<Lang, string> = {
  it: "E oggi, dove andate?",
  en: "Where to today?",
  es: "¿Adónde vais hoy?",
  fr: "Où allez-vous aujourd’hui ?",
  de: "Wohin geht es heute?",
};

const ITEMS: { key: string; image: string; title: Record<Lang, string>; text: Record<Lang, string> }[] = [
  {
    key: "luoghi",
    image: "/assets/costiera-amalfitana.jpg",
    title: { it: "Costiera, mare e borghi", en: "Coast, sea and villages", es: "Costa, mar y pueblos", fr: "Côte, mer et villages", de: "Küste, Meer und Dörfer" },
    text: { it: "I posti da vedere, zona per zona", en: "Places to see, area by area", es: "Qué ver, zona por zona", fr: "Que voir, zone par zone", de: "Sehenswertes, Gebiet für Gebiet" },
  },
  {
    key: "itinerario",
    image: "/assets/sentiero-degli-dei.jpg",
    title: { it: "Un itinerario su misura", en: "A plan made for you", es: "Un itinerario a medida", fr: "Un itinéraire sur mesure", de: "Ein Plan nur für euch" },
    text: { it: "Rispondete a poche domande", en: "Answer a few questions", es: "Responded a unas preguntas", fr: "Répondez à quelques questions", de: "Beantwortet ein paar Fragen" },
  },
  {
    key: "mangiare",
    image: "/assets/pizzium-salerno.jpg",
    title: { it: "Pizza, pesce, gelato", en: "Pizza, seafood, gelato", es: "Pizza, pescado, helado", fr: "Pizza, poisson, glaces", de: "Pizza, Fisch, Eis" },
    text: { it: "I locali che consigliamo noi", en: "The places we recommend", es: "Los sitios que recomendamos", fr: "Les adresses que nous conseillons", de: "Die Lokale, die wir empfehlen" },
  },
];

/** Tre idee per uscire: una grande e due piccole. */
export function PhotoLinks({ lang }: { lang: Lang }) {
  return (
    <section className="mt-14">
      <h2 className="mb-4 mt-0 text-2xl text-foreground sm:text-3xl">{TITLE[lang]}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-[2fr_1fr] md:grid-rows-2">
        {ITEMS.map((it, i) => (
          <a
            key={it.key}
            href={linkFor(it.key, lang).href}
            className={`photo-tile ${i === 0 ? "col-span-2 aspect-[16/10] md:col-span-1 md:row-span-2 md:aspect-auto" : "aspect-[4/5] md:aspect-[16/9]"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={it.image} alt="" loading="lazy" />
            <span className="photo-tile-text">
              <strong className={i === 0 ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}>{it.title[lang]}</strong>
              <small>{it.text[lang]}</small>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
