import { HERO_IMG } from "@/lib/site";
import { hero } from "@/lib/content-home";
import type { Lang } from "@/lib/i18n";
import { THome } from "@/components/t-home";

/** Il giardino e, appesa sopra, la targa di ceramica con il nome della casa. */
export function Hero({ lang }: { lang: Lang }) {
  return (
    <section aria-label="A Casa di Marco">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={HERO_IMG}
        alt="Giardino di A Casa di Marco"
        className="block h-[46vh] max-h-[520px] min-h-[300px] w-full object-cover object-[50%_60%] md:object-[50%_38%]"
        fetchPriority="high"
      />
      <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-4 sm:-mt-24 md:px-6">
        <div className="targa">
          <h1 className="m-0 text-[38px] leading-[1.05] text-primary sm:text-6xl">
            <THome k={hero.title} lang={lang} />
          </h1>
          <p className="m-0 mt-2 text-sm text-muted-foreground sm:text-base">Garden Cottage Escape, Salerno</p>
        </div>
      </div>
    </section>
  );
}
