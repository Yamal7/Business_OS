/**
 * Dane syntetyczne — spójne z Avero docs/design/data-scenario.md
 * (firma demonstracyjna, bez sekretów i realnych klientów produkcyjnych).
 */

export type DayVisit = {
  id: string;
  time: string;
  ticket: string;
  subject: string;
  customer: string;
  city: string;
  tech: string;
  status: "en_route" | "planned" | "in_progress" | "completed";
};

export type DayAlert = {
  id: string;
  code: string;
  title: string;
  customer: string;
  detail: string;
  tone: "danger" | "warning" | "muted";
};

export type CustomerRow = {
  id: string;
  code: string;
  name: string;
  kind: "company" | "person";
  city: string;
  category: string;
  devices: number;
  contracts: number;
  lastContact: string | null;
  owner: string | null;
};

export type OfferRow = {
  id: string;
  number: string;
  title: string;
  customer: string;
  workType: string;
  state: "draft" | "sent" | "accepted" | "expired";
  margin: number | null;
  net: number;
  gross: number;
  validUntil: string;
};

export type ProjectRow = {
  id: string;
  number: string;
  name: string;
  customer: string;
  city: string;
  stage: string;
  stageIndex: number;
  stageTotal: number;
  progress: number;
  endOn: string;
  delayed: boolean;
  net: number;
  marginPlan: number;
  marginForecast: number;
  manager: string;
  status: "active" | "done";
};

export const company = {
  name: "Kranz HVACR",
  city: "Gdynia",
  user: { name: "Agnieszka Wiśniewska", initials: "AW", role: "Biuro" },
};

export const dayVisits: DayVisit[] = [
  {
    id: "v1",
    time: "09:40",
    ticket: "ZS-1047",
    subject: "Lodziarka nie chłodzi",
    customer: "Delikatesy Morskie",
    city: "Gdynia",
    tech: "KN",
    status: "en_route",
  },
  {
    id: "v2",
    time: "10:45",
    ticket: "ZG-0912",
    subject: "Agregat Bitzer — często się załącza",
    customer: "Hotel Oliwski",
    city: "Gdańsk",
    tech: "PD",
    status: "planned",
  },
  {
    id: "v3",
    time: "13:00",
    ticket: "ZS-1045",
    subject: "Montaż wstrzymany — brak R32",
    customer: "Osiedle Leśne Zacisze",
    city: "Chwaszczyno",
    tech: "TL",
    status: "in_progress",
  },
];

export const slaAlerts: DayAlert[] = [
  {
    id: "a1",
    code: "ZG-0920",
    title: "Alarm zamrożenia wymiennika",
    customer: "Przychodnia Zdrowie",
    detail: "0:52 do reakcji · umowa UM-2025-022",
    tone: "danger",
  },
];

export const unassigned: DayAlert[] = [
  {
    id: "u1",
    code: "ZG-0923",
    title: "Klimatyzator kapie",
    customer: "Biuro Bilans",
    detail: "Portal · 2 zdjęcia",
    tone: "warning",
  },
  {
    id: "u2",
    code: "ZG-0924",
    title: "Oszroniony parownik",
    customer: "Piekarnia Rogal",
    detail: "Telefon · 8:55",
    tone: "muted",
  },
];

export const overdueItems: DayAlert[] = [
  {
    id: "o1",
    code: "UR-3107",
    title: "Kontrola F-gaz po terminie",
    customer: "Delikatesy Morskie",
    detail: "Termin 12 lis",
    tone: "danger",
  },
  {
    id: "o2",
    code: "OF-2026-101",
    title: "Wycena po terminie",
    customer: "Galeria Portowa",
    detail: "Ważna do 10 lis",
    tone: "warning",
  },
];

export const inboxItems: DayAlert[] = [
  {
    id: "i1",
    code: "E-mail",
    title: "Agregat znów stanął, komora 9 °C",
    customer: "Ewa Malinowska · Hotel Oliwski",
    detail: "Dostawa 11:00 · dołącz do ZG-0912?",
    tone: "danger",
  },
  {
    id: "i2",
    code: "Formularz",
    title: "Wycena klimatyzacji 3 pokoje, 64 m²",
    customer: "Joanna Krawczyk · Redłowo",
    detail: "Zapytanie ofertowe → lead",
    tone: "muted",
  },
];

export const widgets = {
  teamToday: [
    { id: "KN", label: "Kacper Nowak", done: 1, total: 2, active: true },
    { id: "PD", label: "Piotr Dąbrowski", done: 0, total: 2, active: false },
    { id: "TL", label: "Tomasz Lewandowski", done: 0, total: 1, active: true },
  ],
  week: {
    visits: 14,
    reviews: 3,
    installs: 2,
  },
  sales: {
    leads: 2,
    offersAtClients: 5,
    overdueChances: 1,
    wonThisMonth: 3,
  },
};

export const customers: CustomerRow[] = [
  {
    id: "c1",
    code: "KL-0217",
    name: "Hotel Oliwski",
    kind: "company",
    city: "Gdańsk",
    category: "Hotele",
    devices: 4,
    contracts: 0,
    lastContact: "2026-11-13",
    owner: "PD",
  },
  {
    id: "c2",
    code: "KL-0402",
    name: "Hotel Bryza",
    kind: "company",
    city: "Sopot",
    category: "Hotele",
    devices: 42,
    contracts: 1,
    lastContact: "2026-11-20",
    owner: "TL",
  },
  {
    id: "c3",
    code: "KL-0188",
    name: "Delikatesy Morskie",
    kind: "company",
    city: "Gdynia",
    category: "Handel",
    devices: 6,
    contracts: 1,
    lastContact: "2026-11-13",
    owner: "KN",
  },
  {
    id: "c4",
    code: "KL-0312",
    name: "Przychodnia Zdrowie",
    kind: "company",
    city: "Gdynia",
    category: "Medycyna",
    devices: 4,
    contracts: 1,
    lastContact: "2026-11-13",
    owner: "PD",
  },
  {
    id: "c5",
    code: "KL-0388",
    name: "Marek Zieliński",
    kind: "person",
    city: "Rumia",
    category: "Prywatni",
    devices: 1,
    contracts: 0,
    lastContact: "2026-11-18",
    owner: "TL",
  },
  {
    id: "c6",
    code: "KL-0091",
    name: "Kancelaria Wit",
    kind: "company",
    city: "Gdańsk",
    category: "Biura",
    devices: 4,
    contracts: 1,
    lastContact: "2026-11-19",
    owner: "KN",
  },
];

export const offers: OfferRow[] = [
  {
    id: "of1",
    number: "OF-2026-118",
    title: "Pompa ciepła · dom 160 m²",
    customer: "Marek Zieliński",
    workType: "Pompa ciepła",
    state: "accepted",
    margin: null,
    net: 44020,
    gross: 47541.6,
    validUntil: "2026-12-02",
  },
  {
    id: "of2",
    number: "OF-2026-114",
    title: "Klimatyzacja sali konferencyjnej",
    customer: "Kancelaria Wit",
    workType: "Klimatyzacja",
    state: "sent",
    margin: 24.2,
    net: 27300,
    gross: 33579,
    validUntil: "2026-12-04",
  },
  {
    id: "of3",
    number: "OF-2026-097",
    title: "Klimatyzacja VRV · 42 pokoje",
    customer: "Hotel Bryza",
    workType: "Klimatyzacja",
    state: "accepted",
    margin: null,
    net: 486000,
    gross: 597780,
    validUntil: "2026-09-09",
  },
  {
    id: "of4",
    number: "OF-2026-121",
    title: "Wentylacja kuchni",
    customer: "Restauracja Przystań",
    workType: "Wentylacja",
    state: "draft",
    margin: 22.8,
    net: 18640,
    gross: 22927.2,
    validUntil: "2026-12-15",
  },
];

export const projects: ProjectRow[] = [
  {
    id: "p1",
    number: "PJ-2026-011",
    name: "Klimatyzacja VRV · 42 pokoje",
    customer: "Hotel Bryza",
    city: "Sopot",
    stage: "Montaż jednostek wewn.",
    stageIndex: 4,
    stageTotal: 7,
    progress: 60,
    endOn: "2026-12-18",
    delayed: false,
    net: 486000,
    marginPlan: 24.0,
    marginForecast: 21.8,
    manager: "TL",
    status: "active",
  },
  {
    id: "p2",
    number: "PJ-2026-009",
    name: "Wentylacja z odzyskiem ciepła",
    customer: "Szkoła Podstawowa nr 4",
    city: "Rumia",
    stage: "Odbiory",
    stageIndex: 6,
    stageTotal: 6,
    progress: 92,
    endOn: "2026-11-30",
    delayed: false,
    net: 312000,
    marginPlan: 22.0,
    marginForecast: 23.1,
    manager: "PK",
    status: "active",
  },
  {
    id: "p3",
    number: "PJ-2026-008",
    name: "Pompy ciepła w 6 domach",
    customer: "Osiedle Leśne Zacisze",
    city: "Chwaszczyno",
    stage: "Montaż 3 z 6",
    stageIndex: 3,
    stageTotal: 5,
    progress: 50,
    endOn: "2027-01-22",
    delayed: false,
    net: 268800,
    marginPlan: 25.0,
    marginForecast: 25.4,
    manager: "TL",
    status: "active",
  },
  {
    id: "p4",
    number: "PJ-2026-013",
    name: "Chłodzenie serwerowni",
    customer: "Biurowiec Kwadrant",
    city: "Gdynia",
    stage: "Przygotowanie",
    stageIndex: 1,
    stageTotal: 5,
    progress: 10,
    endOn: "2027-02-12",
    delayed: false,
    net: 268000,
    marginPlan: 23.5,
    marginForecast: 23.5,
    manager: "PK",
    status: "active",
  },
  {
    id: "p5",
    number: "PJ-2026-006",
    name: "Modernizacja maszynowni",
    customer: "Galeria Portowa",
    city: "Gdynia",
    stage: "Zakończony",
    stageIndex: 5,
    stageTotal: 5,
    progress: 100,
    endOn: "2026-10-23",
    delayed: false,
    net: 154000,
    marginPlan: 22.0,
    marginForecast: 24.6,
    manager: "PK",
    status: "done",
  },
];

export const projectFacts = {
  activeCount: 4,
  activeValue: 1334800,
  marginForecast: 23.2,
  marginPlan: 23.7,
  toInvoiceDec: 384360,
  belowPlan: 1,
};

export const offerStateLabel: Record<OfferRow["state"], string> = {
  draft: "W przygotowaniu",
  sent: "U klienta",
  accepted: "Zaakceptowana",
  expired: "Wygasła",
};

export const visitStatusLabel: Record<DayVisit["status"], string> = {
  en_route: "W drodze",
  planned: "Zaplanowana",
  in_progress: "W realizacji",
  completed: "Gotowe",
};
