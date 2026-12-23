import { ROBIN_IMG } from "@/lib/site";
import { marco } from "@/lib/content-home";
import type { Lang } from "@/lib/i18n";
import { THome } from "@/components/t-home";

const MORE: Record<Lang, string> = {
  it: "Continua: il pettirosso chiatto",
  en: "Read on: the chubby robin",
  es: "Seguir leyendo: el petirrojo gordito",
  fr: "Lire la suite : le rouge-gorge dodu",
  de: "Weiterlesen: das pummelige Rotkehlchen",
};

function P({ k, lang }: { k: string; lang: Lang }) {
  return (
    <p className="m-0">
      <THome k={k} lang={lang} />
    </p>
  );
}

export function MarcoStory({ lang }: { lang: Lang }) {
  return (
    <section aria-labelledby="chi-marco" className="mt-14 grid items-start gap-6 rounded-[14px] bg-accent p-5 text-accent-foreground sm:p-8 md:grid-cols-[0.8fr_1.2fr] md:gap-10">
      <figure className="m-0 md:sticky md:top-24">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={ROBIN_IMG} alt="Il pettirosso di Marco" className="w-full rounded-[10px]" loading="lazy" />
        <figcaption className="mt-2 text-sm text-muted-foreground">
          <THome k={marco.caption} lang={lang} />
        </figcaption>
      </figure>
      <div className="grid max-w-[62ch] gap-4 text-base leading-[1.7]">
        <h2 id="chi-marco" className="m-0 text-3xl sm:text-4xl">
          <THome k={marco.title} lang={lang} />
        </h2>
        <P k={marco.greeting} lang={lang} />
        <P k={marco.p1} lang={lang} />
        <P k={marco.p2} lang={lang} />
        <P k={marco.p3} lang={lang} />
        <details className="group">
          <summary className="flex min-h-[44px] cursor-pointer items-center font-semibold text-primary underline underline-offset-4 group-open:hidden">
            {MORE[lang]}
          </summary>
          <div className="grid gap-4">
            <P k={marco.p4} lang={lang} />
            <P k={marco.p5} lang={lang} />
            <P k={marco.p6} lang={lang} />
          </div>
        </details>
        <p className="m-0 font-serif text-lg">Stefania, Ambra, Asja</p>
      </div>
    </section>
  );
}
