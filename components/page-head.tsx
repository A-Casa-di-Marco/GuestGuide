import {
  BookOpen,
  Bus,
  ClipboardList,
  Coffee,
  Cross,
  House,
  KeyRound,
  LogOut,
  Map as MapIcon,
  Route,
  ShoppingBasket,
  SquareParking,
  Utensils,
  type LucideIcon,
} from "lucide-react";

/** Icone delle sezioni: la stessa torna nel menu e in cima alla pagina. */
export const SECTION_ICON: Record<string, LucideIcon> = {
  "check-in": KeyRound,
  "check-out": LogOut,
  manuale: BookOpen,
  regole: ClipboardList,
  mangiare: Utensils,
  luoghi: MapIcon,
  trasporti: Bus,
  spesa: ShoppingBasket,
  colazione: Coffee,
  parcheggio: SquareParking,
  itinerario: Route,
  "farmacie-emergenze": Cross,
};

/** Titolo di pagina con l'icona della sezione. */
export function PageHead({ section, title }: { section: string; title: string }) {
  const Icon = SECTION_ICON[section] ?? House;
  return (
    <div className="flex items-center gap-3.5">
      <span aria-hidden className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Icon className="h-6 w-6" strokeWidth={1.7} />
      </span>
      <h1 className="m-0 min-w-0 hyphens-auto text-[clamp(22px,7.4vw,28px)] text-foreground [overflow-wrap:anywhere] sm:text-4xl">{title}</h1>
    </div>
  );
}
