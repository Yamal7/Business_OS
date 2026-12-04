# Business OS · Panel właściciela

Frontend Next.js (TypeScript) panelu CRM / ERP zgodny z systemem wizualnym **Linear 2026** z repozytorium `Yamal7/hvac-baza-wiedzy` (`DESIGN.md`, skille `.agents/skills/*`).

## Uruchomienie

```bash
cd panel
pnpm install
pnpm dev
```

Panel: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

## Zakres

- Shell: ciemniejszy sidebar, topbar, nawigacja PL (CRM / sprzedaż / serwis / projekty / finanse)
- Ekrany: Mój dzień, Firmy i osoby, Oferty, Projekty (+ rekord), Skrzynka, Ustawienia
- Pozostałe pozycje menu → „w przygotowaniu”
- Dane syntetyczne (scenariusz demonstracyjny HVACR)

## Stack

Next.js 15 · React 19 · Tailwind CSS 4 · Inter Variable · komponenty w stylu shadcn (`components/ui`)
