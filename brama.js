// Nakładka zasłania stronę, ale jej nie ukrywa (display:none psuło animacje i liczniki).
// Tymczasowa blokada strony hasłem (przed premierą). To blokada „dla ludzi”, nie sejf:
// repozytorium strony jest publiczne. W pliku jest tylko skrót SHA-256 hasła.
// Wyłączenie: usuń <script src="brama.js"> z plików HTML (instrukcja: strona/README.md).
(function () {
  var SKROT = 'f01574ecedb5fe413c156a2f05e4787484061f7d1b76ec43460f253ce4001fa1';
  var KLUCZ = 'indexlab-brama';
  try { if (localStorage.getItem(KLUCZ) === SKROT) return; } catch (e) {}

  function sha256(s) {
    function r(n, x) { return (x >>> n) | (x << (32 - n)); }
    var K = [], H = [], p = 0, c = 2;
    while (p < 64) { var ok = true; for (var d = 2; d * d <= c; d++) if (c % d === 0) { ok = false; break; }
      if (ok) { if (p < 8) H[p] = (Math.pow(c, 1 / 2) * 4294967296) | 0; K[p++] = (Math.pow(c, 1 / 3) * 4294967296) | 0; } c++; }
    var b = unescape(encodeURIComponent(s)), w = [], l = b.length * 8, i, j;
    for (i = 0; i < b.length; i++) w[i >> 2] |= b.charCodeAt(i) << ((3 - i % 4) * 8);
    w[l >> 5] |= 0x80 << (24 - l % 32); w[((l + 64 >> 9) << 4) + 15] = l;
    for (j = 0; j < w.length; j += 16) {
      var a = H.slice(0), W = [];
      for (i = 0; i < 64; i++) {
        if (i < 16) W[i] = w[j + i] | 0;
        else { var x = W[i - 15], y = W[i - 2];
          W[i] = (W[i - 16] + (r(7, x) ^ r(18, x) ^ (x >>> 3)) + W[i - 7] + (r(17, y) ^ r(19, y) ^ (y >>> 10))) | 0; }
        var t1 = a[7] + (r(6, a[4]) ^ r(11, a[4]) ^ r(25, a[4])) + ((a[4] & a[5]) ^ (~a[4] & a[6])) + K[i] + W[i];
        var t2 = (r(2, a[0]) ^ r(13, a[0]) ^ r(22, a[0])) + ((a[0] & a[1]) ^ (a[0] & a[2]) ^ (a[1] & a[2]));
        a = [(t1 + t2) | 0].concat(a); a[4] = (a[4] + t1) | 0; a.length = 8;
      }
      for (i = 0; i < 8; i++) H[i] = (H[i] + a[i]) | 0;
    }
    return H.map(function (h) { return ('00000000' + (h >>> 0).toString(16)).slice(-8); }).join('');
  }

  var st = document.createElement('style');
  st.textContent = 'html.brama-on,html.brama-on body{overflow:hidden!important}#brama{position:fixed;inset:0;display:grid;place-items:center;background:#0c0c0d;color:#f2f2f1;font:16px/1.4 system-ui,sans-serif;z-index:99999;padding:16px}#brama form{display:grid;gap:12px;width:min(320px,100%)}#brama input,#brama button{font:inherit;padding:12px 14px;border-radius:10px;border:1px solid #444;background:#1a1a1c;color:inherit}#brama button{background:#f2f2f1;color:#0c0c0d;border:0;font-weight:600;cursor:pointer}#brama p{margin:0;opacity:.7;font-size:14px}';
  document.head.appendChild(st);
  document.documentElement.classList.add('brama-on');
  function pokaz() {
    var d = document.createElement('div'); d.id = 'brama';
    d.innerHTML = '<form><strong>IndexLab — wkrótce</strong><p>Strona w przygotowaniu. Podaj hasło dostępu.</p><input type="password" autocomplete="current-password" placeholder="Hasło" required><button>Wejdź</button><p class="b" hidden>Nieprawidłowe hasło.</p></form>';
    document.documentElement.appendChild(d);
    var f = d.querySelector('form'), inp = d.querySelector('input');
    inp.focus();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sha256(inp.value) === SKROT) { try { localStorage.setItem(KLUCZ, SKROT); } catch (er) {} st.remove(); d.remove(); document.documentElement.classList.remove('brama-on'); }
      else { d.querySelector('.b').hidden = false; inp.value = ''; }
    });
  }
  pokaz();
})();
