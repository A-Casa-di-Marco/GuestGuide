import { Suspense } from "react";
import { CheckOutView } from "@/components/check-out-view";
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
      <CheckOutView lang={lang} />
    </>
  );
}
