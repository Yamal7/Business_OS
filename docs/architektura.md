# Architektura

## Pierwszy wykonawca

Jeden proces lokalny, jeden aktywny wykonawca i baza SQLite poza repozytorium. Interfejs poleceń przekazuje pomysł do orkiestratora, a orkiestrator uruchamia kolejne kroki na podstawie trwałego stanu. Rejestr i dokumenty są wersjonowane w Git. Interfejs modelu i adaptery integracji mają wymienne implementacje. Pierwsza wersja korzysta z deterministycznych odpowiedzi testowych i symulatorów. Od etapu 2 adapter modelu w symulacji korzysta z lokalnego modelu lub utrwalonych odpowiedzi testowych. Integracja z zewnętrznym dostawcą wymaga zezwolenia produkcyjnego.

```text
Polecenie → orkiestrator → kompetencja → propozycja akcji
                  ↑                          ↓
             trwały stan ← wynik ← kontrola polityki i kosztu → adapter
```

| Element | Odpowiedzialność |
| --- | --- |
| Interfejs poleceń | Waliduje wejście i przekazuje tożsamość operatora, zakres biznesu i klucz idempotencji |
| Orkiestrator | Prowadzi fazy, wybiera kompetencję, sprawdza kryteria przejścia i wznawia wykonanie |
| Kompetencja | Ocenia dane, wytwarza artefakt lub składa propozycję akcji przez określony kontrakt |
| Moduł kontroli | Weryfikuje tożsamość, zakres, politykę i budżet. Przed skutkiem ubocznym zapisuje decyzję i rezerwację |
| Adapter | Wykonuje zatwierdzoną akcję. Zwraca wynik lub oznacza niepewny skutek. W symulacji korzysta z lokalnych odpowiedników |
| Prywatny katalog i SQLite | Przechowuje stan, audyt, artefakty i ich sumy kontrolne. Dostęp jest ograniczony do operatora i wykonawcy |

Rejestr jest odczytywany z ustalonej rewizji. Każdy biznes ma odrębne uprawnienia, przestrzeń danych i pakiet wejściowy. Krok otrzymuje wyłącznie dane potrzebne do zadania. Propozycje modelu są walidowane jak dane wejściowe. Instrukcje w treści pomysłu, plików i wyników integracji nie nadają dostępu. Klucze produkcyjne pozostają w prywatnym magazynie dostępnym dla zatwierdzonych adapterów.

SQLite wystarcza do lokalnego wykonawcy i obsługi wznowień. Dopiero potrzeba współbieżnych pracowników lub zdalnego dostępu uzasadnia migrację do PostgreSQL. Interfejs operacji na stanie powinien pozostawić tę możliwość.

## Dobór i tworzenie agentów

1. Orkiestrator szuka kompetencji w bieżącej fazie. Sprawdza status, wersję, dostępne akcje i tryb. Jeśli pasuje kilka, wybiera najmniejszą liczbę deklarowanych akcji spośród dopasowanych kompetencji, a przy remisie używa kolejności po identyfikatorze. Przypina wybraną wersję kroku.
2. W etapie 0 wszystkie wpisy mają status `planned`. Etap 1 może użyć jawnie włączonych, deterministycznych atrap odpowiadających tym wpisom. W kolejnych etapach symulacja wybiera `active`, a produkcja wymaga również osobnego dopuszczenia do trybu produkcyjnego. Inne statusy są przeznaczone do projektowania, testów i wycofywania.
3. Przy braku dopasowania orkiestrator może zapisać w prywatnym katalogu propozycję kandydata z zakresem, wejściem, wyjściem, wymaganymi akcjami i ocenami. Do etapu 2 oznacza to propozycję bez automatycznego uruchomienia. Od etapu 2 wykonawca może tworzyć i uruchamiać tymczasowych kandydatów w symulacji, z limitem głębokości delegacji 1 i w ramach budżetu tego samego uruchomienia.
4. Kandydat działa w izolacji, na syntetycznych danych, bez sieci i sekretów. Testy obejmują poprawność wyjścia, żądanie niedozwolonej akcji, przekroczenie budżetu i odporność na instrukcje zawarte w danych. Wynik ocenia zaufany wykonawca na ustalonych przypadkach. Agent nie akceptuje własnych wyników i nie zmienia rejestru produkcyjnego.
5. Gdy kandydat przejdzie testy, może dokończyć krok wewnątrz tej samej symulacji. Wersję wielokrotnego użytku przedstawia się w PR wraz z testami. Dopuszczenie produkcyjne następuje po świadomej decyzji właściciela. Wycofanie blokuje nowe akcje danej wersji i zatrzymuje zależne kroki do ponownego doboru.

Typy akcji rejestru v1 to `workspace.read`, `workspace.write`, `integration.simulate`. Deklaracja określa maksimum dostępu. Rzeczywiste uprawnienie wyznacza [polityka autonomii](autonomia.md). Dodanie akcji produkcyjnych wymaga rozszerzenia kontraktu adapterów, schematu rejestru i polityki.

Walidacja rejestru obejmuje schemat JSON oraz reguły między wpisami. Para `(id, version)` jest unikalna. Wejście kompetencji pochodzi z polecenia albo z wyjścia wcześniejszej fazy w danym przebiegu. Dopasowanie uwzględnia dostępność tych wejść. Rejestr v1 opisuje wyłącznie tryb `simulate`.
