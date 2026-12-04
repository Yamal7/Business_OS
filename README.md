# Business OS

Business OS ma uruchamiać i prowadzić różne biznesy przy użyciu tego samego silnika. Właściciel podaje pomysł i ustala granice działania. System sam podejmuje rutynowe decyzje w tych granicach, dobiera kompetencje i wznawia pracę po przerwie.

```text
/business create "Sklep z cyfrowymi szablonami dla freelancerów"
```

**Etap 0 · fundamenty.** Powyżej jest przykład docelowego interfejsu. W tym repozytorium są dokumenty i rejestr w JSON. Implementacja komendy, wykonawca, integracje i egzekwowanie reguł należą do kolejnych etapów.

Pierwszy działający scenariusz ma przejść od pomysłu do symulowanej sprzedaży, obsłużyć zamówienie i zaplanować następną czynność. Docelowy sprawdzian obejmuje wdrożenie, obsługę pierwszej rzeczywistej transakcji i dalszą pracę w granicach uprawnień. Następnie ten sam silnik ma obsłużyć drugi pomysł z innym produktem.

| Dokument | Zakres |
| --- | --- |
| [Specyfikacja komendy](docs/business-create.md) | Wejście, przebieg, trwały stan, budżety i testy akceptacyjne |
| [Polityka autonomii](docs/autonomia.md) | Reguły decyzji, uprawnienia i zatwierdzenia |
| [Architektura](docs/architektura.md) | Wykonawca, przepływ danych i cykl życia agentów |
| [Roadmapa](docs/roadmapa.md) | Kolejność prac i warunki ukończenia etapów |
| [Rejestr kompetencji](config/competencies.json) i [schemat](schemas/competencies.schema.json) | Identyfikatory, fazy, deklaracje dostępu i status kompetencji |
| [AGENTS.md](AGENTS.md) | Zasady pracy agentów w repozytorium |

Publiczny GitHub przechowuje wiedzę wielokrotnego użytku, szablony i syntetyczne przykłady. Dane biznesów, logi wykonania i klucze pozostają w prywatnym środowisku operatora.

**Zatwierdzony stack:** TypeScript, Next.js, Temporal, Supabase/PostgreSQL, GitHub Actions, Vercel, Docker/sandbox, n8n, Playwright, Linear, Sentry, Langfuse, API/MCP i wymienni dostawcy AI. Podział odpowiedzialności i kolejność wdrożenia opisuje [architektura](docs/architektura.md).

**Panel właściciela (UI):** katalog [`panel/`](panel/) — Next.js, motyw Linear 2026 z `hvac-baza-wiedzy`, ekrany CRM/ERP na danych syntetycznych. Uruchomienie: `cd panel && pnpm install && pnpm dev`.
