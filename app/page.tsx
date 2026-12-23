import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SaveGuideButton } from "@/components/save-guide-button";
import { PhotoLinks } from "@/components/photo-links";
import { WifiCard } from "@/components/wifi-card";
import { QuickLinks } from "@/components/quick-links";
import { Hero } from "@/components/hero";
import { GuestWelcome } from "@/components/guest-welcome";
import { WeatherBox } from "@/components/weather-box";
import { MarcoStory } from "@/components/marco-story";
import { LanguageSync } from "@/components/language-sync";
import { resolveLang } from "@/lib/lang-server";

export const dynamic = "force-dynamic";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const lang = await resolveLang(await searchParams);

  return (
    <>
      <Suspense>
        <LanguageSync />
      </Suspense>
      <SiteHeader lang={lang} />
      <main className="pb-16">
        <Hero lang={lang} />
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <GuestWelcome lang={lang} welcomeTitleKey="index_044" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <WifiCard lang={lang} />
            <WeatherBox lang={lang} />
          </div>
          <QuickLinks lang={lang} />
          <PhotoLinks lang={lang} />
          <MarcoStory lang={lang} />
          <SaveGuideButton lang={lang} />
        </div>
      </main>
    </>
  );
}
