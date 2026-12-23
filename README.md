# A Casa di Marco · Guida per gli Ospiti

Guida digitale multilingua per gli ospiti della casa vacanze **A Casa di Marco** (Garden Cottage Escape, Salerno): check-in, permanenza, check-out — con **Marco**, il pettirosso-assistente AI che risponde solo con i dati della guida.

## Funzionalità

- **Home**: hero, salva-guida sul telefono, benvenuto personalizzato (`?g=`), meteo Salerno, storia di Marco
- **Check-in**: scelta in presenza/self, carosello con foto e istruzioni, lightbox immagini, link Maps/WhatsApp
- **Check-out**: headline 10:00, checklist interattiva con progress, regole e penali verbatim
- **Permanenza** (10 pagine migrate): manuale, regole, luoghi, mangiare, trasporti, spesa, parcheggio, itinerario (planner nativo), colazione (modulo ordine snack), farmacie/emergenze
- **Marco chat**: pulsante pettirosso in basso a destra su ogni pagina, chat con LLM via OpenRouter (solo modelli free), risposte brevi nella lingua dell'utente e solo dai dati della guida
- **i18n**: italiano, inglese, spagnolo, francese, tedesco (testi verbatim generati da `public/*.html`)
- **Temi**: chiaro/scuro con stessa palette (ottanio `#3a5a40`) e font Fraunces + Poppins, contrasto WCAG ≥ 4.5:1
- **Area host** (`/gestione`): link guida personalizzati per ospite (D1 + Drizzle)

## Tech stack

Next.js 16 + React 19 (App Router), Tailwind CSS 4, shadcn/ui, Framer Motion, Swiper — deploy su Cloudflare Workers (vinext). Package manager: pnpm 11, Node ≥ 22.

## Struttura

```
app/                  # route: /, /check-in, /check-out, /permanenza, /permanenza/[slug], /api/*
components/           # header/nav, carosello, checklist, meteo, chat di Marco, isole luoghi/mangiare/…
lib/                  # content-*.ts (alias semantici), *-engine.ts, marco-kb.ts, i18n, site
lib/legacy/           # testi verbatim generati (NON modificare a mano)
public/assets/        # foto e icone originali · public/*.html legacy come fallback
scripts/              # build-content, build-legacy-pages, build-experience-data, check-contrast, validate-tokens
docs/                 # 00 analisi, 01 piano di lavoro, 02 architettura, 03 design system, …
```

## Quickstart

```bash
pnpm install
pnpm dev        # anteprima locale (http://127.0.0.1:5173)
pnpm lint && pnpm exec tsc --noEmit
node scripts/check-contrast.mjs && node scripts/validate-tokens.mjs
pnpm build      # build produzione (dist/)
```

Rigenera i testi dopo modifiche ai legacy: `node scripts/build-content.mjs && node scripts/build-legacy-pages.mjs && node scripts/build-experience-data.mjs`.

## Itinerario

Le giornate possibili, con tempi di viaggio, durate e vincoli, sono in `lib/itinerario-days.ts`; le regole in `lib/itinerario-engine.ts`. Testi e foto delle tappe arrivano dalle schede di `public/luoghi.html`. `node scripts/test-itinerario.mjs` prova 6.000 combinazioni (anche in CI).

## Chat di Marco

`POST /api/marco-chat` risponde `{ reply, links }`: `links` sono i pulsanti (sezione della guida, Maps, telefono, WhatsApp). In ordine:

1. **Risposte certe** (`lib/marco-answer.mjs`, nessuna AI): domande frequenti di `lib/kb/faq.mjs`, ristoranti e luoghi della guida. Istantanee e senza limiti.
2. **AI** solo per le domande libere, con i brani trovati da `lib/marco-retrieval-core.mjs`: modelli gratuiti OpenRouter (override `MARCO_MODEL`), poi Cloudflare Workers AI (override `MARCO_AI_MODEL`, binding aggiunto da `scripts/patch-wrangler.mjs`). Massimo ~10 al minuto per IP; risposte in cache D1 per 14 giorni.
3. **Brano della guida** se l'AI non risponde, solo se è davvero pertinente.
4. **WhatsApp** con la domanda già scritta.

**Aggiungere una risposta**: nuova voce in `lib/kb/faq.mjs` (vince la prima che corrisponde), una domanda di prova in `scripts/test-marco.mjs`, poi `node scripts/build-marco-kb.mjs`. I pulsanti sono definiti in `lib/marco-sections.mjs`. Se cambiano i contenuti, incrementa `CACHE_VERSION` in `lib/marco-cache.ts`.

Test (anche in CI): `node scripts/test-marco.mjs` e `node scripts/test-retrieval.mjs`. Dopo il deploy: `node scripts/smoke-marco.mjs`, che mostra anche quale fonte ha risposto.

### 1. Crea la chiave

1. Vai su [openrouter.ai](https://openrouter.ai/) → accedi → **Keys** → **Create Key** (i modelli `:free` non addebitano nulla, ma la chiave serve per i limiti di utilizzo).
2. Copia la chiave (inizia con `sk-or-…`).

### 2. Imposta il GitHub Actions secret

1. Apri la repo su GitHub → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.
2. Nome: `OPENROUTER_API_KEY`, valore: la chiave copiata → **Add secret**.
3. Il workflow `deploy.yml` la pubblica sul Worker a ogni deploy (`wrangler secret put OPENROUTER_API_KEY`), come già avviene per `OWNER_PASSWORD`. Non committare mai la chiave nel codice.

### 3. Sviluppo locale

Crea `.dev.vars` nella root (già ignorato da git):

```bash
OPENROUTER_API_KEY=sk-or-…
```

e riavvia `pnpm dev`. Nota Windows: scrivi il file in UTF-8 senza BOM (es. con un editor di testo, non con `echo` in PowerShell che usa UTF-16 e Wrangler lo ignorerebbe). Senza chiave funzionano comunque le risposte certe; le domande libere ricevono un brano della guida o il pulsante WhatsApp.

## CI/CD

- `ci.yml` (push/PR): install, lint, `tsc`, test-retrieval, validate-tokens, check-contrast, build.
- `deploy.yml` (push su `main`): build, migrazioni D1, deploy Worker, `wrangler secret put` di `OWNER_PASSWORD` e `OPENROUTER_API_KEY` dai GitHub secrets.

## Test e QA

- Parità contenuti/motori: verifiche byte-exact eseguite in locale (legacy vs port) per planner e testi; rieseguire dopo modifiche ai testi con gli script in `scripts/`.
- Pre-merge: 4 route × 5 lingue via SSR, contrasto, tastiera/screen reader, viewport 375/768/1280, Lighthouse ≥ 90.

## Documentazione

Vedi `docs/00-ANALISI-CODEBASE.md` … `docs/05-BEST-PRACTICES-CICD.md` e `docs/i18n-keys.md`.
