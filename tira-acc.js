/* Tira de productos (carrusel con scroll-snap): un solo componente para "Accesorios" de la home y "Otros accesorios" de las fichas.
   Sin movimiento propio; las flechas (solo PC) aparecen si no entra todo. Si falla, quien la usa vuelve a lo anterior. */
!function () {
  if (!window.msNuevo) return;
  var d = document;
  var ITEMS = [
    ['334472124', 'Key Tag', /^Key Tag/i],
    ['375889757', 'Funda imantada', /^Funda/i],
    ['334472039', 'Collar para perro', /^Collar.*perro/i],
    ['334472089', 'Collar para gato', /^Collar.*gato/i],
    ['375890360', 'Cargador inalámbrico', /^Cargador/i],
    ['375874883', 'Tarjeta localizadora', /^Tarjeta/i],
    ['334471967', 'Localizador', /^Localizador/i]
  ];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plata(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  var TRANSF = 0.10;
  function transf(n) { return Math.round(n * (1 - TRANSF)); }
  var CSS =
    '.mstr{position:relative;font-family:Inter,sans-serif;color:#13294b}' +
    '.mstr-g{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 2px 12px;margin:0 -2px;scroll-padding-left:2px}' +
    '.mstr-g::-webkit-scrollbar{display:none}' +
    '.mstr-c{flex:0 0 140px;scroll-snap-align:start;display:flex;flex-direction:column;min-width:0;background:#fff;border:1px solid rgba(19,41,75,.09);border-radius:14px;box-shadow:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);overflow:hidden;text-decoration:none!important;color:#13294b!important}' +
    '.mstr-c .im{display:block;aspect-ratio:1/1;background:#faf8f4}' +
    '.mstr-c .im img{display:block;width:100%;height:100%;object-fit:contain}' +
    '.mstr-c .bd{display:flex;flex-direction:column;gap:8px;flex:1;padding:10px 12px 12px}' +
    '.mstr-c .n{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:2.5em;font:700 13.5px/1.25 "Plus Jakarta Sans",Inter,sans-serif}' +
    '.mstr-c .pz{display:flex;flex-direction:column;gap:1px;margin-top:auto}' +
    '.mstr-c .p{display:block;font:800 17px/1.15 "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums}' +
    '.mstr-c .pe{font:500 11.5px/1.3 Inter,sans-serif;color:rgba(19,41,75,.7)}' +
    '.mstr-c .pt{margin-top:3px;font:500 12px/1.3 Inter,sans-serif;color:rgba(19,41,75,.7);font-variant-numeric:tabular-nums}' +
    '.mstr-c:focus-visible,.mstr-b:focus-visible{outline:2px solid #13294b;outline-offset:2px}' +
    '.mstr-b{display:none}' +
    '@media(min-width:768px){' +
      '.mstr-g{gap:24px}.mstr-c{flex:1 0 180px;max-width:260px}' +
      '.mstr-c .bd{padding:12px 14px 14px}.mstr-c .n{font-size:14.5px}.mstr-c .p{font-size:19px}' +
      '.mstr-b{display:flex;align-items:center;justify-content:center;position:absolute;top:68px;width:44px;height:44px;padding:0;border:1px solid rgba(19,41,75,.16);border-radius:50%;background:#fff;color:#13294b;box-shadow:0 2px 4px rgba(19,41,75,.06),0 10px 24px -8px rgba(19,41,75,.25);cursor:pointer;z-index:2}' +
      '.mstr-b[hidden]{display:none}.mstr-b.ant{left:-18px}.mstr-b.sig{right:-18px}' +
    '}';
  function css() {
    if (d.getElementById('mstira-css')) return;
    var s = d.createElement('style'); s.id = 'mstira-css'; s.textContent = CSS; d.head.appendChild(s);
  }
  // items: [{u, i, n, p}]
  function html(items) {
    var flecha = function (c, t, g) { return '<button type="button" class="mstr-b ' + c + '" aria-label="' + t + '" hidden><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + g + '"/></svg></button>'; };
    return '<div class="mstr"><div class="mstr-g">' + items.map(function (o) {
      return '<a class="mstr-c" href="' + esc(o.u) + '"><span class="im"><img src="' + esc(o.i) + '" alt="" width="240" height="240" loading="lazy" decoding="async"></span><span class="bd"><span class="n">' + esc(o.n) + '</span><span class="pz"><span class="p">' + plata(transf(o.p)) + '</span><span class="pe">por transferencia</span><span class="pt">' + plata(o.p) + ' con tarjeta</span></span></span></a>';
    }).join('') + '</div>' + flecha('ant', 'Anteriores', 'm15 5-7 7 7 7') + flecha('sig', 'Siguientes', 'm9 5 7 7-7 7') + '</div>';
  }
  function atar(root) {
    var g = root.querySelector('.mstr-g'), a = root.querySelector('.mstr-b.ant'), s = root.querySelector('.mstr-b.sig');
    if (!g || !a || !s) return;
    function act() {
      var cabe = g.scrollWidth <= g.clientWidth + 2;
      a.hidden = cabe || g.scrollLeft <= 2;
      s.hidden = cabe || g.scrollLeft + g.clientWidth >= g.scrollWidth - 2;
    }
    function ir(k) { g.scrollBy({ left: k * Math.max(200, g.clientWidth * .8), behavior: 'smooth' }); }
    a.addEventListener('click', function () { ir(-1); });
    s.addEventListener('click', function () { ir(1); });
    g.addEventListener('scroll', act, { passive: true });
    window.addEventListener('resize', act, { passive: true });
    [].forEach.call(g.querySelectorAll('img'), function (im) { im.addEventListener('load', act); });
    act(); setTimeout(act, 400); setTimeout(act, 1500);
  }
  // Lee las tarjetas nativas de la home (la propia o la bajada con fetch): { id: {u, i, p, n} }
  function leer(doc) {
    var F = doc.querySelector('[data-store="home-products-featured"]'), out = {};
    if (!F) return null;
    [].forEach.call(F.querySelectorAll('.js-item-product'), function (t) {
      if (t.closest('.swiper-slide-duplicate')) return;
      var nm = t.querySelector('.js-item-name'), n = nm ? nm.textContent.trim() : '';
      var a = t.querySelector('a[href*="/productos/"]'), img = t.querySelector('img'), pr = t.querySelector('.js-price-display');
      var m = pr && pr.textContent.match(/\$\s*([\d.]+)/), ss = img && (img.getAttribute('data-srcset') || img.getAttribute('srcset')) || '', src = '', best = 0;
      ss.split(',').forEach(function (x) { var q = x.trim().split(/\s+/), w = parseInt(q[1], 10); if (q[0] && w > best && w <= 480) { best = w; src = q[0]; } });
      if (src.indexOf('//') === 0) src = 'https:' + src;
      if (!a || !m || !src) return;
      var pid = t.getAttribute('data-product-id'), k = null;
      ITEMS.forEach(function (it) { if (!k && (it[0] === pid || (!pid && it[2].test(n)))) k = it[0]; });
      if (k && !out[k]) out[k] = { u: a.getAttribute('href').replace(/^https?:\/\/[^\/]+/, ''), i: src, p: parseInt(m[1].replace(/\./g, ''), 10), n: n };
    });
    return out;
  }
  function datos(cb) {
    var k = 'mstr-1';
    try { var g = sessionStorage.getItem(k); if (g) return cb(JSON.parse(g)); } catch (e) {}
    if (!window.fetch || !window.DOMParser) return cb(null);
    fetch('/', { credentials: 'same-origin', priority: 'low' }).then(function (r) { return r.text(); }).then(function (h) {
      var out = leer(new DOMParser().parseFromString(h, 'text/html'));
      if (out) try { sessionStorage.setItem(k, JSON.stringify(out)); } catch (e) {}
      cb(out);
    }).catch(function () { cb(null); });
  }
  // ids en el orden de la tira; D = datos; sin = ids que no van
  // En la Tarjeta primero lo que le sirve: Cargador, Localizador, Key Tag, collares y la Funda al final
  var EN_TARJ = ['375890360', '334471967', '334472124', '334472039', '334472089', '375889757', '375874883'];
  function lista(D, sin) {
    var its = /tarjeta-localizadora/.test(location.pathname) ? EN_TARJ.map(function (id) { return ITEMS.filter(function (it) { return it[0] === id; })[0]; }) : ITEMS;
    return its.filter(function (it) { return sin.indexOf(it[0]) < 0 && D && D[it[0]] && D[it[0]].p > 0; }).map(function (it) {
      var o = D[it[0]]; return { u: o.u, i: o.i, p: o.p, n: it[1] };
    });
  }
  window.msTira = { css: css, html: html, atar: atar, leer: leer, datos: datos, lista: lista, ITEMS: ITEMS };
}();
