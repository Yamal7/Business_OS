# Roadmapa

| Etap | Wynik | Warunek przejścia dalej |
| --- | --- | --- |
| 0 · Fundamenty | Dokumenty, kontrakt polecenia, rejestr i schemat | Zgodność faz, akcji, budżetów i stanów w dokumentacji. Rejestr przechodzi walidację schematu |
| 1 · Lokalna symulacja | Temporal, PostgreSQL, worker TypeScript, atrapy kompetencji, kontrola akcji i kosztów | Fikcyjny sklep cyfrowy przechodzi od pomysłu przez symulowaną transakcję do zaplanowania następnego zadania. Testy potwierdzają wznowienie, deduplikację i izolację |
| 2 · Dobór i kandydaci | Dobór wersjonowanych kompetencji, wymienny adapter modelu, izolowane testowanie nowych agentów | Drugi, odmienny pomysł używa tego samego silnika. Wykonawca testuje brakującą kompetencję i blokuje kandydatowi dostęp produkcyjny |
| 3 · Pilotaż produkcyjny | Adaptery Vercel, n8n i Playwright według potrzeb oraz jeden kanał wdrożenia i sprzedaży oraz zaplanowane operacje w prywatnym środowisku | Pilotaż potwierdza wdrożenie, obsługę rzeczywistej transakcji i dalszą pracę w granicach zezwoleń. Właściciel obsługuje wyjątki |
| 4 · Powtarzalność | Drugi biznes produkcyjny i współdzielone kompetencje | Drugi biznes spełnia te same warunki bez przebudowy silnika. Stan, koszty i uprawnienia pozostają odrębne |

Ten etap dostarcza fundamenty z wiersza 0. [Specyfikacja komendy](business-create.md) określa zachowanie, które implementacja ma wykazać w kolejnych etapach.
