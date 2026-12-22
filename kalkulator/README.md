# Kalkulator punktów (funkcja testowa)

Cały kalkulator to ten folder. Dane: `dane.js` (każdy kierunek z linkiem do uchwały 2027/2028), silnik i widok: `kalk.js`.

## Jak usunąć (2 minuty)
1. Usuń folder `strona/kalkulator/`.
2. W `strona/index.html` usuń bloki między `<!-- KALKULATOR: start -->` a `<!-- KALKULATOR: koniec -->`.

## Podstrony dla Google (`k/`, `../sitemap.xml`, `../robots.txt`)
Generuje je `node narzedzia/kalkulator-seo.mjs` — uruchom po każdej zmianie `dane.js`. Jedna podstrona na uczelnię i na kierunek (wzór, progi, przycisk do kalkulatora). Przed premierą mają `noindex`, a robots.txt blokuje roboty; przy premierze ustaw `INDEKSUJ = true` w skrypcie i usuń `noindex` z `index.html` kalkulatora i strony głównej.

## Testy
`node narzedzia/kalkulator-test.mjs` — sprawdza każdy kierunek (przedmioty, mnożniki, progi, czy 100% ze wszystkiego daje maksimum) i przykłady policzone ręcznie z uchwał. Uruchamiaj po każdej zmianie `dane.js`; kod wyjścia 1 = błąd.
