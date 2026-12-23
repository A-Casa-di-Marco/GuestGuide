// Motore di risposta di Marco SENZA intelligenza artificiale: domande frequenti,
// ristoranti e luoghi della guida. Risponde all'istante e non può inventare nulla.
// Nessuna dipendenza da Next/Cloudflare: testabile con node scripts/test-marco.mjs.

import { faq } from "./kb/faq.mjs";
import { linkFor, sectionForEntry } from "./marco-sections.mjs";
import { retrieveFrom, tokenize } from "./marco-retrieval-core.mjs";

/** Minuscole, senza accenti né punteggiatura ("Wi-Fi?" -> "wi fi", "Föhn" -> "fohn"). */
export function norm(s) {
  return String(s)
    .toLowerCase()
    .replace(/ß/g, "ss")
    .replace(/œ/g, "oe")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// ------------------------------------------------------------------ lingua

const MARKERS = {
  it: "il lo gli della del dove come quando posso possiamo sono ci che cosa per una un di e nel nella vorrei quanto quale si avete",
  en: "the is are where how when can we do does what i you there to of in my our any have which want would",
  es: "el los las donde como cuando puedo podemos hay que para una un de en es esta cual cuanto tenemos quiero teneis",
  fr: "le les des ou est comment quand puis pouvons nous y a que pour une un de dans quel quelle avez vous peut on je",
  de: "der die das wo wie wann ist sind kann konnen wir ich gibt es ein eine zu im den was habt ihr mochte",
};
const MARKER_SETS = Object.fromEntries(Object.entries(MARKERS).map(([l, w]) => [l, new Set(w.split(" "))]));

/** Lingua della domanda se è chiara, altrimenti quella dell'interfaccia. */
export function detectLang(message, uiLang) {
  const words = norm(message).split(" ");
  let best = uiLang;
  let bestScore = words.filter((w) => MARKER_SETS[uiLang].has(w)).length;
  for (const l of Object.keys(MARKER_SETS)) {
    const n = words.filter((w) => MARKER_SETS[l].has(w)).length;
    if (n >= 2 && n > bestScore) {
      best = l;
      bestScore = n;
    }
  }
  return best;
}

// ------------------------------------------------------------------ ristoranti

const FOOD_RULES = [
  ["pizza", /pizz/],
  ["gelato", /gelat|\bdolc[ei]\b|pasticc|ice cream|dessert|pastry|helado|postre|\bglaces?\b|patisserie|\beis\b|eisdiele|kuchen/],
  ["mondo", /sushi|ramen|giappones|japan|messican|mexic|mexik|\bgreek?\b|cucina (greca|del mondo)|asiatic|asian/],
  ["panini", /panin|sandwich|kebab|bocadillo|street food/],
  ["vino", /aperitiv|\bvin[oi]\b|\bwine|cocktail|\bbirr|\bbeer|\bdrinks?\b|cerveza|\bcopas\b|apero|\bbiere|\bwein|\bbier\b|\bbar\b/],
  ["ristoranti", /ristorant|trattori|osteri|\bmangia|\bcen(a|are)\b|\bpranz|\bpesce\b|restaurant|\beat\b|eating|dinner|lunch|seafood|\bcomer\b|\bcenar?\b|almorzar|marisco|\bmanger\b|\bdiner\b|dejeuner|\bessen\b|abendessen|mittagessen/],
];
const FOOD_NOT = /colazion|breakfast|desayun|petit dejeuner|fruhstuck|brignan|glutin|gluten|celiac|zoliak|vegan|vegetar|allerg|consegn|domicilio|deliver|lieferung|livraison/;

const FOOD_INTRO = {
  it: "Ecco i nostri consigli:", en: "Here are our tips:", es: "Estos son nuestros consejos:", fr: "Voici nos conseils :", de: "Hier sind unsere Tipps:",
};
const FOOD_OUTRO = {
  it: "Nella pagina trovate foto, mappe e altri locali.", en: "The page has photos, maps and more places.", es: "En la página hay fotos, mapas y más locales.",
  fr: "La page contient photos, cartes et d’autres adresses.", de: "Auf der Seite gibt es Fotos, Karten und weitere Lokale.",
};
const WALK = { it: "a piedi", en: "walking distance", es: "a pie", fr: "à pied", de: "zu Fuß" };

function foodAnswer(q, lang, data) {
  if (FOOD_NOT.test(q)) return null;
  const rule = FOOD_RULES.find(([, re]) => re.test(q));
  if (!rule || !data.categories[rule[0]]) return null;
  const top = [...data.categories[rule[0]].restaurants]
    .sort((a, b) => Number(!!b.recommended) - Number(!!a.recommended) || Number(!!b.walkable) - Number(!!a.walkable))
    .slice(0, 4);
  const rows = top.map((r) => {
    const extra = [r.price, r.walkable ? WALK[lang] : ""].filter(Boolean).join(", ");
    return `• ${r.name[lang]}${extra ? ` (${extra})` : ""}`;
  });
  return { id: `mangiare-${rule[0]}`, text: `${FOOD_INTRO[lang]}\n${rows.join("\n")}\n${FOOD_OUTRO[lang]}`, links: [`mangiare-${rule[0]}`] };
}

// ------------------------------------------------------------------ luoghi

const PLACE_RULES = [
  ["spiagge", /spiagg|\bmare\b|\blid[oi]\b|beach|seaside|swim|playa|plage|strand\b|strande/],
  ["famiglia", /piogg|piove|bambin|\bfigli|rain|\bkids?\b|child|famil|llueve|lluvia|\bninos?\b|pluie|pleut|enfant|regen|regnet|kinder/],
  ["eventi", /\bevent|sagr[ae]|festival|concert|teatro|theat|spettacol|evenement|veranstaltung/],
  ["costiera", /costiera|amalfi coast|costa amalfitana|cote amalfitaine|amalfikuste/],
  ["napoli", /\bnapoli\b|\bnaples\b|\bnapoles\b|\bneapel\b/],
  ["campania", /campani|siti archeologic|archaeolog/],
  ["salerno-provincia", /visit|vedere|cosa (fare|si fa)|luogh|\bgit[ae]\b|escursion|things to do|what to do|sightsee|places to (see|go)|attraction|que (ver|hacer)|lugares|que (voir|faire)|lieux|sehenswurd|was (kann man|konnen wir) (machen|sehen|unternehmen)|ausflug|unternehmen/],
];
const PLACE_OUTRO = {
  it: "Nella pagina trovate foto, descrizioni e mappe.", en: "The page has photos, descriptions and maps.", es: "En la página hay fotos, descripciones y mapas.",
  fr: "La page contient photos, descriptions et cartes.", de: "Auf der Seite gibt es Fotos, Beschreibungen und Karten.",
};
const OPEN_MAPS = { it: "Apri su Maps", en: "Open in Maps", es: "Abrir en Maps", fr: "Ouvrir dans Maps", de: "In Maps öffnen" };

// Piscina, passeggino...: domande sulla casa, non sulle gite.
const PLACE_NOT = /piscin|swimming pool|\bpool\b|schwimmbad|seggiolon|\bculla\b|lettino|passeggin|fasciatoi|high ?chair|\bcot\b|\bcrib\b|stroller|\btrona\b|\bcuna\b|chaise haute|lit bebe|poussette|hochstuhl|kinderbett|babybett|kinderwagen/;

function placesAnswer(q, lang, data) {
  if (PLACE_NOT.test(q)) return null;
  const rule = PLACE_RULES.find(([, re]) => re.test(q));
  const cat = rule && data.placeCategories.find((c) => c.id === rule[0]);
  if (!cat) return null;
  // Via Brignano è la via di casa: non è la prima cosa da consigliare.
  const list = cat.places.filter((p) => !/brignano/i.test(p.title.it)).slice(0, 5);
  const rows = list.map((p) => `• ${p.title[lang]}`);
  const links = [`luoghi-${cat.id}`];
  if (cat.id !== "spiagge") links.push("itinerario");
  return { id: `luoghi-${cat.id}`, text: `${cat.intro[lang]}\n${rows.join("\n")}\n${PLACE_OUTRO[lang]}`, links };
}

// Parole troppo generiche per riconoscere un posto dal nome.
const GENERIC = new Set(
  `salerno salerne napoli naples napoles neapel campania casa house via piazza plaza place platz villa museo museum musee castello castle castillo chateau
  schloss burg parco park parque parc duomo cathedral lungomare teatro theater theatre teatr spiaggia spiagge beach beaches playa playas plage plages strand strande
  lido free libere gratis marina bar cafe caffe gelateria pasticceria pizzeria pizza pizzerie ristorante restaurant osteria sushi cocktail cocktails panini kebab
  archeologico archeological archaeological arqueologico archeologique archaologischer archaologisches provinciale provincial nazionale national nacional
  della dello delle degli dell from with near coast costa costiera amalfitana festival film events monte mount walk passeggiata paseo promenade spaziergang wanderung
  scavi ruins ruinas ruines ruinen ausgrabungen grotte caves cuevas grottes hohlen reggia royal palace palacio palais konigspalast centro center city
  sentiero path sendero sentier historic storico storica antica antico laboratorio cucina food fritti teglia giapponese vino buon enfants bambini
  kids children rain pioggia giorno garden jardin garten giardino chiesa church iglesia eglise kirche ruderi saint sant santa santo torre tower beach club gods dioses dieux gotter
  piccolo little small stadt stazione station estacion gare bahnhof porto port hafen puerto`.split(/\s+/),
);

let nameIndex = null;
let nameIndexFor = null;
function namesOf(data) {
  if (nameIndex && nameIndexFor === data) return nameIndex;
  const out = [];
  const push = (names, item) => {
    const tokenSets = Object.values(names).map((n) => [...new Set(norm(n).split(" ").filter((t) => t.length >= 4 && !GENERIC.has(t)))]);
    out.push({ ...item, full: Object.values(names).map(norm), tokenSets: tokenSets.filter((t) => t.length) });
  };
  for (const c of data.placeCategories) {
    for (const p of c.places) {
      if (/brignano/i.test(p.title.it)) continue;
      push(p.title, { section: `luoghi-${c.id}`, name: p.title, desc: p.desc, maps: data.mapsUrl(p), beach: c.id === "spiagge" });
    }
  }
  for (const [key, c] of Object.entries(data.categories)) {
    for (const r of c.restaurants) {
      if (/brignan/i.test(r.name.it)) continue;
      push(r.name, { section: `mangiare-${key}`, name: r.name, desc: r.desc, maps: data.mapsUrl(r), beach: false });
    }
  }
  nameIndex = out;
  nameIndexFor = data;
  return out;
}

/** Riconosce un posto o un locale citato per nome ("com'è il Castello di Arechi?"). */
function namedAnswer(q, lang, data) {
  const words = new Set(q.split(" "));
  const wantsBeach = PLACE_RULES[0][1].test(q);
  let best = null;
  for (const item of namesOf(data)) {
    let score = 0;
    for (const f of item.full) if (f.length >= 5 && ` ${q} `.includes(` ${f} `)) score = Math.max(score, 10);
    for (const set of item.tokenSets) {
      const n = set.filter((t) => words.has(t)).length;
      if (n / set.length >= 0.5) score = Math.max(score, n);
    }
    if (!score) continue;
    if (item.beach) score += wantsBeach ? 0.5 : -0.5;
    if (!best || score > best.score) best = { item, score };
  }
  if (!best) return null;
  const { item } = best;
  return {
    id: `nome-${norm(item.name.it).replace(/ /g, "-")}`,
    text: `${item.name[lang]}: ${item.desc[lang]}`,
    links: [item.section],
    direct: [{ kind: "external", label: OPEN_MAPS[lang], href: item.maps }],
  };
}

// ------------------------------------------------------------------ risposta

// Voci generiche che cedono il passo se la domanda cita un posto per nome.
const YIELDS_TO_NAME = new Set(["posizione-maps", "bus", "stazione", "parcheggio-citta"]);

function matchFaq(q) {
  return faq.find((e) => e.m.some((re) => re.test(q)) && !(e.not && e.not.test(q))) || null;
}

function answerOne(q, lang, data) {
  if (!q) return null;
  const hit = matchFaq(q);
  // "pizza vicino alla stazione": conta la pizza, non la stazione.
  const food = !hit || YIELDS_TO_NAME.has(hit.id) || hit.id === "spesa" ? foodAnswer(q, lang, data) : null;
  if (!hit || YIELDS_TO_NAME.has(hit.id)) {
    const named = namedAnswer(q, lang, data);
    if (named && !(hit && hit.id === "parcheggio-citta")) return named;
  }
  if (food) return food;
  if (hit) return { id: hit.id, text: hit[lang], links: hit.links };
  return placesAnswer(q, lang, data);
}

/**
 * Risposta certa, o null se la domanda va passata all'AI.
 * Le domande multiple ("password wifi e orario del check-out?") ricevono tutte le risposte.
 */
export function answer(message, lang, data) {
  const clauses = String(message)
    .split(/[?!;.,\n]+|\s(?:e|ed|and|y|et|und|oltre a|also|anche)\s/i)
    .map(norm)
    .filter((c) => c.length >= 3);
  const found = [];
  for (const c of clauses.slice(0, 6)) {
    const a = answerOne(c, lang, data);
    if (a && !found.some((f) => f.id === a.id)) found.push(a);
  }
  const parts = found.length >= 2 ? found.slice(0, 3) : [answerOne(norm(message), lang, data) || found[0]].filter(Boolean);
  if (!parts.length) return null;

  const links = [];
  const push = (l) => {
    if (links.length < 4 && !links.some((x) => x.href.split("?text=")[0] === l.href.split("?text=")[0])) links.push(l);
  };
  // Prima il pulsante principale di ogni risposta, poi gli altri.
  for (const p of parts) if (p.links[0]) push(linkFor(p.links[0], lang, message));
  for (const p of parts) (p.direct || []).forEach(push);
  for (const p of parts) p.links.slice(1).forEach((k) => push(linkFor(k, lang, message)));
  return { ids: parts.map((p) => p.id), reply: parts.map((p) => p.text).join("\n\n"), links };
}

/** "Grazie mille!", "ok thanks": un ringraziamento, non una domanda. */
export function isThanks(message) {
  const q = norm(message);
  return !message.includes("?") && q.split(" ").length <= 5 && /\b(grazie|thanks?|thx|gracias|merci|danke)\b/.test(q);
}

/** Pulsanti per una risposta dell'AI, dedotti dai brani della guida usati. */
export function linksFromChunks(chunks, lang) {
  const keys = [];
  const top = chunks[0]?.score || 0;
  for (const c of chunks) {
    if (c.score < top * 0.7) break;
    const entry = faq.find((e) => e.id === c.id);
    const key = entry ? entry.links[0] : sectionForEntry(c.id);
    if (key && key !== "whatsapp" && !keys.includes(key)) keys.push(key);
    if (keys.length >= 2) break;
  }
  return keys.map((k) => linkFor(k, lang));
}

const FROM_GUIDE = {
  it: "Ecco cosa dice la guida:", en: "Here is what the guide says:", es: "Esto es lo que dice la guía:", fr: "Voici ce que dit le guide :", de: "Das steht im Guide:",
};

/** Rete di sicurezza quando l'AI non risponde: il brano più pertinente, solo se lo è davvero. */
export function guideFallback(entries, message, lang) {
  // Una parola mai citata nella guida ("glutine") è il cuore della domanda: meglio WhatsApp.
  if (tokenize(message).some((t) => t.length >= 5 && !retrieveFrom(entries, t, lang, 1).some((c) => c.score >= 1))) return null;
  if (PLACE_NOT.test(norm(message))) return null;
  const chunks = retrieveFrom(entries, message, lang);
  const best = chunks[0];
  if (!best || best.score < 2 || best.coverage < 0.6) return null;
  return { reply: `${FROM_GUIDE[lang]}\n${best.text}`, links: linksFromChunks([best], lang) };
}
