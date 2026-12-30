"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, CigaretteOff, Clock, Info, Lightbulb, Moon, Recycle, Users } from "lucide-react";
import { ICONS, SectionCards } from "@/components/section-cards";
import { regoleCards } from "@/lib/legacy/regole-cards.generated";
import { ui, type Lang } from "@/lib/i18n";
import { WHATSAPP_ASJA } from "@/lib/site";

const KEY_ICONS = [Clock, Users, Moon, CigaretteOff, Recycle, Lightbulb];
const PRIMARY =
  "flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[10px] bg-primary px-5 py-3 text-base font-semibold text-primary-foreground";

/** Messaggio WhatsApp di accettazione, già scritto. */
export function waAckHref(lang: Lang): string {
  return `${WHATSAPP_ASJA}?text=${encodeURIComponent(ui.waAckMessage[lang])}`;
}

/**
 * Le regole si leggono aperte, un gruppo alla volta: il pulsante per andare avanti
 * sta sotto il testo. Alla fine il riepilogo e l'accettazione, che manda la conferma
 * su WhatsApp e mostra i passi con il codice.
 */
export function RulesReader({ lang, accepted, onAccept }: { lang: Lang; accepted: boolean; onAccept: () => void }) {
  const [step, setStep] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // A ogni gruppo si riparte dall'inizio del testo.
  useEffect(() => {
    if (!moved.current) return;
    const el = top.current;
    if (!el) return;
    const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - header - 16 });
    el.querySelector<HTMLElement>("h4")?.focus({ preventScroll: true });
  }, [step]);

  if (accepted) {
    return (
      <>
        <p className="m-0 flex min-h-[52px] items-center gap-3 rounded-xl bg-primary px-4 py-3 text-[15px] font-semibold text-primary-foreground">
          <Check className="h-5 w-5 shrink-0" aria-hidden />
          {ui.rulesAccepted[lang]}
        </p>
        <SectionCards cards={regoleCards} lang={lang} />
      </>
    );
  }

  const go = (n: number) => {
    moved.current = true;
    setStep(n);
  };
  const total = regoleCards.length;
  const card = regoleCards[step];
  const Icon = card ? (ICONS[card.icon] ?? Info) : Check;

  return (
    <div ref={top}>
      <div className="flex gap-1.5" aria-hidden>
        {[...regoleCards, null].map((_, i) => (
          <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-primary" : "bg-secondary"}`} />
        ))}
      </div>
      <p className="m-0 mt-3 text-sm font-medium text-muted-foreground">
        {step + 1} / {total + 1}
      </p>
      <h4 tabIndex={-1} className="m-0 mt-1 flex items-center gap-3 font-serif text-2xl leading-tight text-primary outline-none">
        <Icon className="h-7 w-7 shrink-0" strokeWidth={1.7} aria-hidden />
        {card ? card.title[lang] : ui.rulesKeyTitle[lang]}
      </h4>

      {card ? (
        <>
          <div key={card.id} className="legacy-content mt-4" dangerouslySetInnerHTML={{ __html: card.body[lang] }} />
          <button type="button" onClick={() => go(step + 1)} className={`mt-5 ${PRIMARY}`}>
            {ui.rulesNext[lang]}
          </button>
        </>
      ) : (
        <>
          <ul className="m-0 mt-4 grid list-none gap-2 p-0">
            {ui.rulesKeyPoints[lang].map((text, i) => {
              const PointIcon = KEY_ICONS[i];
              return (
                <li key={text} className="flex items-center gap-4 rounded-xl bg-secondary px-4 py-3 text-base font-semibold leading-snug text-secondary-foreground">
                  <PointIcon className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.7} aria-hidden />
                  {text}
                </li>
              );
            })}
          </ul>
          <p className="m-0 mt-4 text-[15px] leading-relaxed text-card-foreground">{ui.rulesAcceptHint[lang]}</p>
          <a
            href={waAckHref(lang)}
            target="_blank"
            rel="noreferrer"
            onClick={onAccept}
            className={`mt-4 no-underline ${PRIMARY}`}
          >
            <Check className="h-5 w-5" aria-hidden />
            {ui.rulesAccept[lang]}
          </a>
        </>
      )}
      {step > 0 ? (
        <button
          type="button"
          onClick={() => go(step - 1)}
          className="mt-2 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[10px] text-[15px] font-semibold text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {ui.rulesBack[lang]}
        </button>
      ) : null}
    </div>
  );
}
