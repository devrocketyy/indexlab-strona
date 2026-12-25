// Przed premierą: kalkulator jest otwarty dla wszystkich (i dla Google), ale strona główna i aplikacja jeszcze nie.
// Linki do nich prowadzą więc na zapis „powiadom mnie o starcie” (newsletter), a u góry jest krótka belka.
// Przy premierze: usuń <script src="…przed-premiera.js"> (kalkulator/index.html i PRZED_PREMIERA w narzedzia/kalkulator-seo.mjs).
(function () {
  var ZAPIS = new URL('/newsletter.html?z=kalkulator', location.href).href;
  function zostaw(u) {
    if (u.protocol === 'mailto:' || u.hash && u.pathname === location.pathname) return true;
    if (u.host === 'app.indexlab.pl') return /^\/prawne\//.test(u.pathname);
    if (u.host !== location.host) return true;
    return /^\/kalkulator\//.test(u.pathname) || /^\/(newsletter\.html|img\/|.*\.(css|js|svg|png)$)/.test(u.pathname);
  }
  function przepisz() {
    var a = document.querySelectorAll('a[href]');
    for (var i = 0; i < a.length; i++) {
      var u; try { u = new URL(a[i].getAttribute('href'), location.href); } catch (e) { continue; }
      if (!zostaw(u)) a[i].setAttribute('href', ZAPIS);
    }
    if (!document.getElementById('przed-premiera')) {
      var b = document.createElement('div');
      b.id = 'przed-premiera';
      b.setAttribute('style', 'background:#111;color:#fff;text-align:center;font:600 14px/1.4 Inter,system-ui,sans-serif;padding:10px 16px');
      b.innerHTML = 'Aplikacja IndexLab do matury i kursy olimpijskie startują w styczniu 2027. <a href="' + ZAPIS + '" style="color:#fff;text-decoration:underline">Zapisz się, damy Ci znać →</a>';
      document.body.insertBefore(b, document.body.firstChild);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', przepisz); else przepisz();
})();
