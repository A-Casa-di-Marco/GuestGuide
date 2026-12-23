import { Suspense } from "react";
import { House } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { guideTiles, tHome } from "@/lib/content-home";
import { resolveLang, withLang } from "@/lib/lang-server";
import { ui, type Lang } from "@/lib/i18n";
import { SECTION_ICON } from "@/components/page-head";
import { LanguageSync } from "@/components/language-sync";

export const dynamic = "force-dynamic";

/** Che cosa si trova in ogni sezione, in due parole. */
const HINT: Record<string, Record<Lang, string>> = {
  manuale: { it: "Elettrodomestici, clima, Wi-Fi", en: "Appliances, heating, Wi-Fi", es: "Electrodomésticos, clima, Wi-Fi", fr: "Appareils, clim, Wi-Fi", de: "Geräte, Klima, WLAN" },
  regole: { it: "Da leggere all’arrivo", en: "Read them on arrival", es: "Para leer al llegar", fr: "À lire en arrivant", de: "Bei der Ankunft lesen" },
  mangiare: { it: "I locali che consigliamo", en: "Places we recommend", es: "Los sitios que recomendamos", fr: "Nos bonnes adresses", de: "Unsere Empfehlungen" },
  luoghi: { it: "Costiera, mare, borghi", en: "Coast, sea, villages", es: "Costa, mar, pueblos", fr: "Côte, mer, villages", de: "Küste, Meer, Dörfer" },
  trasporti: { it: "Bus, treni, navetta", en: "Buses, trains, shuttle", es: "Buses, trenes, traslado", fr: "Bus, trains, navette", de: "Bus, Bahn, Shuttle" },
  spesa: { it: "Supermercati vicini", en: "Supermarkets nearby", es: "Supermercados cercanos", fr: "Supermarchés proches", de: "Supermärkte in der Nähe" },
  colazione: { it: "Come funziona", en: "How it works", es: "Cómo funciona", fr: "Comment ça marche", de: "So funktioniert es" },
  parcheggio: { it: "In giardino e in città", en: "In the garden and in town", es: "En el jardín y en la ciudad", fr: "Au jardin et en ville", de: "Im Garten und in der Stadt" },
  itinerario: { it: "Giornate su misura", en: "Days planned for you", es: "Días a medida", fr: "Journées sur mesure", de: "Tage nach Maß" },
  "farmacie-emergenze": { it: "Turni e numeri utili", en: "On duty, useful numbers", es: "Guardias y teléfonos", fr: "Gardes et numéros utiles", de: "Dienste und Nummern" },
};

/**
 * Blocchi di colore, uno per sezione. L'ordine e i due blocchi larghi chiudono le righe
 * sia a 2 colonne (telefono) sia a 4 (computer): se si aggiunge una sezione, ricontrollare.
 */
const TILES: { slug: string; tone: "green" | "white" | "gold" | "sage" | "coral"; wide?: boolean }[] = [
  { slug: "manuale", tone: "green", wide: true },
  { slug: "regole", tone: "white" },
  { slug: "colazione", tone: "gold" },
  { slug: "mangiare", tone: "sage" },
  { slug: "itinerario", tone: "white" },
  { slug: "luoghi", tone: "green", wide: true },
  { slug: "trasporti", tone: "sage" },
  { slug: "spesa", tone: "gold" },
  { slug: "parcheggio", tone: "white" },
  { slug: "farmacie-emergenze", tone: "coral" },
];

const INTRO: Record<Lang, string> = {
  it: "Tutto quello che vi serve durante il soggiorno: come funziona la casa, dove mangiare e cosa visitare in zona.",
  en: "Everything you need during your stay: how the house works, where to eat and what to visit nearby.",
  es: "Todo lo que necesitáis durante la estancia: cómo funciona la casa, dónde comer y qué visitar en la zona.",
  fr: "Tout ce qu’il vous faut pendant le séjour : le fonctionnement de la maison, où manger et que visiter aux alentours.",
  de: "Alles, was ihr während des Aufenthalts braucht: wie das Haus funktioniert, wo man isst und was man in der Umgebung besuchen kann.",
};

export default async function Permanenza({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const lang = await resolveLang(await searchParams);
  const tileOf = (slug: string) => guideTiles.find((t) => t.href === `/permanenza/${slug}`);

  return (
    <>
      <Suspense>
        <LanguageSync />
      </Suspense>
      <SiteHeader lang={lang} />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6">
        <h1 className="font-serif text-3xl text-foreground sm:text-4xl">{ui.nav.permanenza[lang]}</h1>
        <p className="mt-2 max-w-3xl text-[15px] text-muted-foreground sm:text-base">
          {INTRO[lang]}
        </p>
        <nav
          aria-label={ui.nav.permanenza[lang]}
          className="mt-6 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4"
        >
          {TILES.map(({ slug, tone, wide }) => {
            const tile = tileOf(slug);
            if (!tile) return null;
            const Icon = SECTION_ICON[slug] ?? House;
            return (
              <a key={slug} href={withLang(tile.href, lang)} className={`color-tile color-tile-${tone} ${wide ? "col-span-2" : ""}`}>
                <Icon className={wide ? "h-13 w-13" : "h-9 w-9 md:h-11 md:w-11"} strokeWidth={1.4} aria-hidden />
                <span className="min-w-0">
                  <strong className={wide ? "text-[28px] md:text-4xl" : "text-xl md:text-2xl"}>{tHome(tile.titleKey, lang)}</strong>
                  <small>{HINT[slug]?.[lang]}</small>
                </span>
              </a>
            );
          })}
        </nav>
      </main>
    </>
  );
}
