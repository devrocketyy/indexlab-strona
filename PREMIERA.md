# Premiera strony indexlab.pl — lista kontrolna

Wszystko, co trzeba przestawić przed otwarciem strony dla wszystkich, w jednym miejscu.

## 1. Zdjęcie blokad
- [ ] **Bramka z hasłem:** usuń `<script src="brama.js"></script>` z `strona/index.html` i `strona/newsletter.html` oraz `<script src="../brama.js"></script>` z `strona/kalkulator/index.html`.
- [ ] **Podstrony kalkulatora:** w `narzedzia/kalkulator-seo.mjs` ustaw `BRAMA = false` i `INDEKSUJ = true`, potem uruchom `node narzedzia/kalkulator-seo.mjs` (przepisze `k/`, `sitemap.xml` i `robots.txt`).
- [ ] **Google:** usuń `<meta name="robots" content="noindex">` z `strona/index.html` i `strona/kalkulator/index.html` (`newsletter.html` może zostać z noindex).
- [ ] Tryb „Wkrótce” (`PRYWATNA`) jest już wyłączony na stronie głównej i w kalkulatorze — nic do zrobienia.

## 2. Hosting
- [ ] Netlify: base directory i publish directory `strona`, bez kroku budowania (szczegóły w `strona/README.md`).
- [ ] Domena `indexlab.pl` + przekierowanie z `www`.
- [ ] Po wdrożeniu: Google Search Console → dodaj domenę i zgłoś `https://indexlab.pl/sitemap.xml`.

## 3. Aplikacja (osobne wdrożenie)
- [ ] Polityka prywatności (`prawne/prywatnosc.html`, rozdział 9 o stronie, e-bookach i newsletterze) trafia na `app.indexlab.pl` dopiero z wdrożeniem aplikacji.
- [ ] Polityka obiecuje przechowywanie danych o wysyłce e-booka do 12 miesięcy — uruchom `supabase/migrations/026_ebook_retencja.sql` w SQL Editor (funkcja + codzienny pg_cron; podgląd: `select * from public.ebook_retencja(true);`).

## 4. E-book i newsletter
- [ ] Sekrety funkcji `ebook` w Supabase (`RESEND_API_KEY` itd.) — `docs/24-ebook-na-maila.md`.
- [ ] Wysłać próbny formularz z prawdziwym adresem i potwierdzić zapis na newsletter z maila.

## 5. Po każdej zmianie CSS/JS strony
- [ ] `node narzedzia/wersje-strony.mjs` — dopisuje `?v=` do plików, żeby przeglądarki nie mieszały nowego HTML ze starym CSS.

## 6. Kalkulator — przed każdą zmianą danych
- [ ] `node narzedzia/kalkulator-test.mjs` (musi pokazać „Wszystko się zgadza”).
- [ ] `node narzedzia/kalkulator-seo.mjs` (odświeża podstrony).
- [ ] Uczelnie z zasadami 2026/27 (GUMed, UMG): podmienić na uchwały 2027/28, gdy wyjdą, i usunąć pole `zasady`.
- [ ] UP Poznań: dodać po 31.03.2027 — uchwała 90/2026 zostawia szczegółową punktację Rektorowi.
- [ ] AGH Inżynieria i analiza danych: próg 2026 równy 100% skali — sprawdzić w źródle, czy to nie błąd przepisania.
- [ ] Egzamin zawodowy: listy zawodów per kierunek przepisane z uchwał (pole `zawody`); przy zmianie uchwał sprawdzić je ponownie. PRz (Stalowa Wola) nadal bez premii.
- [ ] Nadal brak dokumentów 2027/28: UMCS, UKSW, PK, PL, UJD, Uniwersytet Kaliski, Politechnika Białostocka; UO nie publikuje progów.
- [ ] SGH: źródłem jest tekst uchwały nr 223 przepisany przez otouczelnie.pl — podmienić na PDF z sgh.waw.pl, gdy będzie dostępny.

## 7. Ostatni przegląd
- [ ] Telefon (menu przewija się, przycisk „Zaloguj się” widoczny), tablet (pasek w jednej linii), komputer.
- [ ] Ceny w `strona/strona.js` zgodne z `js/config.js` i regulaminem.
