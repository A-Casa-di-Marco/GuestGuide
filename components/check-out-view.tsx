"use client";

import { SiteHeader } from "@/components/site-header";
import { PageHead } from "@/components/page-head";
import { CheckoutChecklist } from "@/components/checkout-checklist";
import { LastDay } from "@/components/last-day";
import { checkout, linkifyStrong, tCheckin } from "@/lib/content-checkin";
import type { Lang } from "@/lib/i18n";
import { WHATSAPP_ASJA } from "@/lib/site";
import { TCheckin } from "@/components/t-checkin";

export function CheckOutView({ lang }: { lang: Lang }) {

  return (
    <>
      <SiteHeader lang={lang} />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-6 sm:px-6">
        <PageHead section="check-out" title="Check-out" />
        <div className="mt-6 grid gap-2">
          <strong className="font-serif text-2xl font-normal text-foreground sm:text-3xl">
            <TCheckin k={checkout.eyebrow} lang={lang} /> 10:00
          </strong>
          <p className="m-0 max-w-2xl text-foreground">
            <TCheckin k={checkout.headlineNote} lang={lang} />
          </p>
        </div>

        <figure className="relative m-0 mt-6 overflow-hidden rounded-[12px] border border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/cancello-check-in.jpg"
            alt="Cancello e cassetta delle lettere"
            className="max-h-[490px] w-full bg-secondary object-contain"
            loading="lazy"
          />
          <figcaption className="absolute right-4 top-3 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
            <TCheckin k={checkout.badge} lang={lang} />
          </figcaption>
        </figure>

        <ul className="mt-6 list-none divide-y divide-border border-y border-border p-0">
          {checkout.bullets.map((k) => (
            <li
              key={k}
              className="py-4"
              dangerouslySetInnerHTML={{ __html: tCheckin(k, lang) }}
            />
          ))}
          <li
            className="py-4"
            dangerouslySetInnerHTML={{ __html: linkifyStrong(tCheckin(checkout.confirmBullet, lang), WHATSAPP_ASJA) }}
          />
        </ul>

        <CheckoutChecklist lang={lang} />
        <LastDay lang={lang} />
      </main>
    </>
  );
}
