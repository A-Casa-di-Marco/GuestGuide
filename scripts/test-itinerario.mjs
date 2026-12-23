// Prova migliaia di combinazioni del planner: nessun itinerario deve essere infattibile.
// Uso: node scripts/test-itinerario.mjs [--v]   (--v stampa qualche esempio)
import { existsSync } from "node:fs";
import { DAYS, SPECIALTY, ZONE_MAPS } from "../lib/itinerario-days.ts";
import { clock, generate, readNotes } from "../lib/itinerario-engine.ts";
import { categories as food } from "../lib/legacy/mangiare-data.generated.ts";
import { placeCategories } from "../lib/legacy/luoghi-data.generated.ts";

const data = { days: DAYS, specialty: SPECIALTY, zoneMaps: ZONE_MAPS, food, places: placeCategories.flatMap((c) => c.places) };
const LANGS = ["it", "en", "es", "fr", "de"];
const BASE = { days: "3", startDate: "", firstDay: "full", lastDay: "full", transport: "car", pace: "balanced", walking: "medium", interests: ["coast", "culture"], children: "none", returnTime: "mixed", foodMoods: ["typical"], budget: "medium", crowd: "some", season: "summer", seaType: "easy", experience: "none", alreadySeen: "" };
let failed = 0;
const fail = (m, v) => {
  if (failed++ < 15) console.error(`FAIL ${m}\n     ${JSON.stringify(v)}`);
};

// dati: ogni tappa ha una scheda vera, ogni foto esiste
for (const d of DAYS) for (const s of d.stops) {
  if (s.place && !data.places.some((p) => p.title.it === s.place)) fail(`scheda mancante: ${s.place}`, d.id);
  if (!s.place && !(s.title && s.desc && s.maps)) fail(`tappa senza testi in ${d.id}`, s);
}
for (const p of data.places) if (p.image && !p.image.startsWith("http") && !existsSync(`public/${p.image}`)) fail(`foto mancante ${p.image}`, p.title.it);

let seed = 7;
const rnd = (a) => a[(seed = (seed * 1103515245 + 12345) & 0x7fffffff) % a.length];
const some = (a) => a.filter(() => rnd([0, 0, 1]));
const INT = ["sea", "coast", "culture", "food", "nature", "shopping", "villages", "romantic"];
const N = 6000;
let light = 0, full = 0;
for (let k = 0; k < N; k++) {
  const v = {
    ...BASE, days: rnd(["1", "2", "3", "4", "5", "6", "7"]), startDate: rnd(["", "", "2027-07-05", "2027-01-11", "2027-04-20"]), firstDay: rnd(["full", "afternoon"]), lastDay: rnd(["full", "leave"]),
    transport: rnd(["car", "no-car", "mixed"]), pace: rnd(["relax", "balanced", "full"]), walking: rnd(["low", "medium", "high"]), interests: some(INT), children: rnd(["none", "small", "big"]),
    returnTime: rnd(["early", "late", "mixed"]), foodMoods: some(["typical", "pizza", "fish", "street", "dessert", "view"]), budget: rnd(["easy", "medium", "special"]), crowd: rnd(["yes", "some", "no"]),
    season: rnd(["summer", "spring", "winter", "rain"]), seaType: rnd(["easy", "beautiful", "lido", "walk"]), experience: rnd(["none", "boat", "trail", "museums", "local"]),
    alreadySeen: rnd(["", "", "abbiamo già visto Amalfi", "vorremmo vedere Pompei, evitiamo Positano"]),
  };
  let r;
  try { r = generate(v, rnd(LANGS), data); } catch (e) { fail(String(e), v); continue; }
  if (r.days.length !== Number(v.days)) fail("numero di giorni sbagliato", v);
  const m = v.startDate ? Number(v.startDate.slice(5, 7)) : 0;
  const season = m ? (m >= 6 && m <= 9 ? "summer" : m >= 4 && m <= 10 ? "spring" : "winter") : v.season === "rain" ? "spring" : v.season;
  const stops = [];
  const ids = [];
  r.days.forEach((d, i) => {
    const plan = DAYS.find((x) => x.id === d.id);
    if (plan) full++;
    else light++;
    if (plan) ids.push(d.id);
    let prev = 0;
    for (const x of d.items) {
      if (x.start < prev) fail(`orari sovrapposti il giorno ${i + 1} (${d.id}): ${x.title} ${clock(x.start)} < ${clock(prev)}`, v);
      prev = x.end;
      if (x.end > 1410) fail(`giornata che finisce alle ${clock(x.end)} (${d.id})`, v);
      if (/undefined|null|NaN/.test(JSON.stringify(x))) fail("testo mancante", x);
      if (x.kind === "stop" && plan && x.links.length) stops.push(x.title);
    }
    if (d.items[0].start < 450) fail(`partenza alle ${clock(d.items[0].start)}`, v);
    if (plan) {
      const lunch = d.items.find((x) => x.kind === "meal");
      if (lunch.start < 735 || lunch.start > 915) fail(`pranzo alle ${clock(lunch.start)} (${d.id})`, v);
      if (plan.seasons && !plan.seasons.includes(season)) fail(`${d.id} fuori stagione`, v);
      if (v.season === "rain" && !plan.rainOk) fail(`${d.id} con la pioggia`, v);
      if (v.transport === "no-car" && (plan.pub === null || d.mode === "car")) fail(`${d.id} senza auto`, v);
      if (v.children === "small" && plan.noSmallKids) fail(`${d.id} con bimbi piccoli`, v);
      if (v.walking !== "high" && plan.effort === 3) fail(`${d.id} per chi non cammina tanto`, v);
      if (d.travel > d.visit * 1.35) fail(`${d.id}: più viaggio che visita`, v);
      if (v.children === "small" && d.travel > 220) fail(`${d.id}: ${d.travel} min di viaggio con bimbi`, v);
      const max = { relax: 3, balanced: 4, full: 5 }[v.pace];
      if (d.items.filter((x) => x.kind === "stop" && x.links.length).length > max) fail(`troppe tappe (${d.id})`, v);
    }
    if (v.returnTime === "early" && d.items.some((x) => x.kind === "evening")) fail("fuori la sera ma volevano rientrare", v);
  });
  if (new Set(ids).size !== ids.length) fail("giornata ripetuta", v);
  if (new Set(stops).size !== stops.length) fail(`tappa ripetuta: ${stops}`, v);
  if (/Amalfi/.test(v.alreadySeen) && ids.includes("amalfi")) fail("Amalfi già vista", v);
  if (/evitiamo Positano/.test(v.alreadySeen) && ids.includes("positano")) fail("Positano da evitare", v);
}

// richieste scritte
for (const [q, avoid, want] of [
  ["Abbiamo già visto Amalfi, vorremmo evitare Positano", ["amalfi", "positano"], []],
  ["We have already seen Pompeii but we would love to visit Capri", ["pompei"], ["capri"]],
  ["vorremmo vedere Pompei e Ravello", [], ["pompei", "ravello"]],
  ["Wir möchten Paestum sehen, nicht Neapel", ["napoli"], ["paestum"]],
  ["ya hemos visto Nápoles, queremos Ravello", ["napoli"], ["ravello"]],
]) {
  const r = readNotes(q);
  if (!avoid.every((x) => r.avoid.includes(x)) || !want.every((x) => r.want.includes(x)) || want.some((x) => r.avoid.includes(x)) || avoid.some((x) => r.want.includes(x))) fail(`note "${q}"`, r);
}

// le richieste si vedono nel risultato
const has = (v, re, name) => {
  const r = generate({ ...BASE, ...v }, "it", data);
  if (!re.test(r.days.map((d) => d.id).join(" "))) fail(`${name}: ${r.days.map((d) => d.id)}`, v);
};
has({ interests: ["sea"], days: "2" }, /spiaggia|mare/, "mare d'estate");
has({ experience: "boat" }, /barca/, "barca");
has({ experience: "trail", walking: "high" }, /dei|ferriere|liberatore/, "sentiero");
has({ experience: "museums", interests: [] }, /pompei|paestum|ercolano|mann/, "musei");
has({ alreadySeen: "vorremmo vedere Pompei" }, /pompei/, "Pompei richiesta");
has({ children: "small", interests: [] }, /castello|pertosa|ranch|spiaggia|mare/, "bimbi");
if (!/stagione/.test(generate({ ...BASE, season: "winter", interests: ["culture"], experience: "boat" }, "it", data).notes.join())) fail("barca d'inverno non segnalata", {});

// "Cambia questa giornata": cambia solo quella
const a = generate({ ...BASE, days: "4" }, "it", data);
const b = generate({ ...BASE, days: "4" }, "it", data, { banned: [a.days[1].id], pinned: a.days.map((d, i) => (i === 1 ? null : d.id)) });
if (b.days[1].id === a.days[1].id || [0, 2, 3].some((i) => a.days[i].id !== b.days[i].id)) fail(`cambio giornata: ${a.days.map((d) => d.id)} -> ${b.days.map((d) => d.id)}`, {});

if (process.argv.includes("--v")) {
  for (const v of [{}, { transport: "no-car", days: "4", pace: "relax", interests: ["sea", "food"], firstDay: "afternoon", lastDay: "leave" }, { season: "rain", days: "3" }, { children: "small", days: "3", interests: ["nature"] }, { pace: "full", walking: "high", days: "5", interests: ["coast", "nature", "culture"], experience: "trail", returnTime: "late" }, { season: "winter", days: "4", interests: ["culture", "sea"], transport: "no-car", startDate: "2027-01-04" }]) {
    const r = generate({ ...BASE, ...v }, "it", data);
    console.log(`\n### ${r.summary}\n${r.notes.map((x) => `! ${x}`).join("\n")}`);
    for (const d of r.days) console.log(`- ${d.heading} ${d.title} [${d.why}] ${d.modeText}\n    ${d.items.map((x) => `${clock(x.start)} ${x.title}`).join(" | ")}`);
  }
}
console.log(`\n${N} itinerari provati (${full} gite, ${light} giornate leggere), ${failed} errori`);
if (failed) process.exit(1);
