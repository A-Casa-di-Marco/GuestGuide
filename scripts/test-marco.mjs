// Verifica le risposte certe di Marco (senza AI) su domande reali in 5 lingue.
// Uso: node scripts/test-marco.mjs   (--v per vedere tutte le risposte)
// `null` = la guida non lo sa: deve passare all'AI o a WhatsApp, non rispondere a caso.

import { existsSync, readFileSync } from "node:fs";
import { faq } from "../lib/kb/faq.mjs";
import { answer, detectLang, guideFallback, isThanks, norm } from "../lib/marco-answer.mjs";
import { SECTIONS, linkFor } from "../lib/marco-sections.mjs";
import { categories, mapsUrlFor } from "../lib/legacy/mangiare-data.generated.ts";
import { placeCategories } from "../lib/legacy/luoghi-data.generated.ts";
import { manualeCards } from "../lib/legacy/manuale-cards.generated.ts";
import { regoleCards } from "../lib/legacy/regole-cards.generated.ts";
import { html as trasporti } from "../lib/legacy/trasporti.generated.ts";

const LANGS = ["it", "en", "es", "fr", "de"];
const data = { categories, placeCategories, mapsUrl: mapsUrlFor };
const verbose = process.argv.includes("--v");
let failed = 0;
const fail = (msg) => {
  failed++;
  console.error(`FAIL ${msg}`);
};

const CASES = {
  it: [
    ["Qual è la password del wifi?", "wifi"], ["internet non funziona", "wifi"], ["Dov'è il phon?", "phon"], ["avete un asciugacapelli?", "phon"],
    ["Dove trovo il ferro da stiro?", "ferro-da-stiro"], ["L'acqua del rubinetto si può bere?", "acqua-potabile"], ["l'acqua è potabile?", "acqua-potabile"],
    ["Come funziona la lavatrice?", "lavatrice"], ["posso lavare i vestiti?", "lavatrice"], ["Che detersivo uso per la lavastoviglie?", "lavastoviglie"],
    ["Come si accende il condizionatore?", "clima-condizionatore"], ["telecomando del condizionatore", "clima-condizionatore"], ["Come accendo i termosifoni?", "clima-termostato"], ["abbiamo freddo", "clima-termostato"], ["Come si accendono le luci in giardino?", "luci"], ["telecomando delle luci", "luci"], ["come accendo la luce in veranda?", "luci"], ["le luci del giardino non funzionano", "guasti"], ["quando si accendono le luci d'artista?", "luci-artista"], ["dobbiamo spegnere le luci prima di partire?", "checkout-casa"], ["come funziona il termostato?", "clima-termostato"],
    ["Come si usa la moka?", "cucina-moka"], ["come si apre l'ombrellone", "ombrellone"], ["a cosa serve il doccino?", "doccino"], ["come funziona il piano cottura", "cucina"],
    ["Dove butto la spazzatura?", "rifiuti"], ["Dove sono le chiavi?", "self-keybox"], ["codice della keybox", "self-keybox"], ["arriviamo a mezzanotte, check in di notte?", "self-keybox"], ["Ho perso le chiavi", "chiavi-perse"],
    ["Dove lascio le chiavi quando parto?", "checkout-chiavi"], ["come si apre il cancello?", "chiavi-telecomando"], ["a cosa serve il tasto B del telecomando", "chiavi-telecomando"],
    ["A che ora è il check-out?", "checkout-orario"], ["Possiamo fare il check-out più tardi?", "late-checkout"], ["cosa dobbiamo fare prima di partire?", "checkout-casa"], ["Dove possiamo lasciare i bagagli?", "bagagli"],
    ["A che ora è il check-in?", "checkin-orario"], ["Possiamo arrivare prima delle 15?", "early-checkin"], ["quanto è la tassa di soggiorno", "tassa-soggiorno"], ["quando ci restituite la cauzione?", "cauzione"], ["Si può pagare con carta?", "pagamenti", "it", true], ["posso pagare con bancomat?", "pagamenti"], ["che documenti servono?", "documenti"],
    ["Potete venirci a prendere in stazione?", "navetta"], ["c'è una navetta dall'aeroporto?", "navetta"], ["Come arrivo dall'aeroporto di Napoli?", "aeroporto-napoli"], ["dall'aeroporto di Salerno come arrivo a casa?", "aeroporto-salerno"], ["Arriviamo in treno, come veniamo?", "stazione"], ["come arriviamo senza auto?", "stazione"], ["numero taxi", "taxi"],
    ["che autobus prendo per il centro?", "bus"], ["dove compro i biglietti del bus?", "bus"], ["Quanto costa il traghetto?", "costiera-come"], ["come si arriva a Positano?", "costiera-come"], ["qual è l'indirizzo?", "posizione-maps"],
    ["Dove si parcheggia?", "parcheggio"], ["dove parcheggio in centro a Salerno?", "parcheggio-citta"], ["Posso fumare in casa?", "fumo"], ["Possiamo portare il cane?", "animali"], ["possiamo fare una festa?", "feste-silenzio"], ["posso invitare degli amici?", "ospiti-extra"],
    ["la doccia è rotta", "guasti"], ["la tv non funziona", "guasti"], ["quali sono le regole della casa?", "regole"], ["Dove facciamo colazione?", "colazione"], ["Dove si compra il pane?", "spesa"], ["c'è un supermercato vicino?", "spesa"],
    ["C'è una farmacia aperta?", "farmacie"], ["dov'è l'ospedale?", "ospedale"], ["Dov'è la cassetta del pronto soccorso?", "cassetta-pronto-soccorso"], ["avete dei cerotti?", "cassetta-pronto-soccorso"], ["dov'è l'estintore?", "estintore"], ["emergenza chi chiamo?", "emergenze"],
    ["Dove posso mangiare una pizza?", "mangiare-pizza"], ["pizza vicino alla stazione", "mangiare-pizza"], ["un buon ristorante di pesce?", "mangiare-ristoranti"], ["dove prendo un gelato?", "mangiare-gelato"], ["dove facciamo aperitivo?", "mangiare-vino"], ["sushi?", "mangiare-mondo"],
    ["Cosa possiamo visitare?", "luoghi-salerno-provincia"], ["quali spiagge consigliate?", "luoghi-spiagge"], ["cosa fare se piove?", "luoghi-famiglia"], ["cosa fare con i bambini?", "luoghi-famiglia"], ["cosa vedere a Napoli?", "luoghi-napoli"], ["cosa vedere in costiera amalfitana", "luoghi-costiera"], ["ci sono eventi?", "luoghi-eventi"], ["quando ci sono le luci d'artista?", "luci-artista"],
    ["parlami del castello di arechi", "nome-castello-di-arechi"], ["come arrivo a Pompei?", "nome-scavi-di-pompei"], ["com'è Casa Ragùsa?", "nome-casa-ragusa"], ["Ercolano vale la pena?", "nome-scavi-di-ercolano"], ["ci fai un itinerario di 3 giorni?", "itinerario"],
    ["qual è il CIN?", "cin"], ["come vi contatto?", "contatti"], ["chi è Marco?", "identita"], ["dove lascio una recensione?", "recensione"],
    ["c'è la piscina?", null], ["avete un seggiolone?", "bambini"], ["Avete un seggiolone per la bambina?", "bambini"], ["c'è una culla per bambini?", "bambini"], ["avete posate per bambini?", "bambini"], ["avete un passeggino?", null], ["cosa fare con i bambini?", "luoghi-famiglia"], ["ristoranti senza glutine?", "senza-glutine"], ["c'è netflix?", "tv-netflix"], ["come funziona la tv?", "tv-netflix"], ["Che cosa ci consigliate per una serata romantica?", "serata-romantica"],
  ],
  en: [
    ["What's the wifi password?", "wifi"], ["Where is the hair dryer?", "phon"], ["do you have an iron?", "ferro-da-stiro"], ["Can we drink the tap water?", "acqua-potabile"], ["How does the washing machine work?", "lavatrice"], ["how do I use the dishwasher", "lavastoviglie"],
    ["How do I turn on the AC?", "clima-condizionatore"], ["air conditioning remote", "clima-condizionatore"], ["how do I turn on the heating?", "clima-termostato"], ["How do I turn on the garden lights?", "luci"], ["light remote control", "luci"], ["the garden lights don't work", "guasti"], ["How do I make coffee?", "cucina-moka"], ["where do I throw the trash?", "rifiuti"],
    ["Where do I find the keys?", "self-keybox"], ["what is the key box code", "self-keybox"], ["I lost the keys", "chiavi-perse"], ["where do we leave the keys?", "checkout-chiavi"], ["how do I open the gate?", "chiavi-telecomando"],
    ["What time is check-out?", "checkout-orario"], ["Can we have a late check-out?", "late-checkout"], ["can we leave our luggage?", "bagagli"], ["What time is check-in?", "checkin-orario"], ["can we check in earlier?", "early-checkin"], ["how much is the tourist tax?", "tassa-soggiorno"], ["when do we get the deposit back?", "cauzione"], ["can I pay by credit card?", "pagamenti"],
    ["Can you pick us up from the airport?", "navetta"], ["how do we get there from Naples airport?", "aeroporto-napoli"], ["is there a bus from Salerno airport?", "aeroporto-salerno"], ["how do we arrive without a car?", "stazione"], ["can I get a taxi", "taxi"], ["how do I get to the city centre?", "bus"], ["ferry to Amalfi", "costiera-come"], ["what is the address?", "posizione-maps"], ["how do we get to the house?", "posizione-maps"],
    ["Where can I park?", "parcheggio"], ["Can I smoke inside?", "fumo"], ["are dogs allowed?", "animali"], ["the shower is broken", "guasti"], ["there is no hot water", "guasti"], ["where is breakfast?", "colazione"], ["is there a supermarket nearby?", "spesa"], ["where is the first aid kit?", "cassetta-pronto-soccorso"], ["where is the fire extinguisher?", "estintore"], ["is there a smoke detector?", "estintore"], ["we need a doctor", "ospedale"], ["pharmacy", "farmacie"],
    ["Where can we eat pizza?", "mangiare-pizza"], ["best seafood restaurant", "mangiare-ristoranti"], ["where can we have dinner?", "mangiare-ristoranti"], ["what can we do with kids?", "luoghi-famiglia"], ["what to do when it rains", "luoghi-famiglia"], ["which beach is best?", "luoghi-spiagge"], ["things to do in Salerno", "luoghi-salerno-provincia"], ["tell me about Pompeii", "nome-scavi-di-pompei"],
    ["is there a swimming pool?", null], ["do you have a high chair?", "bambini"], ["is there a cot for kids?", "bambini"], ["gluten free restaurants?", "senza-glutine"], ["is there Netflix?", "tv-netflix"], ["romantic dinner ideas?", "serata-romantica"], ["vegan restaurants?", null],
  ],
  es: [
    ["¿Cuál es la contraseña del wifi?", "wifi"], ["¿Dónde está el secador de pelo?", "phon"], ["¿Se puede beber el agua del grifo?", "acqua-potabile"], ["¿Cómo funciona la lavadora?", "lavatrice"], ["¿Cómo enciendo el aire acondicionado?", "clima-condizionatore"], ["¿Cómo enciendo la calefacción?", "clima-termostato"], ["¿Cómo se encienden las luces del jardín?", "luci"], ["¿Dónde tiro la basura?", "rifiuti"], ["¿Dónde recojo las llaves?", "self-keybox"],
    ["¿A qué hora es el check-out?", "checkout-orario"], ["¿Dónde puedo dejar las maletas?", "bagagli"], ["¿Podéis recogernos en el aeropuerto?", "navetta"], ["¿Cómo llego sin coche?", "stazione"], ["¿Dónde puedo aparcar?", "parcheggio"], ["¿Se admiten perros?", "animali"], ["la ducha no funciona", "guasti"], ["¿Dónde está el desayuno?", "colazione"], ["¿Dónde puedo comer?", "mangiare-ristoranti"], ["¿Qué hacer con niños?", "luoghi-famiglia"], ["¿Qué playas recomendáis?", "luoghi-spiagge"], ["¿Dónde está el botiquín?", "cassetta-pronto-soccorso"], ["¿Hay piscina?", null],
  ],
  fr: [
    ["Quel est le mot de passe du wifi ?", "wifi"], ["Où est le sèche-cheveux ?", "phon"], ["L'eau du robinet est-elle potable ?", "acqua-potabile"], ["Comment marche le lave-linge ?", "lavatrice"], ["comment allumer le chauffage ?", "clima-termostato"], ["Comment allumer les lumières du jardin ?", "luci"], ["Où jeter les poubelles ?", "rifiuti"], ["Où récupérer les clés ?", "self-keybox"], ["À quelle heure est le check-out ?", "checkout-orario"], ["Où laisser les bagages ?", "bagagli"],
    ["Pouvez-vous venir nous chercher ?", "navetta"], ["Comment arriver sans voiture ?", "stazione"], ["Où puis-je garer la voiture ?", "parcheggio"], ["la douche ne marche pas", "guasti"], ["Où est la plage ?", "luoghi-spiagge"], ["où manger ce soir ?", "mangiare-ristoranti"], ["Que faire quand il pleut ?", "luoghi-famiglia"], ["où est l'extincteur ?", "estintore"], ["Y a-t-il une piscine ?", null],
  ],
  de: [
    ["Wie lautet das WLAN-Passwort?", "wifi"], ["Wo ist der Föhn?", "phon"], ["Kann man das Leitungswasser trinken?", "acqua-potabile"], ["Wie funktioniert die Waschmaschine?", "lavatrice"], ["Wie schalte ich die Heizung ein?", "clima-termostato"], ["Wie schalte ich das Licht im Garten ein?", "luci"], ["Wo ist der Müll?", "rifiuti"], ["Wo finde ich den Schlüssel?", "self-keybox"], ["Wann ist Check-out?", "checkout-orario"], ["Wo können wir das Gepäck lassen?", "bagagli"],
    ["Könnt ihr uns abholen?", "navetta"], ["Wie kommen wir ohne Auto an?", "stazione"], ["Wo kann ich parken?", "parcheggio"], ["Die Dusche ist kaputt", "guasti"], ["Wo kann ich essen?", "mangiare-ristoranti"], ["Was kann man bei Regen machen?", "luoghi-famiglia"], ["Wo gibt es Frühstück?", "colazione"], ["Sind Hunde erlaubt?", "animali"], ["Wo ist das Bügeleisen?", "ferro-da-stiro"], ["Gibt es einen Pool?", null],
  ],
};

let total = 0;
for (const lang of LANGS) {
  for (const [q, expected, , alt] of CASES[lang]) {
    total++;
    const a = answer(q, lang, data);
    const got = a ? a.ids.join("+") : null;
    if (verbose) console.log(`[${lang}] ${q} -> ${got}${a ? ` | ${a.links.map((l) => l.label).join(" · ")}` : ""}`);
    if (alt && got === null) continue;
    if (got !== expected) fail(`[${lang}] "${q}" -> ${got} (atteso: ${expected})`);
    if (a && !a.links.length && got !== "identita") fail(`[${lang}] "${q}" senza pulsanti`);
    if (a && a.links.some((l) => l.kind === "section" && !l.href.includes(`lang=${lang}`))) fail(`[${lang}] "${q}" link nella lingua sbagliata`);
  }
}

// Domande multiple: una risposta per ciascuna.
for (const [q, ids] of [
  ["Password del wifi e orario del check-out?", ["wifi", "checkout-orario"]],
  ["Where is the iron? And the hair dryer?", ["ferro-da-stiro", "phon"]],
]) {
  total++;
  const got = answer(q, "it", data)?.ids || [];
  if (ids.some((id) => !got.includes(id))) fail(`multipla "${q}" -> ${got}`);
}

// Lingua della domanda diversa da quella dell'interfaccia.
for (const [q, ui, want] of [
  ["Where is the hair dryer?", "it", "en"], ["Dov'è il phon?", "it", "it"], ["Wo ist der Föhn?", "it", "de"], ["wifi", "fr", "fr"], ["¿Dónde está el secador?", "it", "es"], ["Où est la plage ?", "en", "fr"], ["phon?", "it", "it"],
]) {
  total++;
  if (detectLang(q, ui) !== want) fail(`lingua "${q}" -> ${detectLang(q, ui)} (atteso ${want})`);
}

// Ogni voce ha i 5 testi e pulsanti validi; ogni ancora esiste davvero nella pagina.
for (const e of faq) {
  for (const l of LANGS) if (!e[l]) fail(`faq ${e.id}: manca ${l}`);
  for (const k of e.links) linkFor(k, "it");
}
if (new Set(faq.map((e) => e.id)).size !== faq.length) fail("faq: id duplicati");
const anchors = {
  "/permanenza/manuale": new Set(manualeCards.map((c) => c.id)),
  "/permanenza/regole": new Set(regoleCards.map((c) => c.id)),
  "/permanenza/luoghi": new Set(placeCategories.map((c) => c.id)),
  "/permanenza/trasporti": new Set([...trasporti.it.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])),
  "/check-in": new Set(["self", "presenza"]),
  "/check-out": new Set(["ultimo-giorno"]),
};
for (const [key, s] of Object.entries(SECTIONS)) {
  if (s.hash && !anchors[s.path]?.has(s.hash)) fail(`sezione ${key}: ancora #${s.hash} inesistente in ${s.path}`);
  if (s.query && !categories[s.query.replace("cat=", "")]) fail(`sezione ${key}: ${s.query} inesistente`);
}
for (const c of placeCategories) for (const p of c.places) if (p.image && !p.image.startsWith("http") && !existsSync(`public/${p.image}`)) fail(`luoghi: manca ${p.image}`);

for (const [q, want] of [["grazie mille", true], ["ok thanks!", true], ["grazie, dov'è il phon?", false]]) {
  total++;
  if (isThanks(q) !== want) fail(`ringraziamento "${q}"`);
}

// Rete di sicurezza: non deve proporre brani a caso.
const kb = JSON.parse(readFileSync("lib/kb/guide-kb.json", "utf8")).entries;
for (const q of ["c'è la piscina?", "avete un passeggino?", "is there a swimming pool?", "Gibt es einen Pool?", "do you have vegan restaurants?"]) {
  const f = guideFallback(kb, q, detectLang(q, "it"));
  if (f) fail(`ricerca "${norm(q)}" -> ${f.reply.slice(0, 80)}`);
}

console.log(`${total} domande, ${faq.length} risposte certe, ${failed} errori`);
if (failed) process.exit(1);
