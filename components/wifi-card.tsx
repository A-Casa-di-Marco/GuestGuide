"use client";

import { useState } from "react";
import { Check, Copy, Wifi } from "lucide-react";
import type { Lang } from "@/lib/i18n";
import { WIFI } from "@/lib/site";
import { linkFor } from "@/lib/marco-sections.mjs";

const COPY: Record<Lang, { get: string; copied: string; pass: string; help: string }> = {
  it: { get: "Copia la password", copied: "Password copiata", pass: "Password:", help: "Non si collega?" },
  en: { get: "Copy the password", copied: "Password copied", pass: "Password:", help: "Not connecting?" },
  es: { get: "Copiar la contraseña", copied: "Contraseña copiada", pass: "Contraseña:", help: "¿No se conecta?" },
  fr: { get: "Copier le mot de passe", copied: "Mot de passe copié", pass: "Mot de passe :", help: "Pas de connexion ?" },
  de: { get: "Passwort kopieren", copied: "Passwort kopiert", pass: "Passwort:", help: "Keine Verbindung?" },
};

/** La prima cosa che si cerca arrivando: rete e password in un tocco. */
export function WifiCard({ lang }: { lang: Lang }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const c = COPY[lang];

  const copy = async () => {
    setShown(true);
    try {
      await navigator.clipboard.writeText(WIFI.password);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* copia non permessa: la password resta visibile */
    }
  };

  return (
    <div className="flex flex-col justify-between gap-4 rounded-[14px] bg-primary p-5 text-primary-foreground">
      <div className="flex items-start gap-3">
        <Wifi className="mt-0.5 h-6 w-6 shrink-0" strokeWidth={1.7} aria-hidden />
        <div className="min-w-0">
          <strong className="block font-serif text-xl font-normal leading-tight">{WIFI.network}</strong>
          <p className="m-0 mt-1 text-sm" aria-live="polite">
            {shown ? (
              <>
                {c.pass} <span className="select-all break-all font-semibold">{WIFI.password}</span>
              </>
            ) : (
              <a href={linkFor("wifi", lang).href} className="underline underline-offset-4">
                {c.help}
              </a>
            )}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-primary-foreground px-4 text-[15px] font-semibold text-primary"
      >
        {copied ? <Check className="h-4 w-4" aria-hidden /> : <Copy className="h-4 w-4" aria-hidden />}
        {copied ? c.copied : c.get}
      </button>
    </div>
  );
}
