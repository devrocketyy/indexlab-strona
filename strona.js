// IndexLab — strona główna. Interaktywne pokazy (fiszki, quiz, podcast, ocena AI), cennik i e-book.
// Ceny tylko do wyświetlenia — kwoty pobiera Stripe w aplikacji (js/config.js → PREMIUM.cennik).
{
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (n) => n.toLocaleString('pl-PL');
const ruch = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const APP = 'https://app.indexlab.pl/';
const GW = '<svg class="gwiazda" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2Q55 45 98 50Q55 55 50 98Q45 55 2 50Q45 45 50 2Z" fill="currentColor"/></svg>';

const S = {
  bio: { n: 'Biologia', c: '--bio', f: 4375, a: 1435, z: 804, k: 16,
    cards: [['Czym jest kodon?', 'Trójka nukleotydów w mRNA, która koduje jeden aminokwas albo sygnał końca translacji.'], ['Gdzie zachodzi cykl Krebsa?', 'W macierzy mitochondrium.'], ['Co to jest allel recesywny?', 'Allel, który ujawnia się w fenotypie tylko u homozygoty recesywnej.']],
    dz: ['Biochemia', 'Komórka', 'Metabolizm', 'Podziały komórkowe i genom', 'Genetyka molekularna', 'Genetyka klasyczna i zmienność', 'Biotechnologia', 'Mikroorganizmy', 'Rośliny', 'Zwierzęta i systematyka', 'Fizjologia człowieka i zwierząt', 'Ewolucja, ekologia i ochrona przyrody'] },
  che: { n: 'Chemia', c: '--che', f: 4177, a: 1409, z: 1159, k: 19,
    cards: [['Na czym polega reguła Markownikowa?', 'Przy addycji HX do alkenu wodór przyłącza się do atomu węgla, który ma więcej atomów wodoru.'], ['Jak działa katalizator?', 'Obniża energię aktywacji i przyspiesza reakcję, a sam się w niej nie zużywa.'], ['Jakie pH ma roztwór o [H⁺] = 10⁻³ mol/dm³?', 'pH = 3.']],
    dz: ['Budowa atomu i układ okresowy', 'Wiązania i oddziaływania', 'Mol i stechiometria', 'Energetyka, kinetyka i równowaga', 'Roztwory', 'Reakcje w roztworach wodnych', 'Związki nieorganiczne', 'Redoks i elektrochemia', 'Węglowodory', 'Tlenowe pochodne węglowodorów', 'Związki azotu, białka i cukry', 'Chemia wokół nas'] },
  his: { n: 'Historia', c: '--his', f: 4154, a: 1304, z: 984, k: 17,
    cards: [['W którym roku zawarto unię lubelską?', 'W 1569 r. Korona i Litwa utworzyły Rzeczpospolitą Obojga Narodów.'], ['Czym były artykuły henrykowskie?', 'Zasadami ustroju, które od 1573 r. zaprzysięgał każdy król elekcyjny.'], ['Kiedy wybuchło powstanie styczniowe?', '22 stycznia 1863 r.']],
    dz: ['Starożytność', 'Średniowiecze', 'Nowożytność (XVI–XVII w.)', 'Wiek XVIII i epoka napoleońska', 'Wiek XIX', 'I wojna światowa i dwudziestolecie', 'II wojna światowa', 'Świat po 1945 r.', 'Polska po 1945 r.'] },
  wos: { n: 'WOS', c: '--wos', f: 5937, a: 1496, z: 1092, k: 17,
    cards: [['Jak Sejm może odrzucić weto prezydenta?', 'Większością 3/5 głosów w obecności co najmniej połowy ustawowej liczby posłów.'], ['Ilu sędziów liczy Trybunał Konstytucyjny?', '15, wybieranych przez Sejm na 9 lat.'], ['Kim jest ombudsman?', 'Rzecznikiem praw obywatelskich, który stoi na straży wolności i praw człowieka.']],
    dz: ['Człowiek i społeczeństwo', 'Społeczeństwo obywatelskie', 'Państwo i ideologie', 'Ustrój RP', 'Systemy polityczne państw', 'Prawo w RP', 'Prawa człowieka i ich ochrona', 'Stosunki międzynarodowe', 'Integracja europejska'] },
  geo: { n: 'Geografia', c: '--geo', f: 5095, a: 1558, z: 989, k: 18,
    cards: [['Czym jest monsun?', 'Wiatrem sezonowym: latem wieje z oceanu na ląd, zimą z lądu na ocean.'], ['Co oznacza skala 1:50 000?', '1 cm na mapie to 500 m w terenie.'], ['Co to jest inwersja temperatury?', 'Wzrost temperatury powietrza wraz z wysokością, odwrotnie niż zwykle.']],
    dz: ['Mapa i metody badań', 'Ziemia we Wszechświecie', 'Atmosfera i klimat', 'Hydrosfera', 'Litosfera i rzeźba', 'Pedosfera i biosfera', 'Środowisko Polski', 'Ludność i urbanizacja', 'Rolnictwo', 'Przemysł, energia i usługi', 'Świat współczesny', 'Gospodarka Polski', 'Człowiek a środowisko'] },
};
const KEYS = Object.keys(S);
const chip = (k, on, attr) => `<button class="chip" style="--c:var(${S[k].c})" aria-pressed="${on}" data-${attr}="${k}"><i></i>${S[k].n}</button>`;
const setAcc = (k) => document.documentElement.style.setProperty('--acc', `var(${S[k].c})`);

// ---------- nawigacja i menu ----------
const nav = $('#nav');
addEventListener('scroll', () => nav.classList.toggle('sc', scrollY > 8), { passive: true });
const mob = $('#mob');
const menu = (on) => { mob.classList.toggle('on', on); $('#menu').setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; };
$('#menu').onclick = () => menu(true);
$('#zamknij').onclick = () => menu(false);
mob.addEventListener('click', (e) => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });
const rok = $('#rok'); if (rok) rok.textContent = new Date().getFullYear();

// ---------- odliczanie do matury ----------
const MATURA = new Date('2027-05-04T09:00:00+02:00');
const odlicz = () => {
  const ms = MATURA - new Date();
  if (ms <= 0) return;
  const d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5);
  $('#cd').textContent = `${d} dni ${h} h`;
  const dk = $('#dni-koniec'); if (dk) dk.textContent = d;
};
odlicz(); setInterval(odlicz, 6e4);

// ---------- telefon: mini-sesja fiszek ----------
let cur = 'bio', i = 0, znane = 0;
const ring = (n) => {
  $('#rg').style.strokeDashoffset = 119.4 * (1 - n / 3);
  $('#rt').textContent = `${n}/3`;
  [...$('#pg').children].forEach((s, j) => s.classList.toggle('on', j < n));
};
const karta = () => {
  const s = S[cur];
  ring(i);
  $('#ps').textContent = `${s.n} · sesja dnia`;
  if (i >= 3) {
    $('#stage').innerHTML = `<div class="done"><b>${znane}/3</b><span style="font-weight:600">Sesja gotowa</span><span class="fh" style="max-width:22ch">Fiszki, których nie pamiętasz, wrócą jutro. Zapamiętane za kilka dni.</span><button class="btn" id="znowu" style="margin-top:6px;min-height:44px">Jeszcze raz</button></div>`;
    $('#znowu').onclick = () => { i = 0; znane = 0; karta(); };
    return;
  }
  const [q, a] = s.cards[i];
  $('#stage').innerHTML = `<button class="fc" id="fc" aria-label="Odwróć fiszkę"><span class="fci"><span class="fs"><span class="tg">${esc(s.n)}</span><span class="fq">${esc(q)}</span><span class="fh">Dotknij, by zobaczyć odpowiedź</span></span><span class="fs b"><span class="tg">Odpowiedź</span><span class="fa">${esc(a)}</span><span class="fh">Jak dobrze to pamiętasz?</span></span></span></button>
  <div class="gr" id="gr" aria-disabled="true"><button data-g="0">Nie pamiętam</button><button data-g="1">Trudne</button><button data-g="2">Pamiętam</button></div>`;
  let odwr = false;
  $('#fc').onclick = () => { odwr = !odwr; $('#fc').classList.toggle('on', odwr); $('#gr').setAttribute('aria-disabled', !odwr); };
  $('#gr').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.g !== '0') znane++; i++; karta(); };
};
const rysujWybor = () => { $('#pick').innerHTML = KEYS.map((k) => chip(k, k === cur, 'k')).join(''); };
$('#pick').onclick = (e) => {
  const b = e.target.closest('[data-k]'); if (!b) return;
  cur = b.dataset.k; i = 0; znane = 0; setAcc(cur); rysujWybor(); karta(); pokazPrzedmiot(cur);
};

// ---------- pasek przewijany ----------
const HASLA = ['Fiszki z powtórkami', 'Ocena AI według klucza', 'Podcast z pytaniami', 'Arkusze CKE z omówieniem', 'Plan nauki do dnia matury', 'Prognoza wyniku', 'Działa offline'];
const pas = HASLA.map((h) => `<span>${h}${GW}</span>`).join('');
$('#marq').innerHTML = pas + pas;

// ---------- liczniki (bębenki jak w liczniku) ----------
const beben = (el) => {
  const txt = nf(+el.dataset.n);
  el.setAttribute('aria-label', txt);
  el.innerHTML = [...txt].map((c, i) => /\d/.test(c)
    ? `<i class="bb" aria-hidden="true"><i class="bbs" style="--c:${c};--i:${i}">${'01234567890123456789'.split('').map((d) => `<i>${d}</i>`).join('')}</i></i>`
    : '<i class="bsep" aria-hidden="true"></i>').join('');
};
document.querySelectorAll('#nums b').forEach((b) => { b.textContent = nf(+b.dataset.n); });
if (ruch && 'IntersectionObserver' in window) {
  document.querySelectorAll('#nums b').forEach(beben);
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('kreci'); io.unobserve(e.target); } }), { threshold: 0.5 });
  document.querySelectorAll('#nums b').forEach((b) => io.observe(b));
}

// ---------- quiz ABCD ----------
const Q = [
  { p: 'WOS', q: 'Kto zarządza wybory do Sejmu?', o: ['Marszałek Sejmu', 'Prezydent RP', 'Państwowa Komisja Wyborcza', 'Prezes Rady Ministrów'], r: 1, e: 'Wybory do Sejmu zarządza prezydent. PKW je przeprowadza, ale ich nie zarządza. To częsta pułapka.' },
  { p: 'Biologia', q: 'W którym organellum zachodzi fotosynteza?', o: ['W mitochondrium', 'W chloroplaście', 'W rybosomie', 'W wakuoli'], r: 1, e: 'W chloroplastach: faza zależna od światła w tylakoidach, cykl Calvina w stromie.' },
  { p: 'Chemia', q: 'Jakie pH ma roztwór, w którym [OH⁻] = 10⁻⁴ mol/dm³ (25°C)?', o: ['4', '7', '10', '14'], r: 2, e: 'pOH = 4, więc pH = 14 − 4 = 10. Roztwór jest zasadowy.' },
];
let qi = 0, wynik = [];
const quiz = () => {
  const dots = Q.map((_, j) => `<span class="${wynik[j] === true ? 'ok' : wynik[j] === false ? 'bad' : j === qi ? 'cur' : ''}"></span>`).join('');
  const el = $('#quiz');
  if (qi >= Q.length) {
    const ok = wynik.filter(Boolean).length;
    el.innerHTML = `<div class="qh"><span>Wynik</span><span class="dots">${dots}</span></div><p class="qq">${ok}/3 poprawnie. ${ok === 3 ? 'Świetnie.' : 'W aplikacji pytania, które Ci nie wyszły, wrócą w powtórce.'}</p><p>W aplikacji takich pytań jest ponad 7000, każde z wyjaśnieniem.</p><div class="qf"><button class="btn" id="qr">Spróbuj jeszcze raz</button><a class="btn pri" href="${APP}">Ćwicz dalej za darmo <span class="str">→</span></a></div>`;
    $('#qr').onclick = () => { qi = 0; wynik = []; quiz(); };
    return;
  }
  const q = Q[qi];
  el.innerHTML = `<div class="qh"><span class="k">Sprawdź się · pytanie ${qi + 1} z ${Q.length} · ${q.p}</span><span class="dots">${dots}</span></div><p class="qq">${esc(q.q)}</p><div class="opts" id="opts">${q.o.map((o, j) => `<button class="opt" data-j="${j}"><kbd>${'ABCD'[j]}</kbd>${esc(o)}</button>`).join('')}</div><div id="qx" style="display:contents"><div class="qf"><span class="small" style="margin:0">W aplikacji ponad 7000 takich pytań, każde z wyjaśnieniem</span></div></div>`;
  $('#opts').onclick = (e) => {
    const b = e.target.closest('.opt'); if (!b) return;
    const j = +b.dataset.j, dobrze = j === q.r;
    wynik[qi] = dobrze;
    $('#opts').classList.add('lock');
    b.classList.add(dobrze ? 'ok' : 'bad');
    $('#opts').children[q.r].classList.add('ok');
    $('#qx').innerHTML = `<div class="ex"><b>${dobrze ? 'Dobrze.' : 'Nie tym razem.'}</b> ${esc(q.e)}</div><div class="qf"><span class="small" style="margin:0">Wyjaśnienie jak w aplikacji</span><button class="btn pri" id="qn">${qi < Q.length - 1 ? 'Następne pytanie' : 'Zobacz wynik'}</button></div>`;
    $('#qn').onclick = () => { qi++; quiz(); };
  };
};
quiz();

// ---------- podcast z pytaniem (fragment prawdziwego odcinka) ----------
// Pytanie pada w 33,4 s fragmentu; odpowiedź lektora od 47,2 s (podcast/mp3/biologia-01-czasowniki.json, przesunięte o 173 s).
const POD = { pytanie: 33.4, odp: 47.2, q: '„Wykaż związek budowy erytrocytu z jego funkcją”. Która odpowiedź dostanie punkt?',
  o: ['Erytrocyt nie ma jądra, dzięki czemu mieści więcej hemoglobiny i przenosi więcej tlenu', 'Erytrocyt nie ma jądra', 'Erytrocyt przenosi tlen'], r: 0 };
const au = $('#audio'), wave = $('#wave'), N = 44;
let s0 = 7; const los = () => (s0 = (s0 * 16807) % 2147483647) / 2147483647;
wave.innerHTML = Array.from({ length: N }, () => `<i style="height:${20 + los() * 80}%"></i>`).join('');
const IKP = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
const IKS = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
let zapytano = false;
const mm = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
$('#play').onclick = () => { if (au.paused) { if (au.ended) { au.currentTime = 0; zapytano = false; $('#pq').hidden = true; } au.play().catch(() => {}); } else au.pause(); };
au.addEventListener('play', () => { $('#play').innerHTML = IKS; $('#play').setAttribute('aria-label', 'Pauza'); });
au.addEventListener('pause', () => { $('#play').innerHTML = IKP; $('#play').setAttribute('aria-label', 'Odtwórz fragment odcinka'); });
au.addEventListener('timeupdate', () => {
  const p = au.currentTime / (au.duration || 56.5);
  [...wave.children].forEach((b, j) => b.classList.toggle('on', j / N < p));
  $('#tm').textContent = `${mm(au.currentTime)} / ${mm(au.duration || 56.5)}`;
  if (!zapytano && au.currentTime >= POD.pytanie) {
    zapytano = true; au.pause();
    const pq = $('#pq'); pq.hidden = false;
    pq.innerHTML = `<b>Twoja kolej: ${esc(POD.q)}</b>${POD.o.map((o, j) => `<button data-j="${j}">${'ABC'[j]}. ${esc(o)}</button>`).join('')}`;
    pq.onclick = (e) => {
      const b = e.target.closest('button'); if (!b || pq.dataset.done) return;
      pq.dataset.done = 1;
      b.classList.add(+b.dataset.j === POD.r ? 'ok' : 'bad');
      pq.children[POD.r + 1].classList.add('ok');
      au.currentTime = POD.odp; au.play().catch(() => {});
    };
  }
});

// ---------- krzywa zapominania z powtórkami ----------
const srs = $('#srs');
const rysujSrs = () => {
  const W = srs.clientWidth, H = srs.clientHeight, pad = 6;
  const pow = [0, 0.16, 0.4, 0.78]; // momenty powtórek (ułamek szerokości)
  let d = '', dz = '';
  pow.forEach((x0, j) => {
    const x1 = pow[j + 1] ?? 1, k = 9 / (j + 1);
    for (let t = 0; t <= 24; t++) {
      const x = x0 + ((x1 - x0) * t) / 24, y = Math.exp(-k * (x - x0) / (1 + j * 1.6));
      const px = pad + x * (W - 2 * pad), py = pad + (1 - y) * (H - 34);
      d += `${t === 0 && j === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
      if (t === 0 && j > 0) dz += `<circle cx="${px.toFixed(1)}" cy="${(pad).toFixed(1)}" r="5" fill="var(--ink)"/>`;
    }
  });
  srs.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-label="Wykres: pamięć spada, a każda powtórka ją odnawia i spowalnia zapominanie"><path d="${d}" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>${dz}<text x="${pad}" y="${H - 6}" font-size="13" fill="var(--mut)">dzień 1</text><text x="${W - pad}" y="${H - 6}" font-size="13" fill="var(--mut)" text-anchor="end">matura</text></svg>`;
};
if ('ResizeObserver' in window) new ResizeObserver(rysujSrs).observe(srs); else rysujSrs();

// ---------- prognoza wyniku ----------
const PR = [38, 41, 47, 50, 55, 58, 63, 66, 70, 72];
$('#gauge').innerHTML = PR.map((v) => `<i style="height:${v}%"></i>`).join('');
$('#prc').innerHTML = `${PR.at(-1)}% <small>+${PR.at(-1) - PR[0]} pkt % w 10 tygodni, przykład</small>`;

// ---------- ocena AI (pokaz na regułach) ----------
const KLUCZ = [
  { t: 'Białko enzymu ulega denaturacji pod wpływem wysokiej temperatury.', re: /denatur/i },
  { t: 'Zmienia się struktura przestrzenna centrum aktywnego, więc substrat nie może się do niego przyłączyć.', re: /(centrum aktywn|miejsc[ae] aktywn|struktur|kształt|konformac)/i },
];
$('#wzor').onclick = () => { $('#odp').value = 'W 70°C białko enzymu ulega denaturacji. Zmienia się struktura przestrzenna centrum aktywnego, więc substrat nie pasuje i enzym nie katalizuje reakcji.'; };
$('#ocen').onclick = () => {
  const t = $('#odp').value.trim();
  if (t.split(/\s+/).length < 4) { $('#wynik').innerHTML = '<div class="ex" style="margin-top:16px">Napisz co najmniej kilka słów, żeby było co ocenić.</div>'; return; }
  $('#wynik').innerHTML = '<div class="res"><div class="thinking"><span></span><span></span><span></span></div></div>';
  setTimeout(() => {
    const traf = KLUCZ.map((k) => k.re.test(t)), p = traf.filter(Boolean).length;
    $('#wynik').innerHTML = `<div class="res"><div class="rh"><span>Ocena według klucza</span><span class="pts">${p}/2</span></div>${KLUCZ.map((k, j) => `<div class="crit"><span class="c" style="background:var(${traf[j] ? '--ok' : '--bad'})">${traf[j] ? '✓' : '–'}</span><span>${traf[j] ? '' : '<b>Zabrakło: </b>'}${esc(k.t)}</span></div>`).join('')}${p < 2 ? '<div class="crit" style="background:var(--paper)"><span class="c" style="background:var(--flame)">!</span><span>Wskazówka: samo słowo „denaturacja” to za mało. Napisz, co dzieje się z centrum aktywnym.</span></div>' : ''}</div>`;
  }, 900);
};

// ---------- przedmioty ----------
const pokazPrzedmiot = (k) => {
  const s = S[k];
  $('#tabs').innerHTML = KEYS.map((x) => chip(x, x === k, 's')).join('');
  const st = s.nowy
    ? `<div><b>Nowość</b><span>przedmiot rośnie co tydzień</span></div><div><b>${s.dz.length}</b><span>działów</span></div><div><b>54</b><span>odcinki podcastu w planie</span></div><div><b>2027</b><span>wymagania egzaminacyjne</span></div>`
    : `<div><b>${nf(s.f)}</b><span>fiszek</span></div><div><b>${nf(s.a)}</b><span>pytań ABCD</span></div><div><b>${nf(s.z)}</b><span>zadań autorskich</span></div><div><b>${s.k}</b><span>arkuszy CKE z omówieniem</span></div>`;
  $('#sp').innerHTML = `<div class="stat" style="--c:var(${s.c})">${st}</div><div class="dz"><h3>Działy · ${esc(s.n)}</h3>${s.dz.map((d) => `<span>${esc(d)}</span>`).join('')}</div>`;
};
$('#tabs').onclick = (e) => { const b = e.target.closest('[data-s]'); if (b) pokazPrzedmiot(b.dataset.s); };

// ---------- sesja dnia ----------
const KROKI = [['--wos', 'codziennie', 'Powtórka fiszek', 'Algorytm podsuwa te, które właśnie zaczynasz zapominać.'], ['--bio', 'krok po kroku', 'Lekcja', 'Kolejny temat z Twojego planu, w dobrej kolejności.'], ['--his', 'z kluczem', 'Zadanie maturalne', 'Rozwiązujesz i porównujesz z kluczem odpowiedzi.'], ['--che', 'kiedy chcesz', 'Ocena AI', 'Przy zadaniach otwartych: punkty, braki i wskazówka.'], ['--flame', 'na bieżąco', 'Prognoza wyniku', 'Widzisz, jak Twój przewidywany wynik rośnie z każdym dniem.']];
$('#steps').innerHTML = KROKI.map(([c, m, t, d]) => `<div class="st" style="--c:var(${c})"><em>${m}</em><b>${t}</b><p>${d}</p><span class="ln"></span></div>`).join('');

// ---------- cennik ----------
const CENY = { mat: { 1: 179, 2: 289, 3: 369 }, mies: { 1: 35, 2: 55, 3: 70 } };
const AI = { 1: [12, 1], 2: [18, 2], 3: [20, 3] };
let okres = 'mat', wyb = new Set(['bio']);
const cennik = () => {
  $('#cp').innerHTML = KEYS.map((k) => chip(k, wyb.has(k), 'p')).join('');
  $('#o-mat').setAttribute('aria-pressed', okres === 'mat');
  $('#o-mies').setAttribute('aria-pressed', okres === 'mies');
  const n = wyb.size, t = Math.min(n, 3);
  $('#hint').innerHTML = n >= 3 && n < 5
    ? '<div class="hintb"><span>Od 3 przedmiotów płacisz jak za wszystkie.</span><button id="all">Dodaj pozostałe za 0 zł</button></div>'
    : n === 2 ? `<div class="hintb"><span>Trzeci przedmiot to tylko ${CENY[okres][3] - CENY[okres][2]} zł więcej, a odblokowuje wszystkie.</span></div>` : '';
  const all = $('#all'); if (all) all.onclick = () => { wyb = new Set(KEYS); cennik(); };
  if (!n) { $('#sum').innerHTML = `${GW.replace('gwiazda', 'gw')}<p class="nm" style="font-size:24px">Zaznacz przynajmniej jeden przedmiot</p>`; return; }
  const cena = CENY[okres][t];
  const mies = Math.max(1, Math.round((new Date('2027-05-31') - new Date()) / (30.4 * 864e5)));
  const nazwy = t === 3 ? 'Wszystkie przedmioty' : [...wyb].map((k) => S[k].n).join(' + ');
  $('#sum').innerHTML = `${GW.replace('gwiazda', 'gw')}<span class="nm">${esc(nazwy)}</span><div class="big">${cena} zł <small>${okres === 'mat' ? 'jednorazowo' : '/ miesiąc'}</small></div>
    <span class="per">${okres === 'mat' ? `Dostęp do 31 maja 2027 r., czyli około ${Math.round(cena / mies)} zł za miesiąc nauki. Bez odnawiania.` : 'Odnawia się co miesiąc. Anulujesz jednym kliknięciem.'}</span>
    <ul><li>${AI[t][0]} ocen AI tygodniowo</li><li>${AI[t][1]} ${AI[t][1] === 1 ? 'próbna matura' : 'próbne matury'} AI w miesiącu</li><li>Cały materiał ${t === 3 ? 'wszystkich przedmiotów' : n === 1 ? 'przedmiotu' : 'wybranych przedmiotów'}</li></ul>
    <a class="btn" href="${APP}#/plany">Kup dostęp <span class="str">→</span></a>`;
};
$('#cp').onclick = (e) => { const b = e.target.closest('[data-p]'); if (!b) return; const k = b.dataset.p; wyb.has(k) ? wyb.delete(k) : wyb.add(k); cennik(); };
$('#o-mat').onclick = () => { okres = 'mat'; cennik(); };
$('#o-mies').onclick = () => { okres = 'mies'; cennik(); };

// ---------- darmowe e-booki: dane (gotowy: true → można pobrać; plik ustawia funkcja „ebook”) ----------
const EB_OLIMPIADY = [
  ['Biznes', ['Olimpiada Statystyczna', 'Olimpiada Przedsiębiorczości', 'Olimpiada Wiedzy o Finansach „Finansomania”', 'Olimpiada „Warto wiedzieć więcej o ubezpieczeniach społecznych”', 'Ogólnopolska Olimpiada Logistyczna']],
  ['Humanistyczne', ['Olimpiada Wiedzy o Mediach', 'Olimpiada Wiedzy o Bezpieczeństwie i Obronności', 'Ogólnopolska Olimpiada Wiedzy o Państwie i Prawie', 'Olimpiada Znajomości Afryki', 'Olimpiada Wiedzy o Prawach Człowieka']],
  ['Ścisłe', ['Olimpiada Wiedzy Technicznej (elektroenergetyka)', 'Olimpiada Sztucznej Inteligencji', 'Olimpiada Innowacji Technicznych w Elektronice i Mechatronice', 'Olimpiada „Elektromechatron”', 'Ogólnopolska Olimpiada Wiedzy Elektrycznej i Elektronicznej']],
  ['Medycyna i przyroda', ['Olimpiada Wiedzy Ekologicznej', 'Olimpiada Wiedzy o Żywieniu', 'Konkurs Chemiczny Politechniki Warszawskiej', 'Konkurs Wiedzy Neurobiologicznej Brain Bee', 'Olimpiada Ochrony Środowiska i Chemii Zrównoważonego Rozwoju']],
];
const NASZE = { 'Olimpiada Wiedzy o Prawach Człowieka': 'Kurs IndexLab', 'Olimpiada Znajomości Afryki': 'Kurs wkrótce' };
const EB_MOTYWY = [
  ['Los i cierpienie', ['Bunt', 'Miłość', 'Cierpienie', 'Śmierć', 'Wina i kara']],
  ['Wspólnota', ['Ojczyzna i patriotyzm', 'Rodzina', 'Samotność', 'Władza', 'Wojna']],
  ['Człowiek', ['Przemiana bohatera', 'Szaleństwo', 'Przemijanie', 'Człowiek wobec Boga', 'Wolność i zniewolenie']],
  ['Wartości', ['Praca', 'Dom', 'Natura', 'Poświęcenie', 'Wybory moralne']],
];
const EBOOKI = [
  { id: 'olimpiady', tytul: '20 najlepszych olimpiad 2026/2027', opis: 'Uprawnienia na 31 uczelniach, kalendarz etapów i ocena trudności każdej olimpiady.', okladka: 'img/ebook-okladka.webp', gotowy: true,
    kicker: 'Darmowy e-book · edycja 2026/2027', h2: '20 najlepszych olimpiad, które otwierają drzwi na studia',
    sub: 'Przewodnik po olimpiadach interdyscyplinarnych i tematycznych: uprawnienia na 31 uczelniach, typowy kalendarz etapów, ocena trudności i linki do oficjalnych stron.',
    fakty: [['20', 'olimpiad i konkursów'], ['31', 'uczelni przeanalizowanych'], ['4', 'grupy tematyczne'], ['1<i>–</i>5', 'ocena dostępności']],
    grupy: EB_OLIMPIADY, nota: 'PDF · stan danych: grudzień 2026' },
  { id: 'motywy', tytul: 'Motywy literackie w pigułce', opis: '20 motywów ze scenami z lektur, kontekstami i tezami. Zgodnie z zasadami CKE.', okladka: 'img/ebook-motywy-okladka.webp', gotowy: true, nowy: true,
    kicker: 'Darmowy e-book · matura z polskiego', h2: 'Motywy literackie w pigułce: argumenty na wypracowanie i ustny',
    sub: 'Dwadzieścia motywów z konkretnymi scenami z lektur obowiązkowych, kontekstami i przykładowymi tezami. Przy każdej lekturze status według informatora CKE, a na końcu plan nauki na cztery tygodnie.',
    fakty: [['20', 'motywów literackich'], ['33', 'lektury i utwory'], ['80', 'kontekstów'], ['55', 'stron PDF']],
    grupy: EB_MOTYWY, nota: 'PDF, 55 stron · zgodnie z informatorem CKE od 2024/2025' },
  { id: 'polski-jawne', tytul: 'Pytania jawne z polskiego', okl: 'Pytania jawne<br>Matura z polskiego', opis: 'Opracowania pytań jawnych do egzaminu ustnego: teza, argumenty, konteksty.', gotowy: false },
  { id: 'epoki', tytul: 'Epoki literackie w pigułce', okl: 'Epoki<br>literackie', opis: 'Od antyku po współczesność: daty, idee, twórcy i dzieła na jednej osi czasu.', gotowy: false },
];
let eb = EBOOKI[0], eg = 0;
const ebook = () => {
  $('#etabs').innerHTML = eb.grupy.map(([g], j) => `<button role="tab" aria-selected="${j === eg}" data-g="${j}">${g}</button>`).join('');
  $('#elist').innerHTML = eb.grupy[eg][1].map((o, j) => `<li><em>${String(eg * 5 + j + 1).padStart(2, '0')}</em><span>${esc(o)}</span>${NASZE[o] ? `<a class="my" href="#kursy">${NASZE[o]}</a>` : '<span></span>'}</li>`).join('');
};
const pokazEbook = (id) => {
  eb = EBOOKI.find((e) => e.id === id && e.gotowy) || EBOOKI[0]; eg = 0;
  const img = $('#e-okl'); img.src = eb.okladka; img.alt = `Okładka e-booka „${eb.tytul}”`;
  $('#e-kick').textContent = eb.kicker; $('#e-tyt').textContent = eb.h2; $('#e-sub').textContent = eb.sub;
  $('#e-fakty').innerHTML = eb.fakty.map(([b, t]) => `<div><b${b.includes('<i>') ? ' class="ocena"' : ''}>${b}</b><span>${t}</span></div>`).join('');
  $('#e-nota').textContent = eb.nota;
  if ($('#e-ebook')) $('#e-ebook').value = eb.id;
  document.querySelectorAll('.ek').forEach((k) => k.classList.toggle('wyb', k.dataset.id === eb.id));
  const kw = document.querySelector('.ek.wyb'), kr = $('#ekar'); if (kw && kr) kr.scrollTo({ left: kw.offsetLeft - kr.firstElementChild.offsetLeft, behavior: 'smooth' });
  ebook();
};
$('#etabs').onclick = (e) => { const b = e.target.closest('[data-g]'); if (b) { eg = +b.dataset.g; ebook(); } };
$('#etabs').onkeydown = (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = eb.grupy.length; eg = (eg + (e.key === 'ArrowRight' ? 1 : n - 1)) % n; ebook(); $('#etabs').children[eg].focus(); } };

// ---------- e-book na maila (funkcja Supabase „ebook”) ----------
const SUPABASE = 'https://fepprnkhuotbeyuqpqid.supabase.co';
const KLUCZ_PUBLICZNY = 'sb_publishable_zX2SXqBqfBmfkFMVOlrm_A_YTUTm-t-'; // publiczny z założenia (jak w js/config.js aplikacji)
const ef = $('#eform');
if (ef) ef.addEventListener('submit', async (e) => {
  e.preventDefault();
  const info = $('#e-info'), btn = $('#e-wyslij'), email = $('#e-mail').value.trim();
  info.className = 'einfo';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { info.textContent = 'Wpisz poprawny adres e-mail.'; info.classList.add('zle'); $('#e-mail').focus(); return; }
  btn.disabled = true; info.textContent = 'Wysyłamy…';
  try {
    const r = await fetch(`${SUPABASE}/functions/v1/ebook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', apikey: KLUCZ_PUBLICZNY },
      body: JSON.stringify({ email, ebook: $('#e-ebook')?.value || 'olimpiady', zgoda: $('#e-zgoda').checked, www: $('#e-www').value }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.ok) throw new Error(d.error || 'Nie udało się wysłać e-booka. Spróbuj za chwilę.');
    info.innerHTML = `Gotowe! Wysłaliśmy link do pobrania na <b>${esc(email)}</b>. Sprawdź skrzynkę, a jeśli nie widzisz maila w ciągu kilku minut, zajrzyj do spamu lub zakładki „Oferty”.`;
    info.classList.add('ok'); ef.querySelector('.erow').hidden = true;
  } catch (err) {
    info.textContent = err.message && !/fetch/i.test(err.message) ? err.message : 'Nie udało się połączyć. Sprawdź internet i spróbuj ponownie.';
    info.classList.add('zle');
  } finally { btn.disabled = false; }
});

// ---------- karuzela e-booków ----------
const GW_OKL = '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 2Q55 45 98 50Q55 55 50 98Q45 55 2 50Q45 45 50 2Z" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
const kar = $('#ekar'), ebWyb = $('#e-ebook');
if (kar) {
  kar.innerHTML = EBOOKI.map((e) => `<li class="ek${e.gotowy ? '' : ' wk-k'}" data-id="${e.id}">${e.nowy ? '<span class="nowe">Nowość</span>' : ''}<div class="okl">${e.okladka ? `<img src="${e.okladka}" width="707" height="1000" alt="Okładka e-booka „${esc(e.tytul)}”" loading="lazy">` : `${GW_OKL}<b>${e.okl}</b><i></i><small>INDEXLAB</small>`}</div><h4>${esc(e.tytul)}</h4><p>${esc(e.opis)}</p>${e.gotowy ? `<button type="button" class="btn" data-eb="${e.id}"><span class="t-wyb">Wybrany ✓</span><span class="t-pob">Pobierz za darmo <span class="str">→</span></span></button>` : '<span class="wk">Wkrótce</span>'}</li>`).join('');
  ebWyb.innerHTML = EBOOKI.filter((e) => e.gotowy).map((e) => `<option value="${e.id}">${esc(e.tytul)}</option>`).join('');
  kar.onclick = (ev) => { const b = ev.target.closest('[data-eb]'); if (!b) return; pokazEbook(b.dataset.eb); $('#eb-szcz').scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(() => $('#e-mail').focus({ preventScroll: true }), 700); };
  ebWyb.onchange = () => pokazEbook(ebWyb.value);
  const krok = () => kar.querySelector('.ek').offsetWidth + 16;
  $('#ekar-l').onclick = () => kar.scrollBy({ left: -krok(), behavior: 'smooth' });
  $('#ekar-p').onclick = () => kar.scrollBy({ left: krok(), behavior: 'smooth' });
  // powolne automatyczne przesuwanie: co 5 s o jedną kartę, stop przy najechaniu/dotyku/fokusie i przy „ogranicz ruch”
  let stop = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pauza = () => { stop = true; };
  ['pointerenter', 'touchstart', 'focusin'].forEach((t) => kar.addEventListener(t, pauza, { passive: true }));
  kar.addEventListener('pointerleave', () => { stop = false; });
  setInterval(() => { if (stop || document.hidden || kar.scrollWidth <= kar.clientWidth + 4) return; const k = kar.scrollLeft + kar.clientWidth >= kar.scrollWidth - 4; kar.scrollTo({ left: k ? 0 : kar.scrollLeft + krok(), behavior: 'smooth' }); }, 5000);
}

// ---------- start ----------
setAcc(cur); rysujWybor(); karta(); pokazPrzedmiot('bio'); cennik(); pokazEbook('olimpiady');
}
