import { Bus, Coffee, Cross, House, KeyRound, Utensils, type LucideIcon } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { linkFor } from "@/lib/marco-sections.mjs";

const TITLE: Record<Lang, string> = {
  it: "Che cosa vi serve?",
  en: "What do you need?",
  es: "¿Qué necesitáis?",
  fr: "De quoi avez-vous besoin ?",
  de: "Was braucht ihr?",
};

const ITEMS: { key: string; icon: LucideIcon; label: Record<Lang, string> }[] = [
  { key: "checkin", icon: KeyRound, label: { it: "Entrare in casa", en: "Getting in", es: "Entrar en casa", fr: "Entrer", de: "Ins Haus" } },
  { key: "manuale", icon: House, label: { it: "Usare la casa", en: "Using the house", es: "Usar la casa", fr: "La maison", de: "Das Haus" } },
  { key: "colazione", icon: Coffee, label: { it: "Colazione", en: "Breakfast", es: "Desayuno", fr: "Petit-déjeuner", de: "Frühstück" } },
  { key: "mangiare", icon: Utensils, label: { it: "Mangiare fuori", en: "Eating out", es: "Comer fuera", fr: "Où manger", de: "Essen gehen" } },
  { key: "arrivo", icon: Bus, label: { it: "Senza auto", en: "Without a car", es: "Sin coche", fr: "Sans voiture", de: "Ohne Auto" } },
  { key: "farmacie", icon: Cross, label: { it: "Emergenze", en: "Emergencies", es: "Emergencias", fr: "Urgences", de: "Notfälle" } },
];

/** Le cose più cercate, a un tocco dalla home. */
export function QuickLinks({ lang }: { lang: Lang }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 mt-0 text-2xl text-foreground sm:text-3xl">{TITLE[lang]}</h2>
      <nav aria-label={TITLE[lang]} className="grid grid-cols-3 gap-x-2 gap-y-6 sm:grid-cols-6">
        {ITEMS.map(({ key, icon: Icon, label }) => (
          <a key={key} href={linkFor(key, lang).href} className="group flex flex-col items-center gap-2.5 text-center text-[15px] font-semibold leading-tight text-foreground no-underline">
            <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-active:bg-primary group-active:text-primary-foreground">
              <Icon className="h-7 w-7" strokeWidth={1.6} aria-hidden />
            </span>
            {label[lang]}
          </a>
        ))}
      </nav>
    </section>
  );
}
