# Kalkulator punktów (funkcja testowa)

Cały kalkulator to ten folder. Dane: `dane.js` (każdy kierunek z linkiem do uchwały 2027/2028), silnik i widok: `kalk.js`.

## Jak usunąć (2 minuty)
1. Usuń folder `strona/kalkulator/`.
2. W `strona/index.html` usuń bloki między `<!-- KALKULATOR: start -->` a `<!-- KALKULATOR: koniec -->`.

## Podstrony dla Google (`k/`, `../sitemap.xml`, `../robots.txt`)
Generuje je `node narzedzia/kalkulator-seo.mjs` — uruchom po każdej zmianie `dane.js`. Jedna podstrona na uczelnię i na kierunek (wzór, progi, przycisk do kalkulatora). Przed premierą mają `noindex`, a robots.txt blokuje roboty; przy premierze ustaw `INDEKSUJ = true` w skrypcie i usuń `noindex` z `index.html` kalkulatora i strony głównej.

## Testy
`node narzedzia/kalkulator-test.mjs` — sprawdza każdy kierunek (przedmioty, mnożniki, progi, czy 100% ze wszystkiego daje maksimum) i przykłady policzone ręcznie z uchwał. Uruchamiaj po każdej zmianie `dane.js`; kod wyjścia 1 = błąd.

## Egzamin zawodowy (technicy)

Użytkownik wpisuje dwie liczby z dyplomu technika: średni % z części pisemnych i z części praktycznych (`wyn.zawPis`, `wyn.zawPrak`) oraz wybiera zawód (`ZAWOD`, localStorage `ixl-zawod`, w linku `&z=`).

Pola w danych:
- `zawody: [...]` (kierunek) — zawody uprawnione na tym kierunku; `[]` = żaden; brak pola = każdy technik.
- `zaw: {plus: N}` / `zaw: {mn: m}` (uczelnia lub kierunek) — premia stała albo m × średnia.
- `alt: {sk, suma, opis}` — osobny wzór dla techników; liczy się korzystniejszy.
- `zawW: {zawód: waga}` — waga zależna od zawodu (PW).

Tokeny w `p:[...]` (egzamin zamiast przedmiotu):
- `'zaw:m'` — m × średnia z obu części; `'zaw:a'` — (średnia + 100)/2 (UEP); `'zaw:b'` — najlepsza z: wynik końcowy, pisemna, praktyczna (SGGW).
- `'zawpp:a:b'` — a × pisemna + b × praktyczna (np. wynik końcowy 0,3/0,7 × mnożnik).
- `'zawmx:m'` — m × lepsza z części (US).
- `'zawk'` — średnia × waga z `zawW` dla wybranego zawodu (bez zawodu: najwyższa).

Bez wybranego zawodu kalkulator liczy egzamin tam, gdzie lista nie jest pusta, i pokazuje dopisek „przy założeniu, że masz jeden z zawodów…”.
