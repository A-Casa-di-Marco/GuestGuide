import type { Lang } from "./i18n";
import type { DayPlan, Needs, Stop } from "./itinerario-days";

type T5 = Record<Lang, string>;
type Season = "summer" | "spring" | "winter";

export type ItineraryValues = {
  days: string;
  /** facoltativa, AAAA-MM-GG */
  startDate: string;
  firstDay: string;
  lastDay: string;
  transport: string;
  pace: string;
  walking: string;
  interests: string[];
  children: string;
  returnTime: string;
  foodMoods: string[];
  budget: string;
  crowd: string;
  season: string;
  seaType: string;
  experience: string;
  alreadySeen: string;
};

type PlaceInfo = { title: T5; desc: T5; image?: string; mapsQuery?: string; mapsUrl?: string };
type FoodInfo = { name: T5; price?: string; walkable?: boolean; recommended?: boolean; mapsQuery?: string; mapsUrl?: string };
export type ItineraryData = {
  days: DayPlan[];
  specialty: Record<string, T5>;
  zoneMaps: Record<string, string>;
  places: PlaceInfo[];
  food: Record<string, { restaurants: FoodInfo[] }>;
};

export type PlanItem = {
  kind: "travel" | "stop" | "meal" | "home" | "evening";
  /** minuti da mezzanotte */
  start: number;
  end: number;
  title: string;
  text?: string;
  image?: string;
  links: { label: string; href: string }[];
};

export type PlannedDay = {
  id: string;
  title: string;
  heading: string;
  why: string;
  mode: "car" | "pub";
  modeText: string;
  /** minuti di viaggio totali e di visita */
  travel: number;
  visit: number;
  items: PlanItem[];
  route: string;
  swappable: boolean;
};

export type Itinerary = {
  summary: string;
  notes: string[];
  days: PlannedDay[];
  tips: [string, string][];
  text: string;
};

const HOME = "Via Brignano Inferiore 69, Salerno";
const tr = (it: string, en: string, es: string, fr: string, de: string): T5 => ({ it, en, es, fr, de });

const UI = {
  day: tr("Giorno", "Day", "Día", "Jour", "Tag"),
  why: tr("Scelta per", "Chosen for", "Elegido por", "Choisi pour", "Ausgewählt für"),
  byCar: tr("In auto", "By car", "En coche", "En voiture", "Mit dem Auto"),
  byPub: tr("Senza auto", "Without a car", "Sin coche", "Sans voiture", "Ohne Auto"),
  go: tr("Partenza da casa", "Leave the house", "Salida de casa", "Départ de la maison", "Abfahrt vom Haus"),
  back: tr("Arrivo a casa", "Back home", "Llegada a casa", "Retour à la maison", "Zurück zu Hause"),
  backText: tr("Doccia, giardino e relax.", "Shower, garden and relax.", "Ducha, jardín y descanso.", "Douche, jardin et détente.", "Dusche, Garten und Entspannung."),
  about: tr("circa", "about", "unos", "environ", "etwa"),
  lunch: tr("Pranzo", "Lunch", "Comida", "Déjeuner", "Mittagessen"),
  dinner: tr("Cena", "Dinner", "Cena", "Dîner", "Abendessen"),
  dinnerHome: tr("Cena vicino a casa", "Dinner near the house", "Cena cerca de casa", "Dîner près de la maison", "Abendessen in der Nähe"),
  dinnerHomeText: tr("Cucinate in giardino con calma oppure andate a piedi da A Modo Bio, la pizzeria più vicina.", "Cook and relax in the garden, or walk to A Modo Bio, the nearest pizzeria.", "Cocinad con calma en el jardín o id a pie a A Modo Bio, la pizzería más cercana.", "Cuisinez tranquillement au jardin ou allez à pied chez A Modo Bio, la pizzeria la plus proche.", "Kocht gemütlich im Garten oder geht zu Fuß zu A Modo Bio, der nächsten Pizzeria."),
  dinnerOut: tr("Cena e passeggiata a Salerno", "Dinner and a stroll in Salerno", "Cena y paseo en Salerno", "Dîner et promenade à Salerne", "Abendessen und Spaziergang in Salerno"),
  dinnerOutText: tr("Dopo cena due passi tra centro storico e lungomare.", "After dinner, stroll through the old town and along the seafront.", "Después de cenar, un paseo por el centro histórico y el paseo marítimo.", "Après le dîner, promenade dans la vieille ville et sur le front de mer.", "Nach dem Essen ein Spaziergang durch die Altstadt und am Meer."),
  winterLights: tr("D’inverno, nelle date dell’evento, è il momento giusto per le Luci d’Artista.", "In winter, on the event dates, it is the right time for Luci d’Artista.", "En invierno, en las fechas del evento, es el momento para las Luci d’Artista.", "En hiver, aux dates de l’événement, c’est le bon moment pour les Luci d’Artista.", "Im Winter, zu den Veranstaltungsterminen, ideal für die Luci d’Artista."),
  noCarNight: tr("Senza auto la sera prenotate un taxi per il rientro: l’ultimo bus 14 passa intorno alle 21:20.", "Without a car, book a taxi back in the evening: the last bus 14 is around 21:20.", "Sin coche, reservad un taxi para volver por la noche: el último bus 14 pasa sobre las 21:20.", "Sans voiture, réservez un taxi pour le retour : le dernier bus 14 passe vers 21h20.", "Ohne Auto abends ein Taxi für die Rückfahrt buchen: Der letzte Bus 14 fährt gegen 21:20 Uhr."),
  specialty: tr("Da provare in zona", "Try locally", "Para probar en la zona", "À goûter sur place", "Lokale Spezialität"),
  packed: tr("Pranzo al sacco", "Packed lunch", "Picnic", "Pique-nique", "Picknick"),
  more: tr("Ancora tempo sul posto, con calma", "More time here, no rush", "Más tiempo aquí, con calma", "Encore du temps sur place, sans se presser", "Noch Zeit vor Ort, ganz in Ruhe"),
  search: tr("Cerca un posto su Maps", "Find a place on Maps", "Buscar un sitio en Maps", "Trouver une adresse sur Maps", "Lokal auf Maps suchen"),
  map: tr("Mappa", "Map", "Mapa", "Carte", "Karte"),
  arriveTitle: tr("Arrivo e prima serata", "Arrival and first evening", "Llegada y primera noche", "Arrivée et première soirée", "Ankunft und erster Abend"),
  arrive: tr("Check-in e un po’ di riposo", "Check-in and a short rest", "Check-in y un poco de descanso", "Check-in et un peu de repos", "Check-in und kurze Pause"),
  arriveText: tr("Il check-in parte dalle 15:00. Sistematevi senza fretta: il primo giorno non mettiamo viaggi lunghi.", "Check-in starts at 15:00. Settle in without rushing: no long trips on the first day.", "El check-in es desde las 15:00. Instalaos sin prisa: el primer día no hay viajes largos.", "Le check-in commence à 15h00. Installez-vous tranquillement : pas de longs trajets le premier jour.", "Check-in ist ab 15:00 Uhr. Kommt in Ruhe an: Am ersten Tag gibt es keine langen Fahrten."),
  leaveTitle: tr("Ultima mattina a Salerno", "Last morning in Salerno", "Última mañana en Salerno", "Dernière matinée à Salerne", "Letzter Vormittag in Salerno"),
  leave: tr("Check-out entro le 10:00", "Check-out by 10:00", "Check-out antes de las 10:00", "Check-out avant 10h00", "Check-out bis 10:00 Uhr"),
  leaveText: tr("Per i bagagli e l’orario posticipato guardate la pagina Ultimo giorno.", "For luggage and late check-out see the Last day page.", "Para el equipaje y la salida tardía mirad la página Último día.", "Pour les bagages et le départ tardif, voyez la page Dernier jour.", "Zu Gepäck und späterem Check-out siehe die Seite Letzter Tag."),
  leaveEnd: tr("Buon viaggio!", "Have a safe trip!", "¡Buen viaje!", "Bon voyage !", "Gute Reise!"),
  leaveEndText: tr("Da qui stazione e porto sono vicini.", "The station and port are close from here.", "Desde aquí la estación y el puerto están cerca.", "D’ici, la gare et le port sont proches.", "Bahnhof und Hafen sind von hier aus nah."),
  lastDay: tr("Ultimo giorno", "Last day", "Último día", "Dernier jour", "Letzter Tag"),
  restTitle: tr("Giornata lenta a casa e dintorni", "Slow day at home and nearby", "Día tranquilo en casa y alrededores", "Journée tranquille à la maison et aux alentours", "Ruhiger Tag im Haus und in der Nähe"),
  rest: tr("Mattina in giardino", "Morning in the garden", "Mañana en el jardín", "Matinée au jardin", "Vormittag im Garten"),
  restText: tr("Colazione lunga e nessuna sveglia.", "Long breakfast and no alarm.", "Desayuno largo y sin despertador.", "Long petit déjeuner et pas de réveil.", "Langes Frühstück und kein Wecker."),
  restPause: tr("Pausa a casa", "Break at home", "Descanso en casa", "Pause à la maison", "Pause zu Hause"),
  bus: tr("bus", "bus", "bus", "bus", "Bus"),
  ferry: tr("bus fino al porto e traghetto", "bus to the port, then ferry", "bus hasta el puerto y ferry", "bus jusqu’au port puis ferry", "Bus zum Hafen, dann Fähre"),
  coastBus: tr("bus fino a Salerno, poi bus della Costiera", "bus to Salerno, then the Coast bus", "bus hasta Salerno y luego bus de la Costa", "bus jusqu’à Salerne, puis bus de la Côte", "Bus nach Salerno, dann Küstenbus"),
  train: tr("bus fino alla stazione e treno", "bus to the station, then train", "bus hasta la estación y tren", "bus jusqu’à la gare puis train", "Bus zum Bahnhof, dann Zug"),
  taxi: tr("bus fino in centro, poi taxi", "bus to the centre, then taxi", "bus hasta el centro y luego taxi", "bus jusqu’au centre, puis taxi", "Bus ins Zentrum, dann Taxi"),
  carPark: tr("auto fino a Salerno, poi", "car to Salerno, then", "coche hasta Salerno y luego", "voiture jusqu’à Salerne, puis", "Auto bis Salerno, dann"),
  ferryOnly: tr("traghetto", "ferry", "ferry", "ferry", "Fähre"),
  trainOnly: tr("treno", "train", "tren", "train", "Zug"),
  car: tr("auto", "car", "coche", "voiture", "Auto"),
  total: tr("di viaggio in tutto", "of travel in total", "de viaje en total", "de trajet au total", "Fahrzeit insgesamt"),
  noneSeason: tr("non è adatto alla stagione o al meteo scelti", "does not suit the chosen season or weather", "no es adecuado para la temporada o el tiempo elegidos", "ne convient pas à la saison ou à la météo choisies", "passt nicht zur gewählten Jahreszeit oder zum Wetter"),
  noneOther: tr("non si concilia con le altre risposte (auto, ritmo, camminata, bambini o giorni disponibili)", "does not fit your other answers (car, pace, walking, children or days available)", "no encaja con las otras respuestas (coche, ritmo, caminar, niños o días disponibles)", "n’est pas compatible avec vos autres réponses (voiture, rythme, marche, enfants ou jours disponibles)", "passt nicht zu euren anderen Antworten (Auto, Tempo, Gehen, Kinder oder verfügbare Tage)"),
  excluded: tr("Lasciati fuori come richiesto", "Left out as requested", "Excluido como habéis pedido", "Exclu à votre demande", "Wie gewünscht ausgelassen"),
  wanted: tr("Inserito come richiesto", "Included as requested", "Incluido como habéis pedido", "Inclus à votre demande", "Wie gewünscht aufgenommen"),
  wantedKo: tr("Non inserito, perché", "Not included, because it", "No incluido, porque", "Non inclus, car cela", "Nicht aufgenommen, denn es"),
  notRead: tr("Questa richiesta non riusciamo a gestirla in automatico: scriveteci su WhatsApp", "We cannot handle this request automatically: message us on WhatsApp", "No podemos gestionar esta petición automáticamente: escribidnos por WhatsApp", "Nous ne pouvons pas traiter cette demande automatiquement : écrivez-nous sur WhatsApp", "Diese Anfrage können wir nicht automatisch berücksichtigen: Schreibt uns per WhatsApp"),
  fewer: tr("Con queste preferenze le giornate davvero fattibili sono meno: le altre le abbiamo lasciate leggere.", "With these preferences there are fewer truly feasible days: we kept the others light.", "Con estas preferencias hay menos días realmente viables: los demás los dejamos ligeros.", "Avec ces préférences, il y a moins de journées vraiment réalisables : les autres restent légères.", "Mit diesen Vorlieben gibt es weniger wirklich machbare Tage: Die übrigen bleiben entspannt."),
};

const LABEL: Record<string, T5> = {
  sea: tr("mare", "sea", "mar", "mer", "Meer"),
  coast: tr("Costiera Amalfitana", "Amalfi Coast", "Costa Amalfitana", "Côte Amalfitaine", "Amalfiküste"),
  culture: tr("cultura", "culture", "cultura", "culture", "Kultur"),
  food: tr("cibo", "food", "comida", "gastronomie", "Essen"),
  nature: tr("natura e panorami", "nature and views", "naturaleza y vistas", "nature et panoramas", "Natur und Ausblicke"),
  shopping: tr("shopping", "shopping", "compras", "shopping", "Shopping"),
  villages: tr("borghi e ceramiche", "villages and ceramics", "pueblos y cerámica", "villages et céramique", "Dörfer und Keramik"),
  romantic: tr("atmosfera romantica", "romantic mood", "ambiente romántico", "ambiance romantique", "romantische Stimmung"),
  boat: tr("tour in barca", "boat tour", "tour en barco", "tour en bateau", "Bootstour"),
  trail: tr("sentiero panoramico", "scenic trail", "sendero panorámico", "sentier panoramique", "Panoramawanderung"),
  museums: tr("musei e archeologia", "museums and archaeology", "museos y arqueología", "musées et archéologie", "Museen und Archäologie"),
  local: tr("prodotti locali", "local products", "productos locales", "produits locaux", "lokale Produkte"),
  kids: tr("bambini", "children", "niños", "enfants", "Kinder"),
  relax: tr("ritmo relax", "relaxed pace", "ritmo relajado", "rythme tranquille", "entspanntes Tempo"),
  balanced: tr("ritmo equilibrato", "balanced pace", "ritmo equilibrado", "rythme équilibré", "ausgewogenes Tempo"),
  full: tr("giornate piene", "full days", "días completos", "journées bien remplies", "volle Tage"),
  car: tr("in auto", "by car", "en coche", "en voiture", "mit dem Auto"),
  "no-car": tr("senza auto", "without a car", "sin coche", "sans voiture", "ohne Auto"),
  mixed: tr("auto solo alcuni giorni", "car only some days", "coche solo algunos días", "voiture certains jours", "Auto nur an manchen Tagen"),
  summer: tr("estate", "summer", "verano", "été", "Sommer"),
  spring: tr("primavera/autunno", "spring/autumn", "primavera/otoño", "printemps/automne", "Frühling/Herbst"),
  winter: tr("inverno", "winter", "invierno", "hiver", "Winter"),
  rain: tr("pioggia", "rain", "lluvia", "pluie", "Regen"),
};

const DAY_UNIT = { one: tr("giorno", "day", "día", "jour", "Tag"), other: tr("giorni", "days", "días", "jours", "Tage") };

const TIPS = {
  verify: tr("Prima di partire|Durate e viaggi sono stime prudenti. Controllate sempre orari di apertura, chiusure settimanali, mezzi e meteo.", "Before you go|Durations and travel times are careful estimates. Always check opening times, weekly closures, transport and weather.", "Antes de salir|Duraciones y trayectos son estimaciones prudentes. Comprobad siempre horarios, cierres semanales, transporte y tiempo.", "Avant de partir|Durées et trajets sont des estimations prudentes. Vérifiez toujours horaires, fermetures, transports et météo.", "Vor der Abfahrt|Dauer und Fahrzeiten sind vorsichtige Schätzungen. Prüft immer Öffnungszeiten, Ruhetage, Verkehrsmittel und Wetter."),
  coast: tr("Costiera senza stress|Parcheggi pochi e cari: se il mare è calmo, il traghetto da Salerno è spesso la scelta migliore.", "Stress-free Coast|Parking is scarce and expensive: in calm seas, the ferry from Salerno is often the best choice.", "Costa sin estrés|Hay poco aparcamiento y es caro: con mar en calma, el ferry desde Salerno suele ser la mejor opción.", "Côte sans stress|Peu de parkings et chers : par mer calme, le ferry depuis Salerne est souvent le meilleur choix.", "Küste ohne Stress|Parkplätze sind knapp und teuer: Bei ruhiger See ist die Fähre ab Salerno oft die beste Wahl."),
  summer: tr("Caldo|Partite all’orario indicato: siti archeologici e sentieri sono molto più piacevoli al mattino. Acqua e cappello sempre con voi.", "Heat|Leave at the time shown: ruins and trails are far nicer in the morning. Always carry water and a hat.", "Calor|Salid a la hora indicada: ruinas y senderos son mucho más agradables por la mañana. Llevad siempre agua y sombrero.", "Chaleur|Partez à l’heure indiquée : sites et sentiers sont bien plus agréables le matin. Eau et chapeau toujours avec vous.", "Hitze|Fahrt zur angegebenen Zeit los: Ausgrabungen und Wege sind morgens viel angenehmer. Immer Wasser und Hut dabeihaben."),
  noCar: tr("Senza auto|Prima di ogni gita controllate l’ultima corsa di ritorno e tenete a portata di mano il taxi: 089 757575.", "Without a car|Before each trip check the last ride back and keep the taxi number handy: +39 089 757575.", "Sin coche|Antes de cada excursión comprobad el último regreso y tened a mano el taxi: +39 089 757575.", "Sans voiture|Avant chaque sortie, vérifiez le dernier retour et gardez le numéro de taxi : +39 089 757575.", "Ohne Auto|Prüft vor jedem Ausflug die letzte Rückfahrt und haltet die Taxinummer bereit: +39 089 757575."),
  kids: tr("Con i bambini|Le giornate finiscono presto e hanno poche tappe: se sono stanchi, saltate l’ultima.", "With children|Days end early and have few stops: if they are tired, skip the last one.", "Con niños|Los días acaban pronto y tienen pocas paradas: si están cansados, saltaos la última.", "Avec des enfants|Les journées finissent tôt et ont peu d’étapes : s’ils sont fatigués, sautez la dernière.", "Mit Kindern|Die Tage enden früh und haben wenige Stationen: Wenn sie müde sind, lasst die letzte aus."),
  trail: tr("Sentieri|Solo con scarpe da trekking, acqua e bel tempo.", "Trails|Only with hiking shoes, water and good weather.", "Senderos|Solo con calzado de montaña, agua y buen tiempo.", "Sentiers|Seulement avec des chaussures de marche, de l’eau et par beau temps.", "Wanderwege|Nur mit Wanderschuhen, Wasser und bei gutem Wetter."),
  change: tr("Se cambia il meteo|Usate “Cambia questa giornata” oppure rifate l’itinerario scegliendo “Pioggia prevista”.", "If the weather changes|Use “Change this day” or create the itinerary again choosing “Rain expected”.", "Si cambia el tiempo|Usad “Cambiar este día” o rehaced el itinerario eligiendo “Lluvia prevista”.", "Si la météo change|Utilisez « Changer cette journée » ou refaites l’itinéraire en choisissant « Pluie prévue ».", "Bei Wetterwechsel|Nutzt „Diesen Tag ändern“ oder erstellt den Plan neu mit „Regen erwartet“."),
};

const LOCALE: Record<Lang, string> = { it: "it-IT", en: "en-GB", es: "es-ES", fr: "fr-FR", de: "de-DE" };

export function clock(min: number): string {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}
function duration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} h${m ? ` ${m} min` : ""}` : `${m} min`;
}
const mapsSearch = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ");

// ---------------------------------------------------------------- richieste scritte

const ASK: [RegExp, string[]][] = [
  [/amalfi(?!tan)/, ["amalfi", "ferriere"]],
  [/positano/, ["positano"]],
  [/ravello/, ["ravello"]],
  [/\bvietri/, ["vietri", "mare-vietri"]],
  [/cetara/, ["vietri"]],
  [/minori|maiori/, ["minori"]],
  [/pomp/, ["pompei"]],
  [/ercolano|hercul/, ["ercolano"]],
  [/vesuv|vesub/, ["ercolano"]],
  [/paestum/, ["paestum", "mare-paestum"]],
  [/napoli|naples|napoles|neapel/, ["napoli", "mann"]],
  [/capri/, ["capri"]],
  [/caserta/, ["caserta"]],
  [/padula|pertosa/, ["pertosa"]],
  [/cilento|castellabate|velia/, ["cilento"]],
  [/\bcava\b/, ["cava", "liberatore"]],
  [/sentiero degli dei|path of the gods|sendero de los dioses|sentier des dieux|pfad der gotter/, ["dei"]],
  [/ferriere/, ["ferriere"]],
  [/arechi|castello di salerno/, ["castello"]],
  [/pietrarsa/, ["pietrarsa"]],
  [/costiera|amalfi coast|costa amalfitana|cote amalfitaine|amalfikuste/, ["amalfi", "ferriere", "positano", "ravello", "vietri", "mare-vietri", "minori", "dei"]],
];
const WISH = /vorre|vogliamo|voglio|ci piacerebbe|desider|want|would like|wish|love to|d like|quer|gustar|nous voulons|voudr|aimer|souhait|mocht|wollen|wunsch/;
const AVOID = /gia (vist|stat|visit|fatt)|evit|niente|\bno\b|\bnon\b|senza|already|been to|avoid|skip|\bnot\b|don t|ya (hemos|vimos|visit)|\bsin\b|deja|eviter|\bpas\b|sans|schon|bereits|vermeid|nicht|kein|ohne/;

/** Legge le note libere: luoghi da escludere (predefinito) o da inserire ("vorremmo vedere…"). */
export function readNotes(text: string): { avoid: string[]; want: string[]; unread: boolean } {
  const avoid = new Set<string>();
  const want = new Set<string>();
  let mode: "avoid" | "want" = "avoid";
  for (const part of norm(text).split(/[,;.\n]|\b(?:ma|but|pero|mais|aber|sondern)\b/)) {
    if (AVOID.test(part)) mode = "avoid";
    else if (WISH.test(part)) mode = "want";
    for (const [re, ids] of ASK) {
      if (!re.test(part)) continue;
      if (mode === "avoid") ids.forEach((i) => avoid.add(i));
      else want.add(ids[0]);
    }
  }
  want.forEach((i) => avoid.delete(i));
  return { avoid: [...avoid], want: [...want], unread: text.trim().length > 0 && !avoid.size && !want.size };
}

// ---------------------------------------------------------------- regole

type Ctx = {
  v: ItineraryValues;
  lang: Lang;
  data: ItineraryData;
  season: Season;
  rain: boolean;
  small: boolean;
  kids: boolean;
  wanted: Set<string>;
  effort: number;
  maxOneWay: number;
  maxStops: number;
  maxVisit: number;
  /** ora massima in cui finisce la parte di visita (arrivo a casa o a Salerno) */
  backBy: number;
  leaveAt: number;
  lightsOut: number;
};

function seasonOf(v: ItineraryValues): { season: Season; rain: boolean } {
  const rain = v.season === "rain";
  if (v.startDate) {
    const m = Number(v.startDate.slice(5, 7));
    return { season: m >= 6 && m <= 9 ? "summer" : m >= 4 && m <= 10 ? "spring" : "winter", rain };
  }
  return { season: rain ? "spring" : (v.season as Season) || "summer", rain };
}

function context(v: ItineraryValues, lang: Lang, data: ItineraryData): Ctx {
  const { season, rain } = seasonOf(v);
  const small = v.children === "small";
  const pick = <T,>(a: T, b: T, c: T): T => (v.pace === "relax" ? a : v.pace === "full" ? c : b);
  const wanted = new Set(v.interests);
  if (v.experience !== "none" && v.experience) wanted.add(v.experience);
  if (v.children !== "none") wanted.add("kids");
  const early = v.returnTime === "early";
  let leaveAt = pick(600, 555, 510);
  if (season === "summer" || v.crowd === "yes") leaveAt -= pick(30, 30, 0);
  return {
    v, lang, data, season, rain, small,
    kids: v.children !== "none",
    wanted,
    effort: Math.min(v.walking === "low" ? 1 : v.walking === "high" ? 3 : 2, small ? 2 : 3),
    maxOneWay: Math.min(pick(90, 115, 160), small ? 80 : v.children === "big" ? 115 : 999),
    maxStops: Math.min(pick(3, 4, 5), small ? 3 : 5),
    maxVisit: Math.min(pick(240, 330, 450), small ? 210 : 450),
    backBy: Math.min(pick(1125, 1155, 1200), early ? 1110 : 1200, small ? 1110 : 1200),
    leaveAt,
    lightsOut: season === "winter" ? 990 : season === "spring" ? 1080 : 1140,
  };
}

function allowed(n: Needs, c: Ctx, mode: "car" | "pub"): boolean {
  if (n.seasons && !n.seasons.includes(c.season)) return false;
  if (c.rain && !n.rainOk) return false;
  if (n.noSmallKids && c.small) return false;
  if (n.carOnly && mode !== "car") return false;
  // chi cammina "poco" accetta comunque una visita media, non un sentiero
  if ((n.effort || 1) > Math.max(c.effort, 2)) return false;
  if (n.onlyFor && !n.onlyFor.some((k) => c.wanted.has(k))) return false;
  return true;
}

/** Come ci si va: "pub" se senza auto, o se conviene lasciare l'auto. */
function modeFor(d: DayPlan, c: Ctx, carDay: boolean): "car" | "pub" | null {
  const pubOk = d.pub !== null && !(d.how === "ferry" && d.id === "capri" && c.season !== "summer");
  if (!carDay) return pubOk ? "pub" : null;
  if (d.preferPub && pubOk && (d.how !== "ferry" || c.season !== "winter")) return "pub";
  return "car";
}

function oneWay(d: DayPlan, c: Ctx, mode: "car" | "pub", carDay: boolean): number {
  if (mode === "car") return d.car;
  let m = d.pub as number;
  // d'inverno i traghetti non ci sono: bus della Costiera, più lento
  if (d.how === "ferry" && c.season === "winter") m += 30;
  // con l'auto si parcheggia a Salerno invece di prendere il bus 14
  return carDay ? Math.max(m - 15, 15) : m;
}

function modeText(d: DayPlan, c: Ctx, mode: "car" | "pub", carDay: boolean): string {
  const l = c.lang;
  if (mode === "car") return UI.car[l];
  const ferry = d.how === "ferry" && c.season !== "winter";
  if (carDay) return `${UI.carPark[l]} ${ferry ? UI.ferryOnly[l] : d.how === "train" ? UI.trainOnly[l] : UI.bus[l]}`;
  if (ferry) return UI.ferry[l];
  if (d.how === "train") return UI.train[l];
  if (d.how === "taxi") return UI.taxi[l];
  return d.zone === "salerno" ? UI.bus[l] : UI.coastBus[l];
}

type Timed = { stop: Stop; start: number; end: number; hop: number; more?: boolean };
type Schedule = { leave: number; first: number; timed: Timed[]; lunch: [number, number]; lunchAfter: number; back: number; travel: number; visit: number };

const LUNCH_FROM = 735; // 12:15
const LUNCH_BY = 840; // 14:00

/** Mette in fila le tappe con orari reali; null se non ci stanno. */
function schedule(stops: Stop[], way: number, mode: "car" | "pub", c: Ctx, leave: number): Schedule | null {
  const lunchMin = c.v.pace === "full" ? 50 : 70;
  let now = leave + way;
  const first = now;
  let lunch: [number, number] | null = null;
  let lunchAfter = -1;
  let travel = way * 2;
  let visit = 0;
  const timed: Timed[] = [];
  stops.forEach((stop, i) => {
    const hop = i ? (stop.hop ? stop.hop[mode === "car" ? 0 : 1] : 10) : 0;
    // si pranza prima della tappa se è già ora o se la tappa porterebbe oltre le 14
    if (!lunch && now >= LUNCH_FROM && (now >= 780 || now + hop + stop.min > LUNCH_BY)) {
      lunch = [now, now + lunchMin];
      lunchAfter = i - 1;
      now += lunchMin;
    }
    now += hop;
    travel += hop;
    // tappe lunghe (sentieri, spiaggia, Capri): si pranza sul posto, a metà
    if (!lunch && stop.min >= 200 && now < LUNCH_FROM && now + stop.min > 825) {
      const at = 780;
      timed.push({ stop, start: now, end: at, hop });
      lunch = [at, at + lunchMin];
      lunchAfter = timed.length - 1;
      timed.push({ stop, start: at + lunchMin, end: now + stop.min + lunchMin, hop: 0, more: true });
      now += stop.min + lunchMin;
    } else {
      timed.push({ stop, start: now, end: now + stop.min, hop });
      now += stop.min;
    }
    visit += stop.min;
  });
  if (!lunch) {
    const at = Math.max(now, LUNCH_FROM);
    lunch = [at, at + lunchMin];
    lunchAfter = stops.length - 1;
    now = at + lunchMin;
  }
  const back = now + way;
  if (back > c.backBy) return null;
  if (timed.some((x) => x.stop.daylight && x.end > c.lightsOut)) return null;
  return { leave, first, timed, lunch, lunchAfter, back, travel, visit };
}

type Candidate = { day: DayPlan; mode: "car" | "pub"; way: number; plan: Schedule; carDay: boolean };

/** Costruisce la giornata: tappa principale sempre, le altre solo se ci stanno davvero. */
function build(day: DayPlan, c: Ctx, carDay: boolean, dow: number | null, used: Set<string>): Candidate | null {
  const mode = modeFor(day, c, carDay);
  if (!mode || !allowed(day, c, mode)) return null;
  const way = oneWay(day, c, mode, carDay);
  if (way > c.maxOneWay) return null;
  const open = (s: Stop) => dow === null || s.closed === undefined || s.closed !== dow;
  const key = (s: Stop) => s.place || s.maps || "";
  const main = day.stops[0];
  // La giornata al coperto regge anche se la prima tappa è chiusa; le altre no.
  if (!open(main) || used.has(key(main)) || !allowed(main, { ...c, rain: c.rain && !day.rainOk }, mode)) return null;
  const extra = day.stops
    .slice(1)
    .filter((s) => open(s) && !used.has(key(s)) && allowed(s, { ...c, rain: c.rain && !day.rainOk }, mode));
  // Prima le tappe che rispondono alle richieste, poi l'ordine naturale del giro.
  const ranked = extra
    .map((s, i) => ({ s, p: (s.tags || []).some((x) => c.wanted.has(x)) || s.onlyFor ? 1 : 0, i }))
    .sort((a, b) => b.p - a.p || a.i - b.i)
    .map((x) => x.s);
  const starts = [c.leaveAt, c.leaveAt - 30, c.leaveAt - 60].filter((x) => x >= 480 || x === c.leaveAt);
  for (const leave of starts) {
    let chosen = [main];
    let plan = schedule(chosen, way, mode, c, leave);
    if (!plan) continue;
    for (const s of ranked) {
      if (chosen.length >= c.maxStops) break;
      const next = day.stops.filter((x) => chosen.includes(x) || x === s);
      const p = schedule(next, way, mode, c, leave);
      if (p && p.visit <= c.maxVisit) {
        chosen = next;
        plan = p;
      }
    }
    // Non vale la pena: più tempo in viaggio che sul posto.
    if (plan.travel > plan.visit * 1.35) return null;
    return { day, mode, way, plan, carDay };
  }
  return null;
}

/** Quanto la giornata risponde a un interesse. Il mare fuori stagione è solo passeggiata. */
function fit(day: DayPlan, w: string, c: Ctx): number {
  if (w === "sea" && c.season !== "summer") return day.tags.sea_walk || 0;
  if (w === "sea" && c.v.seaType === "walk") return Math.max(day.tags.sea_walk || 0, day.tags.sea ? 1 : 0);
  return day.tags[w] || 0;
}

function score(cand: Candidate, c: Ctx, covered: Map<string, number>, asked: Set<string>): number {
  const { day, way } = cand;
  let s = asked.has(day.id) ? 100 : 0;
  for (const w of c.wanted) {
    let m = fit(day, w, c);
    if (w === "sea" && c.season === "summer") m = m ? m + (day.tags[`sea_${c.v.seaType}`] || 0) * 0.7 : 0;
    // un interesse già coperto pesa meno; uno ancora scoperto pesa di più
    const seen = covered.get(w) || 0;
    const weight = w === c.v.experience ? 1.6 : 1;
    s += (m * weight * 2) / (1 + seen * 0.9);
  }
  if (c.rain && day.rainOk) s += 2;
  s -= day.crowd * (c.v.crowd === "yes" ? 1.5 : c.v.crowd === "some" ? 0.7 : 0) * (c.season === "summer" ? 1.3 : 0.7);
  s -= (way / 60) * (c.v.pace === "relax" ? 1.6 : c.v.pace === "full" ? 0.5 : 1);
  if (c.v.walking === "low") s -= ((day.effort || 1) - 1) * 2;
  if (c.small) s -= (day.effort || 1) - 1;
  return s;
}

const HEAVY = 75;

// ---------------------------------------------------------------- testi

function foodFor(c: Ctx, moodIndex: number, usedFood: Set<string>): { names: FoodInfo[]; mood: string } {
  const moods = c.v.foodMoods.filter((m) => m !== "dessert" && m !== "view");
  const mood = moods.length ? moods[moodIndex % moods.length] : "typical";
  const isFish = (r: FoodInfo & { desc?: T5 }) => /pesce|mare/i.test(r.desc?.it || "");
  const all = c.data.food;
  let list: FoodInfo[] = [];
  if (mood === "pizza") list = all.pizza.restaurants;
  else if (mood === "street") list = all.panini.restaurants;
  else if (mood === "fish") list = all.ristoranti.restaurants.filter(isFish);
  else list = all.ristoranti.restaurants.filter((r) => /tipic|locale|tradizion|salernitan|casa/i.test((r as FoodInfo & { desc?: T5 }).desc?.it || "") && !isFish(r));
  const level = (r: FoodInfo) => (r.price || "€€").length;
  const target = c.v.budget === "easy" ? 1 : c.v.budget === "special" ? 3 : 2;
  const sorted = [...list].sort(
    (a, b) =>
      Number(usedFood.has(a.name.it)) - Number(usedFood.has(b.name.it)) ||
      Math.abs(level(a) - target) - Math.abs(level(b) - target) ||
      Number(!!b.recommended) - Number(!!a.recommended),
  );
  const names = sorted.slice(0, 2);
  names.forEach((r) => usedFood.add(r.name.it));
  return { names, mood };
}

const MOOD_QUERY: Record<string, string> = { typical: "trattoria", pizza: "pizzeria", fish: "ristorante di pesce", street: "street food" };
const placeUrl = (p: { mapsQuery?: string; mapsUrl?: string }) => p.mapsUrl || mapsSearch(p.mapsQuery || "");
const foodLinks = (names: FoodInfo[], lang: Lang) => names.map((r) => ({ label: `${r.name[lang]}${r.price ? ` · ${r.price}` : ""}`, href: placeUrl(r) }));

function sweets(c: Ctx, usedFood: Set<string>): { label: string; href: string }[] {
  if (!c.v.foodMoods.includes("dessert")) return [];
  const list = c.data.food.gelato.restaurants.filter((r) => !/minori|vietri/i.test(`${r.name.it} ${r.mapsQuery || ""}`));
  const r = list.find((x) => !usedFood.has(x.name.it)) || list[0];
  if (!r) return [];
  usedFood.add(r.name.it);
  return [{ label: `🍦 ${r.name[c.lang]}`, href: placeUrl(r) }];
}

function describe(stop: Stop, c: Ctx): { title: string; text: string; image?: string; href: string } {
  const p = stop.place ? c.data.places.find((x) => x.title.it === stop.place) : undefined;
  if (stop.place && !p) throw new Error(`itinerario: scheda "${stop.place}" non trovata`);
  if (p) return { title: p.title[c.lang], text: p.desc[c.lang], image: p.image || undefined, href: placeUrl(p) };
  return { title: stop.title![c.lang], text: stop.desc![c.lang], href: mapsSearch(stop.maps!) };
}
const mapsName = (stop: Stop, c: Ctx) => (stop.place ? c.data.places.find((x) => x.title.it === stop.place)?.mapsQuery || stop.place : stop.maps!);

function eveningItems(c: Ctx, out: boolean, from: number, wayHome: number, carDay: boolean, moodIndex: number, usedFood: Set<string>): PlanItem[] {
  const l = c.lang;
  if (!out) {
    const amb = c.data.food.pizza.restaurants.find((r) => r.walkable);
    return [{ kind: "meal", start: Math.max(from + 60, 1170), end: Math.max(from + 60, 1170) + 90, title: UI.dinnerHome[l], text: UI.dinnerHomeText[l], links: amb ? foodLinks([amb], l) : [] }];
  }
  const { names } = foodFor(c, moodIndex, usedFood);
  const start = Math.max(from + 15, c.kids ? 1155 : 1185);
  const end = start + (c.small ? 105 : 150);
  const view = c.v.foodMoods.includes("view") ? c.data.food.vino.restaurants.filter((r) => !r.walkable).slice(0, 1).map((r) => ({ label: `🍹 ${r.name[l]}`, href: placeUrl(r) })) : [];
  return [
    { kind: "evening", start, end, title: UI.dinnerOut[l], text: [UI.dinnerOutText[l], c.season === "winter" ? UI.winterLights[l] : "", carDay ? "" : UI.noCarNight[l]].filter(Boolean).join(" "), links: [...view, ...foodLinks(names, l), ...sweets(c, usedFood)] },
    { kind: "home", start: end + wayHome, end: end + wayHome, title: UI.back[l], links: [] },
  ];
}

function routeUrl(stops: Stop[], c: Ctx, mode: "car" | "pub"): string {
  const names = stops.map((s) => mapsName(s, c));
  const p = new URLSearchParams({ api: "1", origin: HOME, destination: names[names.length - 1], travelmode: mode === "car" ? "driving" : "transit" });
  // Maps non accetta tappe intermedie con i mezzi pubblici
  if (mode === "car" && names.length > 1) p.set("waypoints", names.slice(0, -1).join("|"));
  return `https://www.google.com/maps/dir/?${p.toString()}`;
}

function render(cand: Candidate, c: Ctx, index: number, out: boolean, usedFood: Set<string>): Omit<PlannedDay, "heading"> {
  const l = c.lang;
  const { day, plan, way, mode, carDay } = cand;
  const items: PlanItem[] = [];
  const how = modeText(day, c, mode, carDay);
  items.push({ kind: "travel", start: plan.leave, end: plan.first, title: UI.go[l], text: `${how} · ${UI.about[l]} ${duration(way)}`, links: [] });
  const meal = (): PlanItem => {
    const links = day.zone === "salerno" ? foodLinks(foodFor(c, index, usedFood).names, l) : [];
    const moods = c.v.foodMoods.filter((m) => MOOD_QUERY[m]);
    const mood = moods.length ? moods[index % moods.length] : "typical";
    if (c.data.zoneMaps[day.zone]) links.push({ label: UI.search[l], href: mapsSearch(`${MOOD_QUERY[mood]} ${c.data.zoneMaps[day.zone]}`) });
    const sp = c.data.specialty[day.zone];
    return { kind: "meal", start: plan.lunch[0], end: plan.lunch[1], title: day.zone === "agerola" ? UI.packed[l] : UI.lunch[l], text: sp ? `${UI.specialty[l]}: ${sp[l]}.` : undefined, links };
  };
  plan.timed.forEach((x, i) => {
    const d = describe(x.stop, c);
    if (x.more) {
      items.push({ kind: "stop", start: x.start, end: x.end, title: UI.more[l], links: [] });
      return;
    }
    items.push({ kind: "stop", start: x.start, end: x.end, title: d.title, text: d.text, image: d.image, links: [{ label: `📍 ${UI.map[l]}`, href: d.href }] });
    if (plan.lunchAfter === i) items.push(meal());
  });
  // Uscita la sera: si passa da casa solo se c'è tempo di riposare davvero.
  const salernoWay = carDay ? 15 : 35;
  if (out && plan.back > 1065) {
    items.push(...eveningItems(c, true, plan.back, salernoWay, carDay, index + 1, usedFood));
  } else {
    items.push({ kind: "home", start: plan.back, end: plan.back, title: UI.back[l], text: UI.backText[l], links: [] });
    items.push(...eveningItems(c, out, out ? plan.back + 45 + salernoWay : plan.back, salernoWay, carDay, index + 1, usedFood));
  }
  const why = [...c.wanted].filter((w) => fit(day, w, c) >= 1).sort((a, b) => fit(day, b, c) - fit(day, a, c)).slice(0, 3);
  return {
    id: day.id,
    title: day.title[l],
    why: why.length ? `${UI.why[l]}: ${why.map((w) => LABEL[w][l]).join(", ")}` : "",
    mode,
    modeText: `${how} · ${duration(plan.travel)} ${UI.total[l]}`,
    travel: plan.travel,
    visit: plan.visit,
    items,
    route: routeUrl(plan.timed.filter((x) => !x.more).map((x) => x.stop), c, mode),
    swappable: true,
  };
}

function lightDay(kind: "arrive" | "leave" | "rest", c: Ctx, carDay: boolean, index: number, usedFood: Set<string>, used: Set<string>): Omit<PlannedDay, "heading"> {
  const l = c.lang;
  const way = carDay ? 15 : 35;
  const stopItem = (names: string[], start: number, min: number): PlanItem[] => {
    const name = names.find((n) => !used.has(n)) || names[0];
    const d = describe({ place: name, min }, c);
    return [{ kind: "stop", start, end: start + min, title: d.title, text: d.text, image: d.image, links: [{ label: `📍 ${UI.map[l]}`, href: d.href }] }];
  };
  const goText = `${carDay ? UI.car[l] : UI.bus[l]} · ${UI.about[l]} ${duration(way)}`;
  const sight = c.rain ? ["Cattedrale di Salerno", "Museo Diocesano"] : ["Lungomare di Salerno", "Villa Comunale", "Piazza della Libertà"];
  const base = { why: "", mode: (carDay ? "car" : "pub") as "car" | "pub", swappable: false };
  if (kind === "arrive") {
    const leave = 1035;
    const walk = stopItem(sight, leave + way, 60);
    const out = c.v.returnTime !== "early" && !c.small;
    const end = leave + way + 60;
    return {
      ...base, id: "arrivo", title: UI.arriveTitle[l], modeText: goText, travel: way * 2, visit: 60, route: mapsSearch("Lungomare Trieste, Salerno"),
      items: [
        { kind: "home", start: 900, end: leave, title: UI.arrive[l], text: UI.arriveText[l], links: [] },
        { kind: "travel", start: leave, end: leave + way, title: UI.go[l], text: goText, links: [] },
        ...walk,
        ...(out ? [] : [{ kind: "home" as const, start: end + way, end: end + way, title: UI.back[l], links: [] }]),
        ...eveningItems(c, out, out ? end : end + way, way, carDay, index, usedFood),
      ],
    };
  }
  if (kind === "leave") {
    const s1 = 600 + way;
    return {
      ...base, id: "partenza", title: UI.leaveTitle[l], modeText: goText, travel: way, visit: 105, route: mapsSearch("Via dei Mercanti, Salerno"),
      items: [
        { kind: "home", start: 570, end: 600, title: UI.leave[l], text: UI.leaveText[l], links: [{ label: UI.lastDay[l], href: `/check-out?lang=${l}#ultimo-giorno` }] },
        ...stopItem(["Cattedrale di Salerno", "Via Mercanti"], s1, 45),
        ...stopItem(c.rain ? ["Museo Diocesano", "Via Mercanti"] : ["Via Mercanti", "Lungomare di Salerno", "Piazza della Libertà"], s1 + 55, 60),
        { kind: "home", start: s1 + 115, end: s1 + 115, title: UI.leaveEnd[l], text: UI.leaveEndText[l], links: [] },
      ],
    };
  }
  const out = c.v.returnTime !== "early" && !c.small;
  const leave = 1005;
  const end = leave + way + 60;
  return {
    ...base, id: "riposo", title: UI.restTitle[l], modeText: goText, travel: way * 2, visit: 60, route: mapsSearch("Villa Comunale, Salerno"),
    items: [
      { kind: "home", start: 570, end: 750, title: UI.rest[l], text: UI.restText[l], links: [] },
      { kind: "meal", start: 765, end: 855, title: UI.lunch[l], text: UI.dinnerHomeText[l], links: [] },
      { kind: "travel", start: leave, end: leave + way, title: UI.go[l], text: goText, links: [] },
      ...stopItem(sight, leave + way, 60),
      ...(out ? [] : [{ kind: "home" as const, start: end + way, end: end + way, title: UI.back[l], links: [] }]),
      ...eveningItems(c, out, out ? end : end + way, way, carDay, index, usedFood),
    ],
  };
}

// ---------------------------------------------------------------- itinerario

/** `banned`: giornate scartate con "Cambia"; `pinned`: giornate da tenere al loro posto. */
export function generate(
  v: ItineraryValues,
  lang: Lang,
  data: ItineraryData,
  opts: { banned?: string[]; pinned?: (string | null)[] } = {},
): Itinerary {
  const c = context(v, lang, data);
  const n = Math.min(Math.max(Number(v.days) || 1, 1), 7);
  const req = readNotes(v.alreadySeen);
  const banned = new Set([...(opts.banned || []), ...req.avoid]);
  const asked = new Set(req.want);
  const firstHalf = v.firstDay === "afternoon";
  const lastHalf = v.lastDay === "leave" && n > 1;
  const date = (i: number): Date | null => {
    if (!v.startDate) return null;
    const [y, m, d] = v.startDate.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d + i));
  };
  const slots = Array.from({ length: n }, (_, i) => i).filter((i) => !(i === 0 && firstHalf) && !(i === n - 1 && lastHalf));
  // "Auto solo alcuni giorni": giorni con l'auto di fila, così il noleggio è uno solo.
  const carSlots = new Set(v.transport === "car" ? slots : v.transport === "mixed" ? slots.slice(Math.floor(slots.length / 2)) : []);
  const isCar = (i: number) => (v.transport === "car" ? true : carSlots.has(i));

  const covered = new Map<string, number>();
  const usedStops = new Set<string>();
  const usedDays = new Set<string>();
  const chosen = new Map<number, Candidate>();
  const maxHeavy = v.pace === "full" ? slots.length : v.pace === "relax" || c.small ? Math.max(1, Math.floor(slots.length / 3)) : Math.max(1, Math.ceil(slots.length / 2));
  let heavy = 0;
  const dowOf = (i: number) => date(i)?.getUTCDay() ?? null;
  const take = (i: number, cand: Candidate) => {
    chosen.set(i, cand);
    usedDays.add(cand.day.id);
    cand.plan.timed.forEach((x) => usedStops.add(x.stop.place || x.stop.maps || ""));
    if (cand.way >= HEAVY) heavy++;
    for (const w of c.wanted) if (fit(cand.day, w, c)) covered.set(w, (covered.get(w) || 0) + fit(cand.day, w, c) / 3);
  };
  // Giornate da tenere quando se ne cambia una sola.
  for (const i of slots) {
    const id = opts.pinned?.[i];
    const day = id && data.days.find((d) => d.id === id);
    const cand = day ? build(day, c, isCar(i), dowOf(i), usedStops) : null;
    if (cand) take(i, cand);
  }
  const restWanted = v.pace === "relax" && slots.length >= 5 ? 1 : 0;
  // Ogni volta si sceglie l'abbinamento giorno-meta migliore tra tutti quelli fattibili.
  while (chosen.size < slots.length - restWanted) {
    let best: { i: number; cand: Candidate; s: number } | null = null;
    for (const i of slots) {
      if (chosen.has(i)) continue;
      if (opts.pinned && opts.pinned[i] === "riposo") continue;
      for (const day of data.days) {
        if (usedDays.has(day.id) || banned.has(day.id)) continue;
        const cand = build(day, c, isCar(i), dowOf(i), usedStops);
        if (!cand) continue;
        const isHeavy = cand.way >= HEAVY;
        if (isHeavy && !asked.has(day.id) && heavy >= maxHeavy) continue;
        let s = score(cand, c, covered, asked);
        // due viaggi lunghi di fila stancano; due giornate nella stessa zona annoiano
        for (const j of [i - 1, i + 1]) {
          const near = chosen.get(j);
          if (near && isHeavy && near.way >= HEAVY) s -= v.pace === "full" ? 0.5 : 4;
          if (near && near.day.zone === day.zone) s -= 1.5;
        }
        if (!best || s > best.s + 1e-9) best = { i, cand, s };
      }
    }
    if (!best) break;
    take(best.i, best.cand);
  }

  const usedFood = new Set<string>();
  const raw: Omit<PlannedDay, "heading">[] = [];
  for (let i = 0; i < n; i++) {
    const cand = chosen.get(i);
    const carDay = v.transport === "car" || carSlots.has(i);
    if (i === 0 && firstHalf) raw.push(lightDay("arrive", c, carDay, i, usedFood, usedStops));
    else if (i === n - 1 && lastHalf) raw.push(lightDay("leave", c, carDay, i, usedFood, usedStops));
    else if (!cand) raw.push(lightDay("rest", c, carDay, i, usedFood, usedStops));
    else {
      const late = v.returnTime === "late" || (v.returnTime === "mixed" && i % 2 === 0 && cand.way < HEAVY);
      const out = late && !c.small && !(i === n - 2 && lastHalf && v.returnTime !== "late");
      raw.push(render(cand, c, i, out, usedFood));
    }
  }
  const days: PlannedDay[] = raw.map((d, i) => {
    const dt = date(i);
    const when = dt ? ` · ${new Intl.DateTimeFormat(LOCALE[lang], { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(dt)}` : "";
    return { ...d, heading: `${UI.day[lang]} ${i + 1}${when}` };
  });

  // Cosa è stato rispettato e cosa no, detto chiaramente.
  const notes: string[] = [];
  const names = (ids: string[]) => ids.map((id) => data.days.find((d) => d.id === id)!.title[lang]).join(", ");
  const got = req.want.filter((id) => usedDays.has(id));
  const missed = req.want.filter((id) => !usedDays.has(id));
  if (got.length) notes.push(`${UI.wanted[lang]}: ${names(got)}.`);
  const seasonal = (d: DayPlan | undefined) => !!d && ((!!d.seasons && !d.seasons.includes(c.season)) || (c.rain && !d.rainOk));
  for (const id of missed) {
    notes.push(`${names([id])}: ${UI.wantedKo[lang]} ${(seasonal(data.days.find((d) => d.id === id)) ? UI.noneSeason : UI.noneOther)[lang]}.`);
  }
  if (req.avoid.length) notes.push(`${UI.excluded[lang]}: ${names(req.avoid.filter((id) => !["ferriere", "mare-vietri", "mann", "liberatore", "mare-paestum"].includes(id)))}.`);
  if (req.unread) notes.push(`${UI.notRead[lang]}.`);
  for (const w of c.wanted) {
    if (w === "kids" || w === "food" || [...chosen.values()].some((x) => fit(x.day, w, c) || x.plan.timed.some((s) => s.stop.tags?.includes(w) && w !== "sea"))) continue;
    const options = data.days.filter((d) => d.tags[w]);
    const lab = LABEL[w][lang];
    notes.push(`${lab[0].toUpperCase()}${lab.slice(1)}: ${(options.length && options.every(seasonal) ? UI.noneSeason : UI.noneOther)[lang]}.`);
  }
  if (chosen.size < slots.length - restWanted) notes.push(UI.fewer[lang]);

  const list = [...chosen.values()];
  const tipKeys: (keyof typeof TIPS)[] = ["verify"];
  if (list.some((x) => x.day.tags.coast || x.day.how === "ferry")) tipKeys.push("coast");
  if (c.season === "summer" && !c.rain) tipKeys.push("summer");
  if (v.transport !== "car") tipKeys.push("noCar");
  if (c.kids) tipKeys.push("kids");
  if (list.some((x) => x.day.tags.trail)) tipKeys.push("trail");
  if (!c.rain) tipKeys.push("change");
  const tips = tipKeys.map((k) => TIPS[k][lang].split("|") as [string, string]);

  const summary = [
    `${n} ${(n === 1 ? DAY_UNIT.one : DAY_UNIT.other)[lang]}`,
    LABEL[c.rain ? "rain" : c.season][lang],
    LABEL[v.transport][lang],
    LABEL[v.pace][lang],
    [...c.wanted].map((w) => LABEL[w][lang]).join(", "),
  ].filter(Boolean).join(" · ");

  const text = [
    "A Casa di Marco",
    summary,
    ...days.map((d) => [
      `\n*${d.heading} – ${d.title}*`,
      ...d.items.map((x) => `${clock(x.start)} ${x.title}${x.kind === "travel" && x.text ? ` (${x.text})` : ""}`),
    ].join("\n")),
    "",
    ...tips.slice(0, 1).map(([a, b]) => `${a}: ${b}`),
  ].join("\n");

  return { summary, notes, days, tips, text };
}
