/* Kalkulator punktów rekrutacyjnych — dane (rekrutacja 2027/2028).
   Każdy kierunek przepisany ręcznie z uchwały uczelni; link w polu `zrodlo`.
   Tryby wyniku: P = tylko podstawa, R = tylko rozszerzenie, PR = max(0,6·P; R),
   PR1 = max(P; R), PWR = max(P; P+1,5R; 2,5R) (Politechnika Wrocławska).
   Przedmiot zapisany jako 'mat~0.7' = max(0,7·P; R) tylko dla tego przedmiotu.
   progi: [rok rekrutacji, próg (wynik ostatniej przyjętej osoby), kandydaci, miejsca] — z oficjalnych zestawień uczelni.
   suma: 'suma' = Σ waga·wynik; 'srednia' = Σ waga·wynik / Σ wag (0–100); 'procent' = Σ waga%·wynik / 100. */
window.KALK = {
  stan: '5 grudnia 2026',
  przedmioty: [
    ['pol','Język polski'],['mat','Matematyka'],['ang','Język angielski'],['obcy2','Drugi język obcy'],
    ['bio','Biologia'],['chem','Chemia'],['fiz','Fizyka'],['inf','Informatyka'],
    ['his','Historia'],['wos','WOS'],['geo','Geografia'],['filoz','Filozofia'],['lac','Język łaciński'],
    ['biz','Biznes i zarządzanie'],['hsz','Historia sztuki'],['hmu','Historia muzyki'],['gre','Język grecki']
  ],
  uczelnie: [
  { id:'uw', nazwa:'Uniwersytet Warszawski', skrot:'UW',
    zrodlo:'https://rekrutacja.uw.edu.pl/files/pdf/Zal_1_uchwala_278_rekrutacja_2027-28.pdf',
    akt:'Uchwała nr 278 Senatu UW z 20.05.2026, zał. 1', skala:'0–100 pkt', max:100,
    progiZrodlo:'https://rekrutacja.uw.edu.pl/statystyki-rekrutacyjne/',
    kierunki:[
      {n:'Prawo', progi:[[2022,73.6],[2023,74.33],[2024,74.5],[2025,74],[2026,80.1]], suma:'procent', rozne:true, prog:60, s:386, sk:[
        {w:15,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:10,t:'PR',p:['ang','obcy2']},
        {w:30,t:'R',p:['bio','chem','filoz','fiz','geo','his','inf','lac','wos','obcy2']},
        {w:30,t:'R',p:['bio','chem','filoz','fiz','geo','his','inf','lac','wos']}]},
      {n:'Psychologia', progi:[[2022,77.7],[2023,79.25],[2024,80.2],[2025,80.1],[2026,80.75]], suma:'procent', rozne:true, prog:50, s:398, sk:[
        {w:25,t:'PR',p:['pol']},{w:25,t:'PR',p:['mat']},{w:25,t:'PR',p:['ang','obcy2']},
        {w:25,t:'R',p:['obcy2','bio','chem','filoz','fiz','geo','his','inf','wos','lac']}]},
      {n:'Informatyka', progi:[[2022,92.25],[2023,93.65],[2024,91.14],[2025,90.36],[2026,91.1]], suma:'procent', rozne:false, prog:55, s:228, sk:[
        {w:5,t:'PR',p:['pol']},{w:15,t:'R',p:['mat']},{w:10,t:'PR',p:['ang','obcy2']},
        {w:50,t:'R',p:['mat','inf']},
        {w:20,t:'R',p:['pol','mat','ang','obcy2','bio','chem','fiz','inf','his','wos','geo','filoz','lac','biz','hsz','hmu','gre']}]},
      {n:'Stosunki międzynarodowe', progi:[[2022,74.08],[2023,73.55],[2024,73.97],[2025,75.66],[2026,77.75]], suma:'procent', rozne:true, prog:50, s:436, sk:[
        {w:25,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},
        {w:35,t:'R',p:['obcy2','his','wos','geo','filoz','lac','bio','chem','fiz','inf']}]},
      {n:'Finanse, biznes i rachunkowość', progi:[[2024,71],[2025,73],[2026,76]], suma:'procent', rozne:true, prog:50, s:172, sk:[
        {w:10,t:'PR',p:['pol']},{w:40,t:'PR',p:['mat']},{w:30,t:'PR',p:['ang','obcy2']},
        {w:20,t:'R',p:['bio','chem','filoz','fiz','geo','his','inf','obcy2','wos','biz']}]},
      {n:'Administracja', progi:[[2022,50.02],[2023,50.2],[2024,52.35],[2025,54.68],[2026,61.67]], suma:'procent', rozne:true, prog:50, s:25, sk:[
        {w:35,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:25,t:'PR',p:['ang','obcy2']},
        {w:25,t:'R',p:['bio','chem','filoz','fiz','geo','his','inf','lac','wos','obcy2','biz','hsz','hmu']}]},
      {n:'Biotechnologia', progi:[[2022,67.5],[2023,71.67],[2024,68.61],[2025,60.96],[2026,64.54]], suma:'procent', rozne:true, prog:50, s:81, sk:[
        {w:10,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat'],wolny:true},{w:10,t:'PR',p:['ang','obcy2']},
        {w:35,t:'R',p:['bio']},{w:30,t:'R',p:['chem','fiz','inf','mat~0.6']}]},
      {n:'Dziennikarstwo i medioznawstwo', progi:[[2022,64.88],[2023,65.5],[2024,69.2],[2025,66],[2026,71.03]], suma:'procent', rozne:true, prog:50, s:99, sk:[
        {w:35,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},
        {w:30,t:'R',p:['his','wos','geo','inf','filoz']}]},
      {n:'Bezpieczeństwo wewnętrzne', progi:[[2022,56.68],[2023,56.97],[2024,58.59],[2025,59.25],[2026,65.096]], suma:'procent', rozne:true, prog:50, s:65, sk:[
        {w:25,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},{w:35,t:'R',p:['obcy2','his','wos','geo','filoz','lac','bio','chem','fiz','inf']}]},
      {n:'Biologia', progi:[[2022,57.08],[2023,63.14],[2024,62.47],[2025,56.07],[2026,58.62]], suma:'procent', rozne:true, prog:50, s:78, sk:[
        {w:10,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat'],wolny:true},{w:10,t:'PR',p:['ang','obcy2']},{w:35,t:'R',p:['bio']},{w:30,t:'R',p:['chem','fiz','inf','mat~0.6']}]},
      {n:'Chemia', progi:[[2022,50.54],[2023,50.58],[2024,50.96],[2025,50.7],[2026,50.179]], suma:'procent', rozne:true, prog:50, s:87, sk:[
        {w:10,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat'],wolny:true},{w:30,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['chem','bio','inf','fiz','mat']}]},
      {n:'Fizyka', progi:[[2022,67],[2023,69.34],[2024,74.05],[2025,79.11],[2026,81.04]], suma:'procent', rozne:false, prog:65, s:177, sk:[
        {w:5,t:'PR',p:['pol']},{w:45,t:'R',p:['mat']},{w:5,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['mat','fiz','inf','chem']},{w:5,t:'R',p:['fiz']}]},
      {n:'Historia', progi:[[2022,57.22],[2023,50.4],[2024,50.31],[2025,50.52],[2026,62.4]], suma:'procent', rozne:true, prog:50, s:203, sk:[
        {w:10,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:15,t:'PR',p:['ang','obcy2']},{w:60,t:'R',p:['his','lac','hsz','hmu','gre']}]},
      {n:'Kognitywistyka', progi:[[2022,67.13],[2023,70.92],[2024,67.2],[2025,65.35],[2026,67.94]], suma:'procent', rozne:true, prog:50, s:236, sk:[
        {w:20,t:'PR',p:['pol']},{w:35,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:15,t:'R',p:['bio','chem','filoz','fiz','inf','mat']},{w:15,t:'R',p:['bio','chem','filoz','fiz','inf']}]},
      {n:'Matematyka', progi:[[2022,84.8],[2023,86.1],[2024,79.79],[2025,80.35],[2026,86.11]], suma:'procent', rozne:false, prog:55, s:321, sk:[
        {w:5,t:'PR',p:['pol']},{w:65,t:'R',p:['mat']},{w:10,t:'PR',p:['ang','obcy2']},{w:20,t:'R',p:['pol','mat','ang','obcy2','bio','chem','fiz','inf','his','wos','geo','filoz','lac','biz','hsz','hmu','gre']}]},
      {n:'Andragogika – trener kompetencji przyszłości', progi:[[2026, 53.2]], suma:'procent', rozne:true, prog:50, s:35, sk:[
        {w:40,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:30,t:'PR',p:['ang','obcy2']},{w:15,t:'R',p:['hsz','wos','fiz','mat','inf','bio','chem','his','filoz','pol','obcy2']}]},
      {n:'Archeologia', progi:[[2022, 50.7], [2023, 53.5], [2024, 50.93], [2025, 53.42], [2026, 62.82]], suma:'procent', rozne:true, prog:50, s:47, sk:[
        {w:20,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['hsz','lac','gre','geo','his','filoz']}]},
      {n:'Architektura przestrzeni informacyjnych', progi:[[2022, 68.976], [2023, 67.36], [2024, 55.96], [2025, 55.466], [2026, 61.34]], suma:'procent', rozne:true, prog:50, s:50, sk:[
        {w:30,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['hsz','hmu','wos','lac','fiz','inf','bio','chem','geo','his','filoz']}]},
      {n:'Astronomia', progi:[[2022, 64.31], [2023, 70.7], [2024, 71.8], [2025, 66.11], [2026, 75.91]], suma:'procent', rozne:true, prog:65, s:62, sk:[
        {w:5,t:'PR',p:['pol'],wolny:true},{w:45,t:'R',p:['mat'],wolny:true},{w:5,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['fiz','mat','inf','chem']},{w:5,t:'R',p:['fiz'],wolny:true}]},
      {n:'Bioinformatyka i biologia systemów', progi:[[2022, 82.59], [2023, 80.42], [2024, 77.23], [2025, 67.84], [2026, 79.15]], suma:'procent', rozne:true, prog:55, s:75, sk:[
        {w:5,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:10,t:'PR',p:['ang','obcy2']},{w:35,t:'R',p:['fiz','mat','inf','bio','chem']},{w:35,t:'R',p:['mat'],wolny:true}]},
      {n:'Chemia medyczna', progi:[[2022, 58.68], [2023, 61.72], [2024, 50.94], [2025, 59.74], [2026, 61.02]], suma:'procent', rozne:true, prog:50, s:93, sk:[
        {w:10,t:'PR',p:['pol']},{w:40,t:'PR',p:['mat']},{w:10,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['fiz','inf','bio','chem']}]},
      {n:'Chemiczna analiza instrumentalna', progi:[[2022, 50.1], [2023, 51.48], [2024, 53.74], [2025, 51.56], [2026, 51.64]], suma:'procent', rozne:true, prog:50, s:96, sk:[
        {w:10,t:'PR',p:['pol'],wolny:true},{w:20,t:'PR',p:['mat'],wolny:true},{w:30,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['fiz','mat','inf','bio','chem']}]},
      {n:'Edukacja alternatywna z animacją społeczno-kulturalną', progi:[[2024, 52.36], [2025, 53.199], [2026, 51.01]], suma:'procent', rozne:true, prog:50, s:106, sk:[
        {w:40,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:30,t:'PR',p:['ang','obcy2']},{w:15,t:'R',p:['hsz','wos','fiz','mat','inf','bio','chem','geo','his','filoz','pol','obcy2']}]},
      {n:'Etnologia i antropologia kulturowa', progi:[[2022, 60.72], [2023, 63.77], [2024, 59.77], [2025, 75.7], [2026, 77.28]], suma:'procent', rozne:true, prog:50, s:120, sk:[
        {w:30,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:25,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['biz','hsz','hmu','wos','fiz','mat','inf','bio','chem','geo','his','filoz','pol','obcy2']}]},
      {n:'Europeistyka', progi:[[2022, 57.66], [2023, 59.31], [2024, 57.26], [2025, 57.11], [2026, 63.2]], suma:'procent', rozne:true, prog:50, s:128, sk:[
        {w:25,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},{w:35,t:'R',p:['biz','wos','lac','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Filologia białoruska z językiem angielskim', progi:[[2022, 51.75], [2023, 50.09], [2024, 55.02], [2025, 50.71], [2026, 51.79]], suma:'procent', rozne:true, prog:50, s:143, sk:[
        {w:35,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:50,t:'R',p:['ang','obcy2']}]},
      {n:'Filologia klasyczna i studia śródziemnomorskie', progi:[[2022, 51.12], [2023, 52.56], [2024, 51.15], [2025, 50.16], [2026, 52.97]], suma:'procent', rozne:true, prog:50, s:147, sk:[
        {w:30,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:40,t:'R',p:['ang','obcy2']},{w:15,t:'PR',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Filologia polska', progi:[[2022, 50.34], [2023, 50.06], [2024, 50.01], [2025, 50.22], [2026, 50.61]], suma:'procent', rozne:true, prog:50, s:151, sk:[
        {w:65,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:10,t:'PR',p:['ang','obcy2']},{w:10,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','pol','obcy2']}]},
      {n:'Filologia rosyjska', progi:[[2022, 51.68], [2023, 51.08], [2024, 50.4], [2025, 50.08], [2026, 50.0]], suma:'procent', rozne:true, prog:50, s:160, sk:[
        {w:40,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat']},{w:40,t:'R',p:['ang','obcy2']}]},
      {n:'Filologia włoska', progi:[[2022, 77.0], [2023, 74.1], [2024, 71.64], [2025, 71.88], [2026, 71.29]], suma:'procent', rozne:true, prog:50, s:163, sk:[
        {w:40,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:45,t:'R',p:['ang','obcy2']}]},
      {n:'Filozofia', progi:[[2022, 55.14], [2023, 60.3], [2024, 63.1], [2025, 63.16], [2026, 66.72]], suma:'procent', rozne:true, prog:30, s:166, sk:[
        {w:30,t:'PR',p:['pol']},{w:30,t:'PR',p:['mat']},{w:10,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['hsz','hmu','wos','lac','fiz','inf','bio','chem','geo','his','filoz']}]},
      {n:'Geografia', progi:[[2022, 50.45], [2023, 50.13], [2024, 50.09], [2025, 50.63], [2026, 57.0]], suma:'procent', rozne:true, prog:50, s:181, sk:[
        {w:15,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['wos','fiz','inf','bio','chem','geo','his']},{w:15,t:'PR',p:['geo'],wolny:true}]},
      {n:'Geoinformatyka i geofizyka w geoinżynierii', progi:[[2023, 63.76], [2024, 68.81], [2025, 68.7], [2026, 74.08]], suma:'procent', rozne:true, prog:50, s:184, sk:[
        {w:5,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:20,t:'PR',p:['ang','obcy2']},{w:60,t:'R',p:['biz','fiz','mat','inf','bio','chem','geo']}]},
      {n:'Geologia poszukiwawcza', progi:[[2022, 50.33], [2023, 50.39], [2024, 51.76], [2025, 55.02], [2026, 66.87]], suma:'procent', rozne:true, prog:50, s:188, sk:[
        {w:5,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:20,t:'PR',p:['ang','obcy2']},{w:60,t:'R',p:['biz','fiz','mat','inf','bio','chem','geo']}]},
      {n:'Gospodarka przestrzenna', progi:[[2022, 54.16], [2023, 59.1], [2024, 50.1], [2025, 55.05], [2026, 64.43]], suma:'procent', rozne:true, prog:50, s:198, sk:[
        {w:15,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['wos','inf','geo','his']},{w:15,t:'PR',p:['wos','geo']}]},
      {n:'Historia i kultura Żydów', progi:[[2022, 51.03], [2023, 53.1], [2024, 50.52], [2025, 51.51], [2026, 51.23]], suma:'procent', rozne:true, prog:50, s:209, sk:[
        {w:25,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:30,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz']}]},
      {n:'Historia sztuki', progi:[[2022, 69.28], [2023, 71.1], [2024, 70.05], [2025, 73.83], [2026, 74.1]], suma:'procent', rozne:true, prog:60, s:212, sk:[
        {w:25,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:15,t:'PR',p:['ang','obcy2']},{w:45,t:'R',p:['hsz','hmu','wos','lac','gre','geo','his','filoz']}]},
      {n:'Hungarystyka', progi:[[2022, 54.15], [2023, 50.74], [2024, 55.64], [2025, 50.94], [2026, 51.66]], suma:'procent', rozne:true, prog:50, s:217, sk:[
        {w:35,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:50,t:'R',p:['ang','obcy2']}]},
      {n:'Iberystyka: hispanistyka', progi:[[2022, 78.5], [2023, 75.75], [2024, 74.3], [2025, 74.07], [2026, 74.3]], suma:'procent', rozne:true, prog:50, s:220, sk:[
        {w:40,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:45,t:'R',p:['ang','obcy2']}]},
      {n:'Kulturoznawstwo Europy Środkowo-Wschodniej', progi:[[2022, 59.04], [2023, 53.4], [2024, 50.29], [2025, 52.55], [2026, 67.02]], suma:'procent', rozne:true, prog:50, s:245, sk:[
        {w:5,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:75,t:'R',p:['ang','obcy2']},{w:5,t:'PR',p:['hsz','hmu','wos','lac','fiz','inf','bio','chem','geo','his']}]},
      {n:'Kulturoznawstwo – wiedza o kulturze', progi:[[2025, 56.76]], suma:'procent', rozne:true, prog:50, s:249, sk:[
        {w:40,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:15,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Kultury Azji i Afryki – afrykanistyka', progi:[[2026, 61.9]], suma:'procent', rozne:true, prog:50, s:253, sk:[
        {w:20,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Kultury Azji i Afryki – egiptologia', suma:'procent', rozne:true, prog:50, s:260, sk:[
        {w:20,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Kultury Azji i Afryki – hebraistyka', progi:[[2026, 54.18]], suma:'procent', rozne:true, prog:50, s:263, sk:[
        {w:20,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Kultury Azji i Afryki – iranistyka', suma:'procent', rozne:true, prog:50, s:266, progiUwaga:'Na tym kierunku może być też dodatkowy etap (egzamin lub rozmowa) — sprawdź uchwałę.', sk:[
        {w:20,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Kultury Azji i Afryki – kultura Wschodu Starożytnego', suma:'procent', rozne:true, prog:50, s:283, progiUwaga:'Na tym kierunku może być też dodatkowy etap (egzamin lub rozmowa) — sprawdź uchwałę.', sk:[
        {w:20,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Kultury Azji i Afryki – mongolistyka i tybetologia', suma:'procent', rozne:true, prog:50, s:287, progiUwaga:'Na tym kierunku może być też dodatkowy etap (egzamin lub rozmowa) — sprawdź uchwałę.', sk:[
        {w:20,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Kultury Azji i Afryki – turkologia', suma:'procent', rozne:true, prog:50, s:297, progiUwaga:'Na tym kierunku może być też dodatkowy etap (egzamin lub rozmowa) — sprawdź uchwałę.', sk:[
        {w:20,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:15,t:'PR',p:['ang','obcy2']},{w:50,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Laboratorium praktyk tekstowych', progi:[[2025, 51.89], [2026, 55.14]], suma:'procent', rozne:true, prog:50, s:300, sk:[
        {w:40,t:'R',p:['pol']},{w:15,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},{w:25,t:'PR',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','pol','obcy2']}]},
      {n:'Lingwistyka stosowana', progi:[[2022, 70.81], [2023, 68.13], [2024, 56.58], [2025, 56.36], [2026, 62.82]], suma:'procent', rozne:true, prog:50, s:305, sk:[
        {w:10,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:40,t:'R',p:['ang','obcy2']},{w:35,t:'PR',p:['ang','obcy2']}]},
      {n:'Logopedia ogólna i kliniczna', progi:[[2022, 56.475], [2023, 68.67], [2024, 66.93], [2025, 64.51], [2026, 80.165]], suma:'procent', rozne:true, prog:50, s:316, sk:[
        {w:60,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:15,t:'PR',p:['ang','obcy2']},{w:10,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Międzykulturowe studia filologiczne', progi:[[2023, 71.88], [2024, 65.8], [2025, 66.31], [2026, 64.34]], suma:'procent', rozne:true, prog:55, s:327, sk:[
        {w:30,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:30,t:'R',p:['ang','obcy2']},{w:25,t:'PR',p:['ang','obcy2']}]},
      {n:'Muzykologia', progi:[[2022, 54.15], [2023, 66.63], [2024, 71.73], [2025, 67.2], [2026, 68.55]], suma:'procent', rozne:true, prog:50, s:332, sk:[
        {w:25,t:'PR',p:['pol'],wolny:true},{w:25,t:'PR',p:['mat'],wolny:true},{w:20,t:'PR',p:['ang','obcy2']},{w:20,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','mat','inf','bio','chem','geo','his','filoz','pol','obcy2']},{w:10,t:'R',p:['hmu'],wolny:true}]},
      {n:'Nauczanie fizyki', progi:[[2022, 50.23], [2023, 56.65], [2024, 52.1], [2025, 59.0], [2026, 67.05]], suma:'procent', rozne:true, prog:50, s:340, sk:[
        {w:5,t:'PR',p:['pol'],wolny:true},{w:45,t:'R',p:['mat'],wolny:true},{w:5,t:'PR',p:['ang','obcy2']},{w:40,t:'R',p:['fiz','mat','inf','chem']},{w:5,t:'R',p:['fiz'],wolny:true}]},
      {n:'Ochrona przyrody', progi:[[2025, 50.58], [2026, 54.5]], suma:'procent', rozne:true, prog:50, s:345, sk:[
        {w:10,t:'PR',p:['pol'],wolny:true},{w:20,t:'PR',p:['mat'],wolny:true},{w:10,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['wos','bio','geo']},{w:30,t:'PR',p:['wos','mat','bio','chem','geo','his','filoz']}]},
      {n:'Optometria i optyka okularowa', progi:[[2025, 51.37], [2026, 57.81]], suma:'procent', rozne:true, prog:50, s:349, sk:[
        {w:5,t:'PR',p:['pol'],wolny:true},{w:35,t:'PR',p:['mat'],wolny:true},{w:5,t:'PR',p:['ang','obcy2']},{w:55,t:'R',p:['fiz','mat','inf','bio','chem']}]},
      {n:'Organizowanie rynku pracy', progi:[[2022, 51.26], [2023, 52.02], [2024, 50.01], [2025, 50.52], [2026, 51.54]], suma:'procent', rozne:true, prog:50, s:352, sk:[
        {w:25,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},{w:35,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Pedagogika specjalna', progi:[[2023, 51.36], [2024, 50.19], [2025, 50.13], [2026, 75.0]], suma:'procent', rozne:true, prog:50, s:372, sk:[
        {w:40,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:30,t:'PR',p:['ang','obcy2']},{w:15,t:'R',p:['hsz','wos','fiz','mat','inf','bio','chem','geo','his','filoz','pol','obcy2']}]},
      {n:'Politologia', progi:[[2022, 54.01], [2023, 54.91], [2024, 58.3], [2025, 64.58], [2026, 65.654]], suma:'procent', rozne:true, prog:50, s:376, sk:[
        {w:25,t:'PR',p:['pol']},{w:20,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},{w:35,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Resocjalizacja i penitencjarystyka', progi:[[2025, 50.19], [2026, 54.78]], suma:'procent', rozne:true, prog:50, s:392, sk:[
        {w:25,t:'PR',p:['pol'],wolny:true},{w:15,t:'PR',p:['mat'],wolny:true},{w:30,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','mat','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Slawistyka', progi:[[2022, 52.92], [2023, 51.0], [2024, 52.24], [2025, 51.33], [2026, 52.88]], suma:'procent', rozne:true, prog:50, s:413, sk:[
        {w:30,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:30,t:'PR',p:['ang','obcy2']},{w:25,t:'R',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Socjologia', progi:[[2022, 61.95], [2023, 61.89], [2024, 63.108], [2025, 60.65], [2026, 66.008]], suma:'procent', rozne:true, prog:50, s:424, sk:[
        {w:30,t:'PR',p:['pol']},{w:30,t:'PR',p:['mat']},{w:20,t:'PR',p:['ang','obcy2']},{w:20,t:'R',p:['biz','hsz','hmu','wos','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Socjologia stosowana i antropologia społeczna', progi:[[2022, 65.34], [2023, 61.16], [2024, 57.67], [2025, 58.77], [2026, 66.21]], suma:'procent', rozne:true, prog:50, s:427, sk:[
        {w:30,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:25,t:'PR',p:['ang','obcy2']},{w:30,t:'R',p:['biz','hsz','hmu','wos','inf','bio','geo','his','filoz','obcy2']}]},
      {n:'Studia nowogreckie', progi:[[2025, 51.93], [2026, 56.04]], suma:'procent', rozne:true, prog:16, s:439, sk:[
        {w:50,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:25,t:'R',p:['obcy2']},{w:10,t:'PR',p:['biz','hsz','hmu','wos','lac','gre','fiz','inf','bio','chem','geo','his','filoz','obcy2']}]},
      {n:'Studia wschodnie', progi:[[2022, 51.75], [2023, 50.67], [2024, 50.31], [2025, 50.4], [2026, 59.76]], suma:'procent', rozne:true, prog:50, s:443, sk:[
        {w:25,t:'PR',p:['pol']},{w:15,t:'PR',p:['mat']},{w:30,t:'R',p:['ang','obcy2']},{w:30,t:'PR',p:['hsz','hmu','wos','geo','his','filoz']}]},
      {n:'Zarządzanie', progi:[[2022, 71.3], [2023, 72.5], [2024, 70.02], [2025, 72.5], [2026, 74.5]], suma:'procent', rozne:true, prog:50, s:464, sk:[
        {w:10,t:'PR',p:['pol']},{w:40,t:'PR',p:['mat']},{w:30,t:'PR',p:['ang','obcy2']},{w:20,t:'R',p:['wos','fiz','mat','inf','bio','chem','geo','his','filoz','obcy2']}]}
    ]},
  { id:'uj', nazwa:'Uniwersytet Jagielloński', skrot:'UJ',
    zrodlo:'https://bip.uj.edu.pl/documents/1384597/161027656/zal5uchw62.pdf',
    akt:'Uchwała nr 62/V/2026 Senatu UJ, zał. 1 (§ 14) i zał. 5', skala:'0–100 pkt', max:100,
    uwaga:'Liczy się tylko poziom rozszerzony.',
    kierunki:[
      {n:'Prawo', suma:'srednia', rozne:true, sk:[
        {w:35,t:'R',p:['his','pol','mat','wos']},{w:35,t:'R',p:['his','pol','mat','wos']},
        {w:30,t:'R',p:['ang','obcy2','lac']}]},
      {n:'Psychologia', suma:'srednia', rozne:true, sk:[
        {w:2,t:'R',p:['bio','chem','fiz','filoz','geo','his','inf','pol','mat','wos']},
        {w:2,t:'R',p:['bio','chem','fiz','filoz','geo','his','inf','pol','mat','wos']},
        {w:1,t:'R',p:['ang']}]},
      {n:'Kierunek lekarski', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','mat']},{w:1,t:'R',p:['bio','chem','mat']}],
        wym:[['bio',60],['chem',60]]},
      {n:'Informatyka', suma:'srednia', rozne:true, sk:[{w:1,t:'R',p:['inf','mat']}]},
      {n:'Ekonomia', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Finanse, bankowość, ubezpieczenia', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Zarządzanie – firmą, personelem, międzynarodowe', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Psychologia (Wydz. Zarządzania i KS, profil praktyczny)', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','pol','mat','wos']},{w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','pol','mat','wos']}]},
      {n:'Biotechnologia', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','mat']},{w:1,t:'R',p:['bio','chem','fiz','mat']}]},
      {n:'Biochemia', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','mat']},{w:1,t:'R',p:['bio','chem','fiz','mat']}]},
      {n:'Chemia', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','geo','inf','mat']},{w:1,t:'R',p:['bio','chem','fiz','geo','inf','mat']}]},
      {n:'Biologia', suma:'suma', W:3, rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','geo:0:1','inf:0:1','ang:0:1','obcy2:0:1','mat:0:1']}]},
      {n:'Filologia angielska', suma:'suma', W:7, rozne:true, sk:[
        {w:1,t:'W',p:['ang:0:4']},{w:1,t:'W',p:['obcy2:0:2','lac:0:2','pol:0:3']}]},
      {n:'Farmacja', suma:'srednia', rozne:true, wym:[['chem',30]], sk:[
        {w:1,t:'R',p:['chem']},{w:1,t:'R',p:['bio','fiz','mat']}]},
      {n:'Analityka medyczna', suma:'srednia', rozne:true, wym:[['chem',30]], sk:[
        {w:1,t:'R',p:['chem']},{w:1,t:'R',p:['bio','fiz','mat']}]},
      {n:'Kierunek lekarsko-dentystyczny', suma:'srednia', rozne:true, wym:[['bio',60],['chem',60]], sk:[
        {w:1,t:'R',p:['bio']},{w:1,t:'R',p:['chem']}]},
      {n:'Biofizyka molekularna i komórkowa', suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Bioinformatyka', suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1']},{w:1,t:'W',p:['mat:0:1']}]},
      {n:'Neurobiologia', suma:'suma', W:5, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2']},{w:1,t:'W',p:['fiz:0:1','filoz:0:1','inf:0:1','ang:0:1','obcy2:0:1','mat:0:1']}]},
      {n:'Chemia medyczna', suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']}]},
      {n:'Chemia zrównoważonego rozwoju', suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']}]},
      {n:'Filologia angielska z językiem niemieckim', suma:'suma', W:6, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['ang:0:4']},{w:1,t:'W',p:['obcy2:0:2','pol:0:1']}]},
      {n:'Filologia francuska', suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia germańska z językiem angielskim', suma:'suma', W:6, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['ang:0:2','pol:0:1']},{w:1,t:'W',p:['obcy2:0:4']}]},
      {n:'Filologia hiszpańska', suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia klasyczna', suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['his:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1']}]},
      {n:'Filologia orientalna – indologia', suma:'suma', W:4, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:3','obcy2:0:3','lac:0:3']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Filologia orientalna – iranistyka', suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia orientalna – japonistyka', suma:'suma', W:3, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1']},{w:1,t:'W',p:['obcy2:0:1','lac:0:1','mat:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Filologia orientalna – sinologia', suma:'suma', W:4, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:3','obcy2:0:3','lac:0:3','mat:0:2']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Filologia portugalska', suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia rosyjska', suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia rumuńska', suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1']}]},
      {n:'Filologia słowiańska', suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['his:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia ukraińska z drugim językiem obcym', suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia węgierska', suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['biz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia włoska', suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Lingwistyka i technologie językowe', suma:'suma', W:3, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['inf:0:1','obcy2:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:2']}]},
      {n:'Kognitywistyka', suma:'suma', W:3, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['ang:0:1']}]},
      {n:'Pedagogika', suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Pedagogika specjalna', suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Religioznawstwo', suma:'suma', W:3, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:2','obcy2:0:2','lac:0:2','pol:0:2']}]},
      {n:'Socjologia', suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Studia nad buddyzmem', suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','wos:0:1']}]},
      {n:'Astronomia', suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Biofizyka', suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Fizyka', suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Zaawansowane materiały i nanotechnologia', suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Geografia i gospodarka przestrzenna', suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','his:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:2']}]},
      {n:'Geologia', suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','geo:0:2','inf:0:2','mat:0:2']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','pol:0:1','wos:0:1']}]},
      {n:'Archeologia', suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['filoz:0:1','ang:0:1','obcy2:0:1','lac:0:1']},{w:1,t:'W',p:['geo:0:2','his:0:2','hsz:0:2']}]},
      {n:'Etnologia i antropologia kulturowa', suma:'suma', W:2, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Historia', suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['his:0:2']}]},
      {n:'Judaistyka', suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['his:0:2','pol:0:2','mat:0:2']}]},
      {n:'Muzykologia', suma:'suma', W:2, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Matematyka', suma:'suma', W:1, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['inf:0:1','mat:0:1']}]},
      {n:'Matematyka komputerowa', suma:'suma', W:1, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Sztuczna inteligencja', suma:'suma', W:1, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['inf:0:1','mat:0:1']}]},
      {n:'Edytorstwo', suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Język w komunikacji społecznej', suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['his:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Kulturoznawstwo – teksty kultury', suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Logopedia', suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Polonistyka antropologiczno-kulturowa', suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','ang:0:1','obcy2:0:1','lac:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Polonistyka-komparatystyka', suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Prawo własności intelektualnej i nowych mediów', suma:'suma', W:4, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['bio:0:2','biz:0:2','chem:0:2','fiz:0:2','filoz:0:2','geo:0:2','hmu:0:2','hsz:0:2','inf:0:2','ang:0:2','obcy2:0:2','lac:0:2']},{w:1,t:'W',p:['his:0:2','pol:0:2','mat:0:2','wos:0:2']}]},
      {n:'Bezpieczeństwo narodowe', suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Kulturoznawstwo międzynarodowe', suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Latynoamerykanistyka', suma:'suma', W:3, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:2','obcy2:0:2']}]},
      {n:'Migracje międzynarodowe', suma:'suma', W:3, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:2','obcy2:0:2']}]},
      {n:'Politologia', suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Relacje międzykulturowe', suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Rosjoznawstwo', suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','wos:0:1']}]},
      {n:'Studia afrykańskie', suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:1','geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['biz:0:1','geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Studia bliskowschodnie', suma:'suma', W:5, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:2','geo:0:1','his:0:2','obcy2:0:1','pol:0:1','mat:0:2','wos:0:2']},{w:1,t:'W',p:['ang:0:3']}]},
      {n:'Studia eurazjatyckie', suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Studia europejskie', suma:'suma', W:1, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:1','filoz:0:1','geo:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Studia nad Japonią', suma:'suma', W:5, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:2','geo:0:1','his:0:2','obcy2:0:1','pol:0:1','mat:0:2','wos:0:2']},{w:1,t:'W',p:['ang:0:3']}]},
      {n:'Studia nad Koreą', suma:'suma', W:5, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:2','geo:0:1','his:0:2','obcy2:0:1','pol:0:1','mat:0:2','wos:0:2']},{w:1,t:'W',p:['ang:0:3']}]},
      {n:'Studia wschodnie', suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Elektroniczne przetwarzanie informacji', suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['inf:0:1','mat:0:1']},{w:1,t:'W',p:['ang:0:1','pol:0:1']}]},
      {n:'Filmoznawstwo i wiedza o nowych mediach', suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie informacją', suma:'suma', W:1, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie kulturą i mediami', suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie polityką społeczną', suma:'suma', W:1, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie publiczne', suma:'suma', W:1, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Dietetyka', suma:'suma', W:2, rozne:true, s:8, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1']}]},
      {n:'Fizjoterapia', suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','ang:0:1','mat:0:1']}]},
      {n:'Pielęgniarstwo', suma:'suma', W:5, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:5','chem:0:5','ang:0:4','mat:0:5']}]},
      {n:'Ratownictwo medyczne', suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','ang:0:1','mat:0:1']}]},
      {n:'Zarządzanie w ochronie zdrowia', suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','inf:0:1','ang:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zdrowie publiczne', suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','inf:0:1','ang:0:1','pol:0:1','mat:0:1','wos:0:1']}]}
    ]},
  { id:'agh', nazwa:'AGH w Krakowie', skrot:'AGH',
    zrodlo:'https://rekrutacja.agh.edu.pl/wp-content/uploads/2026/06/uchwala_2027_2028_warunki_rekrutacji.pdf',
    akt:'Uchwała Senatu AGH — warunki rekrutacji 2027/2028, tabela 1', skala:'0–1000 pkt', max:1000,
    uwaga:'WR = 2·M + 6·P1 + 2·P2 (M — matematyka podstawowa; P1, P2 — różne przedmioty rozszerzone). Bez dodatku D za olimpiady.',
    kierunki:[
      {n:'Informatyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Automatyka i robotyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka i systemy inteligentne', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Inżynieria biomedyczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']},{w:2,t:'R',p:['inf','bio','ang','obcy2']}]},
      {n:'Budownictwo', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf']}]},
      {n:'Elektronika', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Elektronika i telekomunikacja', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Elektrotechnika', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka i ekonometria', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Cyberbezpieczeństwo', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka stosowana', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Informatyka techniczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Teleinformatyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Technologia chemiczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Geodezja i kartografia', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','geo']},{w:2,t:'R',p:['mat','fiz','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria materiałowa', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Mikroelektronika w technice i medycynie', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Technologie przemysłu 4.0', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka – zarządzanie bezpieczeństwem informacji', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Inżynieria obliczeniowa', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Nowoczesne technologie w kryminalistyce', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Tworzenie przestrzeni wirtualnych i gier', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','hsz','pol']},{w:2,t:'R',p:['mat','fiz','inf','hsz','pol']}]},
      {n:'Informatyka medyczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','chem']}]},
      {n:'Ceramika', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Komputerowo wspomagana inżynieria materiałów budowlanych', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Nowoczesne technologie paliwowe', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Informatyka geoprzestrzenna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','inf','geo','ang','obcy2']}]},
      {n:'Rewitalizacja terenów zdegradowanych', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Edukacja techniczno-informatyczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Ekoprojektowanie i cyfryzacja technologii materiałowych', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria metali', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Inżynieria metali nieżelaznych', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria procesów przemysłowych', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Inżynieria produkcji i jakości', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria wzornictwa i jubilerstwo', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Komputerowe wspomaganie procesów inżynierskich', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Recycling i metalurgia', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Tworzywa i technologie motoryzacyjne', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Automatyka przemysłowa i robotyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Cyfryzacja przemysłu', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Inżynieria akustyczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Inżynieria mechaniczna i materiałowa', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Inżynieria mechatroniczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Mechanika i budowa maszyn', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Energetyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Energetyka odnawialna i zarządzanie energią', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Geotechnologie otworowe', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria górnicza', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria i monitoring środowiska', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria i ochrona środowiska', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria i zarządzanie procesami przemysłowymi', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria kształtowania środowiska', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria naftowa i gazownicza', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Edukacja matematyczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat']},{w:2,t:'R',p:['fiz','inf','ang','obcy2']}]},
      {n:'Matematyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat']},{w:2,t:'R',p:['fiz','inf','ang','obcy2']}]},
      {n:'Fizyka medyczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Fizyka techniczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Mikro- i nanotechnologie w biofizyce', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Nanoinżynieria materiałów', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Kulturoznawstwo', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','inf','filoz','his','pol','wos']},{w:2,t:'R',p:['mat','inf','filoz','his','ang','obcy2','pol','wos']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Ekologiczne źródła energii', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geofizyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geoinformatyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geologia stosowana', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geoturystyka', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria i analiza danych', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Informatyka społeczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','pol','wos']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Socjologia', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','inf','geo','filoz','his','pol','wos']},{w:2,t:'R',p:['mat','inf','geo','filoz','his','ang','obcy2','pol','wos']}]}
    ]},
  { id:'pw', nazwa:'Politechnika Warszawska', skrot:'PW',
    zrodlo:'https://www.bip.pw.edu.pl/var/pw/storage/original/application/cb795d397e309dd949d450a52a690266.pdf',
    akt:'Uchwała nr 294/LI/2026 Senatu PW z 24.06.2026, zał. 2 (§ 2, tabela 2.1)', skala:'0–225 pkt', max:225,
    uwaga:'PK = Pmat·Wmat + Pwyb·W + Pjo·Wjo. Punkty z przedmiotu: wynik rozszerzony, a bez rozszerzenia 0,5 wyniku podstawowego. Przedmiotem do wyboru może być też matematyka. Kierunki w Warszawie.',
    kierunki:[
      {n:'Automatyka i robotyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Biotechnologia', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.25:0.5:r','bio:0.5:1:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Budownictwo', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.25:0.5:r','geo:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Cyberbezpieczeństwo', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Elektronika', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Elektronika i telekomunikacja', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Elektrotechnika', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Energetyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Geodezja i kartografia', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r','geo:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Gospodarka przestrzenna', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.5:1:r','wos:0.5:1:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Informatyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Informatyka i systemy informacyjne', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Informatyka stosowana', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria biomedyczna', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria chemiczna i procesowa', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.5:1:r','bio:0.5:1:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria i analiza danych', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.625:1.25:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r','geo:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria materiałowa', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria środowiska', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria zarządzania', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.5:1:r','bio:0.25:0.5:r','geo:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Lotnictwo i kosmonautyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Mechanika i budowa maszyn', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Mechatronika', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Ochrona środowiska', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.5:1:r','bio:0.5:1:r','geo:0.5:1:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Technologia chemiczna', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.25:0.5:r','bio:0.5:1:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Telekomunikacja', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Transport', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r','geo:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Matematyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.75:1.5:r']},{w:1,t:'W',p:['mat:0.25:0.5:r','fiz:0.25:0.5:r','chem:0.25:0.5:r','inf:0.25:0.5:r','bio:0.25:0.5:r','geo:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Zarządzanie', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.25:0.5:r','obcy2:0.25:0.5:r']}]},
      {n:'Administracja zarządcza', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.375:0.75:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.25:0.5:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r','geo:0.375:0.75:r','wos:0.375:0.75:r','pol:0.375:0.75:r','his:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.375:0.75:r','obcy2:0.375:0.75:r']}]}
    ]},
  { id:'pwr', nazwa:'Politechnika Wrocławska', skrot:'PWr',
    zrodlo:'https://rekrutacja.pwr.edu.pl/wp-content/uploads/2026/06/WIR-2027_2028-Zalacznik-nr-1-dokument-glowny.pdf',
    zrodlo2:'https://rekrutacja.pwr.edu.pl/wp-content/uploads/2026/06/WIR-2027_2028-Zalacznik-nr-3-przedmioty-maturalne.pdf',
    akt:'Uchwała nr 384/26/2024-2028 Senatu PWr z 11.06.2026, zał. 1 (§ 9) i zał. 3', skala:'0–535 pkt', max:535,
    uwaga:'WI = M + PD + 0,1·JO + 0,1·JP; M, PD, JO = max(P; P+1,5R; 2,5R), JP = max(P; R).',
    kierunki:[
      {n:'Automatyka i robotyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyka stosowana', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria biomedyczna', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Cyberbezpieczeństwo', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Automatyka przemysłowa', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Biomechanika inżynierska', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Biotechnologia', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Bezpieczeństwo i higiena pracy', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Chemia i analityka przemysłowa', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Chemia i inżynieria materiałów', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektronika', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektrotechnika', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Geodezja i kartografia', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyka algorytmiczna', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyka techniczna', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria chemiczna i procesowa', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria środowiska', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria zarządzania', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Logistyka przemysłowa', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Matematyka i algorytmy sztucznej inteligencji', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Matematyka stosowana i sztuczna inteligencja', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Mechanika i budowa maszyn', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Mechatronika', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Sztuczna inteligencja', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Teleinformatyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Transport', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Zarządzanie', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['biz','fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Budownictwo', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektromobilność', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektronika i fotonika', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektroradiologia', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Geoenergetyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Geoinformatyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Gospodarka o obiegu zamkniętym i ochrona klimatu', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','geo','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Górnictwo i geologia', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','geo'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyczne systemy automatyki', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inteligentna elektronika', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria pojazdów i napędów niskoemisyjnych', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria surowców mineralnych', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','geo'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria systemów', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Matematyka i analiza danych', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Mechatroniczne systemy automatyki', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Optyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Robotyka i automatyzacja procesów', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Zarządzanie infrastrukturą i środowiskiem', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','geo','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]}
    ]},
  { id:'polsl', nazwa:'Politechnika Śląska', skrot:'PŚ',
    zrodlo:'https://rekrutacja.polsl.pl/wp-content/uploads/2026/06/uchwala_rekrutacyjna_2027-2028.pdf',
    akt:'Uchwała nr 34/2026 Senatu Politechniki Śląskiej z 29.06.2026, § 8 i zał. 3', skala:'0–150 pkt', max:150,
    uwaga:'P = 0,5 · matematyka (podstawa) + k · jeden przedmiot dodatkowy (k = 0,5 podstawa, 1 rozszerzenie; matematyka jako dodatkowy tylko z rozszerzenia). Grupa II dopuszcza też geografię.',
    kierunki:[
      {n:'Automatyka i informatyka przemysłowa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Automatyka i robotyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Automatyka i robotyka przemysłowa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Biotechnologia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Budownictwo', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Chemia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Elektronika i telekomunikacja', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Elektrotechnika', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Energetyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Fizyka techniczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Informatyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Informatyka (profil praktyczny)', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Informatyka przemysłowa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Informatyka w systemach i układach elektronicznych', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Innowacyjne technologie w przemyśle', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria biomedyczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria danych i sztuczna inteligencja', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria lotnicza i kosmiczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria materiałowa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria ogólna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria produkcji i zarządzania', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria systemów obronności i bezpieczeństwa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Mechanika i budowa maszyn', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Mechatronika', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Mechatronika przemysłowa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Sztuczna inteligencja', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Technologia chemiczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Technologie inżynierskie w kryminalistyce', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Teleinformatyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Transport', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Transport kolejowy', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Zielone technologie', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Matematyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1']}]},
      {n:'Geodezja i kartografia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Geoinformatyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Geoinżynieria i eksploatacja surowców', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria bezpieczeństwa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Inżynieria środowiska', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Logistyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Rewitalizacja terenów poprzemysłowych', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Zrównoważona konsumpcja i produkcja', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Analityka biznesowa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1']}]},
      {n:'Bezpieczeństwo publiczne i zarządzanie kryzysowe', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','biz:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','his:0.5:1','inf:0.5:1','ang:0.5:1','pol:0.5:1','wos:0.5:1']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','biz:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','his:0.5:1','inf:0.5:1','ang:0.5:1','pol:0.5:1','wos:0.5:1']}]},
      {n:'Zarządzanie projektami', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:0.5:0'],wolny:true},{w:1,t:'W',p:['mat:0:1','bio:0.5:1','biz:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','his:0.5:1','inf:0.5:1','ang:0.5:1','pol:0.5:1','wos:0.5:1']}]}
    ]},
  { id:'pl', nazwa:'Politechnika Łódzka', skrot:'PŁ',
    zrodlo:'https://rekrutacja.p.lodz.pl/sites/default/files/2026-06/us_101_2026_24_06_2026.pdf',
    akt:'Uchwała nr 101/2026 Senatu Politechniki Łódzkiej z 24.06.2026, § 7 i zał. 1', skala:'0–1200 pkt', max:1200,
    uwaga:'LP = 6·k·matematyka + 2·k·język obcy + 4·k·przedmiot dodatkowy, k = 0,5 dla podstawy i 1 dla rozszerzenia.',
    kierunki:[
      {n:'Aktuariat i analiza finansowa', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Analityka chemiczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Automatyka i robotyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Automatyka i sterowanie robotów', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Bioinżynieria dla zrównoważonego rozwoju', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','bio:2:4']}]},
      {n:'Biotechnologia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','bio:2:4']}]},
      {n:'Budownictwo', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4']}]},
      {n:'Chemia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Elektronika i telekomunikacja', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Elektrotechnika', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Energetyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Fizyka techniczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','bio:2:4']}]},
      {n:'Informatyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Informatyka stosowana', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Informatyka w ochronie środowiska', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','bio:2:4','geo:2:4']}]},
      {n:'Inżynieria bezpieczeństwa pracy', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','bio:2:4','geo:2:4']}]},
      {n:'Inżynieria biomedyczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','bio:2:4']}]},
      {n:'Inżynieria ochrony środowiska', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','bio:2:4','geo:2:4']}]},
      {n:'Inżynieria procesów przemysłowych', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','bio:2:4','geo:2:4']}]},
      {n:'Inżynieria środowiska w budownictwie', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Logistyka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','geo:2:4']}]},
      {n:'Marketing w przemyśle', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','geo:2:4']}]},
      {n:'Matematyka stosowana', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Materiały i technologie przyszłości', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Mechanika i budowa maszyn', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Mechatronika', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Menedżer produktów chemicznych', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','geo:2:4']}]},
      {n:'Menedżer żywności i żywienia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','bio:2:4']}]},
      {n:'Nanotechnologia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Papiernictwo i poligrafia', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','bio:2:4','geo:2:4']}]},
      {n:'Planowanie przestrzenne', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','geo:2:4']}]},
      {n:'Systemy sterowania inteligentnymi budynkami', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','inf:2:4']}]},
      {n:'Technologia chemiczna', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Technologia żywności i żywienie człowieka', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','bio:2:4']}]},
      {n:'Tekstronika', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['inf:2:4']}]},
      {n:'Transport', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Włókiennictwo i przemysł mody', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','geo:2:4','biz:2:4']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['mat:3:6']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['fiz:2:4','chem:2:4','inf:2:4','geo:2:4']}]}
    ]},
  { id:'uam', nazwa:'Uniwersytet im. Adama Mickiewicza', skrot:'UAM',
    zrodlo:'https://bip.amu.edu.pl/__data/assets/pdf_file/0030/672555/US-218-2025-2026-Zal.1.pdf',
    akt:'Uchwała nr 218/2025/2026 Senatu UAM z 29.06.2026, zał. 1', skala:'0–100 pkt', max:100,
    uwaga:'Każdy przedmiot ma osobną wagę dla podstawy i rozszerzenia; liczy się korzystniejsza.',
    kierunki:[
      {n:'Administracja', suma:'suma', rozne:true, s:3, sk:[
        {w:1,t:'W',p:['pol:0.15:0.3']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['his:0.2:0.4','mat:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Akustyka, specjalność protetyka słuchu i ochrona przed hałasem', suma:'suma', rozne:true, s:5, sk:[
        {w:1,t:'W',p:['pol:0.05:0.1']},{w:1,t:'W',p:['ang:0.05:0.1','obcy2:0.05:0.1']},{w:1,t:'W',p:['fiz:0:0.8','mat:0.6:0.8','inf:0:0.5','bio:0:0.3','chem:0:0.3','geo:0:0.3']}]},
      {n:'Amerykanistyka', suma:'suma', rozne:true, s:6, sk:[
        {w:1,t:'W',p:['pol:0:0.2']},{w:1,t:'W',p:['ang:0:0.8']}]},
      {n:'Archeologia', suma:'suma', rozne:true, s:11, sk:[
        {w:1,t:'W',p:['pol:0.2:0.3']},{w:1,t:'W',p:['mat:0.1:0.2']},{w:1,t:'W',p:['pol:0.1:0.2','mat:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']},{w:1,t:'W',p:['geo:0:0.3','his:0:0.3']}]},
      {n:'Astronomia', suma:'suma', rozne:true, s:14, sk:[
        {w:1,t:'W',p:['pol:0.1:0.1']},{w:1,t:'W',p:['ang:0.2:0.3','ang:0.1:0.1','obcy2:0.1:0.1']},{w:1,t:'W',p:['fiz:0.4:0.6','mat:0.4:0.6','geo:0.2:0.4','inf:0.2:0.4','bio:0.1:0.2','chem:0.1:0.2']}]},
      {n:'Bałkanistyka', suma:'suma', rozne:true, s:16, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.3:0.6','obcy2:0.3:0.6']}]},
      {n:'Bezpieczeństwo narodowe', suma:'suma', rozne:true, s:17, sk:[
        {w:1,t:'W',p:['pol:0.2:0.3']},{w:1,t:'W',p:['ang:0.2:0.2','obcy2:0.2:0.2']},{w:1,t:'W',p:['wos:0.3:0.5','his:0.2:0.4','pol:0.1:0.2','mat:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]},
      {n:'Biofizyka', suma:'suma', rozne:true, s:19, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.3:0.6','chem:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Bioinformatyka', suma:'suma', rozne:true, s:20, sk:[
        {w:1,t:'W',p:['ang:0.1:0.2']},{w:1,t:'W',p:['mat:0.1:0.4']},{w:1,t:'W',p:['bio:0.1:0.4','inf:0.1:0.4','chem:0.1:0.35','fiz:0.1:0.3']}]},
      {n:'Biologia', suma:'suma', rozne:true, s:22, sk:[
        {w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.4:0.8','chem:0.35:0.7','fiz:0.3:0.6','geo:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Biologia i zdrowie człowieka', suma:'suma', rozne:true, s:26, sk:[
        {w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.4:0.8','chem:0.35:0.7','fiz:0.3:0.6','geo:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Biotechnologia', suma:'suma', rozne:true, s:28, sk:[
        {w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.4:0.8','chem:0.35:0.7','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Chemia', suma:'suma', rozne:true, s:34, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['chem:0.3:0.6','bio:0.25:0.5','fiz:0.25:0.5','mat:0.25:0.5','geo:0.2:0.4']}]},
      {n:'Chemia aplikacyjna', suma:'suma', rozne:true, s:39, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['chem:0.3:0.6','bio:0.25:0.5','fiz:0.25:0.5','mat:0.25:0.5','geo:0.2:0.4']}]},
      {n:'Chemia medyczna z projektowaniem leków', suma:'suma', rozne:true, s:42, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['chem:0.3:0.6','bio:0.25:0.5','fiz:0.2:0.4','mat:0.2:0.4']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'suma', rozne:true, s:49, sk:[
        {w:1,t:'W',p:['pol:0.2:0.3']},{w:1,t:'W',p:['ang:0.2:0.2','obcy2:0.2:0.2']},{w:1,t:'W',p:['wos:0.3:0.5','his:0.2:0.4','pol:0.1:0.2','mat:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]},
      {n:'Edukacja artystyczna w zakresie sztuk muzycznych (Kalisz)', suma:'suma', rozne:true, s:51, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['pol:0.25:0.5','mat:0.25:0.5','ang:0.25:0.5','obcy2:0.25:0.5','bio:0.25:0.5','chem:0.25:0.5','fiz:0.25:0.5','inf:0.25:0.5','his:0.25:0.5','wos:0.25:0.5','geo:0.25:0.5','filoz:0.25:0.5','lac:0.25:0.5','biz:0.25:0.5','hsz:0.25:0.5','hmu:0.25:0.5','gre:0.25:0.5']}]},
      {n:'Edukacja artystyczna w zakresie sztuk plastycznych (Kalisz)', suma:'suma', rozne:true, s:53, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['pol:0.25:0.5','mat:0.25:0.5','ang:0.25:0.5','obcy2:0.25:0.5','bio:0.25:0.5','chem:0.25:0.5','fiz:0.25:0.5','inf:0.25:0.5','his:0.25:0.5','wos:0.25:0.5','geo:0.25:0.5','filoz:0.25:0.5','lac:0.25:0.5','biz:0.25:0.5','hsz:0.25:0.5','hmu:0.25:0.5','gre:0.25:0.5']}]},
      {n:'Etnolingwistyka, specjalność bałtologia', suma:'suma', rozne:true, s:56, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.4']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','ang:0.1:0.3','obcy2:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Etnolingwistyka, specjalność wietnamistyka', suma:'suma', rozne:true, s:57, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.4']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','ang:0.1:0.3','obcy2:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Etnolingwistyka', suma:'suma', rozne:true, s:58, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.4']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','ang:0.1:0.3','obcy2:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Etnologia', suma:'suma', rozne:true, s:61, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.2:0.4','obcy2:0.2:0.4']},{w:1,t:'W',p:['pol:0.2:0.4','mat:0.2:0.4','ang:0.2:0.4','obcy2:0.2:0.4','bio:0.2:0.4','chem:0.2:0.4','fiz:0.2:0.4','inf:0.2:0.4','his:0.2:0.4','wos:0.2:0.4','geo:0.2:0.4','filoz:0.2:0.4','lac:0.2:0.4','biz:0.2:0.4','hsz:0.2:0.4','hmu:0.2:0.4','gre:0.2:0.4']}]},
      {n:'Filmoznawstwo i kultura mediów', suma:'suma', rozne:true, s:65, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.1:0.3','obcy2:0.1:0.3']},{w:1,t:'W',p:['filoz:0.1:0.3','his:0.1:0.3','hmu:0.1:0.3','hsz:0.1:0.3','gre:0.1:0.3','lac:0.1:0.3','wos:0.1:0.3']}]},
      {n:'Filologia angielska', suma:'suma', rozne:true, s:67, sk:[
        {w:1,t:'W',p:['pol:0:0.2']},{w:1,t:'W',p:['ang:0:0.8']}]},
      {n:'Filologia angielska z pedagogiką (Kalisz)', suma:'suma', rozne:true, s:70, sk:[
        {w:1,t:'W',p:['pol:0.15:0.3']},{w:1,t:'W',p:['ang:0.35:0.7']}]},
      {n:'Filologia angielsko-celtycka', suma:'suma', rozne:true, s:71, sk:[
        {w:1,t:'W',p:['pol:0:0.2']},{w:1,t:'W',p:['ang:0:0.8']}]},
      {n:'Filologia angielsko-chińska', suma:'suma', rozne:true, s:72, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0:0.6']}]},
      {n:'Filologia arabska', suma:'suma', rozne:true, s:73, sk:[
        {w:1,t:'W',p:['ang:0.3:0.6','obcy2:0.3:0.6']},{w:1,t:'W',p:['filoz:0.2:0.4','his:0.2:0.4','hsz:0.2:0.4','pol:0.2:0.4','lac:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Filologia francuska', suma:'suma', rozne:true, s:74, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['obcy2:0:0.7','ang:0:0.5','obcy2:0:0.5']}]},
      {n:'Filologia germańska (grupa z językiem niemieckim od poziomu A1)', suma:'suma', rozne:true, s:77, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia germańska', suma:'suma', rozne:true, s:77, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia hiszpańska', suma:'suma', rozne:true, s:80, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['obcy2:0:0.7','ang:0:0.5','obcy2:0:0.5']}]},
      {n:'Filologia klasyczna', suma:'suma', rozne:true, s:83, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['mat:0.1:0.2']},{w:1,t:'W',p:['his:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']}]},
      {n:'Filologia koreańska', suma:'suma', rozne:true, s:85, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.4']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','ang:0.1:0.3','obcy2:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Filologia polska (Kalisz)', suma:'suma', rozne:true, s:87, sk:[
        {w:1,t:'W',p:['pol:0.3:0.6']},{w:1,t:'W',p:['his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']},{w:1,t:'W',p:['his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']}]},
      {n:'Filologia polska', suma:'suma', rozne:true, s:88, sk:[
        {w:1,t:'W',p:['pol:0.3:0.6']},{w:1,t:'W',p:['his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']},{w:1,t:'W',p:['his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']}]},
      {n:'Filologia polska jako obca', suma:'suma', rozne:true, s:91, sk:[
        {w:1,t:'W',p:['pol:0.3:0.6']},{w:1,t:'W',p:['his:0.2:0.4','ang:0.2:0.4','obcy2:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Filologia portugalska', suma:'suma', rozne:true, s:92, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.7','obcy2:0:0.7']}]},
      {n:'Filologia skandynawska, specjalność filologia duńska', suma:'suma', rozne:true, s:94, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.5','obcy2:0:0.5']},{w:1,t:'W',p:['filoz:0:0.2','geo:0:0.2','his:0:0.2','hmu:0:0.2','hsz:0:0.2','lac:0:0.2','mat:0:0.2','wos:0:0.2']}]},
      {n:'Filologia skandynawska, specjalność filologia szwedzka', suma:'suma', rozne:true, s:95, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.5','obcy2:0:0.5']},{w:1,t:'W',p:['filoz:0:0.2','geo:0:0.2','his:0:0.2','hmu:0:0.2','hsz:0:0.2','lac:0:0.2','mat:0:0.2','wos:0:0.2']}]},
      {n:'Filologia włoska', suma:'suma', rozne:true, s:97, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['obcy2:0:0.7','ang:0:0.5','obcy2:0:0.5']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia białoruska z filologią rosyjską', suma:'suma', rozne:true, s:100, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia białoruska z filologią ukraińską', suma:'suma', rozne:true, s:100, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia rosyjska (grupa bez znajomości języka rosyjskiego)', suma:'suma', rozne:true, s:101, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia rosyjska z filologią angielską', suma:'suma', rozne:true, s:101, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.7']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia rosyjska z filologią ukraińską', suma:'suma', rozne:true, s:102, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia rosyjska z lingwistyką stosowaną', suma:'suma', rozne:true, s:102, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia ukraińska', suma:'suma', rozne:true, s:103, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0.4:0.7','obcy2:0.4:0.7']}]},
      {n:'Filologia wschodniosłowiańska, specjalność filologia ukraińska z filologią angielską', suma:'suma', rozne:true, s:103, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.7']}]},
      {n:'Filologie regionów, specjalność filologia nowogrecka', suma:'suma', rozne:true, s:108, sk:[
        {w:1,t:'W',p:['ang:0:0.7','obcy2:0:0.7']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','pol:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Filologie regionów, specjalność lingwistyka kulturowa (region europejski: bałtycki)', suma:'suma', rozne:true, s:109, sk:[
        {w:1,t:'W',p:['ang:0:0.7','obcy2:0:0.7']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','pol:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Filologie regionów, specjalność lingwistyka kulturowa (region azjatycki: dalekowschodni)', suma:'suma', rozne:true, s:110, sk:[
        {w:1,t:'W',p:['ang:0:0.7','obcy2:0:0.7']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','pol:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Filologie regionów, specjalność lingwistyka kulturowa (region europejski: węgierski)', suma:'suma', rozne:true, s:111, sk:[
        {w:1,t:'W',p:['ang:0:0.7','obcy2:0:0.7']},{w:1,t:'W',p:['geo:0.1:0.3','his:0.1:0.3','pol:0.1:0.3','mat:0.1:0.3']}]},
      {n:'Filozofia', suma:'suma', rozne:true, s:112, sk:[
        {w:1,t:'W',p:['pol:0.1:0.4']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.2:0.4','chem:0.2:0.4','filoz:0.2:0.4','fiz:0.2:0.4','geo:0.2:0.4','his:0.2:0.4','hmu:0.2:0.4','hsz:0.2:0.4','mat:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Fizyka', suma:'suma', rozne:true, s:114, sk:[
        {w:1,t:'W',p:['pol:0.1:0.1']},{w:1,t:'W',p:['ang:0.1:0.1','obcy2:0.1:0.1']},{w:1,t:'W',p:['mat:0.2:0.4']},{w:1,t:'W',p:['fiz:0:0.4','mat:0:0.4','chem:0:0.3','inf:0:0.3']}]},
      {n:'Fizyka medyczna', suma:'suma', rozne:true, s:116, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0:0.6','chem:0:0.6','fiz:0:0.6','inf:0:0.6','mat:0.3:0.6']}]},
      {n:'Geoanglistyka: literatura, kultura i komunikacja medialna', suma:'suma', rozne:true, s:117, sk:[
        {w:1,t:'W',p:['ang:0:0.2','obcy2:0:0.2','pol:0:0.2']},{w:1,t:'W',p:['ang:0:0.8']}]},
      {n:'Geodezja i kartografia', suma:'suma', rozne:true, s:118, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Geografia', suma:'suma', rozne:true, s:120, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Geoinformacja', suma:'suma', rozne:true, s:124, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Geologia', suma:'suma', rozne:true, s:126, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.2:0.4']}]},
      {n:'Geologia inżynierska i hydrogeologia', suma:'suma', rozne:true, s:130, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.2:0.4']}]},
      {n:'Gospodarka i ekonomia w dziejach', suma:'suma', rozne:true, s:133, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['pol:0.25:0.5','mat:0.25:0.5','ang:0.25:0.5','obcy2:0.25:0.5','bio:0.25:0.5','chem:0.25:0.5','fiz:0.25:0.5','inf:0.25:0.5','his:0.25:0.5','wos:0.25:0.5','geo:0.25:0.5','filoz:0.25:0.5','lac:0.25:0.5','biz:0.25:0.5','hsz:0.25:0.5','hmu:0.25:0.5','gre:0.25:0.5']}]},
      {n:'Gospodarka przestrzenna (studia 3,5-letnie)', suma:'suma', rozne:true, s:134, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Gospodarka przestrzenna i rozwój terytorialny', suma:'suma', rozne:true, s:137, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Groznawstwo', suma:'suma', rozne:true, s:139, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.1:0.3','obcy2:0.1:0.3']},{w:1,t:'W',p:['his:0.1:0.3','hmu:0.1:0.3','hsz:0.1:0.3','gre:0.1:0.3','lac:0.1:0.3','mat:0.1:0.3','wos:0.1:0.3']}]},
      {n:'Hebraistyka', suma:'suma', rozne:true, s:140, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.4:0.8','obcy2:0.4:0.8']}]},
      {n:'Historia', suma:'suma', rozne:true, s:141, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['his:0.25:0.5','pol:0.2:0.35','mat:0.2:0.35','ang:0.2:0.35','obcy2:0.2:0.35','bio:0.2:0.35','chem:0.2:0.35','fiz:0.2:0.35','inf:0.2:0.35','his:0.2:0.35','wos:0.2:0.35','geo:0.2:0.35','filoz:0.2:0.35','lac:0.2:0.35','biz:0.2:0.35','hsz:0.2:0.35','hmu:0.2:0.35','gre:0.2:0.35']}]},
      {n:'Historia sztuki', suma:'suma', rozne:true, s:144, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.2:0.3','obcy2:0.2:0.3']},{w:1,t:'W',p:['filoz:0.2:0.3','geo:0.2:0.3','his:0.2:0.3','hmu:0.2:0.3','hsz:0.2:0.3','gre:0.2:0.3','lac:0.2:0.3','mat:0.2:0.3','wos:0.2:0.3']}]},
      {n:'Humanistyka w szkole - polonistyczno-historyczne studia nauczycielskie', suma:'suma', rozne:true, s:146, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['pol:0.2:0.4','mat:0.2:0.4','ang:0.2:0.4','obcy2:0.2:0.4','bio:0.2:0.4','chem:0.2:0.4','fiz:0.2:0.4','inf:0.2:0.4','his:0.2:0.4','wos:0.2:0.4','geo:0.2:0.4','filoz:0.2:0.4','lac:0.2:0.4','biz:0.2:0.4','hsz:0.2:0.4','hmu:0.2:0.4','gre:0.2:0.4']}]},
      {n:'Hydrologia, meteorologia i klimatologia', suma:'suma', rozne:true, s:147, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Indologia', suma:'suma', rozne:true, s:151, sk:[
        {w:1,t:'W',p:['pol:0:0.3']},{w:1,t:'W',p:['ang:0:0.4','obcy2:0:0.4']},{w:1,t:'W',p:['filoz:0.1:0.3','geo:0.1:0.3','his:0.1:0.3','hmu:0.1:0.3','hsz:0.1:0.3','lac:0.1:0.3','wos:0.1:0.3']}]},
      {n:'Informacja naukowa i bibliotekoznawstwo (Kalisz)', suma:'suma', rozne:true, s:152, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['pol:0.25:0.5','mat:0.25:0.5','ang:0.25:0.5','obcy2:0.25:0.5','bio:0.25:0.5','chem:0.25:0.5','fiz:0.25:0.5','inf:0.25:0.5','his:0.25:0.5','wos:0.25:0.5','geo:0.25:0.5','filoz:0.25:0.5','lac:0.25:0.5','biz:0.25:0.5','hsz:0.25:0.5','hmu:0.25:0.5','gre:0.25:0.5']}]},
      {n:'Informatyka', suma:'suma', rozne:true, s:153, sk:[
        {w:1,t:'W',p:['mat:0:0.8']},{w:1,t:'W',p:['inf:0:0.2','chem:0:0.1','fiz:0:0.1']}]},
      {n:'Informatyka kwantowa', suma:'suma', rozne:true, s:157, sk:[
        {w:1,t:'W',p:['mat:0:0.8']},{w:1,t:'W',p:['fiz:0:0.2','inf:0:0.2','chem:0:0.1']}]},
      {n:'Japonistyka', suma:'suma', rozne:true, s:158, sk:[
        {w:1,t:'W',p:['pol:0:0.3']},{w:1,t:'W',p:['ang:0:0.4','obcy2:0:0.4']},{w:1,t:'W',p:['filoz:0.1:0.3','geo:0.1:0.3','his:0.1:0.3','hmu:0.1:0.3','hsz:0.1:0.3','lac:0.1:0.3','wos:0.1:0.3']}]},
      {n:'Językoznawstwo i zarządzanie informacją', suma:'suma', rozne:true, s:162, sk:[
        {w:1,t:'W',p:['ang:0:0.7','obcy2:0:0.7']},{w:1,t:'W',p:['geo:0:0.3','his:0:0.3','ang:0:0.3','obcy2:0:0.3','mat:0:0.3']}]},
      {n:'Kognitywistyka', suma:'suma', rozne:true, s:166, sk:[
        {w:1,t:'W',p:['ang:0.1:0.3','obcy2:0.1:0.3']},{w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['bio:0.2:0.4','chem:0.2:0.4','filoz:0.2:0.4','fiz:0.2:0.4','his:0.2:0.4','inf:0.2:0.4','gre:0.2:0.4','lac:0.2:0.4','mat:0.2:0.4']}]},
      {n:'Kulturoznawstwo', suma:'suma', rozne:true, s:169, sk:[
        {w:1,t:'W',p:['pol:0.1:0.4']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['his:0.2:0.4','hsz:0.2:0.4','mat:0.2:0.4','filoz:0.15:0.3','geo:0.15:0.3','hmu:0.15:0.3','wos:0.15:0.3']}]},
      {n:'Lingwistyka stosowana, specjalność lingwistyka komputerowa', suma:'suma', rozne:true, s:174, sk:[
        {w:1,t:'W',p:['ang:0:0.7']},{w:1,t:'W',p:['fiz:0:0.3','geo:0:0.3','his:0:0.3','inf:0:0.3','mat:0:0.3']}]},
      {n:'Lingwistyka stosowana (język angielski z niemieckim od podstaw)', suma:'suma', rozne:true, s:175, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['ang:0:0.7','ang:0:0.5','obcy2:0:0.5']}]},
      {n:'Lingwistyka stosowana (język niemiecki z angielskim)', suma:'suma', rozne:true, s:176, sk:[
        {w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['obcy2:0.5:0.7','ang:0.3:0.5','obcy2:0.3:0.5']}]},
      {n:'Matematyka', suma:'suma', rozne:true, s:179, sk:[
        {w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['mat:0.4:0.8']}]},
      {n:'Międzydziedzinowe Studia Indywidualne', suma:'suma', rozne:true, s:182, sk:[
        {w:1,t:'W',p:['pol:0:0.3']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['filoz:0.2:0.4','his:0.2:0.4','hmu:0.2:0.4','hsz:0.2:0.4','gre:0.2:0.4','lac:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Muzykologia', suma:'suma', rozne:true, s:184, sk:[
        {w:1,t:'W',p:['pol:0.2:0.6']},{w:1,t:'W',p:['his:0.2:0.4','hmu:0.3:0.4','mat:0.2:0.4']}]},
      {n:'Nauczanie biologii i przyrody', suma:'suma', rozne:true, s:185, sk:[
        {w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.4:0.8','chem:0.35:0.7','geo:0.35:0.7','fiz:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Nauczanie matematyki i informatyki', suma:'suma', rozne:true, s:188, sk:[
        {w:1,t:'W',p:['ang:0.05:0.1','obcy2:0.05:0.1']},{w:1,t:'W',p:['pol:0.05:0.1']},{w:1,t:'W',p:['mat:0.3:0']},{w:1,t:'W',p:['inf:0:0.5','mat:0:0.5']}]},
      {n:'Niderlandystyka', suma:'suma', rozne:true, s:191, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0:0.6','obcy2:0:0.6']}]},
      {n:'Ochrona dóbr kultury (Kalisz)', suma:'suma', rozne:true, s:193, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['pol:0.25:0.5','mat:0.25:0.5','ang:0.25:0.5','obcy2:0.25:0.5','bio:0.25:0.5','chem:0.25:0.5','fiz:0.25:0.5','inf:0.25:0.5','his:0.25:0.5','wos:0.25:0.5','geo:0.25:0.5','filoz:0.25:0.5','lac:0.25:0.5','biz:0.25:0.5','hsz:0.25:0.5','hmu:0.25:0.5','gre:0.25:0.5']}]},
      {n:'Ochrona środowiska', suma:'suma', rozne:true, s:194, sk:[
        {w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.4:0.8','chem:0.35:0.7','geo:0.35:0.7','fiz:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Optyka okularowa i optometria', suma:'suma', rozne:true, s:197, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.3:0.6','chem:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6']}]},
      {n:'Pedagogika, specjalność doradztwo zawodowe i edukacja karierowa', suma:'suma', rozne:true, s:198, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika, specjalność edukacja medialna i zajęcia komputerowe', suma:'suma', rozne:true, s:199, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika, specjalność mediacje i interwencja kryzysowa w edukacji', suma:'suma', rozne:true, s:200, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika, specjalność pedagogika opiekuńczo-wychowawcza', suma:'suma', rozne:true, s:201, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika, specjalność pedagogika środowiskowa i animacja społeczności lokalnych', suma:'suma', rozne:true, s:202, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika, specjalność resocjalizacja', suma:'suma', rozne:true, s:203, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika, specjalność socjoterapia i promocja zdrowia', suma:'suma', rozne:true, s:204, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika (Kalisz)', suma:'suma', rozne:true, s:205, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['pol:0.25:0.5','mat:0.25:0.5','ang:0.25:0.5','obcy2:0.25:0.5','bio:0.25:0.5','chem:0.25:0.5','fiz:0.25:0.5','inf:0.25:0.5','his:0.25:0.5','wos:0.25:0.5','geo:0.25:0.5','filoz:0.25:0.5','lac:0.25:0.5','biz:0.25:0.5','hsz:0.25:0.5','hmu:0.25:0.5','gre:0.25:0.5']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', suma:'suma', rozne:true, s:212, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna (Kalisz)', suma:'suma', rozne:true, s:213, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['pol:0.25:0.5','mat:0.25:0.5','ang:0.25:0.5','obcy2:0.25:0.5','bio:0.25:0.5','chem:0.25:0.5','fiz:0.25:0.5','inf:0.25:0.5','his:0.25:0.5','wos:0.25:0.5','geo:0.25:0.5','filoz:0.25:0.5','lac:0.25:0.5','biz:0.25:0.5','hsz:0.25:0.5','hmu:0.25:0.5','gre:0.25:0.5']}]},
      {n:'Pedagogika specjalna', suma:'suma', rozne:true, s:215, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Pedagogika specjalna (dla kandydatów na specjalność logopedia)', suma:'suma', rozne:true, s:216, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['bio:0.15:0.3','his:0.15:0.3','inf:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3','chem:0.1:0.2','fiz:0.1:0.2','geo:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2']}]},
      {n:'Politologia', suma:'suma', rozne:true, s:219, sk:[
        {w:1,t:'W',p:['pol:0.2:0.3']},{w:1,t:'W',p:['ang:0.2:0.2','obcy2:0.2:0.2']},{w:1,t:'W',p:['wos:0.3:0.5','his:0.2:0.4','pol:0.1:0.2','mat:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]},
      {n:'Polonistyczno-filozoficzne studia nauczycielskie', suma:'suma', rozne:true, s:221, sk:[
        {w:1,t:'W',p:['pol:0.3:0.6']},{w:1,t:'W',p:['filoz:0.1:0.2','his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']},{w:1,t:'W',p:['filoz:0.1:0.2','his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']}]},
      {n:'Praca socjalna', suma:'suma', rozne:true, s:222, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.2:0.4','filoz:0.2:0.4','geo:0.2:0.4','his:0.2:0.4','hsz:0.2:0.4','inf:0.2:0.4','mat:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Prawo', suma:'suma', rozne:true, s:224, sk:[
        {w:1,t:'W',p:['pol:0.15:0.3']},{w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['his:0.2:0.4','mat:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Prawo europejskie', suma:'suma', rozne:true, s:226, sk:[
        {w:1,t:'W',p:['pol:0.15:0.3']},{w:1,t:'W',p:['ang:0.2:0.4']},{w:1,t:'W',p:['his:0.15:0.3','obcy2:0.15:0.3','mat:0.15:0.3','wos:0.15:0.3']}]},
      {n:'Psychologia', suma:'suma', rozne:true, s:228, sk:[
        {w:1,t:'W',p:['ang:0.1:0.3','obcy2:0.1:0.3']},{w:1,t:'W',p:['pol:0.1:0.3']},{w:1,t:'W',p:['bio:0.2:0.4','chem:0.2:0.4','filoz:0.2:0.4','fiz:0.2:0.4','geo:0.2:0.4','his:0.2:0.4','inf:0.2:0.4','gre:0.2:0.4','lac:0.2:0.4','mat:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Reżyseria dźwięku', suma:'suma', rozne:true, s:231, sk:[
        {w:1,t:'W',p:['pol:0.05:0.1']},{w:1,t:'W',p:['ang:0.05:0.1','obcy2:0.05:0.1']},{w:1,t:'W',p:['fiz:0:0.8','mat:0.6:0.8','inf:0:0.5','bio:0:0.3','chem:0:0.3','geo:0:0.3']}]},
      {n:'Sinologia', suma:'suma', rozne:true, s:232, sk:[
        {w:1,t:'W',p:['pol:0:0.3']},{w:1,t:'W',p:['ang:0:0.4','obcy2:0:0.4']},{w:1,t:'W',p:['filoz:0.1:0.3','geo:0.1:0.3','his:0.1:0.3','hmu:0.1:0.3','hsz:0.1:0.3','lac:0.1:0.3','wos:0.1:0.3']}]},
      {n:'Socjologia', suma:'suma', rozne:true, s:234, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['bio:0.2:0.4','filoz:0.2:0.4','geo:0.2:0.4','his:0.2:0.4','hsz:0.2:0.4','inf:0.2:0.4','mat:0.2:0.4','wos:0.2:0.4']}]},
      {n:'Stosunki międzynarodowe', suma:'suma', rozne:true, s:236, sk:[
        {w:1,t:'W',p:['pol:0.2:0.3']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['wos:0.3:0.5','his:0.2:0.4','pol:0.1:0.2','mat:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]},
      {n:'Studia slawistyczne', suma:'suma', rozne:true, s:241, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.3:0.6','obcy2:0.3:0.6']}]},
      {n:'Studia śródziemnomorskie', suma:'suma', rozne:true, s:242, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.2:0.4','obcy2:0.2:0.4']},{w:1,t:'W',p:['filoz:0.1:0.2','geo:0.1:0.2','his:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','lac:0.1:0.2','wos:0.1:0.2']}]},
      {n:'Teatr i sztuki performatywne', suma:'suma', rozne:true, s:246, sk:[
        {w:1,t:'W',p:['pol:0.2:0.4']},{w:1,t:'W',p:['ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','lac:0.1:0.2','mat:0.1:0.2','wos:0.1:0.2']},{w:1,t:'W',p:['his:0.1:0.2','hmu:0.1:0.2','hsz:0.1:0.2','gre:0.1:0.2','lac:0.1:0.2','mat:0.1:0.2','wos:0.1:0.2']}]},
      {n:'Technologie komputerowe', suma:'suma', rozne:true, s:247, sk:[
        {w:1,t:'W',p:['pol:0.1:0.1']},{w:1,t:'W',p:['ang:0.1:0.1','obcy2:0.1:0.1']},{w:1,t:'W',p:['mat:0.2:0.4']},{w:1,t:'W',p:['fiz:0:0.4','inf:0:0.4','chem:0:0.2']}]},
      {n:'Turkologia', suma:'suma', rozne:true, s:256, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['ang:0.4:0.8','obcy2:0.4:0.8']}]},
      {n:'Turystyka i rekreacja', suma:'suma', rozne:true, s:257, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Wschodoznawstwo', suma:'suma', rozne:true, s:259, sk:[
        {w:1,t:'W',p:['pol:0.1:0.2']},{w:1,t:'W',p:['obcy2:0.3:0.5','ang:0.1:0.2','obcy2:0.1:0.2']},{w:1,t:'W',p:['pol:0.2:0.3','mat:0.2:0.3','ang:0.2:0.3','obcy2:0.2:0.3','bio:0.2:0.3','chem:0.2:0.3','fiz:0.2:0.3','inf:0.2:0.3','his:0.2:0.3','wos:0.2:0.3','geo:0.2:0.3','filoz:0.2:0.3','lac:0.2:0.3','biz:0.2:0.3','hsz:0.2:0.3','hmu:0.2:0.3','gre:0.2:0.3']}]},
      {n:'Zarządzanie i prawo w biznesie', suma:'suma', rozne:true, s:261, sk:[
        {w:1,t:'W',p:['geo:0.3:0.6','his:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']},{w:1,t:'W',p:['ang:0.2:0.4']}]},
      {n:'Zarządzanie państwem', suma:'suma', rozne:true, s:263, sk:[
        {w:1,t:'W',p:['pol:0.2:0.3']},{w:1,t:'W',p:['ang:0.2:0.2','obcy2:0.2:0.2']},{w:1,t:'W',p:['wos:0.3:0.5','his:0.2:0.4','pol:0.1:0.2','mat:0.1:0.2','ang:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]},
      {n:'Zarządzanie środowiskiem', suma:'suma', rozne:true, s:265, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Zintegrowane planowanie rozwoju', suma:'suma', rozne:true, s:267, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]},
      {n:'Zmiany klimatu Ziemi', suma:'suma', rozne:true, s:268, sk:[
        {w:1,t:'W',p:['ang:0.15:0.3','obcy2:0.15:0.3']},{w:1,t:'W',p:['geo:0.35:0.7','bio:0.3:0.6','fiz:0.3:0.6','inf:0.3:0.6','mat:0.3:0.6','wos:0.3:0.6']}]}
    ]},
  { id:'sgh', nazwa:'Szkoła Główna Handlowa', skrot:'SGH',
    zrodlo:'https://www.otouczelnie.pl/uczelnia_dzial/11467/Zasady-rekrutacji-na-SGH-20272028', zrodloNazwa:'tekst uchwały (otouczelnie.pl)',
    akt:'Uchwała nr 223 Senatu SGH (rekrutacja 2027/2028), § 26–27 i zał. 3 — tekst za otouczelnie.pl i przelicznik SGH', skala:'0–333 pkt z matury', max:333,
    uwaga:'Matematyka R + jeden z: biznes i zarządzanie, fizyka, informatyka, geografia, historia, WOS (R) + język obcy R + drugi język (P lub R) × 1/3. Liczy się tylko poziom rozszerzony (poza drugim językiem). Na studia stacjonarne dochodzi test SGH (do 100 pkt) — kalkulator go nie liczy. Bez dodatków za matury dwujęzyczne.',
    kierunki:[
      {n:'Ekonomia stosowana', suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Finanse i rachunkowość', suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Globalny biznes, finanse i zarządzanie', suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Logistyka', suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Metody ilościowe w ekonomii i systemy informacyjne', suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Zrównoważony biznes i finanse', suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]}
    ]},
  { id:'ul', nazwa:'Uniwersytet Łódzki', skrot:'UŁ',
    zrodlo:'https://www.bip.uni.lodz.pl/fileadmin/user_upload/Uchwa%C5%82a_nr_309_Senatu_U%C5%81_z_23.06.2026_r.pdf', zrodloNazwa:'uchwała nr 309 (PDF)',
    akt:'Uchwała nr 309 Senatu UŁ z 23.06.2026 (rekrutacja 2027/2028); przedmioty i mnożniki ze strony kierunku w ofercie UŁ', skala:'0–900 pkt', max:900,
    uwaga:'Kategoria 1: P×1,5 albo R×4 · kategoria 2: P×1 albo R×3 · kategoria 3 (do 2 przedmiotów, nieobowiązkowe): P×0,5 albo R×1. Każdy przedmiot liczy się raz. Bez poziomu dwujęzycznego i nowych przedmiotów (ekonomia, psychologia, społeczeństwo cyfrowe).',
    kierunki:[
      {n:'Administracja', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/administracja-7', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Analityka biznesu', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/analityka-biznesu-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Analityka chemiczna', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/analityka-chemiczna-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Analiza danych', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/analiza-danych-9', sk:[
        {w:1,t:'W',p:['mat:1.5:4','inf:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','fiz:1:3','mat:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1']}]},
      {n:'Archeologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/archeologia-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','hsz:1.5:4','fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4','his:1.5:4']},{w:1,t:'W',p:['pol:1:3','hsz:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1']}]},
      {n:'Automatyzacja procesów biznesowych - BPA', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/automatyzacja-procesow-biznesowych-bpa', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Bankowość i finanse cyfrowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/bankowosc-i-finanse-cyfrowe-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Bezpieczeństwo narodowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/bezpieczenstwo-narodowe-1', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Biologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biologia-7', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Biologia i biomedycyna cyfrowa', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biologia-i-biomedycyna-cyfrowa', sk:[
        {w:1,t:'W',p:['bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['fiz:1:3','mat:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']}]},
      {n:'Biologia kryminalistyczna', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biologia-kryminalistyczna-1', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Biotechnologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biotechnologia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia kosmetyków i farmaceutyków z elementami biznesu', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-kosmetykow-i-farmaceutykow-z-elementami-biznesu-2', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia materiałów i nanotechnologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-materialow-i-nanotechnologia-1', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia sądowa i toksykologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-sadowa-i-toksykologia', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Cyfryzacja i zarządzanie danymi w biznesie', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/cyfryzacja-i-zarzadzanie-danymi-w-biznesie-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Dziennikarstwo, media i projektowanie komunikacji', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/dziennikarstwo-media-i-projektowanie-komunikacji-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','mat:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Dziennikarstwo międzynarodowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/dziennikarstwo-miedzynarodowe-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Edukacja artystyczna w zakresie plastyki i muzyki', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/edukacja-artystyczna-w-zakresie-plastyki-i-muzyki', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Ekomiasto', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ekomiasto-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3','bio:1:3','geo:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']}]},
      {n:'Ekonometria i analityka danych', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ekonometria-i-analityka-danych-1', sk:[
        {w:1,t:'W',p:['mat:1.5:4']},{w:1,t:'W',p:['ang:1:3','fiz:1:3','inf:1:3','chem:1:3','geo:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']}]},
      {n:'Ekonomia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ekonomia-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','mat:1.5:4']},{w:1,t:'W',p:['biz:1:3','fiz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Etnologia i antropologia kulturowa', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/etnologia-i-antropologia-kulturowa-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','mat:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','filoz:0.5:1']}]},
      {n:'Filmoznawstwo i wiedza o mediach audiowizualnych', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filmoznawstwo-i-wiedza-o-mediach-audiowizualnych-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia angielska', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-angielska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1']}]},
      {n:'Filologia germańska (język niemiecki od podstaw lub zaawansowany)', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-germanska-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia klasyczna z kulturą śródziemnomorską', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-klasyczna-z-kultura-srodziemnomorska-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia polska', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-polska-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia romańska', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-romanska-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia rosyjska', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-rosyjska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia słowiańska', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-slowianska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia włoska', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-wloska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filozofia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filozofia-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','his:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','fiz:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','fiz:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Finanse i biznes międzynarodowy', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/finanse-i-biznes-miedzynarodowy-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']}]},
      {n:'Finanse i inwestycje', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/finanse-i-inwestycje-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Finanse i rachunkowość', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/finanse-i-rachunkowosc-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3','geo:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']},{w:1,t:'W',opc:true,p:['mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']}]},
      {n:'Fizyka', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/fizyka-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Geografia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/geografia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Geoinformacja', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/geoinformacja-2', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Geomonitoring', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/geomonitoring-1', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Gospodarka przestrzenna', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/gospodarka-przestrzenna-5', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','mat:1.5:4','inf:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Historia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/historia-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','geo:1.5:4','his:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','mat:1:3','geo:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','inf:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','inf:0.5:1']}]},
      {n:'Historia sztuki', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/historia-sztuki-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','hsz:1.5:4','his:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','hsz:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Informacja w środowisku cyfrowym', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/informacja-w-srodowisku-cyfrowym-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','biz:0.5:1','mat:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','biz:0.5:1','mat:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Informatyka', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/informatyka-11', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']}]},
      {n:'Informatyka ekonomiczna', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/informatyka-ekonomiczna-1', sk:[
        {w:1,t:'W',p:['mat:1.5:4','inf:1.5:4']},{w:1,t:'W',p:['ang:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']}]},
      {n:'Interkulturowa i regionalna humanistyka cyfrowa', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/interkulturowa-i-regionalna-humanistyka-cyfrowa', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Inwestycje i nieruchomości', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/inwestycje-i-nieruchomosci-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['fiz:1:3','mat:1:3','inf:1:3','chem:1:3','geo:1:3','his:1:3','wos:1:3','filoz:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Kulturoznawstwo', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/kulturoznawstwo-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Leśnictwo', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/lesnictwo-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Lingwistyka dla biznesu', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/lingwistyka-dla-biznesu-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['obcy2:1:3','pol:1:3','mat:1:3','inf:1:3','geo:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Logistyka', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/logistyka-5', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Logopedia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/logopedia-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','bio:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','bio:0.5:1']}]},
      {n:'Marketing', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/marketing-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Matematyka', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/matematyka-5', sk:[
        {w:1,t:'W',p:['mat:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','fiz:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1']}]},
      {n:'Międzynarodowe studia kulturowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/miedzynarodowe-studia-kulturowe-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','hsz:1.5:4']},{w:1,t:'W',p:['pol:1:3','hsz:1:3','geo:1:3','his:1:3','wos:1:3','filoz:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Mikrobiologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/mikrobiologia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Nowe media i kultura cyfrowa', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/nowe-media-i-kultura-cyfrowa-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','hmu:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','hmu:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Ochrona środowiska', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ochrona-srodowiska-6', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Pedagogika', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/pedagogika-4', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/pedagogika-przedszkolna-i-wczesnoszkolna-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Politologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/politologia-2', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Praca socjalna', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/praca-socjalna-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Prawo', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/prawo-4', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Prawo służb mundurowych i celno-skarbowych (studia 3,5 letnie)', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/prawo-sluzb-mundurowych-i-celno-skarbowych', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3']},{w:1,t:'W',opc:true,p:[]},{w:1,t:'W',opc:true,p:[]}]},
      {n:'Produkcja teatralna i organizacja widowisk', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/produkcja-teatralna-i-organizacja-widowisk-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Przedsiębiorczość i zarządzanie innowacjami', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/przedsiebiorczosc-i-zarzadzanie-innowacjami-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Psychologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/psychologia-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Rachunkowość w biznesie', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/rachunkowosc-w-biznesie', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Socjologia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/socjologia-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3','mat:1:3','geo:1:3','his:1:3','wos:1:3','filoz:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Stosunki międzynarodowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/stosunki-miedzynarodowe-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['mat:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Studia azjatyckie', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/studia-azjatyckie-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Turystyka i rekreacja', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/turystyka-i-rekreacja-4', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','mat:1:3','inf:1:3','bio:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Twórcze pisanie', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/tworcze-pisanie-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Wojskoznawstwo', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/wojskoznawstwo-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','mat:1.5:4','inf:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','bio:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','bio:0.5:1','chem:0.5:1']}]},
      {n:'Wychowanie fizyczne i zdrowotne', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/wychowanie-fizyczne-i-zdrowotne', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/zarzadzanie-6', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Zarządzanie środowiskowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/zarzadzanie-srodowiskowe', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Zarządzanie zasobami ludzkimi', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/zarzadzanie-zasobami-ludzkimi-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]}
    ]},
  { id:'uml', nazwa:'Uniwersytet Medyczny w Łodzi', skrot:'UMed Łódź',
    zrodlo:'https://rekrutacja.umed.pl/pliki/Uchwala_2026_57.pdf',
    akt:'Uchwała nr 57/2026 Senatu UM w Łodzi z 25.06.2026 (§ 11 i zał. 1–14)', skala:'punkty', max:400,
    uwaga:'1% podstawy = 1 pkt, 1% rozszerzenia = 2 pkt (angielski rozszerzony na farmacji i analityce = 0,5 pkt). Wynik z polskiego na lekarskim decyduje tylko przy remisie.',
    kierunki:[
      {n:'Kierunek lekarski', max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']}]},
      {n:'Kierunek lekarsko-dentystyczny', max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']}]},
      {n:'Farmacja', max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['chem:0:2']},{w:1,t:'W',p:['bio:1:2','mat:1:2','fiz:1:2','ang:0:0.5']}]},
      {n:'Analityka medyczna', max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','mat:1:2','ang:0:0.5']}]},
      {n:'Fizjoterapia', max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:1:2']},{w:1,t:'W',p:['fiz:1:2','mat:1:2','chem:1:2','ang:0:2']}]},
      {n:'Ratownictwo medyczne', max:800, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:1:2','fiz:1:2','chem:1:2','inf:1:2']}]}
    ]},
  { id:'sum', nazwa:'Śląski Uniwersytet Medyczny', skrot:'ŚUM',
    zrodlo:'https://kandydat.sum.edu.pl/wp-content/uploads/2026/06/40-2026-Zalacznik-nr-2-Uchwaly-nr-40_2026.pdf', zrodloNazwa:'zał. 2 do uchwały 40/2026 (PDF)',
    akt:'Uchwała nr 40/2026 Senatu ŚUM z 17.06.2026, zał. 2', skala:'punkty', max:200,
    uwaga:'Lekarski i lekarsko-dentystyczny: biologia R + chemia, fizyka albo matematyka R, minimum 30% z każdego. Fizjoterapia: podstawa ×1, rozszerzenie ×1,5 (od 30%).',
    kierunki:[
      {n:'Kierunek lekarski', max:200, suma:'suma', rozne:true, wym:[['bio',30]], sk:[
        {w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Kierunek lekarski (Filia w Bielsku-Białej)', max:200, suma:'suma', rozne:true, wym:[['bio',30]], sk:[
        {w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Kierunek lekarsko-dentystyczny', max:200, suma:'suma', rozne:true, wym:[['bio',30]], sk:[
        {w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Farmacja', max:200, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Analityka medyczna', max:100, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Fizjoterapia', max:150, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:1:1.5','chem:1:1.5','fiz:1:1.5','mat:1:1.5']}]}
    ]},
  { id:'wum', nazwa:'Warszawski Uniwersytet Medyczny', skrot:'WUM',
    zrodlo:'https://rekrutacja-info.wum.edu.pl/sites/rekrutacja-info.wum.edu.pl/files/uchwala_senatu_42-2026_zalacznik.pdf',
    akt:'Uchwała nr 42/2026 Senatu WUM, załączniki 6–14 (każdy kierunek osobno)',
    progiZrodlo:'https://rekrutacja-info.wum.edu.pl/progi-punktowe', skala:'punkty', max:300,
    uwaga:'Bez Egzaminu Wstępnego WUM (można go zdawać zamiast matury z biologii, chemii, matematyki, polskiego i angielskiego).',
    kierunki:[
      {n:'Kierunek lekarski', max:300, suma:'suma', rozne:true, zal:9, sk:[
        {w:1,t:'R',p:['bio']},{w:1,t:'R',p:['chem']},{w:1,t:'R',p:['fiz','mat~0.5']}],
        progi:[[2022,231,2882,550],[2023,237.2,3136,550],[2024,213,3042,550],[2025,221,3401,550],[2026,229,3861,550]]},
      {n:'Kierunek lekarsko-dentystyczny', max:300, suma:'suma', rozne:true, zal:10, sk:[
        {w:1,t:'R',p:['bio']},{w:1,t:'R',p:['chem']},{w:1,t:'R',p:['fiz','mat~0.5']}],
        progi:[[2022,225.8,664,82],[2023,238,839,84],[2024,218,831,84],[2025,210,787,84],[2026,228.8,1137,84]]},
      {n:'Farmacja', max:200, suma:'suma', rozne:true, zal:6, sk:[
        {w:1,t:'R',p:['bio','chem']},{w:1,t:'R',p:['bio','chem','fiz','mat~0.7']}],
        progi:[[2022,104,490,190],[2023,114.9,478,190],[2024,42,536,190],[2025,71.4,611,180],[2026,83,732,180]]},
      {n:'Fizjoterapia', max:300, suma:'suma', rozne:true, zal:7, sk:[
        {w:1,t:'R',p:['ang~0.8','obcy2~0.8']},{w:1,t:'R',p:['bio']},{w:1,t:'R',p:['fiz','chem','mat']}],
        progi:[[2022,202.8,498,150],[2023,206,539,150],[2024,207.8,799,150],[2025,221.2,846,150],[2026,226.8,1069,150]]},
      {n:'Ratownictwo medyczne', max:200, suma:'suma', rozne:true, zal:14, sk:[
        {w:1,t:'R',p:['ang~0.8','obcy2~0.8']},{w:1,t:'R',p:['bio','chem','fiz','wos']}],
        progi:[[2022,120.8,324,74],[2023,138,291,74],[2024,50,398,120],[2025,119.8,568,120],[2026,149.8,769,120]]},
      {n:'Pielęgniarstwo', max:200, suma:'suma', rozne:true, zal:12, sk:[
        {w:1,t:'R',p:['ang~0.8','obcy2~0.8']},{w:1,t:'R',p:['pol','mat','ang','obcy2','bio','chem','fiz','inf','his','wos','geo','filoz','lac','biz','hsz','hmu','gre']}],
        progiUwaga:'W poprzednich latach WUM liczył punkty na pielęgniarstwo inaczej (progi przekraczały dzisiejsze maksimum 200 pkt), więc nie da się ich porównać z nowym wzorem.'}
    ]},
  { id:'umw', nazwa:'Uniwersytet Medyczny we Wrocławiu', skrot:'UMW',
    zrodlo:'https://rekrutacja.umw.edu.pl/wp-content/uploads/2026/06/2918_1.pdf',
    akt:'Uchwała nr 2918 Senatu UMW z 27.05.2026, zał. 1 (tabela 1)',
    progiZrodlo:'https://rekrutacja.umw.edu.pl/statystyki/', skala:'0–200 pkt', max:200,
    uwaga:'Lekarski i lekarsko-dentystyczny: minimum 100 pkt łącznie i co najmniej 30% z każdego przedmiotu. Pozostałe: co najmniej 30% z każdego przedmiotu.',
    kierunki:[
      {n:'Kierunek lekarski', suma:'suma', rozne:true, sk:[
        {w:1,t:'R',p:['bio']},{w:1,t:'R',p:['chem','mat','fiz']}],
        progi:[[2024,159,4166,310],[2025,165,4233,335],[2026,165,5218,360]],
        progiUwaga:'W 2023 r. obowiązywał inny wzór (próg 242 pkt, ponad dzisiejsze maksimum), więc pokazujemy lata 2024–2026.'},
      {n:'Kierunek lekarsko-dentystyczny', suma:'suma', rozne:true, sk:[
        {w:1,t:'R',p:['bio']},{w:1,t:'R',p:['chem','mat','fiz']}],
        progi:[[2024,158,1367,53],[2025,158,1550,53],[2026,165,1960,53]],
        progiUwaga:'W 2023 r. obowiązywał inny wzór (próg 243 pkt), więc pokazujemy lata 2024–2026.'},
      {n:'Farmacja', suma:'suma', rozne:true, sk:[
        {w:1,t:'R',p:['chem~0.8','bio~0.8','mat~0.8']},{w:1,t:'R',p:['chem~0.8','bio~0.8','mat~0.8']}],
        progi:[[2023,67,443,171],[2024,70,410,171],[2025,79,407,151],[2026,68,615,155]]},
      {n:'Analityka medyczna', suma:'suma', rozne:true, sk:[
        {w:1,t:'R',p:['bio~0.8']},{w:1,t:'R',p:['chem~0.8','mat~0.8']}],
        progi:[[2023,72,374,90],[2024,89,520,90],[2025,117,677,102],[2026,129,1257,100]]},
      {n:'Fizjoterapia', suma:'suma', rozne:true, sk:[
        {w:1,t:'R',p:['bio~0.8']},{w:1,t:'R',p:['chem~0.8','mat~0.8','fiz~0.8']}],
        progi:[[2023,60,498,102],[2024,135,1133,102],[2025,132,1080,102],[2026,123,1573,110]]}
    ]}
  ],
  wkrotce: ['Gdański Uniwersytet Medyczny','Uniwersytet Medyczny w Poznaniu']
};
