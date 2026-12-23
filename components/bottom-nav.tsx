import { BedDouble, House, KeyRound, LogOut, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { home: House, "check-in": KeyRound, permanenza: BedDouble, "check-out": LogOut };

export type NavTab = { id: string; href: string; label: string };

/** Su telefono la navigazione sta in basso, dove arriva il pollice. */
export function BottomNav({ tabs, active, label }: { tabs: NavTab[]; active: string; label: string }) {
  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] text-card-foreground md:hidden"
    >
      <ul className="m-0 grid list-none grid-cols-4 p-0">
        {tabs.map((t) => {
          const Icon = ICONS[t.id] ?? House;
          const on = t.id === active;
          return (
            <li key={t.id}>
              <a
                href={t.href}
                aria-current={on ? "page" : undefined}
                className={`flex h-16 flex-col items-center justify-center gap-1 text-xs no-underline ${on ? "font-bold text-primary" : "font-medium text-card-foreground"}`}
              >
                <span className={`flex h-7 w-12 items-center justify-center rounded-full ${on ? "bg-primary text-primary-foreground" : ""}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                </span>
                {t.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
