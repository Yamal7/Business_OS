export type NavEntry = {
  href: string;
  label: string;
  icon:
    | "inbox"
    | "sun"
    | "userPlus"
    | "target"
    | "file"
    | "building"
    | "mapPin"
    | "cube"
    | "scroll"
    | "alert"
    | "wrench"
    | "calendar"
    | "refresh"
    | "layers"
    | "check"
    | "users"
    | "receipt"
    | "book"
    | "archive"
    | "cart"
    | "chart"
    | "settings";
  soon?: boolean;
};

export type NavGroup = {
  id: string;
  title: string;
  items: NavEntry[];
};

const soon = (slug: string) => `/dashboard/soon/${slug}`;

/** IA panelu wg Avero HANDOFF (CRM/ERP), styl wizualny Linear 2026. */
export const topNav: NavEntry[] = [
  { href: "/dashboard/notifications", label: "Skrzynka", icon: "inbox" },
  { href: "/dashboard", label: "Mój dzień", icon: "sun" },
];

export const navGroups: NavGroup[] = [
  {
    id: "sales",
    title: "Sprzedaż",
    items: [
      { href: soon("leady"), label: "Leady", icon: "userPlus", soon: true },
      { href: soon("szanse"), label: "Szanse", icon: "target", soon: true },
      { href: "/dashboard/offers", label: "Oferty", icon: "file" },
    ],
  },
  {
    id: "crm",
    title: "Klienci",
    items: [
      { href: "/dashboard/customers", label: "Firmy i osoby", icon: "building" },
      { href: soon("obiekty"), label: "Obiekty", icon: "mapPin", soon: true },
      {
        href: soon("urzadzenia"),
        label: "Urządzenia",
        icon: "cube",
        soon: true,
      },
      { href: soon("umowy"), label: "Umowy", icon: "scroll", soon: true },
    ],
  },
  {
    id: "service",
    title: "Serwis",
    items: [
      {
        href: soon("zgloszenia"),
        label: "Zgłoszenia",
        icon: "alert",
        soon: true,
      },
      { href: soon("zlecenia"), label: "Zlecenia", icon: "wrench", soon: true },
      {
        href: soon("planowanie"),
        label: "Planowanie",
        icon: "calendar",
        soon: true,
      },
      {
        href: soon("przeglady"),
        label: "Przeglądy",
        icon: "refresh",
        soon: true,
      },
    ],
  },
  {
    id: "projects",
    title: "Projekty",
    items: [
      { href: "/dashboard/projects", label: "Projekty", icon: "layers" },
      { href: soon("zadania"), label: "Zadania", icon: "check", soon: true },
    ],
  },
  {
    id: "finance",
    title: "Finanse i magazyn",
    items: [
      { href: soon("faktury"), label: "Faktury", icon: "receipt", soon: true },
      { href: soon("katalog"), label: "Katalog", icon: "book", soon: true },
      { href: soon("magazyn"), label: "Magazyn", icon: "archive", soon: true },
      { href: soon("zakupy"), label: "Zakupy", icon: "cart", soon: true },
    ],
  },
];

export const bottomNav: NavEntry[] = [
  { href: soon("raporty"), label: "Raporty", icon: "chart", soon: true },
  { href: "/dashboard/settings", label: "Ustawienia", icon: "settings" },
];

export function isActive(href: string, pathname: string): boolean {
  if (href === "/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
