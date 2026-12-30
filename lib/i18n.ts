export type Lang = "it" | "en" | "es" | "fr" | "de";

export const LANGS: Lang[] = ["it", "en", "es", "fr", "de"];

export const LANG_LABEL: Record<Lang, string> = {
  it: "Italiano",
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

export function isLang(v: unknown): v is Lang {
  return v === "it" || v === "en" || v === "es" || v === "fr" || v === "de";
}

export function parseLang(v: string | null | undefined): Lang {
  return isLang(v) ? v : "it";
}

/** Prima lingua supportata tra le preferenze del browser; inglese per tutte le altre. */
export function pickLang(preferred: readonly string[]): Lang {
  for (const p of preferred) {
    const code = p.trim().slice(0, 2).toLowerCase();
    if (isLang(code)) return code;
  }
  return preferred.length ? "en" : "it";
}

/**
 * Testi condivisi verbatim da public/index.html + public/checkin.html.
 * Fonte indicata per ogni chiave. Nessun rewrite: copia esatta IT + traduzioni data-*.
 */
export const ui = {
  brand: {
    it: "Guida per gli Ospiti",
    en: "Guest Guide",
    es: "Guía para huéspedes",
    fr: "Guide des invités",
    de: "Gäste-Guide",
  },
  nav: {
    home: { it: "Home", en: "Home", es: "Inicio", fr: "Accueil", de: "Start" },
    "check-in": { it: "Check-In", en: "Check-in", es: "Check-in", fr: "Check-in", de: "Check-in" },
    permanenza: { it: "Soggiorno", en: "Stay", es: "Estancia", fr: "Séjour", de: "Aufenthalt" },
    "check-out": { it: "Check-Out", en: "Check-out", es: "Check-out", fr: "Check-out", de: "Check-out" },
  },
  changeLanguage: {
    it: "Cambia lingua",
    en: "Change language",
    es: "Cambiar idioma",
    fr: "Changer de langue",
    de: "Sprache ändern",
  },
  contacts: {
    it: "Contatti",
    en: "Contacts",
    es: "Contactos",
    fr: "Contacts",
    de: "Kontakte",
  },
  openContacts: {
    it: "Apri contatti",
    en: "Open contacts",
    es: "Abrir contactos",
    fr: "Ouvrir les contacts",
    de: "Kontakte öffnen",
  },
  lightTheme: { it: "Tema chiaro", en: "Light theme", es: "Tema claro", fr: "Thème clair", de: "Helles Theme" },
  darkTheme: { it: "Tema scuro", en: "Dark theme", es: "Tema oscuro", fr: "Thème sombre", de: "Dunkles Theme" },
  saveGuide: {
    it: "📲 Salva questa guida sul telefono",
    en: "📲 Save this guide on your phone",
    es: "📲 Guarda esta guía en tu teléfono",
    fr: "📲 Enregistrer ce guide sur le téléphone",
    de: "📲 Speichert diesen Guide auf dem Handy",
  },
  saveAndroid: {
    it: "<strong>Android:</strong> apri il menu del browser ⋮ e scegli “Aggiungi alla schermata Home”. Verrà salvato un collegamento veloce al sito.",
    en: "<strong>Android:</strong> open the browser menu ⋮ and choose “Add to Home screen”. A quick shortcut to the website will be saved.",
    es: "<strong>Android:</strong> abre el menú del navegador ⋮ y elige “Añadir a pantalla de inicio”. Se guardará un acceso rápido al sitio.",
    fr: "<strong>Android :</strong> ouvrez le menu du navigateur ⋮ et choisissez “Ajouter à l’écran d’accueil”. Un raccourci rapide vers le site sera enregistré.",
    de: "<strong>Android:</strong> öffnet das Browsermenü ⋮ und wählt „Zum Startbildschirm hinzufügen“. Es wird eine Schnellverknüpfung zur Website gespeichert.",
  },
  saveIPhone: {
    it: "<strong>iPhone:</strong> apri il sito con Safari, premi Condividi e scegli “Aggiungi alla schermata Home”.",
    en: "<strong>iPhone:</strong> open the site with Safari, tap Share and choose “Add to Home Screen”.",
    es: "<strong>iPhone:</strong> abre el sitio con Safari, toca Compartir y elige “Añadir a pantalla de inicio”.",
    fr: "<strong>iPhone :</strong> ouvrez le site avec Safari, touchez Partager puis “Ajouter à l’écran d’accueil”.",
    de: "<strong>iPhone:</strong> öffnet die Website mit Safari, tippt auf Teilen und wählt „Zum Startbildschirm hinzufügen“.",
  },
  enlargeImage: {
    it: "Ingrandisci immagine",
    en: "Enlarge image",
    es: "Ampliar imagen",
    fr: "Agrandir l’image",
    de: "Bild vergrößern",
  },
  closeViewer: {
    it: "Chiudi visualizzazione",
    en: "Close viewer",
    es: "Cerrar vista",
    fr: "Fermer la vue",
    de: "Ansicht schließen",
  },
  zoomIn: { it: "Ingrandisci", en: "Zoom in", es: "Acercar", fr: "Zoom avant", de: "Vergrößern" },
  zoomOut: { it: "Riduci", en: "Zoom out", es: "Alejar", fr: "Zoom arrière", de: "Verkleinern" },
  previousSlide: {
    it: "Card precedente",
    en: "Previous card",
    es: "Tarjeta anterior",
    fr: "Carte précédente",
    de: "Vorherige Karte",
  },
  nextSlide: {
    it: "Card successiva",
    en: "Next card",
    es: "Tarjeta siguiente",
    fr: "Carte suivante",
    de: "Nächste Karte",
  },
  regoleSlideTitle: {
    it: "Regole della casa",
    en: "House rules",
    es: "Normas de la casa",
    fr: "Règles de la maison",
    de: "Hausregeln",
  },
  regoleSlideHint: {
    it: "Nella sezione <strong>La Casa</strong> trovate le istruzioni su come funzionano tutte le cose in casa.",
    en: "In the <strong>The House</strong> section you will find instructions on how everything in the house works.",
    es: "En la sección <strong>La Casa</strong> encontraréis las instrucciones de cómo funcionan las cosas de la casa.",
    fr: "Dans la section <strong>La Maison</strong>, vous trouverez les instructions sur le fonctionnement de la maison.",
    de: "Im Abschnitt <strong>Das Haus</strong> findet ihr Anleitungen, wie alles im Haus funktioniert.",
  },
  regoleSlideConfirm: {
    it: "Quando hai finito, mandaci un messaggio per confermare di aver preso completa visione del regolamento e di accettarlo.",
    en: "When you are done, send us a message confirming that you have fully read and accept the regulations.",
    es: "Cuando termines, envíanos un mensaje confirmando que has leído por completo y aceptas el reglamento.",
    fr: "Quand vous avez terminé, envoyez-nous un message confirmant que vous avez pris complète connaissance du règlement et que vous l'acceptez.",
    de: "Wenn Sie fertig sind, senden Sie uns eine Nachricht zur Bestätigung, dass Sie die Ordnung vollständig gelesen und akzeptiert haben.",
  },
  regoleSlideLead: {
    it: "Prima di tutto leggete le <strong>regole della casa</strong>: bastano pochi minuti. Alla fine trovate il <strong>codice della KeyBox</strong> e il percorso fino a casa.",
    en: "First of all, please read the <strong>house rules</strong>: it only takes a few minutes. At the end you will find the <strong>KeyBox code</strong> and the route to the house.",
    es: "Antes de nada, leed las <strong>normas de la casa</strong>: bastan pocos minutos. Al final encontraréis el <strong>código de la KeyBox</strong> y el camino hasta la casa.",
    fr: "Avant tout, lisez les <strong>règles de la maison</strong> : quelques minutes suffisent. À la fin, vous trouverez le <strong>code de la KeyBox</strong> et le trajet jusqu’à la maison.",
    de: "Lest bitte zuerst die <strong>Hausregeln</strong>: Es dauert nur wenige Minuten. Am Ende findet ihr den <strong>Code der KeyBox</strong> und den Weg zum Haus.",
  },
  rulesNext: {
    it: "Letto, avanti",
    en: "Read, continue",
    es: "Leído, seguir",
    fr: "Lu, continuer",
    de: "Gelesen, weiter",
  },
  rulesBack: {
    it: "Torna indietro",
    en: "Go back",
    es: "Volver atrás",
    fr: "Revenir en arrière",
    de: "Zurück",
  },
  rulesKeyTitle: {
    it: "Le più importanti",
    en: "The most important ones",
    es: "Las más importantes",
    fr: "Les plus importantes",
    de: "Die wichtigsten",
  },
  rulesKeyPoints: {
    it: ["Check-out entro le 10:00", "Solo le persone indicate nella prenotazione", "Niente feste, silenzio dalle 23:00 alle 7:00", "Vietato fumare in casa", "Raccolta differenziata obbligatoria", "Luci e aria condizionata spente quando uscite"],
    en: ["Check-out by 10:00", "Only the people named in the booking", "No parties, quiet from 23:00 to 7:00", "No smoking inside the house", "Waste sorting is mandatory", "Lights and air conditioning off when you go out"],
    es: ["Check-out antes de las 10:00", "Solo las personas indicadas en la reserva", "Sin fiestas, silencio de 23:00 a 7:00", "Prohibido fumar dentro de la casa", "Separar la basura es obligatorio", "Luces y aire acondicionado apagados al salir"],
    fr: ["Check-out avant 10h00", "Uniquement les personnes indiquées dans la réservation", "Pas de fêtes, silence de 23h00 à 7h00", "Interdiction de fumer dans la maison", "Tri des déchets obligatoire", "Lumières et climatisation éteintes quand vous sortez"],
    de: ["Check-out bis 10:00 Uhr", "Nur die in der Buchung genannten Personen", "Keine Partys, Ruhe von 23:00 bis 7:00 Uhr", "Rauchen im Haus verboten", "Mülltrennung ist Pflicht", "Licht und Klimaanlage aus, wenn ihr das Haus verlasst"],
  },
  rulesCode: {
    it: "Regole accettate, grazie! Il codice della KeyBox è:",
    en: "Rules accepted, thank you! The KeyBox code is:",
    es: "Normas aceptadas, ¡gracias! El código de la KeyBox es:",
    fr: "Règles acceptées, merci ! Le code de la KeyBox est :",
    de: "Regeln akzeptiert, danke! Der Code der KeyBox ist:",
  },
  rulesResendHint: {
    it: "Se WhatsApp non si è aperto, mandateci la conferma da qui:",
    en: "If WhatsApp did not open, send us the confirmation from here:",
    es: "Si WhatsApp no se ha abierto, enviadnos la confirmación desde aquí:",
    fr: "Si WhatsApp ne s’est pas ouvert, envoyez-nous la confirmation d’ici :",
    de: "Falls sich WhatsApp nicht geöffnet hat, schickt uns die Bestätigung von hier:",
  },
  rulesResend: {
    it: "Invia la conferma su WhatsApp",
    en: "Send the confirmation on WhatsApp",
    es: "Enviar la confirmación por WhatsApp",
    fr: "Envoyer la confirmation sur WhatsApp",
    de: "Bestätigung per WhatsApp senden",
  },
  rulesAcceptHint: {
    it: "Toccando il pulsante si apre WhatsApp con la conferma già scritta: vi basta inviarla. Il codice per le chiavi compare in questa pagina.",
    en: "Tapping the button opens WhatsApp with the confirmation already written: just send it. The key code appears on this page.",
    es: "Al tocar el botón se abre WhatsApp con la confirmación ya escrita: solo tenéis que enviarla. El código para las llaves aparece en esta página.",
    fr: "En touchant le bouton, WhatsApp s’ouvre avec la confirmation déjà écrite : il suffit de l’envoyer. Le code pour les clés s’affiche sur cette page.",
    de: "Beim Tippen auf die Schaltfläche öffnet sich WhatsApp mit der fertigen Bestätigung: Ihr müsst sie nur senden. Der Code für die Schlüssel erscheint auf dieser Seite.",
  },
  rulesAccept: {
    it: "Accettiamo tutte le regole",
    en: "We accept all the rules",
    es: "Aceptamos todas las normas",
    fr: "Nous acceptons toutes les règles",
    de: "Wir akzeptieren alle Regeln",
  },
  rulesAccepted: {
    it: "Regole accettate, grazie!",
    en: "Rules accepted, thank you!",
    es: "Normas aceptadas, ¡gracias!",
    fr: "Règles acceptées, merci !",
    de: "Regeln akzeptiert, danke!",
  },
  btnRules: {
    it: "Regole della casa",
    en: "House rules",
    es: "Normas de la casa",
    fr: "Règles de la maison",
    de: "Hausregeln",
  },
  btnLaCasa: {
    it: "La Casa",
    en: "The House",
    es: "La Casa",
    fr: "La Maison",
    de: "Das Haus",
  },
  btnWhatsappAck: {
    it: "Ho preso visione delle regole",
    en: "I have read the rules",
    es: "He leído las normas",
    fr: "J'ai lu les règles",
    de: "Ich habe die Regeln gelesen",
  },
  btnEmailAck: {
    it: "Conferma via email",
    en: "Confirm by email",
    es: "Confirmar por correo",
    fr: "Confirmer par e-mail",
    de: "Per E-Mail bestätigen",
  },
  waAckMessage: {
    it: "Ciao! Ho preso completa visione del regolamento della casa e lo accetto.",
    en: "Hi! I have fully read and accept the house regulations.",
    es: "¡Hola! He leído por completo el reglamento de la casa y lo acepto.",
    fr: "Bonjour ! J'ai pris complète connaissance du règlement de la maison et je l'accepte.",
    de: "Hallo! Ich habe die Hausordnung vollständig gelesen und akzeptiere sie.",
  },
  emailAckSubject: {
    it: "L'ospite ha preso completa visione del regolamento della casa e lo accetta",
    en: "The guest has fully read and accepts the house regulations",
    es: "El huésped ha leído por completo el reglamento de la casa y lo acepta",
    fr: "L'invité a pris complète connaissance du règlement de la maison et l'accepte",
    de: "Der Gast hat die Hausordnung vollständig gelesen und akzeptiert sie",
  },
} as const;

export type UiKey = keyof typeof ui;
