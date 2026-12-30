// Sezioni della guida a cui Marco può rimandare con un pulsante.
// Usato dal motore di risposta, dall'API e dai test (nessuna dipendenza).

const M = "/permanenza/manuale";
const L = "/permanenza/luoghi";
const F = "/permanenza/mangiare";

const s = (path, hash, it, en, es, fr, de, query = "") => ({ path, hash, query, label: { it, en, es, fr, de } });

export const SECTIONS = {
  manuale: s(M, "", "Manuale della casa", "House manual", "Manual de la casa", "Manuel de la maison", "Haushandbuch"),
  chiavi: s(M, "manual-0", "Chiavi e telecomando", "Keys and remote", "Llaves y mando", "Clés et télécommande", "Schlüssel und Fernbedienung"),
  wifi: s(M, "wifi", "Wi-Fi", "Wi-Fi", "Wi-Fi", "Wi-Fi", "WLAN"),
  dotazioni: s(M, "dotazioni", "Dove trovo…", "Where to find…", "Dónde está…", "Où trouver…", "Wo finde ich…"),
  rifiuti: s(M, "rifiuti", "Raccolta differenziata", "Waste sorting", "Recogida selectiva", "Tri des déchets", "Mülltrennung"),
  clima: s(M, "clima", "Clima e riscaldamento", "Heating and air conditioning", "Clima y calefacción", "Climatisation et chauffage", "Klima und Heizung"),
  luci: s(M, "luci", "Luci in giardino e veranda", "Garden and veranda lights", "Luces del jardín y la veranda", "Lumières du jardin et de la véranda", "Licht in Garten und Veranda"),
  ombrellone: s(M, "manual-4", "Ombrellone", "Garden umbrella", "Sombrilla", "Parasol", "Sonnenschirm"),
  moka: s(M, "moka", "Moka", "Moka pot", "Cafetera moka", "Cafetière moka", "Moka-Kanne"),
  cucina: s(M, "manual-6", "Cucina", "Kitchen", "Cocina", "Cuisine", "Küche"),
  lavatrice: s(M, "manual-7", "Lavatrice", "Washing machine", "Lavadora", "Lave-linge", "Waschmaschine"),
  doccino: s(M, "manual-8", "Doccino del bagno", "Bathroom hand shower", "Ducha de mano", "Douchette", "Handbrause"),
  lavastoviglie: s(M, "manual-9", "Lavastoviglie", "Dishwasher", "Lavavajillas", "Lave-vaisselle", "Geschirrspüler"),
  regole: s("/permanenza/regole", "", "Regole della casa", "House rules", "Reglas de la casa", "Règles de la maison", "Hausregeln"),
  "regole-arrivo": s("/permanenza/regole", "rules-arrival", "Regole: arrivo e partenza", "Rules: arrival and departure", "Reglas: llegada y salida", "Règles : arrivée et départ", "Regeln: An- und Abreise"),
  "regole-ospiti": s("/permanenza/regole", "rules-people", "Regole: ospiti e silenzio", "Rules: guests and quiet hours", "Reglas: huéspedes y silencio", "Règles : voyageurs et silence", "Regeln: Gäste und Ruhezeiten"),
  "regole-cura": s("/permanenza/regole", "rules-care", "Regole: cura della casa", "Rules: caring for the house", "Reglas: cuidado de la casa", "Règles : soin de la maison", "Regeln: Pflege des Hauses"),
  checkin: s("/check-in", "", "Check-in", "Check-in", "Check-in", "Check-in", "Check-in"),
  self: s("/check-in", "self", "Self check-in passo passo", "Self check-in step by step", "Self check-in paso a paso", "Self check-in étape par étape", "Self-Check-in Schritt für Schritt"),
  presenza: s("/check-in", "presenza", "Check-in in presenza", "In-person check-in", "Check-in en persona", "Check-in en personne", "Persönlicher Check-in"),
  checkout: s("/check-out", "", "Check-out e checklist", "Check-out and checklist", "Check-out y checklist", "Check-out et checklist", "Check-out und Checkliste"),
  "ultimo-giorno": s("/check-out", "ultimo-giorno", "Ultimo giorno", "Last day", "Último día", "Dernier jour", "Letzter Tag"),
  trasporti: s("/permanenza/trasporti", "", "Trasporti", "Transport", "Transporte", "Transports", "Verkehrsmittel"),
  arrivo: s("/permanenza/trasporti", "arrivo", "Arrivare senza auto", "Arriving without a car", "Llegar sin coche", "Arriver sans voiture", "Anreise ohne Auto"),
  parcheggio: s("/permanenza/parcheggio", "", "Parcheggi", "Parking", "Aparcamiento", "Parkings", "Parken"),
  spesa: s("/permanenza/spesa", "", "Dove fare la spesa", "Groceries", "Compras", "Courses", "Einkaufen"),
  colazione: s("/permanenza/colazione", "", "Colazione", "Breakfast", "Desayuno", "Petit-déjeuner", "Frühstück"),
  farmacie: s("/permanenza/farmacie-emergenze", "", "Farmacie ed emergenze", "Pharmacies and emergencies", "Farmacias y emergencias", "Pharmacies et urgences", "Apotheken und Notfälle"),
  itinerario: s("/permanenza/itinerario", "", "Crea il tuo itinerario", "Create your itinerary", "Crea tu itinerario", "Créer votre itinéraire", "Reiseplan erstellen"),
  luoghi: s(L, "", "Luoghi da visitare", "Places to visit", "Lugares para visitar", "Lieux à visiter", "Sehenswürdigkeiten"),
  "luoghi-salerno-provincia": s(L, "salerno-provincia", "Salerno e provincia", "Salerno and surroundings", "Salerno y provincia", "Salerne et sa province", "Salerno und Umgebung"),
  "luoghi-spiagge": s(L, "spiagge", "Spiagge", "Beaches", "Playas", "Plages", "Strände"),
  "luoghi-costiera": s(L, "costiera", "Costiera Amalfitana", "Amalfi Coast", "Costa Amalfitana", "Côte amalfitaine", "Amalfiküste"),
  "luoghi-napoli": s(L, "napoli", "Napoli", "Naples", "Nápoles", "Naples", "Neapel"),
  "luoghi-campania": s(L, "campania", "Campania", "Campania", "Campania", "Campanie", "Kampanien"),
  "luoghi-famiglia": s(L, "famiglia", "Bambini e pioggia", "Kids and rainy days", "Niños y lluvia", "Enfants et pluie", "Kinder und Regentage"),
  "luoghi-eventi": s(L, "eventi", "Eventi", "Events", "Eventos", "Événements", "Veranstaltungen"),
  mangiare: s(F, "", "Dove mangiare", "Where to eat", "Dónde comer", "Où manger", "Wo essen"),
  "mangiare-pizza": s(F, "", "Pizzerie", "Pizzerias", "Pizzerías", "Pizzerias", "Pizzerien", "cat=pizza"),
  "mangiare-ristoranti": s(F, "", "Ristoranti", "Restaurants", "Restaurantes", "Restaurants", "Restaurants", "cat=ristoranti"),
  "mangiare-gelato": s(F, "", "Gelato e dolci", "Gelato and desserts", "Helado y dulces", "Glaces et desserts", "Eis und Süßes", "cat=gelato"),
  "mangiare-vino": s(F, "", "Bar e aperitivo", "Bars and aperitivo", "Bares y aperitivo", "Bars et apéritif", "Bars und Aperitif", "cat=vino"),
  "mangiare-panini": s(F, "", "Panini e sfizi", "Sandwiches and bites", "Bocadillos", "Sandwichs", "Panini und Snacks", "cat=panini"),
  "mangiare-mondo": s(F, "", "Cucina del mondo", "World cuisine", "Cocina del mundo", "Cuisine du monde", "Internationale Küche", "cat=mondo"),
};

const WHATSAPP_LABEL = {
  it: "Scrivici su WhatsApp",
  en: "Message us on WhatsApp",
  es: "Escríbenos por WhatsApp",
  fr: "Écrivez-nous sur WhatsApp",
  de: "Schreibt uns auf WhatsApp",
};

const EXTERNAL = {
  maps: { href: "https://maps.app.goo.gl/tL37r51JpKZJc6j87", label: { it: "Apri Google Maps", en: "Open Google Maps", es: "Abrir Google Maps", fr: "Ouvrir Google Maps", de: "Google Maps öffnen" } },
  "chiama-asja": { href: "tel:+393923064010", label: { it: "Chiama Asja", en: "Call Asja", es: "Llamar a Asja", fr: "Appeler Asja", de: "Asja anrufen" } },
  "chiama-112": { href: "tel:112", label: { it: "Chiama 112", en: "Call 112", es: "Llamar al 112", fr: "Appeler le 112", de: "112 anrufen" } },
  "chiama-118": { href: "tel:118", label: { it: "Chiama 118", en: "Call 118", es: "Llamar al 118", fr: "Appeler le 118", de: "118 anrufen" } },
  taxi: { href: "tel:+39089757575", label: { it: "Chiama Radio Taxi", en: "Call Radio Taxi", es: "Llamar Radio Taxi", fr: "Appeler Radio Taxi", de: "Radio Taxi anrufen" } },
};

/** Pulsante pronto per la chat: { kind, label, href }. `question` precompila il messaggio WhatsApp. */
export function linkFor(key, lang, question = "") {
  if (key === "whatsapp") {
    const text = question ? `?text=${encodeURIComponent(question.slice(0, 300))}` : "";
    return { kind: "whatsapp", label: WHATSAPP_LABEL[lang], href: `https://wa.me/393923064010${text}` };
  }
  if (EXTERNAL[key]) return { kind: "external", label: EXTERNAL[key].label[lang], href: EXTERNAL[key].href };
  const sec = SECTIONS[key];
  if (!sec) throw new Error(`sezione sconosciuta: ${key}`);
  return {
    kind: "section",
    label: sec.label[lang],
    href: `${sec.path}?lang=${lang}${sec.query ? `&${sec.query}` : ""}${sec.hash ? `#${sec.hash}` : ""}`,
  };
}

const MANUAL_BY_CARD = {
  "manual-0": "chiavi", wifi: "wifi", dotazioni: "dotazioni", rifiuti: "rifiuti", clima: "clima", "manual-4": "ombrellone",
  moka: "moka", "manual-6": "cucina", "manual-7": "lavatrice", "manual-8": "doccino", "manual-9": "lavastoviglie",
};

/** Dalla voce della base di conoscenza alla sezione della guida. */
export function sectionForEntry(id) {
  let m;
  if ((m = id.match(/^manuale-(.+)-\d+$/))) return MANUAL_BY_CARD[m[1]] || "manuale";
  if ((m = id.match(/^luogo-(.+)-\d+$/))) return SECTIONS[`luoghi-${m[1]}`] ? `luoghi-${m[1]}` : "luoghi";
  if ((m = id.match(/^food-(.+)-\d+$/))) return SECTIONS[`mangiare-${m[1]}`] ? `mangiare-${m[1]}` : "mangiare";
  if (id.startsWith("regola-rules-arrival")) return "regole-arrivo";
  if (id.startsWith("regola-rules-people")) return "regole-ospiti";
  if (id.startsWith("regola-rules-care")) return "regole-cura";
  if (id.startsWith("regola-")) return "regole";
  if ((m = id.match(/^pagina-(.+)-\d+$/))) return m[1] === "farmacie-emergenze" ? "farmacie" : m[1];
  return null;
}
