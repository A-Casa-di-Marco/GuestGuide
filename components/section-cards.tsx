"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  Coffee,
  CookingPot,
  House,
  Info,
  KeyRound,
  Lightbulb,
  MapPin,
  Recycle,
  ShowerHead,
  Sparkles,
  Thermometer,
  Umbrella,
  Users,
  UtensilsCrossed,
  WashingMachine,
  Wifi,
  Zap,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useLegacyEnhancers } from "@/components/use-legacy-enhancers";
import type { Lang } from "@/lib/i18n";

export type SectionCardData = {
  id: string;
  index: string;
  icon: string;
  image: string | null;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  body: Record<Lang, string>;
};

export const ICONS: Record<string, typeof KeyRound> = {
  KeyRound,
  Wifi,
  MapPin,
  Recycle,
  Thermometer,
  Umbrella,
  Coffee,
  CookingPot,
  WashingMachine,
  ShowerHead,
  UtensilsCrossed,
  Info,
  Users,
  Sparkles,
  House,
  Zap,
  Lightbulb,
};

function CardOverlay({
  card,
  lang,
  onClose,
}: {
  card: SectionCardData | null;
  lang: Lang;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLegacyEnhancers(ref, lang, card?.id);

  return (
    <Dialog open={card !== null} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-h-[88vh] w-[min(94vw,680px)] overflow-y-auto bg-card text-card-foreground">
        {card ? (
          <>
            <DialogHeader className="pr-6 text-left">
              <DialogTitle className="font-serif text-2xl text-foreground sm:text-3xl">
                {card.title[lang]}
              </DialogTitle>
            </DialogHeader>
            <div ref={ref} className="legacy-content mt-2" dangerouslySetInnerHTML={{ __html: card.body[lang] }} />
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

/** Sezioni della guida come card selezionabili con overlay informativo. */
export function SectionCards({ cards, lang }: { cards: SectionCardData[]; lang: Lang }) {
  const [selected, setSelected] = useState<string | null>(null);
  const card = cards.find((c) => c.id === selected) || null;

  // Link diretti a una sezione (chat di Marco, home): /permanenza/manuale#wifi
  useEffect(() => {
    const openFromHash = () => {
      const key = decodeURIComponent(window.location.hash.slice(1));
      if (key && cards.some((c) => c.id === key)) setSelected(key);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [cards]);

  // Alla chiusura toglie l'ancora, così lo stesso link può riaprire la sezione.
  const close = () => {
    setSelected(null);
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <>
      <ul className="m-0 mt-6 grid list-none overflow-hidden rounded-[14px] border border-border bg-card p-0 sm:grid-cols-2">
        {cards.map((c) => {
          const Icon = ICONS[c.icon] ?? Info;
          return (
            <li key={c.id} className="-mb-px border-b border-border sm:odd:border-r">
              <button
                type="button"
                onClick={() => setSelected(c.id)}
                aria-haspopup="dialog"
                className="flex min-h-[64px] w-full items-center gap-4 px-4 py-3 text-left transition-colors hover:bg-secondary active:bg-secondary"
              >
                <Icon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.7} aria-hidden />
                <span className="flex-1 text-base font-semibold leading-snug text-card-foreground">{c.title[lang]}</span>
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
              </button>
            </li>
          );
        })}
      </ul>
      <CardOverlay card={card} lang={lang} onClose={close} />
    </>
  );
}
