import type { Lang } from "./i18n";

type T5 = Record<Lang, string>;
const t = (it: string, en: string, es: string, fr: string, de: string): T5 => ({ it, en, es, fr, de });
const same = (s: string): T5 => t(s, s, s, s, s);

/** Condizioni che una tappa o una giornata può richiedere. */
export type Needs = {
  /** stagioni in cui ha senso */
  seasons?: ("summer" | "spring" | "winter")[];
  /** va bene anche con la pioggia (al coperto) */
  rainOk?: boolean;
  /** camminata richiesta: 1 facile, 2 media, 3 impegnativa */
  effort?: 1 | 2 | 3;
  /** no con bambini piccoli */
  noSmallKids?: boolean;
  /** solo in auto */
  carOnly?: boolean;
  /** solo se è stata chiesta questa esperienza o questo interesse */
  onlyFor?: string[];
};

export type Stop = Needs & {
  /** titolo italiano della scheda in "Luoghi da visitare" (testi, foto e mappa vengono da lì) */
  place?: string;
  /** tappa senza scheda */
  title?: T5;
  desc?: T5;
  maps?: string;
  /** durata della visita, minuti */
  min: number;
  /** spostamento dalla tappa precedente, minuti [auto, senza auto] */
  hop?: [number, number];
  /** chiude presto: siti archeologici, musei, sentieri con luce */
  daylight?: boolean;
  /** giorno di chiusura abituale (0 = domenica) */
  closed?: number;
  tags?: string[];
};

export type DayPlan = Needs & {
  id: string;
  title: T5;
  /** zona per i consigli su dove mangiare */
  zone: string;
  /** viaggio da casa, minuti solo andata: auto; senza auto (null = non fattibile) */
  car: number;
  pub: number | null;
  /** come arrivarci senza auto */
  how?: "bus" | "ferry" | "train" | "taxi";
  /** meglio non usare l'auto anche se c'è */
  preferPub?: boolean;
  /** quanto risponde a ogni interesse, 1-3 */
  tags: Record<string, number>;
  /** affollamento 0-3 */
  crowd: number;
  /** la prima tappa è il motivo della giornata: non si toglie mai */
  stops: Stop[];
};

const FREE_TIME = {
  salernoShop: t("Shopping in Corso Vittorio Emanuele", "Shopping in Corso Vittorio Emanuele", "Compras en Corso Vittorio Emanuele", "Shopping sur Corso Vittorio Emanuele", "Shopping im Corso Vittorio Emanuele"),
  salernoShopD: t("La via pedonale dei negozi, tra la stazione e il centro storico.", "The pedestrian shopping street between the station and the old town.", "La calle peatonal de las tiendas, entre la estación y el centro histórico.", "La rue piétonne des boutiques, entre la gare et le centre historique.", "Die Fußgänger- und Einkaufsstraße zwischen Bahnhof und Altstadt."),
};

/** Ogni giornata è un giro reale: tappe vicine tra loro, in ordine di strada. */
export const DAYS: DayPlan[] = [
  {
    id: "salerno", title: t("Salerno: centro storico e mare", "Salerno: old town and seafront", "Salerno: centro histórico y mar", "Salerne : vieille ville et bord de mer", "Salerno: Altstadt und Meer"),
    zone: "salerno", car: 15, pub: 35, how: "bus", crowd: 0, effort: 1, tags: { culture: 3, shopping: 3, food: 2, romantic: 1, kids: 1, sea_walk: 2 },
    stops: [
      { place: "Cattedrale di Salerno", min: 45, rainOk: true },
      { place: "Via Mercanti", min: 45, hop: [5, 5], tags: ["shopping"] },
      { place: "Giardino della Minerva", min: 60, hop: [15, 15], daylight: true, closed: 1, tags: ["nature", "romantic"] },
      { title: FREE_TIME.salernoShop, desc: FREE_TIME.salernoShopD, maps: "Corso Vittorio Emanuele, Salerno", min: 60, hop: [15, 15], onlyFor: ["shopping"], tags: ["shopping"] },
      { place: "Lungomare di Salerno", min: 45, hop: [10, 10] },
      { place: "Piazza della Libertà", min: 30, hop: [10, 10] },
    ],
  },
  {
    id: "castello", title: t("Castello di Arechi e panorami", "Arechi Castle and views", "Castillo de Arechi y vistas", "Château d’Arechi et panoramas", "Burg Arechi und Ausblicke"),
    zone: "salerno", car: 20, pub: 45, how: "taxi", crowd: 0, effort: 2, tags: { nature: 2, culture: 2, romantic: 2, kids: 3 },
    stops: [
      { place: "Castello di Arechi", min: 90, daylight: true, closed: 1 },
      { place: "Acquedotto medievale (Ponte dei Diavoli)", min: 20, hop: [15, 25] },
      { place: "Stazione Marittima di Zaha Hadid", min: 30, hop: [10, 20] },
      { place: "Villa Comunale", min: 30, hop: [5, 10], tags: ["kids"] },
      { place: "La Bastiglia", min: 40, hop: [15, 0], effort: 2, carOnly: true, daylight: true, onlyFor: ["nature", "romantic"] },
    ],
  },
  {
    id: "musei", title: t("Musei di Salerno, al coperto", "Salerno museums, indoors", "Museos de Salerno, a cubierto", "Musées de Salerne, à l’abri", "Museen in Salerno, im Trockenen"),
    zone: "salerno", car: 15, pub: 35, how: "bus", crowd: 0, effort: 1, rainOk: true, tags: { culture: 3, museums: 2, kids: 1 },
    stops: [
      { place: "Museo Archeologico Provinciale", min: 75, closed: 1 },
      { place: "Museo Diocesano", min: 60, hop: [5, 5], closed: 3 },
      { place: "Museo Virtuale della Scuola Medica Salernitana", min: 45, hop: [5, 5], closed: 1, tags: ["kids"] },
      { place: "Complesso di San Pietro a Corte", min: 30, hop: [5, 5] },
    ],
  },
  {
    id: "spiaggia-salerno", title: t("Mare comodo a Salerno", "Easy beach day in Salerno", "Playa cómoda en Salerno", "Plage facile à Salerne", "Bequemer Strandtag in Salerno"),
    zone: "salerno", car: 20, pub: 40, how: "bus", crowd: 1, effort: 1, seasons: ["summer"], tags: { sea: 3, sea_easy: 2, sea_lido: 1, kids: 2 },
    stops: [
      { place: "Spiaggia Mercatello", min: 210 },
      { place: "Lungomare di Salerno", min: 45, hop: [10, 20] },
    ],
  },
  {
    id: "vietri", title: t("Vietri: ceramiche e borgo", "Vietri: ceramics and village", "Vietri: cerámica y pueblo", "Vietri : céramique et village", "Vietri: Keramik und Dorf"),
    zone: "vietri", car: 25, pub: 60, how: "bus", crowd: 1, effort: 1, tags: { villages: 3, shopping: 3, coast: 2, local: 3, romantic: 1, sea_walk: 3 },
    stops: [
      { place: "Vietri sul Mare", min: 105, tags: ["shopping"] },
      { place: "Cetara", min: 90, hop: [15, 25], tags: ["food", "local"] },
      { title: t("Passeggiata a Marina di Vietri", "Walk in Marina di Vietri", "Paseo por Marina di Vietri", "Promenade à Marina di Vietri", "Spaziergang in Marina di Vietri"), desc: t("Il lungomare sotto il borgo, con vista sui Due Fratelli.", "The seafront below the village, with a view of the Due Fratelli rocks.", "El paseo marítimo bajo el pueblo, con vistas a los Due Fratelli.", "Le bord de mer sous le village, avec vue sur les Due Fratelli.", "Die Promenade unterhalb des Dorfs mit Blick auf die Due-Fratelli-Felsen."), maps: "Marina di Vietri, Vietri sul Mare", min: 45, hop: [15, 25], tags: ["sea"] },
    ],
  },
  {
    id: "mare-vietri", title: t("Mare a Vietri", "Beach day in Vietri", "Playa en Vietri", "Plage à Vietri", "Strandtag in Vietri"),
    zone: "vietri", car: 25, pub: 65, how: "bus", crowd: 2, effort: 1, seasons: ["summer"], tags: { sea: 3, sea_beautiful: 3, sea_lido: 3, sea_easy: 1, coast: 2 },
    stops: [
      { place: "Spiaggia La Baia - Vietri", min: 210 },
      { title: t("Gelato e ceramiche a Vietri", "Ice cream and ceramics in Vietri", "Helado y cerámica en Vietri", "Glace et céramique à Vietri", "Eis und Keramik in Vietri"), desc: t("Dopo il mare salite in paese per un gelato artigianale e le botteghe.", "After the beach head up to the village for artisan ice cream and the workshops.", "Después de la playa subid al pueblo a por un helado artesanal y los talleres.", "Après la plage, montez au village pour une glace artisanale et les ateliers.", "Nach dem Strand geht es ins Dorf: handgemachtes Eis und Werkstätten."), maps: "Eco del Mare gelateria Vietri sul Mare", min: 60, hop: [10, 15], tags: ["villages", "shopping"] },
    ],
  },
  {
    id: "minori", title: t("Maiori e Minori: la Costiera tranquilla", "Maiori and Minori: the quiet Coast", "Maiori y Minori: la Costa tranquila", "Maiori et Minori : la Côte tranquille", "Maiori und Minori: die ruhige Küste"),
    zone: "minori", car: 55, pub: 85, how: "bus", crowd: 1, effort: 1, tags: { coast: 3, sea: 1, sea_walk: 3, food: 3, villages: 2, local: 2, kids: 1, culture: 1 },
    stops: [
      { place: "Maiori e Minori", min: 90 },
      { place: "Villa Romana di Minori", min: 45, hop: [10, 10], rainOk: true, tags: ["culture"] },
      { title: t("Pausa dolce da Sal De Riso", "Sweet break at Sal De Riso", "Pausa dulce en Sal De Riso", "Pause gourmande chez Sal De Riso", "Süße Pause bei Sal De Riso"), desc: t("La pasticceria più famosa della Costiera: provate la torta ricotta e pere.", "The best-known pastry shop on the Coast: try the ricotta and pear cake.", "La pastelería más famosa de la Costa: probad la tarta de ricotta y pera.", "La pâtisserie la plus connue de la Côte : goûtez le gâteau ricotta et poire.", "Die bekannteste Konditorei der Küste: Probiert die Ricotta-Birnen-Torte."), maps: "Pasticceria Sal De Riso Minori", min: 40, hop: [5, 5], rainOk: true, tags: ["food"] },
      { title: t("Sentiero dei Limoni", "Path of the Lemons", "Sendero de los Limones", "Sentier des Citrons", "Zitronenpfad"), desc: t("L’antica via a gradini tra i limoneti, da Minori a Maiori: circa un’ora con calma.", "The old stepped path through the lemon groves from Minori to Maiori: about an hour at an easy pace.", "El antiguo camino de escalones entre limoneros, de Minori a Maiori: una hora con calma.", "L’ancien chemin en escaliers entre les citronniers, de Minori à Maiori : environ une heure tranquillement.", "Der alte Treppenweg durch die Zitronenhaine von Minori nach Maiori: gemütlich etwa eine Stunde."), maps: "Sentiero dei Limoni, Minori", min: 75, hop: [5, 5], effort: 2, noSmallKids: true, daylight: true, onlyFor: ["nature", "trail"], tags: ["nature", "trail"] },
    ],
  },
  {
    id: "ravello", title: t("Ravello, ville e panorami", "Ravello, villas and views", "Ravello, villas y vistas", "Ravello, villas et panoramas", "Ravello, Villen und Ausblicke"),
    zone: "ravello", car: 65, pub: 110, how: "bus", crowd: 2, effort: 2, tags: { coast: 3, romantic: 3, nature: 2, culture: 2, villages: 2 },
    stops: [
      { place: "Ravello", min: 165, daylight: true },
      { title: t("Sosta ad Atrani", "Stop in Atrani", "Parada en Atrani", "Halte à Atrani", "Halt in Atrani"), desc: t("La piazzetta e la spiaggia sotto gli archi, lontano dalla folla di Amalfi.", "The little square and the beach under the arches, away from the Amalfi crowds.", "La placita y la playa bajo los arcos, lejos de la multitud de Amalfi.", "La petite place et la plage sous les arches, loin de la foule d’Amalfi.", "Der kleine Platz und der Strand unter den Bögen, fern vom Trubel in Amalfi."), maps: "Atrani", min: 60, hop: [20, 35], tags: ["villages", "romantic"] },
    ],
  },
  {
    id: "amalfi", title: t("Amalfi e Atrani", "Amalfi and Atrani", "Amalfi y Atrani", "Amalfi et Atrani", "Amalfi und Atrani"),
    zone: "amalfi", car: 70, pub: 85, how: "ferry", preferPub: true, crowd: 3, effort: 1, tags: { coast: 3, culture: 2, romantic: 2, villages: 2, shopping: 1 },
    stops: [
      { place: "Amalfi e Duomo di Sant'Andrea", min: 150 },
      { place: "Atrani", min: 60, hop: [15, 15], tags: ["villages"] },
      { title: t("Museo della Carta di Amalfi", "Amalfi Paper Museum", "Museo del Papel de Amalfi", "Musée du Papier d’Amalfi", "Papiermuseum Amalfi"), desc: t("Un’antica cartiera dove si vede come nasceva la carta a mano di Amalfi.", "An old mill showing how Amalfi’s handmade paper was produced.", "Una antigua papelera donde se ve cómo nacía el papel hecho a mano de Amalfi.", "Une ancienne papeterie où l’on voit naître le papier artisanal d’Amalfi.", "Eine alte Papiermühle, in der man sieht, wie das handgeschöpfte Papier entstand."), maps: "Museo della Carta, Amalfi", min: 60, hop: [20, 20], onlyFor: ["culture", "museums"], rainOk: true, tags: ["culture"] },
    ],
  },
  {
    id: "ferriere", title: t("Amalfi verde: Valle delle Ferriere", "Green Amalfi: Valle delle Ferriere", "Amalfi verde: Valle delle Ferriere", "Amalfi côté nature : Valle delle Ferriere", "Grünes Amalfi: Valle delle Ferriere"),
    zone: "amalfi", car: 70, pub: 85, how: "ferry", preferPub: true, crowd: 1, effort: 3, seasons: ["summer", "spring"], noSmallKids: true, tags: { nature: 3, trail: 3, coast: 2 },
    stops: [
      { place: "Valle delle Ferriere", min: 210, daylight: true },
      { title: t("Sosta nel centro di Amalfi", "Stop in Amalfi town", "Parada en el centro de Amalfi", "Pause dans le centre d’Amalfi", "Pause im Zentrum von Amalfi"), desc: t("Il Duomo, una granita al limone e il lungomare prima del rientro.", "The cathedral, a lemon granita and the seafront before heading back.", "La catedral, un granizado de limón y el paseo marítimo antes de volver.", "La cathédrale, un granité au citron et le front de mer avant de rentrer.", "Der Dom, eine Zitronen-Granita und die Uferpromenade vor der Rückfahrt."), maps: "Piazza Duomo, Amalfi", min: 60, hop: [15, 15] },
    ],
  },
  {
    id: "positano", title: same("Positano"), zone: "positano", car: 100, pub: 115, how: "ferry", preferPub: true, crowd: 3, effort: 2, seasons: ["summer", "spring"], tags: { coast: 3, romantic: 3, shopping: 2, sea: 1, sea_beautiful: 1 },
    stops: [
      { place: "Positano", min: 210 },
      { place: "Fiordo di Furore", min: 20, hop: [30, 0], carOnly: true },
    ],
  },
  {
    id: "dei", title: t("Sentiero degli Dei", "Path of the Gods", "Sendero de los Dioses", "Sentier des Dieux", "Pfad der Götter"),
    zone: "agerola", car: 80, pub: null, crowd: 2, effort: 3, seasons: ["summer", "spring"], noSmallKids: true, tags: { nature: 3, trail: 3, coast: 2, romantic: 1 },
    stops: [{ place: "Sentiero degli Dei", min: 270, daylight: true }],
  },
  {
    id: "cava", title: t("Cava de’ Tirreni: Badia e portici", "Cava de’ Tirreni: Abbey and arcades", "Cava de’ Tirreni: Abadía y soportales", "Cava de’ Tirreni : Abbaye et arcades", "Cava de’ Tirreni: Abtei und Arkaden"),
    zone: "cava", car: 25, pub: 65, how: "train", crowd: 0, effort: 1, rainOk: true, tags: { culture: 2, villages: 3, shopping: 2, local: 2, food: 1 },
    stops: [
      { place: "Badia di Cava de’ Tirreni", min: 75 },
      { place: "Centro storico di Cava de’ Tirreni", min: 90, hop: [10, 25], tags: ["shopping"] },
      { place: "Ruderi della Chiesa di Saragnano", min: 30, hop: [10, 0], carOnly: true, onlyFor: ["nature", "culture"] },
    ],
  },
  {
    id: "liberatore", title: t("Monte San Liberatore e Cava", "Monte San Liberatore and Cava", "Monte San Liberatore y Cava", "Monte San Liberatore et Cava", "Monte San Liberatore und Cava"),
    zone: "cava", car: 25, pub: null, crowd: 0, effort: 3, noSmallKids: true, tags: { nature: 3, trail: 3 },
    stops: [
      { place: "Passeggiata sul Monte San Liberatore", min: 150, daylight: true },
      { title: t("Portici di Cava de’ Tirreni", "Arcades of Cava de’ Tirreni", "Soportales de Cava de’ Tirreni", "Arcades de Cava de’ Tirreni", "Arkaden von Cava de’ Tirreni"), desc: t("Riposo meritato tra bar e botteghe sotto i portici.", "A well-earned rest among the cafés and shops under the arcades.", "Descanso merecido entre bares y tiendas bajo los soportales.", "Repos bien mérité entre cafés et boutiques sous les arcades.", "Verdiente Pause zwischen Cafés und Läden unter den Arkaden."), maps: "Corso Umberto I, Cava de' Tirreni", min: 60, hop: [15, 0] },
    ],
  },
  {
    id: "paestum", title: t("Paestum: templi e mozzarella", "Paestum: temples and mozzarella", "Paestum: templos y mozzarella", "Paestum : temples et mozzarella", "Paestum: Tempel und Mozzarella"),
    zone: "paestum", car: 50, pub: 80, how: "train", crowd: 1, effort: 2, tags: { culture: 3, museums: 3, food: 3, local: 3, sea: 1, sea_easy: 1 },
    stops: [
      { place: "Parco Archeologico di Paestum", min: 165, daylight: true },
      { title: t("Caseificio di mozzarella di bufala", "Buffalo mozzarella dairy", "Quesería de mozzarella de búfala", "Fromagerie de mozzarella de bufflonne", "Büffelmozzarella-Käserei"), desc: t("Assaggio e acquisto diretto in uno dei caseifici della zona: al mattino la scelta è migliore.", "Tasting and direct purchase at one of the local dairies: the choice is best in the morning.", "Degustación y compra directa en una de las queserías de la zona: por la mañana hay más variedad.", "Dégustation et achat direct dans l’une des fromageries locales : plus de choix le matin.", "Verkostung und Direktkauf in einer der Käsereien: morgens ist die Auswahl größer."), maps: "caseificio mozzarella di bufala Paestum", min: 40, hop: [10, 0], carOnly: true, rainOk: true, tags: ["food", "local"] },
      { place: "Spiagge libere di Paestum", min: 120, hop: [10, 25], seasons: ["summer"], onlyFor: ["sea"], tags: ["sea"] },
    ],
  },
  {
    id: "mare-paestum", title: t("Mare a Paestum", "Beach day in Paestum", "Playa en Paestum", "Plage à Paestum", "Strandtag in Paestum"),
    zone: "paestum", car: 55, pub: null, crowd: 1, effort: 1, seasons: ["summer"], tags: { sea: 3, sea_easy: 3, sea_lido: 3, kids: 2, local: 1 },
    stops: [
      { place: "Lido Nettuno - Paestum", min: 240 },
      { title: t("Gelato di bufala vista templi", "Buffalo-milk ice cream by the temples", "Helado de búfala junto a los templos", "Glace au lait de bufflonne près des temples", "Büffelmilch-Eis bei den Tempeln"), desc: t("I templi si vedono bene anche da fuori, camminando lungo la via pedonale.", "The temples can also be admired from outside, along the pedestrian road.", "Los templos también se ven bien desde fuera, por la vía peatonal.", "Les temples se voient bien aussi de l’extérieur, depuis la rue piétonne.", "Die Tempel sieht man auch von außen gut, entlang der Fußgängerstraße."), maps: "Via Magna Grecia, Paestum", min: 45, hop: [10, 0] },
    ],
  },
  {
    id: "pompei", title: t("Scavi di Pompei", "Ruins of Pompeii", "Ruinas de Pompeya", "Ruines de Pompéi", "Ausgrabungen von Pompeji"),
    zone: "pompei", car: 45, pub: 80, how: "train", crowd: 2, effort: 2, tags: { culture: 3, museums: 3 },
    stops: [
      { place: "Scavi di Pompei", min: 210, daylight: true },
      { title: t("Centro di Pompei e Santuario", "Pompei town and Sanctuary", "Centro de Pompei y Santuario", "Centre de Pompei et Sanctuaire", "Zentrum von Pompei und Wallfahrtskirche"), desc: t("Una sosta comoda a pochi minuti dagli scavi, prima di ripartire.", "An easy stop a few minutes from the ruins before heading back.", "Una parada cómoda a pocos minutos de las ruinas antes de volver.", "Une halte facile à quelques minutes des ruines avant de repartir.", "Ein bequemer Halt wenige Minuten von den Ausgrabungen vor der Rückfahrt."), maps: "Santuario della Beata Vergine del Rosario di Pompei", min: 40, hop: [5, 15] },
    ],
  },
  {
    id: "ercolano", title: t("Ercolano e Vesuvio", "Herculaneum and Vesuvius", "Herculano y Vesubio", "Herculanum et Vésuve", "Herculaneum und Vesuv"),
    zone: "ercolano", car: 55, pub: 110, how: "train", crowd: 1, effort: 2, tags: { culture: 3, museums: 3, nature: 1 },
    stops: [
      { place: "Scavi di Ercolano", min: 150, daylight: true, closed: 3 },
      { place: "Vesuvio", min: 120, hop: [35, 60], effort: 3, noSmallKids: true, daylight: true, tags: ["nature", "trail"] },
    ],
  },
  {
    id: "napoli", title: t("Napoli: il centro storico", "Naples: the historic centre", "Nápoles: el centro histórico", "Naples : le centre historique", "Neapel: die Altstadt"),
    zone: "napoli", car: 80, pub: 90, how: "train", preferPub: true, crowd: 2, effort: 2, rainOk: true, tags: { culture: 3, food: 3, shopping: 2, museums: 1, local: 1 },
    stops: [
      { place: "Spaccanapoli", min: 90, tags: ["food", "shopping"] },
      { place: "Cappella Sansevero e Cristo Velato", min: 45, hop: [5, 5], closed: 2, tags: ["culture"] },
      { place: "Napoli Sotterranea", min: 80, hop: [10, 10], noSmallKids: true, tags: ["kids"] },
      { place: "Piazza del Plebiscito", min: 45, hop: [25, 25] },
      { place: "Galleria Umberto I", min: 30, hop: [5, 5], tags: ["shopping"] },
    ],
  },
  {
    id: "mann", title: t("Napoli dei musei", "Naples and its museums", "Nápoles y sus museos", "Naples et ses musées", "Neapel und seine Museen"),
    zone: "napoli", car: 80, pub: 90, how: "train", preferPub: true, crowd: 1, effort: 1, rainOk: true, tags: { museums: 3, culture: 3 },
    stops: [
      { place: "Museo Archeologico Nazionale (MANN)", min: 150, closed: 2 },
      { place: "Maschio Angioino (Castel Nuovo)", min: 75, hop: [25, 25], closed: 0 },
      { place: "Castel dell’Ovo e Lungomare", min: 60, hop: [20, 20], tags: ["romantic"] },
    ],
  },
  {
    id: "pietrarsa", title: t("Treni storici a Pietrarsa", "Historic trains at Pietrarsa", "Trenes históricos en Pietrarsa", "Trains historiques à Pietrarsa", "Historische Züge in Pietrarsa"),
    zone: "napoli", car: 60, pub: 100, how: "train", crowd: 0, effort: 1, rainOk: true, tags: { kids: 3, museums: 1 }, onlyFor: ["kids"],
    stops: [{ place: "Museo ferroviario di Pietrarsa", min: 150, closed: 1 }],
  },
  {
    id: "pertosa", title: t("Grotte di Pertosa e Certosa di Padula", "Pertosa Caves and Padula Charterhouse", "Grutas de Pertosa y Cartuja de Padula", "Grottes de Pertosa et Chartreuse de Padula", "Grotten von Pertosa und Kartause von Padula"),
    zone: "interno", car: 60, pub: null, crowd: 0, effort: 1, rainOk: true, tags: { nature: 2, kids: 3, culture: 2, local: 1 },
    stops: [
      { place: "Grotte di Pertosa-Auletta", min: 100 },
      { place: "Certosa di Padula", min: 90, hop: [30, 0], closed: 2, tags: ["culture"] },
    ],
  },
  {
    id: "ranch", title: t("Natura e animali al Terminio", "Nature and animals at Terminio", "Naturaleza y animales en el Terminio", "Nature et animaux au Terminio", "Natur und Tiere am Terminio"),
    zone: "interno", car: 55, pub: null, crowd: 0, effort: 1, seasons: ["summer", "spring"], tags: { kids: 3, nature: 2 }, onlyFor: ["kids"],
    stops: [{ place: "Il Piccolo Ranch – Terminio", min: 210, daylight: true }],
  },
  {
    id: "cilento", title: t("Cilento: Castellabate e Velia", "Cilento: Castellabate and Velia", "Cilento: Castellabate y Velia", "Cilento : Castellabate et Velia", "Cilento: Castellabate und Velia"),
    zone: "cilento", car: 85, pub: null, crowd: 0, effort: 2, tags: { villages: 3, local: 3, nature: 1, culture: 1, sea: 1, sea_beautiful: 2, romantic: 2 },
    stops: [
      { place: "Castellabate", min: 135 },
      { place: "Area archeologica di Velia", min: 90, hop: [45, 0], daylight: true, tags: ["culture"] },
    ],
  },
  {
    id: "caserta", title: same("Reggia di Caserta"), zone: "caserta", car: 65, pub: 120, how: "train", crowd: 1, effort: 2, tags: { culture: 3, museums: 2, romantic: 1 },
    stops: [{ place: "Reggia di Caserta", min: 240, daylight: true, closed: 2 }],
  },
  {
    id: "barca", title: t("La Costiera dal mare", "The Coast from the sea", "La Costa desde el mar", "La Côte depuis la mer", "Die Küste vom Meer aus"),
    zone: "salerno", car: 20, pub: 40, how: "bus", crowd: 1, effort: 1, seasons: ["summer", "spring"], tags: { boat: 3, sea: 2, sea_beautiful: 2, coast: 2, romantic: 2 }, onlyFor: ["boat"],
    stops: [
      { title: t("Tour in barca da Salerno", "Boat tour from Salerno", "Tour en barco desde Salerno", "Tour en bateau depuis Salerne", "Bootstour ab Salerno"), desc: t("Mezza giornata lungo la Costiera con sosta bagno. Prenotate qualche giorno prima e chiedete da quale molo si parte; con mare mosso può saltare.", "Half a day along the Coast with a swim stop. Book a few days ahead and ask which pier it leaves from; it may be cancelled in rough seas.", "Medio día por la Costa con parada para bañarse. Reservad unos días antes y preguntad de qué muelle sale; con mala mar puede cancelarse.", "Une demi-journée le long de la Côte avec pause baignade. Réservez quelques jours avant et demandez le quai de départ ; peut être annulé si la mer est agitée.", "Ein halber Tag entlang der Küste mit Badestopp. Einige Tage vorher buchen und nach dem Anleger fragen; bei Seegang kann die Tour ausfallen."), maps: "tour in barca Costiera Amalfitana Salerno", min: 270 },
      { place: "Piazza della Libertà", min: 40, hop: [10, 10] },
    ],
  },
  {
    id: "capri", title: same("Capri"), zone: "capri", car: 150, pub: 160, how: "ferry", preferPub: true, crowd: 3, effort: 2, seasons: ["summer"], noSmallKids: true, tags: { sea: 1, romantic: 3, nature: 2, shopping: 2 },
    stops: [{ place: "Capri", min: 270 }],
  },
];

/** Cosa assaggiare in ogni zona. */
export const SPECIALTY: Record<string, T5> = {
  vietri: t("alici fritte e delizia al limone", "fried anchovies and lemon delight cake", "boquerones fritos y delicia de limón", "anchois frits et délice au citron", "frittierte Sardellen und Zitronentörtchen"),
  minori: t("’ndunderi, gli gnocchi di ricotta di Minori", "’ndunderi, Minori’s ricotta gnocchi", "’ndunderi, los ñoquis de ricotta de Minori", "’ndunderi, les gnocchis de ricotta de Minori", "’ndunderi, die Ricotta-Gnocchi aus Minori"),
  ravello: t("scialatielli ai frutti di mare", "scialatielli pasta with seafood", "scialatielli con marisco", "scialatielli aux fruits de mer", "Scialatielli mit Meeresfrüchten"),
  amalfi: t("scialatielli ai frutti di mare e dolci al limone", "seafood scialatielli and lemon desserts", "scialatielli con marisco y dulces de limón", "scialatielli aux fruits de mer et desserts au citron", "Scialatielli mit Meeresfrüchten und Zitronendesserts"),
  positano: t("pesce fresco e delizia al limone", "fresh fish and lemon delight cake", "pescado fresco y delicia de limón", "poisson frais et délice au citron", "frischer Fisch und Zitronentörtchen"),
  agerola: t("fiordilatte e pane di Agerola: ottimi per un pranzo al sacco", "Agerola fiordilatte cheese and bread: perfect for a packed lunch", "fiordilatte y pan de Agerola: ideales para un picnic", "fiordilatte et pain d’Agerola : parfaits pour un pique-nique", "Fiordilatte und Brot aus Agerola: ideal fürs Picknick"),
  cava: t("cucina di casa e salumi sotto i portici", "home cooking and cold cuts under the arcades", "cocina casera y embutidos bajo los soportales", "cuisine maison et charcuterie sous les arcades", "Hausmannskost und Wurstwaren unter den Arkaden"),
  paestum: t("mozzarella di bufala e carciofo di Paestum", "buffalo mozzarella and Paestum artichokes", "mozzarella de búfala y alcachofa de Paestum", "mozzarella de bufflonne et artichaut de Paestum", "Büffelmozzarella und Artischocken aus Paestum"),
  pompei: t("un pranzo semplice vicino agli scavi", "a simple lunch near the ruins", "una comida sencilla cerca de las ruinas", "un déjeuner simple près des ruines", "ein einfaches Mittagessen nahe den Ausgrabungen"),
  ercolano: t("pizza e fritti alla napoletana", "Neapolitan pizza and fried snacks", "pizza y fritos napolitanos", "pizza et fritures napolitaines", "neapolitanische Pizza und Frittiertes"),
  napoli: t("pizza, fritti, sfogliatella e babà", "pizza, fried snacks, sfogliatella and babà", "pizza, fritos, sfogliatella y babà", "pizza, fritures, sfogliatella et baba", "Pizza, Frittiertes, Sfogliatella und Babà"),
  interno: t("cucina di montagna, fusilli e carne alla brace", "mountain cooking, fusilli and grilled meat", "cocina de montaña, fusilli y carne a la brasa", "cuisine de montagne, fusilli et grillades", "Bergküche, Fusilli und Gegrilltes"),
  cilento: t("alici di Menaica, fichi e mozzarella nella mortella", "Menaica anchovies, figs and myrtle mozzarella", "anchoas de Menaica, higos y mozzarella en mirto", "anchois de Menaica, figues et mozzarella au myrte", "Menaica-Sardellen, Feigen und Myrten-Mozzarella"),
  caserta: t("mozzarella e pizza casertana", "mozzarella and Caserta-style pizza", "mozzarella y pizza casertana", "mozzarella et pizza de Caserte", "Mozzarella und Pizza aus Caserta"),
  capri: t("insalata caprese e torta caprese", "caprese salad and caprese cake", "ensalada y tarta caprese", "salade caprese et gâteau caprese", "Caprese-Salat und Torta Caprese"),
};

/** Nome della zona per la ricerca dei ristoranti su Maps. */
export const ZONE_MAPS: Record<string, string> = {
  vietri: "Vietri sul Mare", minori: "Minori", ravello: "Ravello", amalfi: "Amalfi", positano: "Positano", agerola: "Agerola", cava: "Cava de' Tirreni",
  paestum: "Paestum", pompei: "Pompei", ercolano: "Ercolano", napoli: "Napoli centro storico", interno: "Padula", cilento: "Castellabate", caserta: "Caserta", capri: "Capri",
};
