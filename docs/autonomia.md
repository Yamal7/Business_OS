# Polityka autonomii

Projekt reguł wykonawcy dla kontraktu v1. Właściciel ustala limity, integracje i zakres stałych zezwoleń. Wykonawca samodzielnie realizuje mieszczące się w nich działania, w tym dobór planu, wybór kompetencji, poprawki szkiców, automatyczne testy i ponowienia zgodne z budżetem.

## Decyzje wykonawcy

| Decyzja | Warunek i skutek |
| --- | --- |
| `deny` | Brak obowiązkowego uprawnienia lub izolacji, nieznana akcja, naruszenie polityki, unieważniony dostęp albo próba ujawnienia sekretu. Blokada wywołania. |
| `defer` | Wyczerpany budżet, niepewny skutek wcześniejszego wywołania albo niedostępna egzekucja reguł. Zapis przyczyny i wstrzymanie zależnego kroku. |
| `approval_required` | Akcja jest dopuszczalna po udzieleniu zgody w danym zakresie. Wykonawca zapisuje jedno deduplikowane żądanie i kontynuuje niezależną pracę. |
| `allow` | Wszystkie warunki są spełnione. Wykonawca rezerwuje koszt i uruchamia akcję. |

Wykonawca sprawdza powyższe warunki w kolejności tabeli. Brak zgody na akcję warunkową sam w sobie prowadzi do prośby o zgodę. Akcja poza zakresem uprawnień biznesu lub kompetencji zostaje odrzucona. Brak działającej kontroli dostępu lub budżetu wstrzymuje wywołanie.

## Uprawnienia

- Zakres działania jest przecięciem zasad operatora, uprawnień biznesu, deklaracji aktywnej wersji kompetencji i zakresu bieżącego kroku. Akcja ma typ, cel, zasób i oszacowanie maksymalnego kosztu. Akcje są dostępne wyłącznie przez moduł kontroli.
- W `simulate` można automatycznie czytać i zapisywać pliki danego biznesu oraz wykonywać symulacje integracji na danych syntetycznych. Dostęp do sieci, rzeczywistych klientów, produkcyjnych poświadczeń i płatnych usług jest wyłączony.
- Produkcja wymaga skonfigurowanego prywatnego środowiska i jawnego zakresu integracji. Publikację, wysyłkę, płatności i przetwarzanie chronionych danych można wykonać w ramach uprzednio zatwierdzonego, odwoływalnego zezwolenia na konkretną klasę operacji. Przykład to obsługa zamówień z jednego sklepu do łącznego limitu dziennego i daty wygaśnięcia.
- Podniesienie budżetu, rozszerzenie uprawnień, dopuszczenie nowej kompetencji do produkcji i nieodwracalne usunięcie danych wymagają osobnej decyzji właściciela. Obowiązują zakazy udostępniania sekretów, wyjścia poza izolację biznesu i samodzielnego zmieniania polityki przez agentów.
- Agent przekazuje żądanie i uzasadnienie. Zaufany wykonawca weryfikuje parametry, ustala zasięg i koszt, sprawdza zgodę tuż przed wywołaniem i sam pobiera poświadczenia o minimalnym zakresie.

## Zatwierdzenia i audyt

Jednorazowa zgoda wiąże uwierzytelnionego właściciela z biznesem, krokiem, typem akcji, celem, skrótem znormalizowanych parametrów, maksymalnym kosztem i terminem ważności. Stałe zezwolenie określa dodatkowo warunki zakresu, zużycie limitu i zasady odwołania. Zmiana celu lub przekroczenie zakresu wymaga ponownej oceny. Zgoda na operację mieści się w aktualnym budżecie. Zwiększenie limitu jest odrębną operacją właściciela.

Audyt zapisuje kod decyzji, odwołanie do akcji, wersję polityki, identyfikator zgody oraz czas i rozliczenie, z filtrowaniem danych wrażliwych. Zaostrzenia zasad i unieważnienie zgód obowiązują od kolejnej autoryzacji także dla rozpoczętych uruchomień. Przy dostępnym zastępstwie odmowa lub wygaśnięcie zgody pozwalają wykonać dopuszczalny wariant. Gdy warunek krytyczny nadal pozostaje niespełniony, wykonawca stosuje ścieżkę [obsługi wyjątków](business-create.md#obsługa-wyjątków).
