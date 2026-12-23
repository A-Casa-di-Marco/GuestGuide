"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronRight,
  Coffee,
  CookingPot,
  House,
  Info,
  KeyRound,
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
import { AnimatedFeatureCard } from "@/components/ui/animated-feature-card";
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

const ICONS: Record<string, typeof KeyRound> = {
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
};

const COLORS = ["green", "sand", "gold"] as const;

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
            <DialogHeader>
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
      {/* Mobile: righe compatte impilate */}
      <div className="mt-4 flex flex-col gap-2 sm:hidden">
        {cards.map((c) => {
          const Icon = ICONS[c.icon] ?? Info;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelected(c.id)}
              aria-haspopup="dialog"
              className="flex w-full items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-2.5 text-left shadow-sm transition-colors active:bg-secondary/60"
            >
              <Icon className="h-[18px] w-[18px] shrink-0 text-primary" aria-hidden />
              <span className="flex-1 text-sm font-semibold leading-snug text-foreground">{c.title[lang]}</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            </button>
          );
        })}
      </div>

      {/* Desktop: card animate */}
      <div className="mt-6 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => {
          const Icon = ICONS[c.icon] ?? Info;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelected(c.id)}
              aria-haspopup="dialog"
              className="block w-full max-w-sm justify-self-center rounded-2xl text-left sm:justify-self-auto"
            >
              <AnimatedFeatureCard
                index={c.index}
                tag={c.tag[lang]}
                title={c.title[lang]}
                imageSrc={null}
                icon={<Icon className="h-24 w-24 sm:h-28 sm:w-28" aria-hidden />}
                color={COLORS[i % COLORS.length]}
                showIndex={false}
                className="h-[320px] sm:h-[380px]"
              />
            </button>
          );
        })}
      </div>
      <CardOverlay card={card} lang={lang} onClose={close} />
    </>
  );
}
