import { Bus, Cross, House, KeyRound, Utensils, Wifi, type LucideIcon } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { linkFor } from "@/lib/marco-sections.mjs";

const TITLE: Record<Lang, string> = {
  it: "Accesso rapido",
  en: "Quick access",
  es: "Acceso rápido",
  fr: "Accès rapide",
  de: "Schnellzugriff",
};

const ITEMS: { key: string; icon: LucideIcon; label: Record<Lang, string> }[] = [
  { key: "wifi", icon: Wifi, label: { it: "Wi-Fi", en: "Wi-Fi", es: "Wi-Fi", fr: "Wi-Fi", de: "WLAN" } },
  { key: "checkin", icon: KeyRound, label: { it: "Entrare in casa", en: "Getting in", es: "Entrar en casa", fr: "Entrer", de: "Ins Haus" } },
  { key: "arrivo", icon: Bus, label: { it: "Senza auto", en: "Without a car", es: "Sin coche", fr: "Sans voiture", de: "Ohne Auto" } },
  { key: "manuale", icon: House, label: { it: "La casa", en: "The house", es: "La casa", fr: "La maison", de: "Das Haus" } },
  { key: "mangiare", icon: Utensils, label: { it: "Mangiare", en: "Eat", es: "Comer", fr: "Manger", de: "Essen" } },
  { key: "farmacie", icon: Cross, label: { it: "Emergenze", en: "Emergencies", es: "Emergencias", fr: "Urgences", de: "Notfälle" } },
];

/** Le cose più cercate, a un tocco dalla home. */
export function QuickLinks({ lang }: { lang: Lang }) {
  return (
    <nav aria-label={TITLE[lang]} className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
      {ITEMS.map(({ key, icon: Icon, label }) => (
        <a
          key={key}
          href={linkFor(key, lang).href}
          className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-[14px] border border-border bg-card px-1.5 py-3 text-center text-[13px] font-semibold leading-tight text-card-foreground no-underline transition-colors hover:border-primary hover:bg-secondary"
        >
          <Icon className="h-5 w-5 text-primary" strokeWidth={1.8} aria-hidden />
          {label[lang]}
        </a>
      ))}
    </nav>
  );
}
