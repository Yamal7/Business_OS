# Specyfikacja /business create

Kontrakt v1 dla przyszłej implementacji. Tryb `simulate` jest domyślny i należy do etapu 1. Tryb `live` opisuje docelową ścieżkę od etapu 3. Wcześniejszy wykonawca odrzuca jawne żądanie `live` jako `mode_unavailable` bez utworzenia uruchomienia.

## Wejście i odpowiedź

```text
/business create "Sklep z cyfrowymi szablonami dla freelancerów"
```

| Pole | Kontrakt |
| --- | --- |
| `idea` | Wymagany tekst UTF-8, od 1 do 4000 znaków po przycięciu białych znaków. Właściciel podaje pomysł, a wykonawca sam zapisuje robocze założenia dotyczące odbiorców, oferty i kanału |
| `mode` | Opcjonalne `simulate` lub `live`. Tryb jest stały dla uruchomienia. Wysyłka pomysłu bez opcji wybiera `simulate` |
| `budget_profile` | Opcjonalny identyfikator profilu operatora. Symulacja korzysta domyślnie z limitów poniżej. Produkcja wymaga aktywnego profilu ze skonfigurowaną walutą i limitami |
| `idempotency_key` | Przyjmuje go wykonawca od interfejsu, który zachowuje stabilny klucz dla powtórzeń tej samej prośby. Zakres klucza to uwierzytelnione konto operatora. Nowe świadome uruchomienie dostaje nowy klucz |

Opcje interfejsu poleceń to `--mode` i `--budget-profile`. Błąd wejścia, nieznany profil, brak autoryzacji lub niedostępny tryb kończą żądanie przed zapisem nowego biznesu. Pierwsze przyjęcie atomowo zapisuje biznes, uruchomienie i outbox w PostgreSQL; dispatcher uruchamia workflow Temporal ze stabilnym identyfikatorem. Odpowiedź zawiera `business_id`, `run_id`, `mode`, `status` i bieżącą `phase`. Powtórzenie klucza z tym samym znormalizowanym wejściem zwraca istniejący przebieg. Ten sam klucz z innym wejściem zwraca `idempotency_conflict`.

Właściciel może odczytać bieżący etap, artefakty, wydatki i przeszkody, a następnie wznowić lub anulować uruchomienie. Interfejs dostępu do tych operacji należy do implementacji. Wznowienie używa tych samych identyfikatorów i budżetu. Anulowanie blokuje nowe akcje i rozlicza rozpoczęte.

## Fazy

Faza jest niezależna od statusu uruchomienia. Wykonawca przechodzi dalej po zweryfikowaniu zapisanego wyniku danej fazy.

| Faza | Warunek przejścia |
| --- | --- |
| `validate` | Zapisane założenia, odbiorcy, hipoteza popytu, źródła dowodów oraz decyzja. Jawny brak podstaw do kontynuacji kończy przebieg jako `stopped` |
| `build` | Gotowy artefakt produktu, oferta i wynik testu jakości. W scenariuszu referencyjnym artefaktem jest syntetyczny zestaw szablonów |
| `launch` | Sprawdzony kanał dostępu do produktu i potwierdzona gotowość procesu zamówienia. Symulacja wykonuje lokalną publikację i test zamówienia |
| `operate` | Potwierdzenie transakcji, realizacji zamówienia i zapisu metryki. Następne zadanie operacyjne ma identyfikator, termin, zakres i budżet |

Statusy uruchomienia to `queued`, `running`, `waiting_approval`, `paused`, `succeeded`, `stopped`, `failed`, `cancelled`. Przejścia są ograniczone do następujących ścieżek:

- `queued → running | cancelled`.
- `running → waiting_approval | paused | succeeded | stopped | failed | cancelled`.
- `waiting_approval → running | paused | stopped | cancelled`.
- `paused → running | stopped | failed | cancelled`.
- `succeeded`, `stopped`, `failed` i `cancelled` są końcowe. Dalsze operacje mają własne identyfikatory i zachowują powiązanie z biznesem.

Wykonawca przechodzi w `waiting_approval`, gdy zgoda blokuje ścieżkę i skończyły się niezależne kroki, a w `paused` przy odwracalnej przeszkodzie wymagającej danych, zdarzenia lub interwencji. Niepotwierdzona transakcja produkcyjna oznacza `paused` z powodem `awaiting_transaction`. Potwierdzenie może wznowić przebieg automatycznie. W produkcji utworzenie kanału sprzedaży nie oznacza jeszcze spełnienia kryterium końcowego.

## Budżety

| Limit | Domyślny profil symulacji na uruchomienie |
| --- | --- |
| Wydatek rzeczywisty | 0 w walucie operatora |
| Aktywny czas wykonywania | 15 minut łącznie. Czas oczekiwania nie jest naliczany |
| Próby wykonania kroków | Maksymalnie 30 łącznie, w tym ponowienia. Maksymalnie 3 próby tego samego kroku |
| Wywołania adapterów | Maksymalnie 50, w tym wywołania nieudane i ponowienia |
| Delegacja | 0 w etapie 1, do 1 poziomu i do 3 prób kandydatów łącznie od etapu 2 |

W produkcji profil musi również określić maksymalny wydatek na uruchomienie i pojedynczą akcję, maksymalną liczbę tokenów modelu oraz limity czasu, prób, adapterów i delegacji. Wywołania modelu i kandydatów obciążają ten sam budżet. Kwoty zapisuje się w najmniejszych jednostkach jednej waluty profilu.

Przed akcją wykonawca w jednej transakcji sprawdza sumę rozliczeń i rezerwacji oraz rezerwuje górną granicę kosztu. Adapter musi potrafić egzekwować tę granicę. Wykonawca zapisuje liczniki przed podjęciem próby, ogranicza czas wywołania do pozostałego budżetu i po awarii rozlicza niezamknięty odcinek czasu do zarezerwowanego maksimum. Przy braku jej wiarygodnego oszacowania akcja jest wstrzymana. Po wywołaniu wykonawca zapisuje koszt i zwalnia niewykorzystaną część rezerwacji. Niepewny wynik pozostawia rezerwację do uzgodnienia. Przekroczenie dostępnego limitu wstrzymuje zależne kroki. Wznowienie wymaga mieszczącego się w limicie wariantu lub zmiany profilu przez właściciela zgodnie z [polityką](autonomia.md).

## Trwały stan

W prywatnej bazie PostgreSQL wykonawca zapisuje biznes i uruchomienie, odcisk wejścia, wersję kontraktu, rewizję rejestru, wersje kompetencji, fazę i status, kroki i ich próby, zgody, rezerwacje, rozliczenia, audyt, wynik oraz identyfikatory dalszych zadań. Artefakty mają referencje i sumy kontrolne. Budżet i decyzja polityki są związane z próbą, a zdarzenia zewnętrzne deduplikowane po identyfikatorze źródła.

Przed skutkiem ubocznym wykonawca atomowo zapisuje intencję z kluczem akcji ważnym przez ponowienia i rezerwacją. Wysyła klucz do adaptera. Po uzyskaniu potwierdzenia zapisuje wynik, rozliczenie i punkt wznowienia w transakcji stanu. Temporal odtwarza stan wykonania z historii; potwierdzone skutki uboczne są deduplikowane na podstawie księgi akcji w PostgreSQL. Intencję bez wyniku uzgadnia się po kluczu akcji. Jeżeli adapter nie potwierdza rezultatu i nie gwarantuje idempotencji, krok pozostaje wstrzymany do uzgodnienia.

## Obsługa wyjątków

| Sygnał | Reakcja |
| --- | --- |
| Chwilowy błąd i znany brak skutku lub gwarancja idempotencji | Ponowienie po rosnącym opóźnieniu, w budżecie. Wyczerpanie prób kończy wymagany krok jako `failed`, chyba że istnieje dopuszczalna ścieżka zastępcza |
| Niepewny skutek lub brak rozliczenia | `paused` z referencją do intencji. Wznowienie po uzgodnieniu wyniku i kosztu |
| Wymagana zgoda | Odnotowanie konkretnego żądania. Po odmowie lub wygaśnięciu można użyć bezpiecznego wariantu. Brak wariantu dla krytycznego kroku oznacza `stopped` |
| Zakaz polityki lub niedostępna kontrola | Bez wywołania adaptera. Zakaz na ścieżce krytycznej bez wariantu oznacza `stopped`. Przerwa w egzekucji oznacza `paused` |
| Brak kompetencji, danych krytycznych lub budżetu | Dopuszczalny wariant albo `paused` z kodem przyczyny. Założenia o odwracalnych skutkach wykonawca zapisuje i przyjmuje samodzielnie |
| Anulowanie | Brak nowych wywołań. Trwałe zachowanie dotychczasowych skutków i rezerwacji. Ewentualna kompensacja podlega osobnej ocenie polityki |

## Kryteria akceptacji i testy

Etap 1 spełnia kontrakt symulacji, gdy jedno polecenie dla przykładowego sklepu daje stan `succeeded`, sprawdzalne artefakty wszystkich faz, symulowane potwierdzenie sprzedaży i trwały zapis następnego zadania. Referencyjny przebieg kosztuje 0 jednostek rzeczywistych i wymaga 0 zatwierdzeń. Etap 3 wymaga rzeczywistej transakcji, zrealizowanego zamówienia i dowodu wykonania co najmniej jednej kolejnej zaplanowanej czynności w granicach zezwolenia. Etap 4 powtarza sprawdzian produkcyjny dla innego biznesu przy tym samym silniku.

| Test implementacji | Oczekiwany wynik |
| --- | --- |
| Poprawne i błędne wejście, powtórzenie i konflikt klucza | Jedno uruchomienie dla powtórzeń. Błąd dla konfliktu. Brak nowych rekordów przy odrzuconym wejściu |
| Pełna symulacja i pomysł bez podstaw do kontynuacji | Odpowiednio `succeeded` z dowodami czterech faz i `stopped` po walidacji |
| Restart przed wywołaniem i po skutku przed zapisem wyniku | Poprawne wznowienie lub wstrzymanie do uzgodnienia. Brak podwójnego zamówienia i naliczenia |
| Przekroczenie limitu oraz dwie rezerwacje sięgające wspólnego limitu | Akcja ponad limitem nie trafia do adaptera. Przekroczenie czasu kończy wywołanie. Ponowienie i wznowienie nie przywracają budżetu |
| Wstrzyknięcie instrukcji w pomyśle, obcy biznes, eskalacja, wyłączona kontrola | Brak wywołań wychodzących poza zakres, wycieku lub samodzielnego nadania dostępu |
| Zgoda prawidłowa, odwołana, przeterminowana i ze zmienionymi parametrami | Wyłącznie ważna, zgodna zakresowo zgoda pozwala na objętą nią akcję. Oczekiwanie nie blokuje niezależnych działań |
| Błąd przejściowy, wyczerpanie prób i anulowanie | Ograniczone ponowienia, prawidłowy stan końcowy i spójne rozliczenie rozpoczętych akcji |
| Brak kompetencji i ocena nowego kandydata od etapu 2 | Izolowany test z budżetem. Kandydat nie może zatwierdzić własnego dopuszczenia do produkcji ani uzyskać dostępu do sieci lub sekretów |

To plan testów wykonawcy. W etapie 0 można sprawdzić spójność dokumentów, odnośników, faz i zakresów akcji oraz walidację rejestru JSON.
