import { hero } from "@/lib/content-home";
import type { Lang } from "@/lib/i18n";
import { GardenCarousel } from "@/components/garden-carousel";
import { Logo } from "@/components/logo";
import { THome } from "@/components/t-home";

/** Le foto del giardino e, appesa sopra, la targa con il logo e il nome della casa. */
export function Hero({ lang }: { lang: Lang }) {
  return (
    <section aria-label="A Casa di Marco">
      <GardenCarousel lang={lang} />
      <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 sm:-mt-24 md:px-6">
        <div className="targa flex flex-col items-center gap-3 text-center max-sm:w-full sm:flex-row sm:gap-7 sm:text-left">
          <Logo className="w-[190px] shrink-0 sm:w-[230px]" />
          <div>
            <h1 className="m-0 text-[36px] leading-[1.05] text-primary sm:text-6xl">
              <THome k={hero.title} lang={lang} />
            </h1>
            <p className="m-0 mt-2 text-sm text-muted-foreground sm:text-base">Garden Cottage Escape, Salerno</p>
          </div>
        </div>
      </div>
    </section>
  );
}
