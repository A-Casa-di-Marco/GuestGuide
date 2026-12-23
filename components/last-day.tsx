import { lateOfferTariffs } from "@/lib/content-home";
import type { Lang } from "@/lib/i18n";
import { WHATSAPP_ASJA } from "@/lib/site";

type Copy = {
  title: string;
  bagsTitle: string;
  bags: string;
  bagsAsk: string;
  bagsBook: string;
  lateTitle: string;
  late: string;
  leaveTitle: string;
  leave: string;
  leaveCta: string;
  reviewTitle: string;
  review: string;
};

const COPY: Record<Lang, Copy> = {
  it: {
    title: "Il vostro ultimo giorno",
    bagsTitle: "🧳 Dove lasciare i bagagli",
    bags: "Scriveteci: vi diciamo se quel giorno è possibile lasciarli da noi. In alternativa, vicino alla stazione di Salerno ci sono depositi prenotabili online (circa 4 € al giorno a bagaglio, più il servizio).",
    bagsAsk: "Chiedi su WhatsApp",
    bagsBook: "Depositi in città",
    lateTitle: "⏰ Volete partire più tardi?",
    late: "È possibile solo se concordato con noi, in base alla disponibilità:",
    leaveTitle: "🚆 Verso stazione e aeroporto",
    leave: "Prenotate taxi o navetta il giorno prima e controllate gli orari aggiornati di bus e treni.",
    leaveCta: "Come spostarsi senza auto",
    reviewTitle: "💛 Vi siete trovati bene?",
    review: "Una recensione sul sito dove avete prenotato ci aiuta tantissimo: dopo il check-out riceverete l’invito nell’app o via email. Se qualcosa non è andato bene, ditecelo prima: vogliamo rimediare.",
  },
  en: {
    title: "Your last day",
    bagsTitle: "🧳 Where to leave your luggage",
    bags: "Message us: we will tell you if you can leave it with us that day. Otherwise, near Salerno station there are luggage deposits you can book online (about €4 per bag per day, plus a service fee).",
    bagsAsk: "Ask on WhatsApp",
    bagsBook: "Luggage storage in town",
    lateTitle: "⏰ Want to leave later?",
    late: "Only if agreed with us, depending on availability:",
    leaveTitle: "🚆 To the station and airport",
    leave: "Book your taxi or shuttle the day before and check the latest bus and train times.",
    leaveCta: "Getting around without a car",
    reviewTitle: "💛 Did you enjoy your stay?",
    review: "A review on the site where you booked helps us a lot: after check-out you will get an invitation in the app or by email. If something was not right, please tell us first: we want to fix it.",
  },
  es: {
    title: "Vuestro último día",
    bagsTitle: "🧳 Dónde dejar el equipaje",
    bags: "Escribidnos: os diremos si ese día podéis dejarlo con nosotros. Si no, cerca de la estación de Salerno hay consignas que se reservan online (unos 4 € al día por maleta, más el servicio).",
    bagsAsk: "Preguntar por WhatsApp",
    bagsBook: "Consignas en la ciudad",
    lateTitle: "⏰ ¿Queréis salir más tarde?",
    late: "Solo si se acuerda con nosotros, según disponibilidad:",
    leaveTitle: "🚆 Hacia la estación y el aeropuerto",
    leave: "Reservad taxi o traslado el día anterior y comprobad los horarios actualizados de buses y trenes.",
    leaveCta: "Moverse sin coche",
    reviewTitle: "💛 ¿Os ha gustado?",
    review: "Una reseña en la web donde reservasteis nos ayuda muchísimo: tras el check-out recibiréis la invitación en la app o por email. Si algo no ha ido bien, decídnoslo antes: queremos solucionarlo.",
  },
  fr: {
    title: "Votre dernier jour",
    bagsTitle: "🧳 Où laisser les bagages",
    bags: "Écrivez-nous : nous vous dirons si vous pouvez les laisser chez nous ce jour-là. Sinon, près de la gare de Salerne, il y a des consignes réservables en ligne (environ 4 € par jour et par bagage, plus les frais de service).",
    bagsAsk: "Demander sur WhatsApp",
    bagsBook: "Consignes en ville",
    lateTitle: "⏰ Envie de partir plus tard ?",
    late: "Uniquement en accord avec nous, selon disponibilité :",
    leaveTitle: "🚆 Vers la gare et l’aéroport",
    leave: "Réservez taxi ou navette la veille et vérifiez les horaires à jour des bus et des trains.",
    leaveCta: "Se déplacer sans voiture",
    reviewTitle: "💛 Le séjour vous a plu ?",
    review: "Un avis sur le site où vous avez réservé nous aide beaucoup : après le check-out, vous recevrez l’invitation dans l’app ou par e-mail. Si quelque chose n’allait pas, dites-le-nous d’abord : nous voulons y remédier.",
  },
  de: {
    title: "Euer letzter Tag",
    bagsTitle: "🧳 Wohin mit dem Gepäck",
    bags: "Schreibt uns: Wir sagen euch, ob ihr es an dem Tag bei uns lassen könnt. Alternativ gibt es am Bahnhof Salerno online buchbare Gepäckaufbewahrungen (etwa 4 € pro Tag und Gepäckstück, plus Servicegebühr).",
    bagsAsk: "Per WhatsApp fragen",
    bagsBook: "Aufbewahrung in der Stadt",
    lateTitle: "⏰ Später abreisen?",
    late: "Nur nach Absprache mit uns und je nach Verfügbarkeit:",
    leaveTitle: "🚆 Zum Bahnhof und Flughafen",
    leave: "Bucht Taxi oder Shuttle am Vortag und prüft die aktuellen Bus- und Zugzeiten.",
    leaveCta: "Unterwegs ohne Auto",
    reviewTitle: "💛 Hat es euch gefallen?",
    review: "Eine Bewertung auf der Seite, auf der ihr gebucht habt, hilft uns sehr: Nach dem Check-out bekommt ihr die Einladung in der App oder per E-Mail. Wenn etwas nicht gepasst hat, sagt es uns bitte zuerst: Wir möchten es in Ordnung bringen.",
  },
};

const BTN = "inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-semibold no-underline";
const PRIMARY = `${BTN} bg-primary text-primary-foreground`;
const LIGHT = `${BTN} border border-border bg-card text-card-foreground`;
const CARD = "rounded-[12px] bg-secondary p-4 text-secondary-foreground";

/** Consigli per l'ultimo giorno: bagagli, partenza posticipata, spostamenti, recensione. */
export function LastDay({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="ultimo-giorno" className="mt-10 scroll-mt-32">
      <h2 className="font-serif text-2xl text-foreground sm:text-[28px]">{c.title}</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className={CARD}>
          <h3 className="text-base font-bold">{c.bagsTitle}</h3>
          <p className="mb-3 mt-1 text-[15px]">{c.bags}</p>
          <div className="flex flex-wrap gap-2">
            <a className={PRIMARY} href={WHATSAPP_ASJA} target="_blank" rel="noreferrer">
              {c.bagsAsk}
            </a>
            <a className={LIGHT} href="https://radicalstorage.com/it/deposito-bagagli/salerno" target="_blank" rel="noreferrer">
              {c.bagsBook}
            </a>
          </div>
        </div>
        <div className={CARD}>
          <h3 className="text-base font-bold">{c.lateTitle}</h3>
          <p className="mb-3 mt-1 text-[15px]">{c.late}</p>
          <div className="flex flex-wrap gap-2">
            {lateOfferTariffs.map((t) => (
              <span key={t} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold text-card-foreground">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className={CARD}>
          <h3 className="text-base font-bold">{c.leaveTitle}</h3>
          <p className="mb-3 mt-1 text-[15px]">{c.leave}</p>
          <a className={LIGHT} href={`/permanenza/trasporti?lang=${lang}#arrivo`}>
            {c.leaveCta}
          </a>
        </div>
        <div className={CARD}>
          <h3 className="text-base font-bold">{c.reviewTitle}</h3>
          <p className="mb-0 mt-1 text-[15px]">{c.review}</p>
        </div>
      </div>
    </section>
  );
}
