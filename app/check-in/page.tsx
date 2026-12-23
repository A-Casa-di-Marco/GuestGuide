import { Suspense } from "react";
import { CheckInView } from "@/components/check-in-view";
import { LanguageSync } from "@/components/language-sync";
import { resolveLang } from "@/lib/lang-server";

export const dynamic = "force-dynamic";

export default async function Page({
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
      <CheckInView lang={lang} />
    </>
  );
}
