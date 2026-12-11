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
    progiZrodlo:'https://rekrutacja.uj.edu.pl/studia-i-stopnia/statystyki',
    uwaga:'Liczy się tylko poziom rozszerzony.',
    kierunki:[
      {n:'Prawo', progi:[[2024,81.0,1587,350],[2025,82.5,1933,350],[2026,86.0,2586,350]], suma:'srednia', rozne:true, sk:[
        {w:35,t:'R',p:['his','pol','mat','wos']},{w:35,t:'R',p:['his','pol','mat','wos']},
        {w:30,t:'R',p:['ang','obcy2','lac']}]},
      {n:'Psychologia', suma:'srednia', rozne:true, sk:[
        {w:2,t:'R',p:['bio','chem','fiz','filoz','geo','his','inf','pol','mat','wos']},
        {w:2,t:'R',p:['bio','chem','fiz','filoz','geo','his','inf','pol','mat','wos']},
        {w:1,t:'R',p:['ang']}]},
      {n:'Kierunek lekarski', progi:[[2024,73.67,1085,258],[2025,75.67,1243,253],[2026,81.33,1779,252]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','mat']},{w:1,t:'R',p:['bio','chem','mat']}],
        wym:[['bio',60],['chem',60]]},
      {n:'Informatyka', progi:[[2024,80.0,359,90],[2025,70.0,321,90],[2026,60.0,356,90]], suma:'srednia', rozne:true, sk:[{w:1,t:'R',p:['inf','mat']}]},
      {n:'Ekonomia', progi:[[2024,88.5,422,40],[2025,82.0,437,40],[2026,84.5,666,60]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Finanse, bankowość, ubezpieczenia', progi:[[2024,82.5,303,40],[2025,77.0,395,40],[2026,80.0,532,60]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Zarządzanie – firmą, personelem, międzynarodowe', progi:[[2024,74.0,508,70],[2025,76.5,580,70],[2026,82.5,686,70]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','biz','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', progi:[[2024,82.0,739,88],[2025,82.5,744,88],[2026,85.0,968,88]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']},{w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','hmu','hsz','inf','ang','obcy2','lac','pol','mat','wos']}]},
      {n:'Psychologia (Wydz. Zarządzania i KS, profil praktyczny)', suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','pol','mat','wos']},{w:1,t:'R',p:['bio','chem','fiz','filoz','geo','his','pol','mat','wos']}]},
      {n:'Biotechnologia', progi:[[2024,65.0,465,85],[2025,64.0,447,80],[2026,60.0,634,80]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','mat']},{w:1,t:'R',p:['bio','chem','fiz','mat']}]},
      {n:'Biochemia', progi:[[2024,50.0,167,60],[2025,45.0,170,60],[2026,45.0,228,60]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','mat']},{w:1,t:'R',p:['bio','chem','fiz','mat']}]},
      {n:'Chemia', progi:[[2024,40.0,254,250],[2025,40.0,212,250],[2026,40.0,333,150]], suma:'srednia', rozne:true, sk:[
        {w:1,t:'R',p:['bio','chem','fiz','geo','inf','mat']},{w:1,t:'R',p:['bio','chem','fiz','geo','inf','mat']}]},
      {n:'Biologia', progi:[[2025,49.0,388,350],[2026,50.67,409,350]], suma:'suma', W:3, rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','geo:0:1','inf:0:1','ang:0:1','obcy2:0:1','mat:0:1']}]},
      {n:'Filologia angielska', progi:[[2024,80.86,913,120],[2025,76.86,906,140],[2026,82.86,1171,140]], suma:'suma', W:7, rozne:true, sk:[
        {w:1,t:'W',p:['ang:0:4']},{w:1,t:'W',p:['obcy2:0:2','lac:0:2','pol:0:3']}]},
      {n:'Farmacja', progi:[[2024,50.0,413,110],[2025,55.0,456,110],[2026,60.0,571,110]], suma:'srednia', rozne:true, wym:[['chem',30]], sk:[
        {w:1,t:'R',p:['chem']},{w:1,t:'R',p:['bio','fiz','mat']}]},
      {n:'Analityka medyczna', progi:[[2024,54.0,248,50],[2025,62.5,373,50],[2026,70.0,672,50]], suma:'srednia', rozne:true, wym:[['chem',30]], sk:[
        {w:1,t:'R',p:['chem']},{w:1,t:'R',p:['bio','fiz','mat']}]},
      {n:'Kierunek lekarsko-dentystyczny', suma:'srednia', rozne:true, wym:[['bio',60],['chem',60]], sk:[
        {w:1,t:'R',p:['bio']},{w:1,t:'R',p:['chem']}]},
      {n:'Biofizyka molekularna i komórkowa', progi:[[2024,55.0,112,30],[2025,56.0,71,30],[2026,40.0,127,30]], suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Bioinformatyka', progi:[[2024,55.5,81,25],[2025,55.5,70,30],[2026,50.0,93,30]], suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1']},{w:1,t:'W',p:['mat:0:1']}]},
      {n:'Neurobiologia', progi:[[2024,65.8,306,50],[2025,65.8,305,50],[2026,64.0,404,50]], suma:'suma', W:5, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2']},{w:1,t:'W',p:['fiz:0:1','filoz:0:1','inf:0:1','ang:0:1','obcy2:0:1','mat:0:1']}]},
      {n:'Chemia medyczna', progi:[[2024,40.0,284,90],[2025,40.0,302,90],[2026,40.0,411,90]], suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']}]},
      {n:'Chemia zrównoważonego rozwoju', progi:[[2024,40.0,41,60],[2025,43.0,29,60],[2026,40.5,49,30]], suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','geo:0:1','inf:0:1','mat:0:1']}]},
      {n:'Filologia angielska z językiem niemieckim', suma:'suma', W:6, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['ang:0:4']},{w:1,t:'W',p:['obcy2:0:2','pol:0:1']}]},
      {n:'Filologia francuska', progi:[[2024,75.0,213,70],[2025,73.0,228,70],[2026,75.0,230,70]], suma:'suma', W:2, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia germańska z językiem angielskim', progi:[[2024,40.0,101,80],[2025,40.0,101,80],[2026,47.78,87,60]], suma:'suma', W:6, rozne:true, s:1, sk:[
        {w:1,t:'W',p:['ang:0:2','pol:0:1']},{w:1,t:'W',p:['obcy2:0:4']}]},
      {n:'Filologia hiszpańska', progi:[[2024,83.5,373,70],[2025,75.0,288,70],[2026,80.0,350,70]], suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia klasyczna', progi:[[2024,85.0,122,45],[2025,60.0,112,45],[2026,56.0,132,45]], suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['his:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1']}]},
      {n:'Filologia orientalna – indologia', progi:[[2024,42.86,41,28],[2025,45.0,40,28],[2026,42.0,35,18]], suma:'suma', W:4, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:3','obcy2:0:3','lac:0:3']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Filologia orientalna – iranistyka', progi:[[2024,47.0,31,18],[2025,48.5,36,18],[2026,44.0,54,22]], suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia orientalna – japonistyka', progi:[[2024,94.25,353,28],[2025,94.75,376,28],[2026,63.0,203,28]], suma:'suma', W:3, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1']},{w:1,t:'W',p:['obcy2:0:1','lac:0:1','mat:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Filologia orientalna – sinologia', progi:[[2024,92.0,236,32],[2025,92.75,227,32],[2026,93.25,288,32]], suma:'suma', W:4, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:3','obcy2:0:3','lac:0:3','mat:0:2']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Filologia portugalska', progi:[[2024,55.0,125,50],[2025,40.0,114,50],[2026,45.0,114,50]], suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia rosyjska', progi:[[2024,40.0,96,80],[2025,40.0,83,80],[2026,40.0,103,50]], suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia rumuńska', progi:[[2024,41.0,41,25],[2025,45.33,34,25],[2026,41.0,40,25]], suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1']}]},
      {n:'Filologia słowiańska', progi:[[2024,44.0,193,85],[2025,42.0,164,85],[2026,40.0,194,85]], suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['his:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Filologia ukraińska z drugim językiem obcym', progi:[[2026,40.0,19,15]], suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia węgierska', progi:[[2024,41.0,43,30],[2025,44.0,37,30],[2026,46.0,54,30]], suma:'suma', W:1, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['biz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Filologia włoska', progi:[[2024,73.0,265,70],[2025,60.5,289,70],[2026,63.0,239,70]], suma:'suma', W:2, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','lac:0:1','pol:0:1']}]},
      {n:'Lingwistyka i technologie językowe', progi:[[2026,94.0,472,35]], suma:'suma', W:3, rozne:true, s:2, sk:[
        {w:1,t:'W',p:['inf:0:1','obcy2:0:1','pol:0:1']},{w:1,t:'W',p:['ang:0:2']}]},
      {n:'Kognitywistyka', progi:[[2024,65.67,219,50],[2025,56.67,203,50],[2026,70.33,354,50]], suma:'suma', W:3, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','inf:0:1','mat:0:1']},{w:1,t:'W',p:['ang:0:1']}]},
      {n:'Pedagogika', progi:[[2024,55.0,233,50],[2025,57.0,204,50],[2026,71.0,300,50]], suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', progi:[[2024,65.5,146,25],[2025,70.5,184,25],[2026,74.5,258,25]], suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Pedagogika specjalna', progi:[[2024,69.5,117,25],[2025,73.0,127,25],[2026,85.5,228,25]], suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Religioznawstwo', progi:[[2024,50.67,171,95],[2025,53.33,176,95],[2026,50.0,259,95]], suma:'suma', W:3, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:2','obcy2:0:2','lac:0:2','pol:0:2']}]},
      {n:'Socjologia', progi:[[2024,62.5,413,120],[2025,66.67,457,120],[2026,75.0,617,120]], suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Studia nad buddyzmem', progi:[[2024,61.0,60,40],[2025,56.0,64,40],[2026,56.0,120,40]], suma:'suma', W:2, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','wos:0:1']}]},
      {n:'Astronomia', progi:[[2024,50.0,162,65],[2025,50.0,172,65],[2026,50.0,219,65]], suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Biofizyka', progi:[[2024,43.0,84,45],[2025,40.0,89,45],[2026,40.0,129,60]], suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Fizyka', progi:[[2024,40.0,191,80],[2025,40.0,184,80],[2026,40.0,238,100]], suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Zaawansowane materiały i nanotechnologia', progi:[[2024,42.0,81,50],[2025,40.0,70,50],[2026,40.0,79,50]], suma:'suma', W:1, rozne:true, s:3, sk:[
        {w:1,t:'W',p:['chem:0:1','fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Geografia i gospodarka przestrzenna', progi:[[2024,40.0,294,130],[2025,40.0,327,130],[2026,60.0,483,130]], suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','his:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:2']}]},
      {n:'Geologia', progi:[[2024,40.0,107,55],[2025,40.67,148,55],[2026,50.33,198,40]], suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','geo:0:2','inf:0:2','mat:0:2']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1','pol:0:1','wos:0:1']}]},
      {n:'Archeologia', progi:[[2024,50.67,182,60],[2025,63.33,221,60],[2026,60.0,292,60]], suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['filoz:0:1','ang:0:1','obcy2:0:1','lac:0:1']},{w:1,t:'W',p:['geo:0:2','his:0:2','hsz:0:2']}]},
      {n:'Etnologia i antropologia kulturowa', progi:[[2024,40.0,157,60],[2025,47.5,187,60],[2026,75.0,242,60]], suma:'suma', W:2, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Historia', progi:[[2024,40.0,426,180],[2025,50.0,399,180],[2026,68.0,548,180]], suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['his:0:2']}]},
      {n:'Judaistyka', progi:[[2024,71.0,125,60],[2025,48.0,84,60],[2026,48.0,182,80]], suma:'suma', W:3, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['his:0:2','pol:0:2','mat:0:2']}]},
      {n:'Muzykologia', progi:[[2024,40.0,140,65],[2025,41.5,127,60],[2026,48.0,124,50]], suma:'suma', W:2, rozne:true, s:4, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:1']}]},
      {n:'Matematyka', progi:[[2024,64.0,375,190],[2025,56.0,338,190],[2026,64.0,478,190]], suma:'suma', W:1, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['inf:0:1','mat:0:1']}]},
      {n:'Matematyka komputerowa', progi:[[2024,88.0,147,35],[2025,72.0,92,35],[2026,64.0,157,35]], suma:'suma', W:1, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['fiz:0:1','inf:0:1','mat:0:1']}]},
      {n:'Sztuczna inteligencja', progi:[[2024,80.0,176,20],[2025,71.0,140,20],[2026,85.72,215,20]], suma:'suma', W:1, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['inf:0:1','mat:0:1']}]},
      {n:'Edytorstwo', progi:[[2024,76.67,230,45],[2025,75.76,207,45],[2026,62.0,209,45]], suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Język w komunikacji społecznej', suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['his:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Kulturoznawstwo – teksty kultury', progi:[[2024,42.0,222,75],[2025,56.0,168,50],[2026,63.0,195,50]], suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Logopedia', progi:[[2025,64.0,204,60],[2026,78.0,415,60]], suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['bio:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Polonistyka antropologiczno-kulturowa', progi:[[2024,40.0,198,75],[2025,40.0,158,75],[2026,42.0,253,75]], suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','ang:0:1','obcy2:0:1','lac:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Polonistyka-komparatystyka', progi:[[2024,58.33,16,75],[2025,63.0,167,75],[2026,56.0,197,75]], suma:'suma', W:3, rozne:true, s:5, sk:[
        {w:1,t:'W',p:['filoz:0:1','his:0:1','hmu:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','wos:0:1']},{w:1,t:'W',p:['pol:0:2']}]},
      {n:'Prawo własności intelektualnej i nowych mediów', progi:[[2024,73.0,334,100],[2025,68.0,388,100],[2026,80.5,549,100]], suma:'suma', W:4, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['bio:0:2','biz:0:2','chem:0:2','fiz:0:2','filoz:0:2','geo:0:2','hmu:0:2','hsz:0:2','inf:0:2','ang:0:2','obcy2:0:2','lac:0:2']},{w:1,t:'W',p:['his:0:2','pol:0:2','mat:0:2','wos:0:2']}]},
      {n:'Bezpieczeństwo narodowe', progi:[[2024,50.0,330,90],[2025,60.0,369,90],[2026,74.0,589,90]], suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Kulturoznawstwo międzynarodowe', progi:[[2024,60.0,216,65],[2025,60.0,253,65],[2026,62.0,279,65]], suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Latynoamerykanistyka', progi:[[2024,55.33,151,60],[2025,56.67,116,60],[2026,55.0,121,60]], suma:'suma', W:3, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:2','obcy2:0:2']}]},
      {n:'Migracje międzynarodowe', progi:[[2024,49.0,49,30],[2025,52.67,65,30],[2026,42.0,106,30]], suma:'suma', W:3, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:2','obcy2:0:2']}]},
      {n:'Politologia', progi:[[2024,60.0,249,90],[2025,61.0,309,90],[2026,72.0,365,90]], suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['filoz:0:1','geo:0:1','his:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['ang:0:1','obcy2:0:1']}]},
      {n:'Relacje międzykulturowe', progi:[[2024,51.5,137,65],[2025,50.5,144,65],[2026,55.0,149,65]], suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Rosjoznawstwo', progi:[[2024,46.5,27,45],[2025,40.5,50,45],[2026,42.0,55,45]], suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','wos:0:1']}]},
      {n:'Studia afrykańskie', progi:[[2024,40.0,33,15],[2025,42.5,44,20],[2026,41.0,43,20]], suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:1','geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['biz:0:1','geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Studia bliskowschodnie', progi:[[2024,48.8,57,25],[2025,46.0,55,30],[2026,55.4,61,30]], suma:'suma', W:5, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:2','geo:0:1','his:0:2','obcy2:0:1','pol:0:1','mat:0:2','wos:0:2']},{w:1,t:'W',p:['ang:0:3']}]},
      {n:'Studia eurazjatyckie', progi:[[2024,41.5,60,40],[2025,40.5,63,40],[2026,44.0,87,40]], suma:'suma', W:2, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['geo:0:1','his:0:1','ang:0:1','obcy2:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Studia europejskie', progi:[[2024,60.0,173,100],[2025,50.0,187,100],[2026,50.0,223,100]], suma:'suma', W:1, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:1','filoz:0:1','geo:0:1','his:0:1','hsz:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Studia nad Japonią', progi:[[2024,78.0,156,25],[2025,78.0,187,30],[2026,77.0,202,30]], suma:'suma', W:5, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:2','geo:0:1','his:0:2','obcy2:0:1','pol:0:1','mat:0:2','wos:0:2']},{w:1,t:'W',p:['ang:0:3']}]},
      {n:'Studia nad Koreą', progi:[[2024,75.4,215,25],[2025,74.2,185,30],[2026,74.2,193,30]], suma:'suma', W:5, rozne:true, s:6, sk:[
        {w:1,t:'W',p:['biz:0:2','geo:0:1','his:0:2','obcy2:0:1','pol:0:1','mat:0:2','wos:0:2']},{w:1,t:'W',p:['ang:0:3']}]},
      {n:'Studia wschodnie', progi:[[2026,44.5,90,40]], suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Elektroniczne przetwarzanie informacji', progi:[[2024,62.0,139,60],[2025,52.0,125,60],[2026,50.0,152,60]], suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['inf:0:1','mat:0:1']},{w:1,t:'W',p:['ang:0:1','pol:0:1']}]},
      {n:'Filmoznawstwo i wiedza o nowych mediach', progi:[[2024,85.5,451,60],[2025,83.0,362,60],[2026,84.0,474,60]], suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie informacją', progi:[[2024,40.0,262,100],[2025,40.0,271,100],[2026,66.0,254,100]], suma:'suma', W:1, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie kulturą i mediami', progi:[[2024,82.5,458,60],[2025,81.5,453,60],[2026,85.0,529,60]], suma:'suma', W:2, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie polityką społeczną', progi:[[2024,42.0,202,90],[2025,42.0,189,90],[2026,42.0,299,90]], suma:'suma', W:1, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zarządzanie publiczne', progi:[[2024,40.0,257,100],[2025,40.0,308,100],[2026,42.0,232,100]], suma:'suma', W:1, rozne:true, s:7, sk:[
        {w:1,t:'W',p:['bio:0:1','biz:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','hmu:0:1','hsz:0:1','inf:0:1','ang:0:1','obcy2:0:1','lac:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Dietetyka', progi:[[2024,40.0,216,60],[2025,40.0,223,60],[2026,50.0,273,50]], suma:'suma', W:2, rozne:true, s:8, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1']}]},
      {n:'Fizjoterapia', progi:[[2024,93.0,995,100],[2025,93.0,1142,100],[2026,95.0,1235,100]], suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','ang:0:1','mat:0:1']}]},
      {n:'Pielęgniarstwo', progi:[[2024,73.0,775,200],[2025,85.72,1373,200],[2026,95.0,2228,200]], suma:'suma', W:5, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:5','chem:0:5','ang:0:4','mat:0:5']}]},
      {n:'Ratownictwo medyczne', progi:[[2024,83.0,302,50],[2025,85.0,372,50],[2026,85.0,378,50]], suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','ang:0:1','mat:0:1']}]},
      {n:'Zarządzanie w ochronie zdrowia', progi:[[2024,42.0,152,60],[2025,60.0,174,60],[2026,60.0,210,80]], suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','inf:0:1','ang:0:1','pol:0:1','mat:0:1','wos:0:1']}]},
      {n:'Zdrowie publiczne', progi:[[2024,40.0,157,60],[2025,40.0,131,60],[2026,60.0,226,80]], suma:'suma', W:1, rozne:true, s:9, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','filoz:0:1','geo:0:1','his:0:1','inf:0:1','ang:0:1','pol:0:1','mat:0:1','wos:0:1']}]}
    ]},
  { id:'agh', nazwa:'AGH w Krakowie', skrot:'AGH',
    zrodlo:'https://rekrutacja.agh.edu.pl/wp-content/uploads/2026/06/uchwala_2027_2028_warunki_rekrutacji.pdf',
    akt:'Uchwała Senatu AGH — warunki rekrutacji 2027/2028, tabela 1', skala:'0–1000 pkt', max:1000,
    progiZrodlo:'https://rekrutacja.agh.edu.pl/kierunki-studiow/#progi-punktowe',
    uwaga:'WR = 2·M + 6·P1 + 2·P2 (M — matematyka podstawowa; P1, P2 — różne przedmioty rozszerzone). Bez dodatku D za olimpiady.',
    kierunki:[
      {n:'Informatyka', progi:[[2024,900,720,250],[2025,884,719,200],[2026,800]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Automatyka i robotyka', progi:[[2024,960,706,150],[2025,959,882,150],[2026,936]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka i systemy inteligentne', progi:[[2024,992,844,105],[2025,971,696,120],[2026,946]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Inżynieria biomedyczna', progi:[[2024,750,351,120],[2025,825,509,120],[2026,950]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']},{w:2,t:'R',p:['inf','bio','ang','obcy2']}]},
      {n:'Budownictwo', progi:[[2024,504,583,120],[2025,469,675,150],[2026,600]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf']}]},
      {n:'Elektronika', progi:[[2024,624,222,60],[2025,730,262,60],[2026,830]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Elektronika i telekomunikacja', progi:[[2024,652,354,120],[2025,701,386,120],[2026,790]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Elektrotechnika', progi:[[2024,600,413,120],[2025,600,436,120],[2026,920]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka i ekonometria', progi:[[2024,901,343,90],[2025,901,315,90],[2026,900]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Cyberbezpieczeństwo', progi:[[2024,950,466,45],[2025,978,737,45],[2026,982]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka stosowana', progi:[[2024,960,536,72],[2025,905,381,60],[2026,790]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Informatyka techniczna', progi:[[2024,752,401,120],[2025,502,332,120],[2026,684]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Teleinformatyka', progi:[[2024,920,281,90],[2025,744,207,75],[2026,810]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Technologia chemiczna', progi:[[2024,367,219,180],[2025,408,195,160],[2026,444]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Geodezja i kartografia', progi:[[2024,700,367,150],[2025,600,456,150],[2026,770]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','geo']},{w:2,t:'R',p:['mat','fiz','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria materiałowa', progi:[[2024,401,127,80],[2025,507,176,60],[2026,600]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Mikroelektronika w technice i medycynie', progi:[[2024,656,184,60],[2025,770,199,60],[2026,942]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Technologie przemysłu 4.0', progi:[[2024,314,165,60],[2025,368,182,60],[2026,514]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Informatyka – zarządzanie bezpieczeństwem informacji', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Inżynieria obliczeniowa', progi:[[2024,750,236,60],[2025,506,159,60],[2026,640]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf']}]},
      {n:'Nowoczesne technologie w kryminalistyce', progi:[[2024,800,250,60],[2025,751,285,60],[2026,818]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Tworzenie przestrzeni wirtualnych i gier', progi:[[2025,876,398,40],[2026,768]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','hsz','pol']},{w:2,t:'R',p:['mat','fiz','inf','hsz','pol']}]},
      {n:'Informatyka medyczna', progi:[[2024,910,192,60],[2025,770,170,60],[2026,877]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','chem']}]},
      {n:'Ceramika', progi:[[2024,306,70,24],[2025,377,75,24],[2026,400]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Komputerowo wspomagana inżynieria materiałów budowlanych', progi:[[2024,314,12,30]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Nowoczesne technologie paliwowe', progi:[[2024,400,95,30],[2025,417,49,30],[2026,464]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Informatyka geoprzestrzenna', progi:[[2024,700,160,90],[2025,451,137,90],[2026,850]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','inf','geo','ang','obcy2']}]},
      {n:'Rewitalizacja terenów zdegradowanych', progi:[[2024,320,106,15],[2025,323,71,30],[2026,416]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Edukacja techniczno-informatyczna', progi:[[2024,400,108,48],[2025,314,89,48],[2026,308]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Ekoprojektowanie i cyfryzacja technologii materiałowych', progi:[[2024,508,67,30],[2025,417,47,30],[2026,503]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria metali', progi:[[2024,326,47,48],[2025,308,54,48],[2026,306]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Inżynieria metali nieżelaznych', progi:[[2024,328,42,20],[2025,341,31,20],[2026,374]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria procesów przemysłowych', progi:[[2024,322,71,36],[2025,307,88,36],[2026,310]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']}]},
      {n:'Inżynieria produkcji i jakości', progi:[[2024,300,164,75],[2025,316,203,75],[2026,416]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria wzornictwa i jubilerstwo', progi:[[2026,734]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Komputerowe wspomaganie procesów inżynierskich', progi:[[2024,310,120,60],[2025,300,100,60],[2026,472]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Recycling i metalurgia', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Tworzywa i technologie motoryzacyjne', progi:[[2024,305,165,60],[2025,339,176,60],[2026,408]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Automatyka przemysłowa i robotyka', progi:[[2024,854,445,96],[2025,890,464,96],[2026,868]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Cyfryzacja przemysłu', progi:[[2025,701,142,30],[2026,820]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Inżynieria akustyczna', progi:[[2024,506,219,72],[2025,654,263,72],[2026,740]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Inżynieria mechaniczna i materiałowa', progi:[[2024,430,153,36],[2025,550,209,36],[2026,700]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Inżynieria mechatroniczna', progi:[[2024,780,456,72],[2025,842,486,72],[2026,880]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Mechanika i budowa maszyn', progi:[[2024,400,612,216],[2025,450,747,228],[2026,640]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Energetyka', progi:[[2024,400,439,90],[2025,500,486,90],[2026,700]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Energetyka odnawialna i zarządzanie energią', progi:[[2024,905,277,60],[2025,701,317,60],[2026,750]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','ang','obcy2']}]},
      {n:'Geotechnologie otworowe', progi:[[2025,420,138,45],[2026,408]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria górnicza', progi:[[2024,311,27,15],[2025,323,44,15],[2026,432]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria i monitoring środowiska', progi:[[2024,336,74,60],[2025,300,82,60],[2026,760]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria i ochrona środowiska', progi:[[2024,600,159,45],[2025,630,168,45],[2026,770]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria i zarządzanie procesami przemysłowymi', progi:[[2024,300,306,90],[2025,353,360,120],[2026,570]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Inżynieria kształtowania środowiska', progi:[[2024,300,102,45],[2025,308,130,60],[2026,508]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria naftowa i gazownicza', progi:[[2024,326,79,45],[2025,306,216,45],[2026,528]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Edukacja matematyczna', suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat']},{w:2,t:'R',p:['fiz','inf','ang','obcy2']}]},
      {n:'Matematyka', progi:[[2024,552,475,200],[2025,450,506,240],[2026,546]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat']},{w:2,t:'R',p:['fiz','inf','ang','obcy2']}]},
      {n:'Fizyka medyczna', progi:[[2024,644,106,36],[2025,594,128,60],[2026,702]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Fizyka techniczna', progi:[[2024,930,223,48],[2025,875,269,120],[2026,860]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Mikro- i nanotechnologie w biofizyce', progi:[[2024,626,77,24],[2025,715,93,30],[2026,682]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Nanoinżynieria materiałów', progi:[[2024,840,105,24],[2025,826,147,30],[2026,742]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz']}]},
      {n:'Kulturoznawstwo', progi:[[2024,778,116,60],[2025,507,94,72],[2026,602]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','inf','filoz','his','pol','wos']},{w:2,t:'R',p:['mat','inf','filoz','his','ang','obcy2','pol','wos']}]},
      {n:'Zarządzanie', progi:[[2024,301,298,180],[2025,751,952,180],[2026,850]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Zarządzanie i inżynieria produkcji', progi:[[2024,301,313,150],[2025,501,467,180],[2026,650]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf']},{w:2,t:'R',p:['mat','fiz','chem','inf','geo','ang','obcy2']}]},
      {n:'Ekologiczne źródła energii', progi:[[2024,655,159,45],[2025,700,175,45],[2026,784]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geofizyka', progi:[[2024,600,34,15],[2025,535,47,15],[2026,870]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geoinformatyka', progi:[[2024,700,128,45],[2025,845,189,45],[2026,924]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geologia stosowana', progi:[[2024,660,99,45],[2025,806,156,45],[2026,848]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Geoturystyka', progi:[[2024,612,101,45],[2025,549,101,45],[2026,728]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Inżynieria i analiza danych', progi:[[2024,957,546,60],[2025,978,565,60],[2026,1000]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','chem','inf','bio','geo']},{w:2,t:'R',p:['mat','fiz','chem','inf','bio','geo','ang','obcy2']}]},
      {n:'Informatyka społeczna', progi:[[2024,976,489,72],[2025,807,196,72],[2026,802]], suma:'suma', rozne:true, prog:300, sk:[
        {w:2,t:'P',p:['mat'],wolny:true},{w:6,t:'R',p:['mat','fiz','inf','pol','wos']},{w:2,t:'R',p:['mat','fiz','inf','ang','obcy2']}]},
      {n:'Socjologia', progi:[[2024,750,192,72],[2025,608,137,72],[2026,700]], suma:'suma', rozne:true, prog:300, sk:[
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
        {w:1,t:'W',p:['mat:0.375:0.75:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.25:0.5:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r','geo:0.375:0.75:r','wos:0.375:0.75:r','pol:0.375:0.75:r','his:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.375:0.75:r','obcy2:0.375:0.75:r']}]},
      {n:'Automatyka i robotyka stosowana', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Automatyka, robotyka i informatyka przemysłowa', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Automatyzacja i robotyzacja procesów produkcyjnych', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Fizyka techniczna', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria internetu rzeczy', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.5:1:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria mechaniczna', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynieria pojazdów elektrycznych i hybrydowych', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Inżynierskie systemy poligraficzne', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.5:1:r','inf:0.5:1:r','bio:0.25:0.5:r','geo:0.25:0.5:r','pol:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Mechanika i projektowanie maszyn', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Mechatronika pojazdów i maszyn roboczych', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Robotyka i automatyka', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.25:0.5:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.5:1:r','fiz:0.5:1:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Matematyka i analiza danych', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.75:1.5:r']},{w:1,t:'W',p:['mat:0.25:0.5:r','fiz:0.25:0.5:r','chem:0.25:0.5:r','inf:0.25:0.5:r','bio:0.25:0.5:r','geo:0.25:0.5:r']},{w:1,t:'W',p:['ang:0.125:0.25:r','obcy2:0.125:0.25:r']}]},
      {n:'Budownictwo (Filia w Płocku)', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r','pol:0.125:0.25:r']},{w:1,t:'W',p:['ang:0.25:0.5:r','obcy2:0.25:0.5:r']}]},
      {n:'Inżynieria środowiska (Filia w Płocku)', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r','pol:0.125:0.25:r']},{w:1,t:'W',p:['ang:0.25:0.5:r','obcy2:0.25:0.5:r']}]},
      {n:'Mechanika i budowa maszyn (Filia w Płocku)', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r','pol:0.125:0.25:r']},{w:1,t:'W',p:['ang:0.25:0.5:r','obcy2:0.25:0.5:r']}]},
      {n:'Przemysłowe zastosowania informatyki (Filia w Płocku)', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r','pol:0.125:0.25:r']},{w:1,t:'W',p:['ang:0.25:0.5:r','obcy2:0.25:0.5:r']}]},
      {n:'Technologia chemiczna (Filia w Płocku)', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.5:1:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r','pol:0.125:0.25:r']},{w:1,t:'W',p:['ang:0.25:0.5:r','obcy2:0.25:0.5:r']}]},
      {n:'Ekonomia (Filia w Płocku)', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.375:0.75:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r','wos:0.375:0.75:r','pol:0.375:0.75:r','his:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.375:0.75:r','obcy2:0.375:0.75:r']}]},
      {n:'Zarządzanie i marketing w gospodarce cyfrowej (Filia w Płocku)', suma:'suma', rozne:false, sk:[
        {w:1,t:'W',p:['mat:0.375:0.75:r']},{w:1,t:'W',p:['mat:0.375:0.75:r','fiz:0.375:0.75:r','chem:0.375:0.75:r','inf:0.375:0.75:r','bio:0.375:0.75:r','geo:0.375:0.75:r','wos:0.375:0.75:r','pol:0.375:0.75:r','his:0.375:0.75:r']},{w:1,t:'W',p:['ang:0.375:0.75:r','obcy2:0.375:0.75:r']}]}
    ]},
  { id:'pwr', nazwa:'Politechnika Wrocławska', skrot:'PWr',
    zrodlo:'https://rekrutacja.pwr.edu.pl/wp-content/uploads/2026/06/WIR-2027_2028-Zalacznik-nr-1-dokument-glowny.pdf',
    zrodlo2:'https://rekrutacja.pwr.edu.pl/wp-content/uploads/2026/06/WIR-2027_2028-Zalacznik-nr-3-przedmioty-maturalne.pdf',
    akt:'Uchwała nr 384/26/2024-2028 Senatu PWr z 11.06.2026, zał. 1 (§ 9) i zał. 3', skala:'0–535 pkt', max:535,
    progiZrodlo:'https://rekrutacja.pwr.edu.pl/rekrutacja/progi-punktowe/progi-studia-i-stopnia-stacjonarne/',
    uwaga:'WI = M + PD + 0,1·JO + 0,1·JP; M, PD, JO = max(P; P+1,5R; 2,5R), JP = max(P; R).',
    kierunki:[
      {n:'Automatyka i robotyka', progi:[[2022,413.8],[2023,430.25],[2024,408.7],[2025,452.5],[2026,478.25]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyka stosowana', progi:[[2022,479.2],[2023,471.85],[2024,447.8],[2025,426.05],[2026,387.35]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria biomedyczna', progi:[[2022,248.6],[2023,283.6],[2024,291.5],[2025,316.65],[2026,302.85]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Cyberbezpieczeństwo', progi:[[2022,373.5],[2023,391.4],[2024,372.1],[2025,407.85],[2026,419.05]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Automatyka przemysłowa', progi:[[2022,54.9],[2023,95.25],[2024,62.5],[2025,130.45],[2026,271.95]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Biomechanika inżynierska', progi:[[2022,61.4],[2023,83.8],[2024,108.15],[2025,209.3],[2026,347.45]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Biotechnologia', progi:[[2022,134.4],[2023,135.25],[2024,115.5],[2025,216.25],[2026,240.1]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Bezpieczeństwo i higiena pracy', suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Chemia i analityka przemysłowa', progi:[[2022,80.0],[2023,78.5],[2024,72.5],[2025,71.9],[2026,160.7]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Chemia i inżynieria materiałów', progi:[[2022,80.4],[2023,106.5],[2024,132.2],[2025,109.2],[2026,150.85]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektronika', progi:[[2022,53.2],[2023,107.0],[2024,101.65],[2025,142.6],[2026,221.25]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektrotechnika', progi:[[2022,70.1],[2023,57.9],[2024,100.9],[2025,136.3],[2026,355.15]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Geodezja i kartografia', progi:[[2022,288.7],[2023,288.7],[2024,278.35],[2025,241.05],[2026,276.5]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyka algorytmiczna', progi:[[2022,469.4],[2023,465.25],[2024,428.3],[2025,389.65],[2026,365.75]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyka techniczna', progi:[[2022,43.7],[2023,73.5],[2024,65.25],[2025,300.9],[2026,279.6]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria chemiczna i procesowa', progi:[[2022,94.0],[2023,194.3],[2024,90.9],[2025,108.45],[2026,154.1]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria środowiska', progi:[[2022,100.6],[2023,103.2],[2024,104.25],[2025,80.2],[2026,111.25]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria zarządzania', progi:[[2022,259.0],[2023,237.7],[2024,175.9],[2025,165.75],[2026,175.25]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Logistyka przemysłowa', progi:[[2024,104.65],[2025,181.95],[2026,331.25]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Matematyka i algorytmy sztucznej inteligencji', progi:[[2025,370.1],[2026,380.0]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Matematyka stosowana i sztuczna inteligencja', progi:[[2025,367.5],[2026,380.65]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Mechanika i budowa maszyn', progi:[[2022,54.5],[2023,56.0],[2024,53.7],[2025,84.75],[2026,96.55]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Mechatronika', progi:[[2022,166.3],[2023,187.1],[2024,203.65],[2025,251.5],[2026,392.9]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Sztuczna inteligencja', progi:[[2025,462.2],[2026,476.85]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Teleinformatyka', progi:[[2022,290.2],[2023,283.5],[2024,254.85],[2025,251.3],[2026,259.0]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Transport', progi:[[2022,73.3],[2023,115.95],[2024,45.5],[2025,68.35],[2026,181.0]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Zarządzanie', progi:[[2022,188.6],[2023,201.5],[2024,138.75],[2025,141.7],[2026,150.05]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['biz','fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Budownictwo', progi:[[2022,151.1],[2023,111.9],[2024,117.65],[2025,100.0],[2026,114.95]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektromobilność', progi:[[2022,102.3],[2023,47.05],[2024,93.1],[2025,100.6],[2026,162.9]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektronika i fotonika', progi:[[2023,55.8],[2024,66.0],[2025,65.4],[2026,102.5]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Elektroradiologia', progi:[[2025,230.25],[2026,281.6]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Geoenergetyka', progi:[[2022,94.6],[2023,126.2],[2024,106.2],[2025,100.0],[2026,106.5]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Geoinformatyka', progi:[[2022,325.4],[2023,264.7],[2024,151.25],[2025,204.5],[2026,201.4]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','geo','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Gospodarka o obiegu zamkniętym i ochrona klimatu', progi:[[2022,116.9],[2023,104.5],[2024,108.85],[2025,101.75],[2026,85.4]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','geo','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Górnictwo i geologia', progi:[[2022,60.3],[2023,60.5],[2024,59.2],[2025,111.85],[2026,103.7]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','geo'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Informatyczne systemy automatyki', progi:[[2022,295.8],[2023,313.3],[2024,272.0],[2025,256.4],[2026,245.7]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inteligentna elektronika', progi:[[2022,40.925],[2023,62.1],[2024,58.2],[2025,77.6],[2026,84.05]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria pojazdów i napędów niskoemisyjnych', progi:[[2023,58.5],[2024,57.5],[2025,97.1],[2026,240.45]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria surowców mineralnych', progi:[[2022,89.1],[2023,95.0],[2024,68.7],[2025,90.85]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['chem','fiz','geo'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Inżynieria systemów', progi:[[2022,316.2],[2023,344.5],[2024,317.5],[2025,313.8],[2026,296.5]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Matematyka i analiza danych', progi:[[2023,450.4],[2024,422.55],[2025,407.3],[2026,432.8]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Mechatroniczne systemy automatyki', progi:[[2026,200.0]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Optyka', progi:[[2022,101.0],[2023,106.8],[2024,107.0],[2025,181.0],[2026,200.05]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['bio','chem','fiz','inf','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Robotyka i automatyzacja procesów', progi:[[2022,130.5],[2023,151.0],[2024,166.05],[2025,60.2],[2026,143.4]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Zarządzanie i inżynieria produkcji', progi:[[2022,50.3],[2023,77.5],[2024,79.3],[2025,90.7],[2026,246.3]], suma:'suma', rozne:false, sk:[
        {w:1,t:'PWR',p:['mat'],wolny:true},{w:1,t:'PWR',p:['fiz','mat'],wolny:true},
        {w:.1,t:'PWR',p:['ang','obcy2'],wolny:true},{w:.1,t:'PR1',p:['pol'],wolny:true}]},
      {n:'Zarządzanie infrastrukturą i środowiskiem', progi:[[2026,111.55]], suma:'suma', rozne:false, sk:[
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
  { id:'put', nazwa:'Politechnika Poznańska', skrot:'PP',
    zrodlo:'https://senat.put.poznan.pl/sites/default/files/Uchwa%C5%82a%20Nr%20114%20-%202024-2028.pdf',
    akt:'Uchwała nr 114/2024-2028 Senatu Politechniki Poznańskiej z 17.06.2026, § 3', skala:'0–1000 pkt', max:1000,
    progiZrodlo:'https://put.poznan.pl/sites/default/files/2026-07/progi%20punktowe%202026-2022.pdf',
    uwaga:'W = 0,5·polski (P) + 0,5·język obcy (P) + 2,5·(matematyka P + R) + 2·(przedmiot X P + R). Podstawa i rozszerzenie tego samego przedmiotu się sumują. Minimum 200 pkt. Geografia jako X tylko na części kierunków (wzór z X_G).',
    kierunki:[
      {n:'Automatyka i robotyka', progi:[[2022,710.5],[2023,726.0],[2024,732.5],[2025,708.0],[2026,746.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Elektromobilność', progi:[[2022,517.5],[2023,539.0],[2024,244.5],[2025,234.25],[2026,382.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Elektrotechnika', progi:[[2022,295.0],[2023,382.5],[2024,426.5],[2025,550.5],[2026,647.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Energetyka', progi:[[2022,251.5],[2023,393.0],[2024,465.0],[2025,340.0],[2026,560.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Inżynieria biomedyczna', progi:[[2022,592.75],[2023,616.5],[2024,620.5],[2025,576.5],[2026,617.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Inżynieria farmaceutyczna', progi:[[2022,594.5],[2023,578.5],[2024,494.0],[2025,541.5],[2026,561.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Inżynieria środowiska', progi:[[2022,356.5],[2023,365.0],[2024,330.5],[2025,337.5],[2026,437.75]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Matematyka nowoczesnych technologii', progi:[[2024,665.5],[2025,575.0],[2026,675.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Mechanika i budowa maszyn', progi:[[2022,284.75],[2023,356.0],[2024,403.0],[2025,375.5],[2026,546.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Mechatronika', progi:[[2022,647.5],[2023,673.0],[2024,628.75],[2025,615.0],[2026,668.25]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Zarządzanie i inżynieria produkcji', progi:[[2022,470.5],[2023,506.0],[2024,410.5],[2025,374.5],[2026,505.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s']}]},
      {n:'Bioinformatyka', progi:[[2022,632.0],[2023,630.0],[2024,587.5],[2025,571.0],[2026,609.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Budownictwo', progi:[[2022,501.5],[2023,490.0],[2024,475.75],[2025,471.5],[2026,661.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Cyberbezpieczeństwo', progi:[[2025,807.5],[2026,860.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Data Science w biznesie', progi:[[2025,806.25],[2026,853.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Edukacja techniczno-informatyczna', progi:[[2022,242.5],[2023,262.5],[2024,353.0],[2025,209.0],[2026,246.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Fizyka techniczna', progi:[[2022,211.0],[2023,207.0],[2024,314.5],[2025,203.5],[2026,332.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Informatyka', progi:[[2022,838.5],[2023,856.0],[2024,805.25],[2025,759.0],[2026,767.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Inżynieria bezpieczeństwa i jakości', progi:[[2024,580.5],[2025,520.0],[2026,582.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Inżynieria chemiczna i procesowa', progi:[[2022,224.0],[2023,251.75],[2024,214.25],[2025,205.5],[2026,388.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Inżynieria materiałowa', progi:[[2022,217.5],[2023,213.5],[2024,333.5],[2025,285.0],[2026,468.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Inżynieria zarządzania', progi:[[2022,713.5],[2023,709.0],[2024,665.5],[2025,624.5],[2026,664.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Logistyka', progi:[[2022,665.5],[2023,686.0],[2024,656.5],[2025,635.0],[2026,660.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Lotnictwo', progi:[[2022,501.5],[2023,575.0],[2024,644.0],[2025,679.25],[2026,787.5]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Materiały i technologie dla przemysłu motoryzacyjnego', progi:[[2025,201.0],[2026,451.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Mechanika i budowa pojazdów', progi:[[2022,288.5],[2023,382.5],[2024,450.5],[2025,404.0],[2026,553.25]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Mikroelektronika i komunikacja cyfrowa', progi:[[2025,209.75],[2026,557.75]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Technologia chemiczna', progi:[[2022,202.5],[2023,318.5],[2024,212.0],[2025,218.0],[2026,307.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Technologie obiegu zamkniętego', progi:[[2022,201.0],[2023,201.5],[2024,201.5],[2025,218.5],[2026,206.75]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Teleinformatyka', progi:[[2022,704.5],[2023,727.5],[2024,689.0],[2025,636.0],[2026,646.0]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]},
      {n:'Transport', progi:[[2022,329.0],[2023,369.5],[2024,318.5],[2025,326.5],[2026,517.25]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.5:0']},{w:1,t:'W',p:['ang:0.5:0','obcy2:0.5:0']},{w:1,t:'W',p:['mat:2.5:2.5:s']},{w:1,t:'W',p:['bio:2:2:s','chem:2:2:s','fiz:2:2:s','inf:2:2:s','geo:2:2:s']}]}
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
    akt:'Uchwała nr 223 Senatu SGH (rekrutacja 2027/2028), § 26–27 i zał. 3 — tekst za otouczelnie.pl i przelicznik SGH', skala:'0–333 pkt z matury + do 100 pkt z testu SGH', max:433,
    progiZrodlo:'https://www.sgh.waw.pl/archiwalne-progi-punktowe-na-studia-licencjackie',
    uwaga:'Matematyka R + jeden z: biznes i zarządzanie, fizyka, informatyka, geografia, historia, WOS (R) + język obcy R + drugi język (P lub R) × 1/3. Liczy się tylko poziom rozszerzony (poza drugim językiem). Na studia stacjonarne dochodzi test SGH (do 100 pkt) — kalkulator go nie liczy, a progi SGH (jeden wspólny ranking, ostatnia osoba przyjęta) obejmują matura + test, więc do progu brakujące punkty możesz nadrobić testem. Bez dodatków za matury dwujęzyczne.',
    kierunki:[
      {n:'Ekonomia stosowana', progi:[[2022,319],[2023,306],[2024,296],[2025,316],[2026,336]], suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Finanse i rachunkowość', progi:[[2022,319],[2023,306],[2024,296],[2025,316],[2026,336]], suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Globalny biznes, finanse i zarządzanie', progi:[[2022,319],[2023,306],[2024,296],[2025,316],[2026,336]], suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Logistyka', progi:[[2022,319],[2023,306],[2024,296],[2025,316],[2026,336]], suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Metody ilościowe w ekonomii i systemy informacyjne', progi:[[2022,319],[2023,306],[2024,296],[2025,316],[2026,336]], suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Zarządzanie', progi:[[2022,319],[2023,306],[2024,296],[2025,316],[2026,336]], suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]},
      {n:'Zrównoważony biznes i finanse', progi:[[2022,319],[2023,306],[2024,296],[2025,316],[2026,336]], suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:0:1']},{w:1,t:'W',p:['biz:0:1','fiz:0:1','inf:0:1','geo:0:1','his:0:1','wos:0:1']},
        {w:1,t:'W',p:['ang:0:1','obcy2:0:1']},{w:1,t:'W',opc:true,p:['ang:0.3333:0.3333','obcy2:0.3333:0.3333']}]}
    ]},
  { id:'ul', nazwa:'Uniwersytet Łódzki', skrot:'UŁ',
    zrodlo:'https://www.bip.uni.lodz.pl/fileadmin/user_upload/Uchwa%C5%82a_nr_309_Senatu_U%C5%81_z_23.06.2026_r.pdf', zrodloNazwa:'uchwała nr 309 (PDF)',
    akt:'Uchwała nr 309 Senatu UŁ z 23.06.2026 (rekrutacja 2027/2028); przedmioty i mnożniki ze strony kierunku w ofercie UŁ', skala:'0–900 pkt', max:900,
    progiZrodlo:'https://www.uni.lodz.pl/fileadmin/Jednostki/BWZ/Centrum_Rekrutacji/progi_punktowe_1.pdf',
    uwaga:'Kategoria 1: P×1,5 albo R×4 · kategoria 2: P×1 albo R×3 · kategoria 3 (do 2 przedmiotów, nieobowiązkowe): P×0,5 albo R×1. Każdy przedmiot liczy się raz. Bez poziomu dwujęzycznego i nowych przedmiotów (ekonomia, psychologia, społeczeństwo cyfrowe).',
    kierunki:[
      {n:'Administracja', progi:[[2023,105.5],[2024,211.0],[2025,148.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/administracja-7', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Analityka biznesu', progi:[[2023,331.0],[2024,305.0],[2025,301.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/analityka-biznesu-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Analityka chemiczna', progi:[[2023,119.0],[2024,89.5],[2025,111.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/analityka-chemiczna-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Analiza danych', progi:[[2023,375.0],[2024,201.0],[2025,227.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/analiza-danych-9', sk:[
        {w:1,t:'W',p:['mat:1.5:4','inf:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','fiz:1:3','mat:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1']}]},
      {n:'Archeologia', progi:[[2023,208.0],[2024,147.0],[2025,96.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/archeologia-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','hsz:1.5:4','fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4','his:1.5:4']},{w:1,t:'W',p:['pol:1:3','hsz:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1']}]},
      {n:'Automatyzacja procesów biznesowych - BPA', progi:[[2023,302.0],[2024,202.0],[2025,128.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/automatyzacja-procesow-biznesowych-bpa', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Bankowość i finanse cyfrowe', progi:[[2023,190.0],[2024,124.0],[2025,128.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/bankowosc-i-finanse-cyfrowe-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Bezpieczeństwo narodowe', progi:[[2023,409.0],[2024,335.0],[2025,351.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/bezpieczenstwo-narodowe-1', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Biologia', progi:[[2023,152.5],[2024,156.0],[2025,161.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biologia-7', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Biologia i biomedycyna cyfrowa', progi:[[2025,230.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biologia-i-biomedycyna-cyfrowa', sk:[
        {w:1,t:'W',p:['bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['fiz:1:3','mat:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']}]},
      {n:'Biologia kryminalistyczna', progi:[[2023,465.0],[2024,377.0],[2025,501.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biologia-kryminalistyczna-1', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Biotechnologia', progi:[[2023,201.0],[2024,167.5],[2025,158.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/biotechnologia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia', progi:[[2023,129.5],[2024,170.5],[2025,150.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia kosmetyków i farmaceutyków z elementami biznesu', progi:[[2023,124.0],[2024,132.0],[2025,113.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-kosmetykow-i-farmaceutykow-z-elementami-biznesu-2', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia materiałów i nanotechnologia', progi:[[2023,129.5],[2024,120.0],[2025,166.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-materialow-i-nanotechnologia-1', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Chemia sądowa i toksykologia', progi:[[2025,300.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/chemia-sadowa-i-toksykologia', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Cyfryzacja i zarządzanie danymi w biznesie', progi:[[2023,353.0],[2024,273.0],[2025,250.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/cyfryzacja-i-zarzadzanie-danymi-w-biznesie-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Dziennikarstwo, media i projektowanie komunikacji', progi:[[2023,466.0],[2024,471.0],[2025,501.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/dziennikarstwo-media-i-projektowanie-komunikacji-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','mat:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Dziennikarstwo międzynarodowe', progi:[[2023,401.0],[2024,449.0],[2025,491.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/dziennikarstwo-miedzynarodowe-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Edukacja artystyczna w zakresie plastyki i muzyki', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/edukacja-artystyczna-w-zakresie-plastyki-i-muzyki', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Ekomiasto', progi:[[2023,138.0],[2024,202.5],[2025,105.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ekomiasto-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3','bio:1:3','geo:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']}]},
      {n:'Ekonometria i analityka danych', progi:[[2023,168.0],[2024,132.0],[2025,133.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ekonometria-i-analityka-danych-1', sk:[
        {w:1,t:'W',p:['mat:1.5:4']},{w:1,t:'W',p:['ang:1:3','fiz:1:3','inf:1:3','chem:1:3','geo:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']}]},
      {n:'Ekonomia', progi:[[2023,106.0],[2024,96.0],[2025,96.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ekonomia-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','mat:1.5:4']},{w:1,t:'W',p:['biz:1:3','fiz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Etnologia i antropologia kulturowa', progi:[[2023,164.5],[2024,162.5],[2025,84.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/etnologia-i-antropologia-kulturowa-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','mat:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','filoz:0.5:1']}]},
      {n:'Filmoznawstwo i wiedza o mediach audiowizualnych', progi:[[2023,478.0],[2024,378.0],[2025,488.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filmoznawstwo-i-wiedza-o-mediach-audiowizualnych-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia angielska', progi:[[2023,530.0],[2024,473.0],[2025,473.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-angielska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1']}]},
      {n:'Filologia germańska (język niemiecki od podstaw lub zaawansowany)', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-germanska-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia klasyczna z kulturą śródziemnomorską', progi:[[2023,172.0],[2024,172.0],[2025,177.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-klasyczna-z-kultura-srodziemnomorska-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia polska', progi:[[2023,142.0],[2024,250.5],[2025,128.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-polska-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia romańska', progi:[[2023,354.0],[2024,112.0],[2025,141.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-romanska-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia rosyjska', progi:[[2023,165.0],[2024,210.0],[2025,149.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-rosyjska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia słowiańska', progi:[[2023,156.0],[2024,162.0],[2025,162.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-slowianska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filologia włoska', progi:[[2023,471.0],[2024,464.0],[2025,257.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filologia-wloska-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Filozofia', progi:[[2023,140.0],[2024,137.5],[2025,123.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/filozofia-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','his:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','fiz:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','fiz:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Finanse i biznes międzynarodowy', progi:[[2023,440.0],[2024,424.0],[2025,424.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/finanse-i-biznes-miedzynarodowy-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']}]},
      {n:'Finanse i inwestycje', progi:[[2023,340.0],[2024,320.0],[2025,275.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/finanse-i-inwestycje-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Finanse i rachunkowość', progi:[[2023,198.0],[2024,226.0],[2025,158.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/finanse-i-rachunkowosc-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['mat:1:3','inf:1:3','geo:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']},{w:1,t:'W',opc:true,p:['mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1']}]},
      {n:'Fizyka', progi:[[2023,134.0],[2024,165.5],[2025,134.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/fizyka-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Geografia', progi:[[2023,16.5],[2024,131.0],[2025,231.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/geografia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Geoinformacja', progi:[[2023,161.0],[2024,190.0],[2025,150.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/geoinformacja-2', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Geomonitoring', progi:[[2023,124.0],[2024,126.0],[2025,126.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/geomonitoring-1', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Gospodarka przestrzenna', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/gospodarka-przestrzenna-5', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','mat:1.5:4','inf:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Historia', progi:[[2023,187.5],[2024,164.5],[2025,84.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/historia-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','geo:1.5:4','his:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','mat:1:3','geo:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','inf:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','hsz:0.5:1','mat:0.5:1','inf:0.5:1']}]},
      {n:'Historia sztuki', progi:[[2023,149.5],[2024,182.0],[2025,119.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/historia-sztuki-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','hsz:1.5:4','his:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','hsz:1:3','his:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','lac:0.5:1','hsz:0.5:1','hmu:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Informacja w środowisku cyfrowym', progi:[[2023,154.0],[2024,151.5],[2025,148.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/informacja-w-srodowisku-cyfrowym-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','biz:0.5:1','mat:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','biz:0.5:1','mat:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Informatyka', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/informatyka-11', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','chem:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1']}]},
      {n:'Informatyka ekonomiczna', progi:[[2023,121.0],[2024,98.5],[2025,124.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/informatyka-ekonomiczna-1', sk:[
        {w:1,t:'W',p:['mat:1.5:4','inf:1.5:4']},{w:1,t:'W',p:['ang:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','wos:0.5:1']}]},
      {n:'Interkulturowa i regionalna humanistyka cyfrowa', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/interkulturowa-i-regionalna-humanistyka-cyfrowa', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Inwestycje i nieruchomości', progi:[[2023,300.0],[2024,260.5],[2025,236.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/inwestycje-i-nieruchomosci-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['fiz:1:3','mat:1:3','inf:1:3','chem:1:3','geo:1:3','his:1:3','wos:1:3','filoz:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','inf:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Kulturoznawstwo', progi:[[2023,339.0],[2024,212.5],[2025,304.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/kulturoznawstwo-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Leśnictwo', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/lesnictwo-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Lingwistyka dla biznesu', progi:[[2023,573.0],[2024,520.5],[2025,470.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/lingwistyka-dla-biznesu-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4']},{w:1,t:'W',p:['obcy2:1:3','pol:1:3','mat:1:3','inf:1:3','geo:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['obcy2:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Logistyka', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/logistyka-5', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Logopedia', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/logopedia-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','bio:0.5:1']},{w:1,t:'W',opc:true,p:['fiz:0.5:1','mat:0.5:1','bio:0.5:1']}]},
      {n:'Marketing', progi:[[2023,460.0],[2024,411.0],[2025,350.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/marketing-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Matematyka', progi:[[2023,203.0],[2024,184.0],[2025,156.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/matematyka-5', sk:[
        {w:1,t:'W',p:['mat:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','fiz:1:3','inf:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','inf:0.5:1','chem:0.5:1']}]},
      {n:'Międzynarodowe studia kulturowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/miedzynarodowe-studia-kulturowe-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','hsz:1.5:4']},{w:1,t:'W',p:['pol:1:3','hsz:1:3','geo:1:3','his:1:3','wos:1:3','filoz:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Mikrobiologia', progi:[[2023,152.5],[2024,172.5],[2025,196.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/mikrobiologia-3', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Nowe media i kultura cyfrowa', progi:[[2023,431.5],[2024,400.5],[2025,400.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/nowe-media-i-kultura-cyfrowa-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','hmu:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['hsz:0.5:1','hmu:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Ochrona środowiska', progi:[[2023,150.5],[2024,159.5],[2025,148.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/ochrona-srodowiska-6', sk:[
        {w:1,t:'W',p:['fiz:1.5:4','mat:1.5:4','bio:1.5:4','chem:1.5:4','geo:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','fiz:1:3','mat:1:3','inf:1:3','bio:1:3','chem:1:3','geo:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','pol:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1']}]},
      {n:'Pedagogika', progi:[[2023,121.0],[2024,200.0],[2025,247.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/pedagogika-4', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', progi:[[2023,164.5],[2024,147.0],[2025,142.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/pedagogika-przedszkolna-i-wczesnoszkolna-3', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Politologia', progi:[[2023,244.5],[2024,187.5],[2025,129.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/politologia-2', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Praca socjalna', progi:[[2023,96.0],[2024,106.0],[2025,92.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/praca-socjalna-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Prawo', progi:[[2023,537.0],[2024,530.0],[2025,530.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/prawo-4', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4']},{w:1,t:'W',p:['pol:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','lac:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Prawo służb mundurowych i celno-skarbowych (studia 3,5 letnie)', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/prawo-sluzb-mundurowych-i-celno-skarbowych', sk:[
        {w:1,t:'W',p:['mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3']},{w:1,t:'W',opc:true,p:[]},{w:1,t:'W',opc:true,p:[]}]},
      {n:'Produkcja teatralna i organizacja widowisk', progi:[[2023,401.0],[2024,419.0],[2025,381.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/produkcja-teatralna-i-organizacja-widowisk-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','hmu:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Przedsiębiorczość i zarządzanie innowacjami', progi:[[2023,290.0],[2024,115.0],[2025,118.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/przedsiebiorczosc-i-zarzadzanie-innowacjami-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Psychologia', progi:[[2023,671.25],[2024,656.0],[2025,672.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/psychologia-2', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Rachunkowość w biznesie', progi:[[2024,117.5],[2025,114.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/rachunkowosc-w-biznesie', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Socjologia', progi:[[2023,248.0],[2024,108.0],[2025,107.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/socjologia-7', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['pol:1:3','mat:1:3','geo:1:3','his:1:3','wos:1:3','filoz:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','mat:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Stosunki międzynarodowe', progi:[[2023,545.5],[2024,525.0],[2025,521.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/stosunki-miedzynarodowe-2', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['mat:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Studia azjatyckie', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/studia-azjatyckie-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','mat:0.5:1','inf:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Turystyka i rekreacja', progi:[[2023,181.5],[2024,106.5],[2025,84.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/turystyka-i-rekreacja-4', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','mat:1.5:4','inf:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','mat:1:3','inf:1:3','bio:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Twórcze pisanie', progi:[[2023,470.0],[2024,460.0],[2025,397.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/tworcze-pisanie-1', sk:[
        {w:1,t:'W',p:['pol:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['lac:0.5:1','hsz:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Wojskoznawstwo', progi:[[2023,113.0],[2024,129.0],[2025,161.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/wojskoznawstwo-3', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4','pol:1.5:4','mat:1.5:4','inf:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','pol:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','bio:0.5:1','chem:0.5:1']},{w:1,t:'W',opc:true,p:['ang:0.5:1','obcy2:0.5:1','fiz:0.5:1','bio:0.5:1','chem:0.5:1']}]},
      {n:'Wychowanie fizyczne i zdrowotne', progi:[[2023,272.0],[2024,269.0],[2025,283.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/wychowanie-fizyczne-i-zdrowotne', sk:[
        {w:1,t:'W',p:['pol:1.5:4','mat:1.5:4','bio:1.5:4','geo:1.5:4','his:1.5:4','wos:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']},{w:1,t:'W',opc:true,p:['pol:0.5:1','hsz:0.5:1','hmu:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','filoz:0.5:1']}]},
      {n:'Zarządzanie', progi:[[2023,440.0],[2024,360.0],[2025,347.0]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/zarzadzanie-6', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Zarządzanie środowiskowe', suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/zarzadzanie-srodowiskowe', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]},
      {n:'Zarządzanie zasobami ludzkimi', progi:[[2023,352.0],[2024,310.0],[2025,155.5]], suma:'suma', rozne:true, url:'https://www.uni.lodz.pl/rekrutacja/oferta-studiow/zarzadzanie-zasobami-ludzkimi-1', sk:[
        {w:1,t:'W',p:['ang:1.5:4','obcy2:1.5:4']},{w:1,t:'W',p:['ang:1:3','obcy2:1:3','biz:1:3','mat:1:3','inf:1:3','geo:1:3','his:1:3','wos:1:3']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']},{w:1,t:'W',opc:true,p:['biz:0.5:1','fiz:0.5:1','mat:0.5:1','inf:0.5:1','bio:0.5:1','chem:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1']}]}
    ]},
  { id:'uml', nazwa:'Uniwersytet Medyczny w Łodzi', skrot:'UMed Łódź',
    zrodlo:'https://rekrutacja.umed.pl/pliki/Uchwala_2026_57.pdf',
    akt:'Uchwała nr 57/2026 Senatu UM w Łodzi z 25.06.2026 (§ 11 i zał. 1–14)', skala:'punkty', max:400,
    uwaga:'1% podstawy = 1 pkt, 1% rozszerzenia = 2 pkt (angielski rozszerzony na farmacji i analityce = 0,5 pkt). Wynik z polskiego na lekarskim decyduje tylko przy remisie.',
    progiZrodlo:'https://rekrutacja.umed.pl/statystyki/',
    kierunki:[
      {n:'Kierunek lekarski', progi:[[2022,306,5695,520],[2023,320,5845,520],[2024,308,5973,470],[2025,314,6495,480],[2026,324,7799,480]], max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']}]},
      {n:'Kierunek lekarsko-dentystyczny', progi:[[2022,300,2337,120],[2023,320,2514,120],[2024,308,2640,120],[2025,306,2616,120],[2026,322,3383,120]], max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','mat:0:2','fiz:0:2']}]},
      {n:'Farmacja', progi:[[2022,150,1206,180],[2023,120,767,180],[2024,110,1030,180],[2025,210,1173,180],[2026,136,886,180]], max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['chem:0:2']},{w:1,t:'W',p:['bio:1:2','mat:1:2','fiz:1:2','ang:0:0.5']}]},
      {n:'Analityka medyczna', max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','mat:1:2','ang:0:0.5']}]},
      {n:'Fizjoterapia', progi:[[2022,194,1232,180],[2023,172,912,180],[2024,186,1319,180],[2025,270,1659,180],[2026,294,1746,180]], max:400, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:1:2']},{w:1,t:'W',p:['fiz:1:2','mat:1:2','chem:1:2','ang:0:2']}]},
      {n:'Ratownictwo medyczne', max:800, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:1:2','fiz:1:2','chem:1:2','inf:1:2']}]}
    ]},
  { id:'sum', nazwa:'Śląski Uniwersytet Medyczny', skrot:'ŚUM',
    zrodlo:'https://kandydat.sum.edu.pl/wp-content/uploads/2026/06/40-2026-Zalacznik-nr-2-Uchwaly-nr-40_2026.pdf', zrodloNazwa:'zał. 2 do uchwały 40/2026 (PDF)',
    akt:'Uchwała nr 40/2026 Senatu ŚUM z 17.06.2026, zał. 2', skala:'punkty', max:200,
    uwaga:'Lekarski i lekarsko-dentystyczny: biologia R + chemia, fizyka albo matematyka R, minimum 30% z każdego. Fizjoterapia: podstawa ×1, rozszerzenie ×1,5 (od 30%).',
    progiZrodlo:'https://kandydat.sum.edu.pl/limity/',
    kierunki:[
      {n:'Kierunek lekarski', progi:[[2020,150,null,720],[2021,143,null,720],[2022,145,null,728],[2023,152,null,738],[2024,143,null,741],[2025,146,null,738],[2026,154,null,731]], max:200, suma:'suma', rozne:true, wym:[['bio',30]], sk:[
        {w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Kierunek lekarski (Filia w Bielsku-Białej)', progi:[[2023,148,null,54],[2024,141,null,36],[2025,145,null,51],[2026,151,null,75]], max:200, suma:'suma', rozne:true, wym:[['bio',30]], sk:[
        {w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Kierunek lekarsko-dentystyczny', progi:[[2020,150,null,130],[2021,143,null,130],[2022,145,null,130],[2023,156,null,125],[2024,150,null,125],[2025,148,null,125],[2026,154,null,120]], max:200, suma:'suma', rozne:true, wym:[['bio',30]], sk:[
        {w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Farmacja', progi:[[2020,85,null,192],[2021,42,null,192],[2022,25,null,168],[2023,73,null,168],[2024,92,null,168],[2025,64,null,168],[2026,60,null,121]], max:200, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Analityka medyczna', progi:[[2023,30,null,96],[2024,30,null,96],[2025,30,null,158],[2026,60,null,154]], max:100, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Fizjoterapia', progi:[[2020,60,null,200],[2021,68,null,200],[2022,69,null,192],[2023,84,null,168],[2024,89,null,197],[2025,94,null,168],[2026,98,null,168]], max:150, suma:'suma', rozne:true, sk:[
        {w:1,t:'W',p:['bio:1:1.5','chem:1:1.5','fiz:1:1.5','mat:1:1.5']}]}
    ]},
  { id:'pum', nazwa:'Pomorski Uniwersytet Medyczny', skrot:'PUM',
    zrodlo:'https://api-rekrutacja.pum.edu.pl/storage/media/2026/06/400/original.pdf', zrodloNazwa:'uchwała 33/2026 (PDF)',
    zalUrl:'https://api-rekrutacja.pum.edu.pl/storage/media/2026/06/{z}/original.pdf',
    akt:'Uchwała nr 33/2026 Senatu PUM z 24.06.2026, zał. 1–16', skala:'punkty', max:200,
    uwaga:'Wynik z matury: podstawa ×0,8, rozszerzenie ×1 (zał. 16). Lekarski i lekarsko-dentystyczny: 2 z 4 przedmiotów rozszerzonych (biologia, chemia, fizyka, matematyka). Psychologia i pielęgniarstwo: liczy się lepszy z dwóch dowolnych przedmiotów.',
    progiZrodlo:'https://rekrutacja.pum.edu.pl/wazne-informacje/progi-punktowe',
    kierunki:[
      {n:'Kierunek lekarski', progi:[[2024,143],[2025,149],[2026,159]], max:200, zal:'402', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Kierunek lekarsko-dentystyczny', progi:[[2024,143],[2025,150],[2026,155]], max:200, zal:'403', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Farmacja', progi:[[2024,77],[2025,61],[2026,97]], max:200, zal:'406', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0:1','chem:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','fiz:0:1','mat:0.8:1']}]},
      {n:'Analityka medyczna', progi:[[2024,45],[2025,79],[2026,125]], max:200, zal:'404', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0.8:1','chem:0.8:1','fiz:0.8:1','mat:0.8:1']},{w:1,t:'W',p:['bio:0.8:1','chem:0.8:1','fiz:0.8:1','mat:0.8:1']}]},
      {n:'Biotechnologia medyczna', progi:[[2024,48],[2025,56],[2026,87]], max:200, zal:'405', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0.8:1','chem:0.8:1','fiz:0.8:1','mat:0.8:1']},{w:1,t:'W',p:['bio:0.8:1','chem:0.8:1','fiz:0.8:1','mat:0.8:1']}]},
      {n:'Fizjoterapia', progi:[[2024,27],[2025,53],[2026,73]], max:100, zal:'408', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0.8:1','chem:0.8:1','fiz:0.8:1','mat:0.8:1']}]},
      {n:'Psychologia', progi:[[2026,93]], max:100, zal:'414', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.8:1','mat:0.8:1','ang:0.8:1','obcy2:0.8:1','bio:0.8:1','chem:0.8:1','fiz:0.8:1','inf:0.8:1','his:0.8:1','wos:0.8:1','geo:0.8:1','filoz:0.8:1','lac:0.8:1','biz:0.8:1','hsz:0.8:1','hmu:0.8:1','gre:0.8:1']}]},
      {n:'Pielęgniarstwo', progi:[[2024,73],[2025,78],[2026,91]], max:100, zal:'412', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['pol:0.8:1','mat:0.8:1','ang:0.8:1','obcy2:0.8:1','bio:0.8:1','chem:0.8:1','fiz:0.8:1','inf:0.8:1','his:0.8:1','wos:0.8:1','geo:0.8:1','filoz:0.8:1','lac:0.8:1','biz:0.8:1','hsz:0.8:1','hmu:0.8:1','gre:0.8:1']}]}
    ]},
  { id:'cmumk', nazwa:'UMK — Collegium Medicum w Bydgoszczy', skrot:'CM UMK',
    zrodlo:'https://bip.umk.pl/attachments/7603/download/rekrutacja%2520na%2520Wydziale%2520Lekarskim', zrodloNazwa:'zasady Wydziału Lekarskiego 2027/28 (PDF)',
    akt:'UMK, Wydział Lekarski CM — zasady rekrutacji 2027/2028', skala:'0–100 pkt', max:100,
    uwaga:'W = 0,55 · (biologia albo matematyka) + 0,45 · (chemia, fizyka, matematyka albo biologia) — dwa różne przedmioty, tylko poziom rozszerzony.',
    progiZrodlo:'https://rekrutacja.cm.umk.pl/kierunek-lekarski-jednolite-studia-magisterskie/',
    kierunki:[
      {n:'Kierunek lekarski', progi:[[2025,74.35]], suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0:0.55','mat:0:0.55']},{w:1,t:'W',p:['chem:0:0.45','fiz:0:0.45','mat:0:0.45','bio:0:0.45']}]},
      {n:'Kierunek lekarsko-dentystyczny', suma:'suma', rozne:true, sk:[{w:1,t:'W',p:['bio:0:0.55','mat:0:0.55']},{w:1,t:'W',p:['chem:0:0.45','fiz:0:0.45','mat:0:0.45','bio:0:0.45']}]}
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
    ]},
  { id:'us', nazwa:'Uniwersytet Śląski w Katowicach', skrot:'UŚ',
    zrodlo:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/uchwala_261_2026.pdf', zrodloNazwa:'uchwała nr 261 (PDF)',
    akt:'Uchwała nr 261 Senatu UŚ z 23.06.2026 (rekrutacja 2027/2028), załączniki 1–7 z kryteriami kierunków', skala:'0–100 pkt (prawo, administracja, przedsiębiorczość: 0–300)', max:100,
    uwaga:'Poziom podstawowy ×0,5, rozszerzony ×1, potem waga przedmiotu; liczy się korzystniejszy poziom. „Dowolny przedmiot” = przedmiot z najwyższym wynikiem. UŚ pozwala policzyć ten sam przedmiot drugi raz z innego poziomu — kalkulator tego nie robi, więc wynik może wyjść nieco niższy. Kierunki z egzaminami artystycznymi pominięte.',
    kierunki:[
      {n:'Mediteranistyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia polska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Interdyscyplinarne studia humanistyczne nad środowiskiem', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Sztuka pisania', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Komunikacja promocyjna i kryzysowa', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Komunikacja cyfrowa', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Komunikacja międzykulturowa', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Informacja naukowa i bibliotekoznawstwo', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Kulturoznawstwo', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Kultury mediów', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Historia sztuki', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Logopedia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', zal:'dodatkowo sprawdzian predyspozycji (zal./niezal.)', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Architektura informacji', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['mat:0.5:1']}]},
      {n:'Historia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['his:0.5:1','wos:0.5:1','geo:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Turystyka historyczna', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['his:0.5:1','wos:0.5:1','geo:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Filologia klasyczna', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']}]},
      {n:'Filozofia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']}]},
      {n:'Kognitywistyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']}]},
      {n:'Doradztwo filozoficzne i coaching', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']}]},
      {n:'Filologia angielska: kultura – media – translacja', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'English Studies: Literature and Culture', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia angielska: językoznawcza', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Koreanistyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:50,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:25,t:'W',p:['pol:0.5:1']},{w:25,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Lingwistyka stosowana', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia germańska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia francuska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia hiszpańska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia włoska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia wschodniosłowiańska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Filologia słowiańska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Bałkanistyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_1_Wydzial_Humanistyczny.pdf', sk:[{w:60,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:20,t:'W',p:['pol:0.5:1']},{w:20,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Biologia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['bio:0.5:1']},{w:30,t:'W',p:['chem:0.5:1','mat:0.5:1','geo:0.5:1','fiz:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Biotechnologia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['bio:0.5:1']},{w:30,t:'W',p:['chem:0.5:1','mat:0.5:1','geo:0.5:1','fiz:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Ochrona środowiska', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['bio:0.5:1']},{w:30,t:'W',p:['chem:0.5:1','mat:0.5:1','geo:0.5:1','fiz:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Geografia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['geo:0.5:1']},{w:30,t:'W',p:['mat:0.5:1','bio:0.5:1','wos:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Turystyka zrównoważona', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['geo:0.5:1']},{w:30,t:'W',p:['mat:0.5:1','bio:0.5:1','wos:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Geologia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['geo:0.5:1']},{w:30,t:'W',p:['mat:0.5:1','chem:0.5:1','fiz:0.5:1','bio:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Geologia stosowana', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['geo:0.5:1','chem:0.5:1','bio:0.5:1','fiz:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Gospodarka wodna – Aquamatyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['geo:0.5:1','chem:0.5:1','bio:0.5:1','fiz:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Inżynieria zagrożeń środowiskowych', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_2_Wydzial_Nauk_Przyrodniczych.pdf', sk:[{w:50,t:'W',p:['geo:0.5:1']},{w:30,t:'W',p:['mat:0.5:1','fiz:0.5:1','chem:0.5:1']},{w:20,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Bezpieczeństwo narodowe i międzynarodowe', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Doradztwo polityczne i publiczne', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Politologia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Praca socjalna', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Socjologia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Zarządzanie zasobami ludzkimi w organizacji', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Międzynarodowe studia nauk politycznych i dyplomacji', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_3_Wydzial_Nauk_Spolecznych.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Biofizyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Chemia', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Data Science i sztuczna inteligencja', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Fizyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Fizyka medyczna', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Informatyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Informatyka stosowana', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Inżynieria biomedyczna', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Inżynieria materiałowa', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Matematyka', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Mechatronika', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Technologia chemiczna', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Technologie środowiskowe i nowoczesne materiały', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_4_Wydzial_Nauk_Scislych_i_Technicznych.pdf', sk:[{w:60,t:'W',p:['mat:0.5:1']},{w:30,t:'W',p:['bio:0.5:1','chem:0.5:1','fiz:0.5:1','geo:0.5:1','inf:0.5:1','mat:0.5:1']},{w:10,t:'W',p:['ang:0.5:1','obcy2:0.5:1']}]},
      {n:'Administracja', suma:'suma', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_5_Wydzial_Prawa_i_Administracji.pdf', max:300, sk:[{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Przedsiębiorczość', suma:'suma', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_5_Wydzial_Prawa_i_Administracji.pdf', max:300, sk:[{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Prawo', suma:'suma', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_5_Wydzial_Prawa_i_Administracji.pdf', max:300, sk:[{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Animacja społeczno-kulturalna z edukacją kulturalną', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_6_Wydzial_Sztuki_i_Nauk_o_Edukacji.pdf', sk:[{w:35,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:35,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Etnologia i antropologia kulturowa', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_6_Wydzial_Sztuki_i_Nauk_o_Edukacji.pdf', sk:[{w:35,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:35,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Projektowanie w sektorach kreatywnych', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_6_Wydzial_Sztuki_i_Nauk_o_Edukacji.pdf', sk:[{w:35,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:35,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Studia czeskie w biznesie i kulturze', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_6_Wydzial_Sztuki_i_Nauk_o_Edukacji.pdf', sk:[{w:35,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:35,t:'W',p:['pol:0.5:1','mat:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','chem:0.5:1','fiz:0.5:1','inf:0.5:1','his:0.5:1','wos:0.5:1','geo:0.5:1','filoz:0.5:1','lac:0.5:1','biz:0.5:1','hsz:0.5:1','hmu:0.5:1','gre:0.5:1']}]},
      {n:'Pedagogika', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_6_Wydzial_Sztuki_i_Nauk_o_Edukacji.pdf', sk:[{w:30,t:'W',p:['pol:0.5:1']},{w:30,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:40,t:'W',p:['his:0.5:1','wos:0.5:1','filoz:0.5:1','hsz:0.5:1','hmu:0.5:1','lac:0.5:1','mat:0.5:1','pol:0.5:1','ang:0.5:1','obcy2:0.5:1','bio:0.5:1','geo:0.5:1','chem:0.5:1','fiz:0.5:1']}]},
      {n:'Nauki o rodzinie', suma:'procent', rozne:true, url:'https://rekrutacja.us.edu.pl/wp-content/uploads/2026/07/zal_do_261_2026_7_Wydzial_Teologiczny.pdf', sk:[{w:100,t:'W',p:['pol:0.5:1']}]}
    ]},
  { id:'ur', nazwa:'Uniwersytet Rzeszowski', skrot:'UR',
    zrodlo:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', zrodloNazwa:'załącznik nr 1 do uchwały 175/06/2026 (PDF)',
    zrodlo2:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%202%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20spos%C3%B3b%20przeliczania%20ocen%20z%20dokument%C3%B3w%20uprawniaj%C4%85cych%20do%20podj%C4%99cia%20studi%C3%B3w.pdf',
    akt:'Uchwała nr 175/06/2026 Senatu UR z 29.06.2026 (rekrutacja 2027/2028), zał. 1 (przedmioty) i zał. 2 (przeliczanie)', skala:'1% P = 1 pkt, 1% R = 2 pkt; suma przedmiotów', max:400,
    uwaga:'Każdy przedmiot: poziom podstawowy 1 pkt za 1%, rozszerzony 2 pkt za 1% (liczy się korzystniejszy). Bez dodatkowych 100 pkt za egzamin zawodowy na niektórych kierunkach. Kierunki z egzaminami artystycznymi pominięte.',
    kierunki:[
      {n:'Administracja', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','mat:1:2','wos:1:2']}]},
      {n:'Agroleśnictwo', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','mat:1:2']}]},
      {n:'Analityka medyczna', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','mat:1:2','inf:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Archeologia', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Architektura krajobrazu', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2']}]},
      {n:'Bezpieczeństwo i certyfikacja żywności', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','mat:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Bezpieczeństwo wewnętrzne', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Biologia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','mat:1:2']},{w:1,t:'W',p:['fiz:1:2','geo:1:2','mat:1:2']}]},
      {n:'Biotechnologia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Dietetyka', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','mat:1:2']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','wos:1:2']}]},
      {n:'Ekonomia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','wos:1:2','inf:1:2']}]},
      {n:'Elektroradiologia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','mat:1:2']},{w:1,t:'W',p:['fiz:1:2','inf:1:2','mat:1:2']}]},
      {n:'Filologia angielska', suma:'suma', rozne:true, max:200, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['ang:1:2']}]},
      {n:'Filologia polska', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['his:1:2']}]},
      {n:'Filologia rosyjska', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['pol:1:2']}]},
      {n:'Filozofia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','filoz:1:2']}]},
      {n:'Finanse i rachunkowość', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','wos:1:2','inf:1:2']}]},
      {n:'Fizjoterapia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','mat:1:2']}]},
      {n:'Historia', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','wos:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Humanistyka cyfrowa – Data Science', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['his:1:2','geo:1:2','wos:1:2','inf:1:2','mat:1:2']}]},
      {n:'Informatyka', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['inf:1:2']},{w:1,t:'W',p:['ang:1:2']}]},
      {n:'Informatyka i ekonometria', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['inf:1:2']},{w:1,t:'W',p:['ang:1:2']}]},
      {n:'Informatyka środowiskowa', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['fiz:1:2','mat:1:2','inf:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','mat:1:2','wos:1:2','inf:1:2']}]},
      {n:'Inżynieria materiałowa', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','inf:1:2','pol:1:2']}]},
      {n:'Komunikacja międzykulturowa', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Lekarski', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', zal:'biologia i drugi przedmiot tylko z poziomu rozszerzonego', sk:[{w:1,t:'W',p:['bio:0:2']},{w:1,t:'W',p:['chem:0:2','fiz:0:2','mat:0:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Lingwistyka stosowana', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['ang:1:2']},{w:1,t:'W',p:['obcy2:1:2']}]},
      {n:'Logistyka w sektorze rolno-spożywczym', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2','pol:1:2']},{w:1,t:'W',p:['bio:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2']}]},
      {n:'Logopedia z nauczaniem języka polskiego jako obcego', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Matematyka', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Mechatronika', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['fiz:1:2','inf:1:2']}]},
      {n:'Menedżer rozwoju produktu', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','wos:1:2','inf:1:2']}]},
      {n:'Nauczanie języków obcych – język angielski i rosyjski', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['ang:1:2']},{w:1,t:'W',p:['pol:1:2']}]},
      {n:'Nauki o rodzinie', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Ochrona i inżynieria środowiska', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','mat:1:2','inf:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','mat:1:2','wos:1:2','inf:1:2','pol:1:2','filoz:1:2']}]},
      {n:'Odnawialne źródła energii i systemy hybrydowe w energetyce', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','mat:1:2']},{w:1,t:'W',p:['pol:1:2']}]},
      {n:'Optometria', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','fiz:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Pedagogika', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Pedagogika specjalna', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Pielęgniarstwo', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','mat:1:2']}]},
      {n:'Politologia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Praca socjalna', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['wos:1:2']}]},
      {n:'Prawo', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','mat:1:2','wos:1:2']}]},
      {n:'Psychologia', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['bio:1:2','his:1:2','mat:1:2','wos:1:2','filoz:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Ratownictwo medyczne', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2']}]},
      {n:'Rolnictwo', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','mat:1:2']},{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['biz:1:2']}]},
      {n:'Socjologia', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['wos:1:2']}]},
      {n:'Stosunki międzynarodowe', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','wos:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Systemy diagnostyczne w medycynie', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','fiz:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2']}]},
      {n:'Sztuczna inteligencja', suma:'suma', rozne:true, max:200, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2','inf:1:2','ang:1:2']}]},
      {n:'Technologia żywności i żywienie człowieka', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','mat:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Turystyka historyczna i kulturowa', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','wos:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Turystyka i rekreacja', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Wychowanie fizyczne', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Wychowanie fizyczne w służbach mundurowych', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Zarządzanie i inżynieria produkcji w sektorze rolno-spożywczym', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['fiz:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','wos:1:2','inf:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Zarządzanie, materiały i technologie w energetyce', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Zarządzanie w biznesie', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['mat:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','wos:1:2','inf:1:2']}]},
      {n:'Zdrowie publiczne', suma:'suma', rozne:true, max:400, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','geo:1:2','inf:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','mat:1:2']}]},
      {n:'Zrównoważony rozwój i socjobiologia', suma:'suma', rozne:true, max:600, url:'https://www.ur.edu.pl/files/ur/import/private/119/2027-2028/Za%C5%82.%201%20do%20Uchwa%C5%82y%20175%2006%202026%20-%20warunki%20rekrutacji.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','his:1:2','wos:1:2','filoz:1:2']},{w:1,t:'W',p:['mat:1:2','pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']}]}
    ]},
  { id:'umlub', nazwa:'Uniwersytet Medyczny w Lublinie', skrot:'UM Lublin',
    zrodlo:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', zrodloNazwa:'załącznik do uchwały 58/2026 (PDF)',
    akt:'Uchwała nr 58/2026 Senatu UM w Lublinie z 17.06.2026 (rekrutacja 2027/2028), § 25–35', skala:'jednolite: 1% = 1 pkt; I stopień: P 1 pkt, R 2 pkt za 1%', max:300,
    uwaga:'Jednolite (lekarski, lek.-dent., psychologia: 3 przedmioty, max 300; farmacja, fizjoterapia, analityka: 2 przedmioty, max 200): 1% = 1 pkt niezależnie od poziomu; przedmioty oznaczone jako rozszerzone liczą się tylko z R. Studia I stopnia: 1% P = 1 pkt, 1% R = 2 pkt. Pominięto techniki dentystyczne (egzamin manualny). Kalkulator liczy tylko pisemną część języka obcego.',
    kierunki:[
      {n:'Kierunek lekarski', suma:'suma', rozne:true, max:300, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['mat:1:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1']}]},
      {n:'Kierunek lekarsko-dentystyczny', suma:'suma', rozne:true, max:300, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['mat:1:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1']}]},
      {n:'Analityka medyczna', suma:'suma', rozne:true, max:200, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','mat:1:1']}]},
      {n:'Farmacja', suma:'suma', rozne:true, max:200, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['chem:0:1','bio:0:1','fiz:0:1','mat:1:1']},{w:1,t:'W',p:['chem:0:1','bio:0:1','fiz:0:1','mat:1:1']}]},
      {n:'Fizjoterapia', suma:'suma', rozne:true, max:200, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['mat:1:1','ang:1:1','obcy2:1:1']}]},
      {n:'Psychologia', suma:'suma', rozne:true, max:300, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', zal:'język obcy może być tylko jednym z dwóch wybieranych przedmiotów', sk:[{w:1,t:'W',p:['pol:0:1']},{w:1,t:'W',p:['bio:0:1','mat:1:1','wos:0:1','ang:1:1','obcy2:1:1']},{w:1,t:'W',p:['bio:0:1','mat:1:1','wos:0:1']}]},
      {n:'Biomedycyna', suma:'suma', rozne:true, max:600, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2']},{w:1,t:'W',p:['ang:0:2']},{w:1,t:'W',p:['chem:0:2','inf:0:2','fiz:0:2','mat:1:2']}]},
      {n:'Dietetyka', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','mat:1:2','ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','mat:1:2','ang:1:2','obcy2:1:2']}]},
      {n:'Elektroradiologia', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','fiz:0:2','mat:1:2']},{w:1,t:'W',p:['bio:0:2','fiz:0:2','mat:1:2']}]},
      {n:'Higiena stomatologiczna', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','chem:0:2']},{w:1,t:'W',p:['mat:1:2','ang:1:2','obcy2:1:2']}]},
      {n:'Kosmetologia', suma:'suma', rozne:true, max:200, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','chem:0:2','geo:0:2','mat:1:2','fiz:0:2','pol:0:2','ang:0:2','obcy2:0:2']}]},
      {n:'Ratownictwo medyczne', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','mat:1:2','ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:0:2','mat:1:2','ang:1:2','obcy2:1:2']}]},
      {n:'Pielęgniarstwo', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']}]},
      {n:'Położnictwo', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']}]},
      {n:'Terapia zajęciowa', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']}]},
      {n:'Zarządzanie w ochronie zdrowia', suma:'suma', rozne:true, max:400, url:'https://bip.umlub.edu.pl/download/gfx/bip/pl/bipdokumenty/8727/zal_us_58_2026_warunki-i-tryb-rekrutacji-2027_2028-pl.pdf', sk:[{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['bio:0:2','chem:0:2','fiz:0:2','his:0:2','geo:0:2','wos:0:2','inf:0:2','pol:1:2','mat:1:2','ang:1:2','obcy2:1:2']}]}
    ]},
  { id:'umb', nazwa:'Uniwersytet Medyczny w Białymstoku', skrot:'UMB',
    zrodlo:'https://bip.umb.edu.pl/pl/attachments/download/22056', zrodloNazwa:'uchwała nr 120/2026 (PDF)',
    akt:'Uchwała nr 120/2026 Senatu UMB z 25.06.2026 (rekrutacja 2027/2028), § 6', skala:'lekarski i lek.-dent.: 2 przedmioty R, 1% = 1 pkt (max 200); pozostałe: 1 przedmiot, P 1 pkt, R 2 pkt', max:200,
    uwaga:'Lekarski i lekarsko-dentystyczny: dwa dowolne przedmioty z biologii, chemii, matematyki, fizyki — wyłącznie poziom rozszerzony. Pozostałe kierunki: jeden przedmiot z tej grupy (bioinformatyka i biostatystyka także informatyka), 1% P = 1 pkt, 1% R = 2 pkt. Logopedia i techniki dentystyczne pominięte (dodatkowy egzamin).',
    kierunki:[
      {n:'Kierunek lekarski', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:0:1','chem:0:1','mat:0:1','fiz:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','mat:0:1','fiz:0:1']}]},
      {n:'Kierunek lekarsko-dentystyczny', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:0:1','chem:0:1','mat:0:1','fiz:0:1']},{w:1,t:'W',p:['bio:0:1','chem:0:1','mat:0:1','fiz:0:1']}]},
      {n:'Bioinformatyka medyczna', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2','inf:1:2']}]},
      {n:'Biostatystyka kliniczna', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2','inf:1:2']}]},
      {n:'Higiena stomatologiczna', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Analityka medyczna', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Farmacja', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Kosmetologia', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Dietetyka', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Elektroradiologia', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Fizjoterapia', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Pielęgniarstwo', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Położnictwo', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Psychologia', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Ratownictwo medyczne', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]},
      {n:'Zdrowie publiczne i epidemiologia', suma:'suma', rozne:true, max:200, url:'https://bip.umb.edu.pl/pl/attachments/download/22056', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','mat:1:2','fiz:1:2']}]}
    ]},
  { id:'uwm', nazwa:'Uniwersytet Warmińsko-Mazurski w Olsztynie', skrot:'UWM',
    zrodlo:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', zrodloNazwa:'załączniki 1A–1D do uchwały 203 (PDF)',
    zrodlo2:'https://bip.uwm.edu.pl/assets/media/articles/2026/81c9268309bf97264a64cbf8d203eb61.pdf',
    akt:'Uchwała nr 203 Senatu UWM z 26.06.2026 (rekrutacja 2027/2028), zał. 1A, 1B, 1D', skala:'suma punktów: 1% P = 1 pkt, 1% R = 2 pkt', max:600,
    uwaga:'Ranking sumy wyników z 3 przedmiotów (weterynaria: 2) z listy kierunku. Przeliczenie 1% P = 1 pkt, 1% R = 2 pkt przyjęte na podstawie tabel zał. 3 (100 pkt za maks. poziom podstawowy, 200 za rozszerzony). Kierunki z egzaminami (zał. 1C) pominięte.',
    kierunki:[
      {n:'Chemia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Ichtiologia i akwakultura', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Leśnictwo', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Ochrona środowiska', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Rolnictwo', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Zootechnika', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Zwierzęta w rekreacji, edukacji i terapii', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Gastronomia – sztuka kulinarna', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Budownictwo', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Energetyka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Geodezja i kartografia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Geoinformatyka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Gospodarka przestrzenna', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Inżynieria w logistyce', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Mechanika i budowa maszyn', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Mechatronika', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Matematyka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Informatyka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['chem:1:2','fiz:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['chem:1:2','fiz:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Biologia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Biotechnologia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Mikrobiologia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Dietetyka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Fizjoterapia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Pielęgniarstwo', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Położnictwo', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Ratownictwo medyczne', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Turystyka i rekreacja', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Administracja', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Analiza i kreowanie trendów', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Bezpieczeństwo wewnętrzne', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Doradztwo podatkowe', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Ekonomia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Historia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Kryminologia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Lingwistyka w biznesie', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Logistyka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Prawo', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Analityka i zarządzanie publiczne', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Bezpieczeństwo narodowe i obronność', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Filozofia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Nauki o rodzinie', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Politologia i stosunki międzynarodowe', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Socjologia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Teologia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Pedagogika', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Pedagogika specjalna', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Praca socjalna', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','filoz:1:2','geo:1:2','his:1:2','lac:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Inżynieria środowiska', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','inf:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Psychologia', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','his:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2','wos:1:2']}]},
      {n:'Bezpieczeństwo i certyfikacja żywności', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Technologia żywności i żywienie człowieka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','geo:1:2','ang:1:2','obcy2:1:2','mat:1:2']}]},
      {n:'Architektura krajobrazu', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','geo:1:2','ang:1:2','obcy2:1:2','pol:1:2','mat:1:2']}]},
      {n:'Filologia polska', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['filoz:1:2','geo:1:2','his:1:2','hsz:1:2','lac:1:2']}]},
      {n:'Filologia angielska', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','lac:1:2','mat:1:2']}]},
      {n:'Filologia angielska w zakresie nauczania języka', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','lac:1:2','mat:1:2']}]},
      {n:'Filologia germańska', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['pol:1:2']},{w:1,t:'W',p:['ang:1:2','obcy2:1:2']},{w:1,t:'W',p:['geo:1:2','his:1:2','lac:1:2','mat:1:2']}]},
      {n:'Kierunek lekarski', suma:'suma', rozne:true, max:600, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2']},{w:1,t:'W',p:['chem:1:2']},{w:1,t:'W',p:['fiz:1:2','mat:1:2']}]},
      {n:'Weterynaria', suma:'suma', rozne:true, max:400, url:'https://bip.uwm.edu.pl/assets/media/articles/2026/e7fc7302d328af38949a5bd97aab20fd.pdf', sk:[{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','mat:1:2']},{w:1,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','mat:1:2']}]}
    ]},
  { id:'ujk', nazwa:'Uniwersytet Jana Kochanowskiego w Kielcach', skrot:'UJK',
    zrodlo:'https://bip.ujk.edu.pl/f/xhu', zrodloNazwa:'załącznik nr 1 do uchwały 75/2026 (PDF)',
    zrodlo2:'https://bip.ujk.edu.pl/f/ttp',
    progiZrodlo:'https://ujk.edu.pl/wp-content/uploads/2026/07/Wyniki_rekrutacji_UJK_2026_2027-ver-2.pdf',
    akt:'Uchwała nr 75/2026 Senatu UJK z 25.06.2026 (rekrutacja 2027/2028), zał. 1 — Collegium Medicum', skala:'W = Σ waga × wynik; P ×1, R ×2 (0–200)', max:200,
    uwaga:'Wynik przedmiotu: poziom podstawowy ×1, rozszerzony ×2 (korzystniejszy), potem waga. Lekarski: biologia R (50%) i chemia R (40%) min. 40% każda + fizyka lub matematyka (10%), min. 70 pkt. Przy każdym kierunku minimalna liczba punktów z uchwały. Kierunki z egzaminami artystycznymi i sprawnościowymi pominięte.',
    kierunki:[
      {n:'Kierunek lekarski', progi:[[2025,163.1],[2026,167.29]], suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:70, wym:[['bio',40],['chem',40]], zal:'biologia i chemia rozszerzone, min. 40% każda', sk:[{w:50,t:'W',p:['bio:0:2']},{w:40,t:'W',p:['chem:0:2']},{w:10,t:'W',p:['fiz:1:2','mat:1:2']}]},
      {n:'Farmacja', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:90,t:'W',p:['chem:1:2','bio:1:2','fiz:1:2']},{w:10,t:'W',p:['mat:1:2','pol:1:2']}]},
      {n:'Dietetyka', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:15,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:80,t:'W',p:['ang:1:2','obcy2:1:2','bio:1:2','chem:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Fizjoterapia', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:15,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:80,t:'W',p:['ang:1:2','obcy2:1:2','bio:1:2','chem:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Kosmetologia', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:15,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:80,t:'W',p:['ang:1:2','obcy2:1:2','bio:1:2','chem:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Ratownictwo medyczne', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:15,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:80,t:'W',p:['ang:1:2','obcy2:1:2','bio:1:2','chem:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Zdrowie publiczne', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:15,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:80,t:'W',p:['ang:1:2','obcy2:1:2','bio:1:2','chem:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Pielęgniarstwo', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:10,t:'W',p:['pol:1:2']},{w:80,t:'W',p:['bio:1:2','chem:1:2']},{w:10,t:'W',p:['mat:1:2','ang:1:2','obcy2:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Położnictwo', suma:'procent', rozne:true, max:200, url:'https://bip.ujk.edu.pl/f/xhu', prog:30, sk:[{w:10,t:'W',p:['pol:1:2']},{w:20,t:'W',p:['bio:1:2','chem:1:2']},{w:70,t:'W',p:['mat:1:2','ang:1:2','obcy2:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'procent', rozne:true, max:200, prog:31, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:50,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:25,t:'W',p:['ang:1:2','obcy2:1:2']},{w:20,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Filologia angielska', suma:'procent', rozne:true, max:200, prog:35, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:75,t:'W',p:['ang:1:2']}]},
      {n:'Filologia angielska z językiem hiszpańskim', suma:'procent', rozne:true, max:200, prog:35, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:75,t:'W',p:['ang:1:2']}]},
      {n:'Filologia polska', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:90,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:5,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Historia', suma:'procent', rozne:true, max:200, prog:27, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:35,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:25,t:'W',p:['ang:1:2','obcy2:1:2']},{w:35,t:'W',p:['bio:1:2','chem:1:2','fiz:1:2','inf:1:2','his:1:2','wos:1:2','geo:1:2','filoz:1:2','lac:1:2','biz:1:2','hsz:1:2','hmu:1:2','gre:1:2']}]},
      {n:'Lingwistyka stosowana', suma:'procent', rozne:true, max:200, prog:35, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:75,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Logopedia', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:50,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:45,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Mediolingwistyka', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:50,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:45,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Biologia', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:5,t:'W',p:['pol:1:2']},{w:10,t:'W',p:['mat:1:2']},{w:10,t:'W',p:['ang:1:2','obcy2:1:2']},{w:50,t:'W',p:['bio:1:2']},{w:25,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2']}]},
      {n:'Biotechnologia', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:5,t:'W',p:['pol:1:2']},{w:15,t:'W',p:['mat:1:2']},{w:10,t:'W',p:['ang:1:2','obcy2:1:2']},{w:35,t:'W',p:['bio:1:2']},{w:35,t:'W',p:['chem:1:2','fiz:1:2','geo:1:2']}]},
      {n:'Chemia', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:5,t:'W',p:['pol:1:2']},{w:30,t:'W',p:['mat:1:2']},{w:10,t:'W',p:['ang:1:2','obcy2:1:2']},{w:40,t:'W',p:['chem:1:2']},{w:15,t:'W',p:['bio:1:2','fiz:1:2']}]},
      {n:'Fizyka', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:10,t:'W',p:['ang:1:2','obcy2:1:2']},{w:90,t:'W',p:['mat:1:2','fiz:1:2']}]},
      {n:'Geografia', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:15,t:'W',p:['pol:1:2']},{w:10,t:'W',p:['mat:1:2']},{w:15,t:'W',p:['ang:1:2','obcy2:1:2']},{w:60,t:'W',p:['geo:1:2']}]},
      {n:'Informatyka', suma:'procent', rozne:true, max:200, prog:40, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:90,t:'W',p:['mat:1:2']},{w:10,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Inżynieria danych', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:70,t:'W',p:['mat:1:2']},{w:10,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Matematyka', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:5,t:'W',p:['pol:1:2']},{w:90,t:'W',p:['mat:1:2']},{w:5,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Turystyka i rekreacja', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:10,t:'W',p:['pol:1:2']},{w:15,t:'W',p:['mat:1:2']},{w:20,t:'W',p:['ang:1:2','obcy2:1:2']},{w:55,t:'W',p:['chem:1:2','bio:1:2','geo:1:2']}]},
      {n:'Turystyka prozdrowotna', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:10,t:'W',p:['pol:1:2']},{w:15,t:'W',p:['mat:1:2']},{w:20,t:'W',p:['ang:1:2','obcy2:1:2']},{w:55,t:'W',p:['wos:1:2','bio:1:2','geo:1:2']}]},
      {n:'Pedagogika', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:35,t:'W',p:['pol:1:2']},{w:10,t:'W',p:['mat:1:2']},{w:30,t:'W',p:['ang:1:2','obcy2:1:2']},{w:25,t:'W',p:['his:1:2','wos:1:2','bio:1:2','geo:1:2']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:30,t:'W',p:['pol:1:2']},{w:20,t:'W',p:['mat:1:2']},{w:30,t:'W',p:['ang:1:2','obcy2:1:2']},{w:20,t:'W',p:['his:1:2','wos:1:2','bio:1:2','geo:1:2']}]},
      {n:'Pedagogika specjalna', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:30,t:'W',p:['pol:1:2']},{w:20,t:'W',p:['mat:1:2']},{w:30,t:'W',p:['ang:1:2','obcy2:1:2']},{w:20,t:'W',p:['his:1:2','wos:1:2','bio:1:2','geo:1:2']}]},
      {n:'Praca socjalna', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:30,t:'W',p:['pol:1:2']},{w:10,t:'W',p:['mat:1:2']},{w:15,t:'W',p:['ang:1:2','obcy2:1:2']},{w:45,t:'W',p:['his:1:2','wos:1:2','bio:1:2','geo:1:2']}]},
      {n:'Psychologia', suma:'procent', rozne:true, max:200, prog:40, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:40,t:'W',p:['pol:1:2']},{w:30,t:'W',p:['ang:1:2','obcy2:1:2']},{w:30,t:'W',p:['bio:1:2','his:1:2','mat:1:2']}]},
      {n:'Administracja', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:30,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:25,t:'W',p:['ang:1:2','obcy2:1:2']},{w:40,t:'W',p:['his:1:2','wos:1:2','geo:1:2']}]},
      {n:'Bezpieczeństwo narodowe', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:20,t:'W',p:['ang:1:2','obcy2:1:2']},{w:60,t:'W',p:['his:1:2','wos:1:2','geo:1:2','mat:1:2']}]},
      {n:'Ekonomia', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:40,t:'W',p:['mat:1:2']},{w:40,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Finanse i rachunkowość', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:40,t:'W',p:['mat:1:2']},{w:40,t:'W',p:['ang:1:2','obcy2:1:2']}]},
      {n:'Kryminologia stosowana', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:35,t:'W',p:['pol:1:2']},{w:10,t:'W',p:['mat:1:2']},{w:15,t:'W',p:['ang:1:2','obcy2:1:2']},{w:40,t:'W',p:['his:1:2','wos:1:2','bio:1:2','chem:1:2','fiz:1:2']}]},
      {n:'Logistyka', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:40,t:'W',p:['mat:1:2']},{w:40,t:'W',p:['ang:1:2','obcy2:1:2','wos:1:2','geo:1:2']}]},
      {n:'Zarządzanie', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:40,t:'W',p:['mat:1:2']},{w:40,t:'W',p:['ang:1:2','obcy2:1:2','wos:1:2','geo:1:2']}]},
      {n:'Politologia', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:20,t:'W',p:['pol:1:2']},{w:20,t:'W',p:['ang:1:2','obcy2:1:2']},{w:60,t:'W',p:['wos:1:2','his:1:2','geo:1:2']}]},
      {n:'Prawo', suma:'procent', rozne:true, max:200, prog:30, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:30,t:'W',p:['pol:1:2']},{w:5,t:'W',p:['mat:1:2']},{w:25,t:'W',p:['ang:1:2','obcy2:1:2']},{w:40,t:'W',p:['his:1:2','wos:1:2']}]},
      {n:'Stosunki międzynarodowe', suma:'procent', rozne:true, max:200, prog:20, url:'https://bip.ujk.edu.pl/f/xhu', sk:[{w:15,t:'W',p:['pol:1:2']},{w:25,t:'W',p:['ang:1:2','obcy2:1:2']},{w:60,t:'W',p:['his:1:2','wos:1:2','geo:1:2']}]}
    ]},
  { id:'ump', nazwa:'Uniwersytet Medyczny im. Karola Marcinkowskiego w Poznaniu', skrot:'UMP',
    zrodlo:'https://www.ump.edu.pl/rekrutacja/lekarski', zrodloNazwa:'zasady rekrutacji 2027/2028 (strona UMP)',
    akt:'Zasady rekrutacji na rok akademicki 2027/2028 opublikowane przez UMP na stronach kierunków', skala:'0–200 pkt (2 przedmioty rozszerzone)', max:200,
    uwaga:'Suma wyników z dwóch przedmiotów na poziomie rozszerzonym: biologia obowiązkowo + chemia, fizyka lub matematyka (na lekarsko-dentystycznym: chemia lub fizyka). Na lekarski trzeba uzyskać co najmniej 60% maksimum (120 pkt).',
    kierunki:[
      {n:'Kierunek lekarski', suma:'suma', rozne:true, prog:120, url:'https://www.ump.edu.pl/rekrutacja/lekarski', sk:[{w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Kierunek lekarsko-dentystyczny', suma:'suma', rozne:true, url:'https://www.ump.edu.pl/rekrutacja/lekarsko-dentystyczny', sk:[{w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1']}]}
    ]},
  { id:'uo', nazwa:'Uniwersytet Opolski', skrot:'UO',
    zrodlo:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', zrodloNazwa:'zał. 2 do uchwały 59/2024-2028 (PDF)',
    zrodlo2:'https://uni.opole.pl/wp-content/uploads/zal-1-US-UO-59_2024-2028-%E2%80%93-Ogolne-zasady-rekrutacji-w-roku-akademickim-2027_28-1.pdf',
    akt:'Uchwała nr 59/2024-2028 Senatu UO z 25.06.2026 (rekrutacja 2027/2028), zał. 1 i 2', skala:'0–100 pkt (lekarski 0–200)', max:100,
    uwaga:'Wynik 0–100 jako suma wyników przedmiotów razy wagi — osobna waga dla poziomu podstawowego i rozszerzonego (liczy się korzystniejszy). Lekarski: biologia R + chemia, fizyka lub matematyka R, 1% = 1 pkt, max 200, minimum 100 pkt. Przy każdym kierunku podano minimalną liczbę punktów z uchwały.',
    kierunki:[
      {n:'Kierunek lekarski', suma:'suma', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', max:200, prog:100, sk:[{w:1,t:'W',p:['bio:0:1']},{w:1,t:'W',p:['chem:0:1','fiz:0:1','mat:0:1']}]},
      {n:'Dietetyka', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']}]},
      {n:'Fizjoterapia', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']}]},
      {n:'Kosmetologia', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']}]},
      {n:'Pielęgniarstwo', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']}]},
      {n:'Położnictwo', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']},{w:100,t:'W',p:['pol:0.25:0.33','mat:0.25:0.33','ang:0.25:0.33','obcy2:0.25:0.33','bio:0.25:0.33','chem:0.25:0.33','fiz:0.25:0.33','inf:0.25:0.33','his:0.25:0.33','wos:0.25:0.33','geo:0.25:0.33','filoz:0.25:0.33','lac:0.25:0.33','biz:0.25:0.33','hsz:0.25:0.33','hmu:0.25:0.33','gre:0.25:0.33']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Politologia', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Public relations', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Stosunki międzynarodowe', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Coaching filozoficzny', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Design i komunikacja społeczna', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Historia', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Pedagogika', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Pedagogika przedszkolna i wczesnoszkolna', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Pedagogika specjalna', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Praca socjalna', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Socjologia', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Psychologia', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:60, sk:[{w:100,t:'W',p:['pol:0.375:0.5']},{w:100,t:'W',p:['mat:0.375:0.5','ang:0.375:0.5','obcy2:0.375:0.5','bio:0.375:0.5','chem:0.375:0.5','fiz:0.375:0.5','inf:0.375:0.5','his:0.375:0.5','wos:0.375:0.5','geo:0.375:0.5','filoz:0.375:0.5','lac:0.375:0.5','biz:0.375:0.5','hsz:0.375:0.5','hmu:0.375:0.5','gre:0.375:0.5']}]},
      {n:'Informatyka i systemy inteligentne', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['mat:0.75:1','fiz:0.75:1']}]},
      {n:'Matematyka', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['mat:0.75:1','fiz:0.75:1']}]},
      {n:'Matematyka z informatyką', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['mat:0.75:1','fiz:0.75:1']}]},
      {n:'Optyka okularowa', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['mat:0.75:1','fiz:0.75:1']}]},
      {n:'Administracja', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.3:0.4']},{w:100,t:'W',p:['ang:0.15:0.2','obcy2:0.15:0.2']},{w:100,t:'W',p:['his:0.3:0.4','wos:0.3:0.4','mat:0.3:0.4','bio:0.3:0.4','fiz:0.3:0.4']}]},
      {n:'Bezpieczeństwo wewnętrzne', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:30, sk:[{w:100,t:'W',p:['pol:0.3:0.4']},{w:100,t:'W',p:['ang:0.15:0.2','obcy2:0.15:0.2']},{w:100,t:'W',p:['his:0.3:0.4','wos:0.3:0.4','mat:0.3:0.4','bio:0.3:0.4','fiz:0.3:0.4']}]},
      {n:'Prawo', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:40, sk:[{w:100,t:'W',p:['pol:0.3:0.4']},{w:100,t:'W',p:['ang:0.15:0.2','obcy2:0.15:0.2']},{w:100,t:'W',p:['his:0.3:0.4','wos:0.3:0.4','mat:0.3:0.4','geo:0.3:0.4','fiz:0.3:0.4']}]},
      {n:'Filologia angielska (English Philology)', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:50, sk:[{w:100,t:'W',p:['ang:0.6:0.8']},{w:100,t:'W',p:['pol:0.1:0.2','mat:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]},
      {n:'Język angielski w turystyce', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:50, sk:[{w:100,t:'W',p:['ang:0.6:0.8']},{w:100,t:'W',p:['pol:0.1:0.2','mat:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]},
      {n:'Lingwistyka stosowana', suma:'procent', rozne:true, url:'https://uni.opole.pl/wp-content/uploads/zal-2-US-UO-59_2024-2028-%E2%80%93-Tryb-rekrutacji-na-studia-pierwszego-stopnia-i-studia-jednolite-2027_28-1.pdf', prog:50, sk:[{w:100,t:'W',p:['ang:0.6:0.8']},{w:100,t:'W',p:['pol:0.1:0.2','mat:0.1:0.2','obcy2:0.1:0.2','bio:0.1:0.2','chem:0.1:0.2','fiz:0.1:0.2','inf:0.1:0.2','his:0.1:0.2','wos:0.1:0.2','geo:0.1:0.2','filoz:0.1:0.2','lac:0.1:0.2','biz:0.1:0.2','hsz:0.1:0.2','hmu:0.1:0.2','gre:0.1:0.2']}]}
    ]},
  { id:'sggw', nazwa:'Szkoła Główna Gospodarstwa Wiejskiego w Warszawie', skrot:'SGGW',
    zrodlo:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', zrodloNazwa:'zał. 1a do uchwały 96 (PDF)',
    zrodlo2:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96_rek-2027_28-tj.pdf',
    akt:'Uchwała nr 96 – 2025/2026 Senatu SGGW z 29.06.2026 (rekrutacja 2027/2028), § 9 i zał. 1a', skala:'0–100 pkt', max:100,
    uwaga:'Punkty SGGW: poziom podstawowy × 0,6, rozszerzony × 1 (liczy się korzystniejszy). Wynik WK = PKG × waga + PKD × waga według wzoru kierunku. Zamiast przedmiotu dodatkowego można zgłosić egzamin zawodowy (EZ) — kalkulator go nie liczy. Kierunki z egzaminem wstępnym (architektura, architektura krajobrazu) pominięte.',
    kierunki:[
      {n:'Bezpieczeństwo żywności', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Bioinżynieria zwierząt', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','chem:0.6:1','fiz:0.6:1','mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1']}]},
      {n:'Biologia', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','fiz:0.6:1','mat:0.6:1']}]},
      {n:'Biotechnologia', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1']},{w:50,t:'W',p:['chem:0.6:1','fiz:0.6:1','mat:0.6:1']}]},
      {n:'Budownictwo', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:75,t:'W',p:['fiz:0.6:1','mat:0.6:1']},{w:25,t:'W',p:['ang:0.6:1','obcy2:0.6:1','chem:0.6:1','inf:0.6:1']}]},
      {n:'Dietetyka', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']}]},
      {n:'Ekologiczne rolnictwo i produkcja żywności', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']}]},
      {n:'Ekonomia', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Finanse i rachunkowość', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Gospodarka przestrzenna', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['geo:0.6:1','mat:0.6:1']}]},
      {n:'Hodowla i ochrona zwierząt', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']}]},
      {n:'Informatyka', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['fiz:0.6:1','inf:0.6:1','mat:0.6:1']}]},
      {n:'Informatyka i ekonometria', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['fiz:0.6:1','inf:0.6:1','mat:0.6:1']}]},
      {n:'Inżynieria bezpieczeństwa', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:75,t:'W',p:['chem:0.6:1','fiz:0.6:1','mat:0.6:1']},{w:25,t:'W',p:['ang:0.6:1','obcy2:0.6:1','inf:0.6:1','wos:0.6:1']}]},
      {n:'Inżynieria ekologiczna', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','geo:0.6:1','mat:0.6:1']}]},
      {n:'Inżynieria i gospodarka wodna', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:75,t:'W',p:['chem:0.6:1','fiz:0.6:1','geo:0.6:1','mat:0.6:1']},{w:25,t:'W',p:['ang:0.6:1','obcy2:0.6:1','inf:0.6:1']}]},
      {n:'Inżynieria systemów', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['chem:0.6:1','fiz:0.6:1','mat:0.6:1']}]},
      {n:'Inżynieria środowiska', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:75,t:'W',p:['chem:0.6:1','fiz:0.6:1','mat:0.6:1']},{w:25,t:'W',p:['ang:0.6:1','obcy2:0.6:1','bio:0.6:1','geo:0.6:1','inf:0.6:1']}]},
      {n:'Leśnictwo', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Logistyka', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Materiały naturalne i wzornictwo', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','chem:0.6:1','fiz:0.6:1','mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Meblarstwo', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','chem:0.6:1','fiz:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Ochrona środowiska', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:75,t:'W',p:['bio:0.6:1','chem:0.6:1','geo:0.6:1','mat:0.6:1']},{w:25,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Ogrodnictwo', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1','bio:0.6:1','chem:0.6:1']}]},
      {n:'Ogrodnictwo miejskie i arborystyka', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1','bio:0.6:1','chem:0.6:1']}]},
      {n:'Pedagogika', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','his:0.6:1','mat:0.6:1','pol:0.6:1']}]},
      {n:'Rolnictwo', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']}]},
      {n:'Socjologia', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['his:0.6:1','mat:0.6:1','pol:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Technologia biomedyczna', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1']},{w:50,t:'W',p:['chem:0.6:1','fiz:0.6:1','mat:0.6:1']}]},
      {n:'Technologia drewna', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','chem:0.6:1','fiz:0.6:1','mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Technologia żywności i żywienie człowieka', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Technologie energii odnawialnej', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['chem:0.6:1','fiz:0.6:1','mat:0.6:1']}]},
      {n:'Towaroznawstwo i marketing', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']}]},
      {n:'Turystyka i rekreacja', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:50,t:'W',p:['geo:0.6:1','his:0.6:1','mat:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Weterynaria', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['bio:0.6:1']},{w:50,t:'W',p:['chem:0.6:1']}]},
      {n:'Zarządzanie', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:50,t:'W',p:['mat:0.6:1']},{w:50,t:'W',p:['ang:0.6:1','obcy2:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['chem:0.6:1','fiz:0.6:1','mat:0.6:1']}]},
      {n:'Zootechnika', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']}]},
      {n:'Żywienie człowieka i ocena żywności', suma:'procent', rozne:true, url:'https://www.sggw.edu.pl/wp-content/uploads/2026/08/Uchwala_Nr_96a_rek_2027_28_zal_1a.pdf', sk:[{w:100,t:'W',p:['bio:0.6:1','chem:0.6:1','mat:0.6:1']}]}
    ]},
  { id:'uep', nazwa:'Uniwersytet Ekonomiczny w Poznaniu', skrot:'UEP',
    zrodlo:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', zrodloNazwa:'zał. 1 do uchwały 40 (PDF)',
    zrodlo2:'https://ue.poznan.pl/pobierz/fl9BUF9RWVVXWHwJFgMIDgcBAwg',
    akt:'Uchwała nr 40 (2025/2026) Senatu UEP z 19.06.2026 (rekrutacja 2027/2028), zał. 1 (przedmioty) i zał. 2 (punkty)', skala:'0–300 pkt (3 przedmioty po 100)', max:300,
    uwaga:'Punkty z przedmiotu: rozszerzony (wynik% + 100)/2, podstawowy (wynik% + 40)/2 — liczy się korzystniejszy. Przedmioty: jeden do wyboru z listy kierunku + język obcy + matematyka. Zamiast przedmiotu nr 1 można zgłosić egzamin zawodowy — kalkulator go nie liczy.',
    kierunki:[
      {n:'Ekonomia', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Finanse, audyt, inwestycje', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Gospodarka turystyczna', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Informatyka i analityka danych', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Logistyka', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Międzynarodowe stosunki gospodarcze', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Rachunkowość i finanse biznesu', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Ekonomia dobrostanu społecznego', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a','wos:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Kierunek prawno-ekonomiczny (z UAM)', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['biz:40:100:a','fiz:40:100:a','geo:40:100:a','his:40:100:a','inf:40:100:a','wos:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Jakość i rozwój produktu', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['bio:40:100:a','biz:40:100:a','chem:40:100:a','fiz:40:100:a','geo:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:true, url:'https://ue.poznan.pl/pobierz/fl9BUF9eVV9cXX0JFgMIDgcBAwg', sk:[{w:1,t:'W',p:['bio:40:100:a','biz:40:100:a','chem:40:100:a','fiz:40:100:a','geo:40:100:a','inf:40:100:a']},{w:1,t:'W',p:['ang:40:100:a','obcy2:40:100:a']},{w:1,t:'W',p:['mat:40:100:a']}]}
    ]},
  { id:'uek', nazwa:'Uniwersytet Ekonomiczny w Krakowie', skrot:'UEK',
    zrodlo:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', zrodloNazwa:'uchwała T.0022.71.2026 (PDF)',
    akt:'Uchwała Senatu UEK nr T.0022.71.2026 z 25.06.2026 (rekrutacja 2027/2028), § 2–3', skala:'0–200 pkt (2 przedmioty po 100)', max:200,
    uwaga:'Dwa przedmioty: pierwszy wskazany dla kierunku + jeden do wyboru. Poziom podstawowy × 0,6, rozszerzony × 1 (liczy się korzystniejszy). Absolwent technikum może zamiast przedmiotu do wyboru podać wynik egzaminu zawodowego — kalkulator go nie liczy. Kierunki anglojęzyczne pominięte.',
    kierunki:[
      {n:'Administracja', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Analityka gospodarcza', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','chem:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','wos:0.6:1']}]},
      {n:'Data science w naukach społecznych', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','chem:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','wos:0.6:1']}]},
      {n:'Doradztwo inwestycyjno-gospodarcze', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','wos:0.6:1']}]},
      {n:'Ekonomia', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Europeistyka', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Finanse i rachunkowość', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Global Business Services', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1']}]},
      {n:'Gospodarka i administracja publiczna', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Gospodarka przestrzenna', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','pol:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Informatyka stosowana', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','fiz:0.6:1','inf:0.6:1','ang:0.6:1']}]},
      {n:'Innowacyjność produktu', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','bio:0.6:1','geo:0.6:1','inf:0.6:1','pol:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Innowacje w biznesie', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Inżynieria jakości produktu', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','bio:0.6:1','chem:0.6:1','fiz:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Logistyka międzynarodowa', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','fiz:0.6:1','geo:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','wos:0.6:1']}]},
      {n:'Marketing i komunikacja rynkowa', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Międzynarodowe stosunki gospodarcze', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Nauki społeczne stosowane', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','filoz:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','pol:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Prawo', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['pol:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','his:0.6:1','ang:0.6:1','obcy2:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Przedsiębiorczość i innowacje w gospodarce', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Rachunkowość i controlling', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','ang:0.6:1','obcy2:0.6:1','wos:0.6:1']}]},
      {n:'Stosunki międzynarodowe', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','filoz:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','pol:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Strategiczne doradztwo organizacyjne', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Strategie rozwoju biznesu', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','fiz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','pol:0.6:1','wos:0.6:1']}]},
      {n:'Transport i spedycja', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','chem:0.6:1','fiz:0.6:1','geo:0.6:1','ang:0.6:1','obcy2:0.6:1','wos:0.6:1']}]},
      {n:'Turystyka i rekreacja', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['mat:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','chem:0.6:1','fiz:0.6:1','geo:0.6:1','inf:0.6:1','ang:0.6:1','obcy2:0.6:1','wos:0.6:1']}]},
      {n:'Zarządzanie projektami', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]},
      {n:'Zarządzanie zasobami ludzkimi', suma:'suma', rozne:true, url:'https://bip.uek.krakow.pl/attachments/8752/download/T.0022.71.2026', sk:[{w:1,t:'W',p:['ang:0.6:1','obcy2:0.6:1']},{w:1,t:'W',p:['biz:0.6:1','geo:0.6:1','his:0.6:1','inf:0.6:1','mat:0.6:1','wos:0.6:1']}]}
    ]},
  { id:'uew', nazwa:'Uniwersytet Ekonomiczny we Wrocławiu', skrot:'UEW',
    zrodlo:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', zrodloNazwa:'uchwała R.0000.26.2026 (PDF)',
    akt:'Uchwała Senatu UEW nr R.0000.26.2026 z 25.06.2026 (rekrutacja 2027/2028), § 4', skala:'0–300 pkt (3 przedmioty)', max:300,
    uwaga:'Na wszystkich kierunkach te same przedmioty: język obcy + matematyka + jeden do wyboru (polski, geografia, historia, WOS, fizyka, chemia, biologia, informatyka, filozofia, biznes i zarządzanie). 1% na poziomie podstawowym = 0,5 pkt, na rozszerzonym = 1 pkt (wyższy wynik). Listę kierunków stacjonarnych I stopnia wzięto z otouczelnie.pl, bo strona rekrutacji UEW blokuje automatyczne pobieranie; kierunki anglojęzyczne pominięte.',
    kierunki:[
      {n:'Analityka gospodarcza', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'E-biznes', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Ekobiznes', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Ekonomia', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Finanse i rachunkowość', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Informatyka w zarządzaniu produkcją', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Komunikacja społeczna', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Logistyka', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Nieruchomości i gospodarka przestrzenna', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Rachunkowość i podatki', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Zarządzanie i inżynieria produkcji', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Zarządzanie projektami', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Ekonomia biznesu i finanse (Filia w Jeleniej Górze)', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Logistyka i marketing (Filia w Jeleniej Górze)', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]},
      {n:'Zarządzanie w nowoczesnej gospodarce (Filia w Jeleniej Górze)', suma:'suma', rozne:true, url:'https://bip.ue.wroc.pl/download/attachment/4202/uchwala-senatu-r0000262026.pdf', sk:[{w:1,t:'W',p:['ang:0.5:1','obcy2:0.5:1']},{w:1,t:'W',p:['mat:0.5:1']},{w:1,t:'W',p:['pol:0.5:1','geo:0.5:1','his:0.5:1','wos:0.5:1','fiz:0.5:1','chem:0.5:1','bio:0.5:1','inf:0.5:1','filoz:0.5:1','biz:0.5:1']}]}
    ]},
  { id:'uekat', nazwa:'Uniwersytet Ekonomiczny w Katowicach', skrot:'UE Katowice',
    zrodlo:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', zrodloNazwa:'zał. 1 do uchwały 73/2025/2026 (PDF)',
    zrodlo2:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.__Uchwa%C5%82a_Nr_73-2025-2026.pdf',
    akt:'Uchwała nr 73/2025/2026 Senatu UE w Katowicach z 25.06.2026 (rekrutacja 2027/2028) i zał. 1', skala:'0–200 pkt (2 przedmioty)', max:200,
    uwaga:'Wynik = język obcy + przedmiot do wyboru. Poziom podstawowy × 0,7, rozszerzony × 1 (liczy się korzystniejszy). Zamiast drugiego przedmiotu absolwent technikum może podać wynik egzaminu zawodowego — kalkulator go nie liczy. Kierunki anglojęzyczne pominięte.',
    kierunki:[
      {n:'Analityk finansowy 2.0', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Analityka gospodarcza', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Ekonomia', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Finanse menedżerskie', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Finanse i rachunkowość', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Gospodarka cyfrowa', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Gospodarka miejska i nieruchomości', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Gospodarka przestrzenna i geoinformatyka', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Informatyka i ekonometria', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Logistyka', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Logistyka w biznesie', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Międzynarodowe stosunki gospodarcze', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Prawo w zarządzaniu', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Przedsiębiorczość i finanse', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Rachunkowość i controlling', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Rachunkowość i podatki', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Sztuczna inteligencja i data science', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Zarządzanie', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Zarządzanie publiczne', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Zarządzanie w turystyce', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Finanse i rachunkowość (Filia w Rybniku)', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Dziennikarstwo i komunikacja społeczna', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1','obcy2:0.7:1']},{w:1,t:'W',p:['pol:0.7:1','mat:0.7:1','geo:0.7:1','his:0.7:1','inf:0.7:1','fiz:0.7:1','wos:0.7:1']}]},
      {n:'Informatyka', suma:'suma', rozne:true, url:'https://www.ue.katowice.pl/fileadmin/user_upload/akademia/kandydaci/zasady-rekrutacji/2027_2028/9.1._Uchwa%C5%82a_Nr_73-2025-2026-_Za%C5%82%C4%85cznik_Nr_1_do_uchwa%C5%82y.pdf', sk:[{w:1,t:'W',p:['ang:0.7:1']},{w:1,t:'W',p:['mat:0.7:1','chem:0.7:1','inf:0.7:1','fiz:0.7:1']}]}
    ]},
  ],
  wkrotce: ['Gdański Uniwersytet Medyczny']
};
