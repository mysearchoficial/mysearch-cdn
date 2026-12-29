/* My Search · ms.js — generado por build.sh, no editar a mano. */
window.msPrimero = function () {
window.msPrimero = null;

/* ---- nuevo-flag.js ---- */
try {
/* Versión nueva (sin Wigy) para todos desde el 09/12/2026; Wigy desinstalado el 10/12/2026.
   window.msNuevo queda siempre en true: los módulos todavía lo consultan. */
window.msNuevo = true;
document.documentElement.classList.add('msnuevo');
try { localStorage.removeItem('msnuevo'); } catch (e) {}

} catch (e) { if (window.console) console.error('ms.js: nuevo-flag.js', e); }

/* ---- viaje.js ---- */
try {
/* My Search · Kit Viaje: base de la campaña (datos del kit, dibujos y estilos que comparten la portada, el inicio y la ficha).
   Reemplaza a la Navidad y no tiene fecha de fin: se saca quitando los módulos viaje*.js de build.sh.
   El kit es el producto no listado que antes se llamaba Pack Navidad (mismo id, contenido y precio).
   El ahorro compara contra las seis piezas compradas sueltas, igual que los otros packs de la tienda.
   Falla abierta: el CSS vive bajo html.msv, que se pone acá. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (window.msViaje) return;
  var s = d.querySelector('script[src*="mysearch-cdn@"]'), m = s && /^(.*mysearch-cdn@[^/]+)\//.exec(s.src);
  var IMG = (m ? m[1] : 'https://cdn.jsdelivr.net/gh/mysearchoficial/mysearch-cdn@main') + '/img/viaje/';
  function plata(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  var V = window.msViaje = {
    id: '387590981', img: IMG, plata: plata,
    url: '/productos/localizador-mysearch/#kit',
    precio: 149800, antes: 2 * 49900 + 2 * 59900 + 2 * 6900, transf: .9, cuotas: 3,
    wa: 'https://wa.me/5493816155468?text='
  };
  V.ahorro = Math.round((V.antes - V.precio) * V.transf);
  V.pct = Math.round((V.antes - V.precio) / V.antes * 100);

  function foto(n, w, h, c) { return '<img src="' + IMG + n + '.webp" width="' + w + '" height="' + h + '" alt=""' + (c || ' loading="lazy"') + '>'; }
  V.foto = foto;
  V.precioHtml = function () {
    return '<div class="mv-pr"><s>' + plata(V.antes * V.transf) + '</s><b>' + plata(V.precio * V.transf) + '</b><small>por transferencia</small><small>' + plata(V.precio) + ' con tarjeta</small></div>';
  };
  V.piezas = function () {
    var a = foto('disco', 240, 240), t = foto('tarjeta', 640, 426), k = foto('keytag', 158, 520);
    return '<ul class="mv-kp"><li><span>' + a + a + '</span><b>2 localizadores</b></li><li class="t"><span>' + t + t + '</span><b>2 tarjetas</b></li><li class="k"><span>' + k + k + '</span><b>2 Key Tag</b></li></ul>';
  };
  V.donde = function () {
    function li(k, w, h, x, y, r, t, p) {
      return '<li class="' + k + '"><svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="' + IMG + 'dv-' + k + '.webp" width="' + w + '" height="' + h + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle class="o" cx="' + x + '" cy="' + y + '" r="' + r + '"/></svg><div><b>' + t + '</b><p>' + p + '</p></div></li>';
    }
    return '<h2>Dónde va cada uno</h2><p class="mv-baj">Un kit, cuatro cosas cubiertas.</p><ul class="mv-dv">' +
      li('valija', 540, 810, 222, 459, 97, 'Valija', 'Una tarjeta en el bolsillo.') +
      li('mochila', 720, 1080, 392, 522, 100, 'Mochila', 'Un localizador colgado con su Key Tag.') +
      li('llaves', 720, 846, 264, 423, 90, 'Llaves de casa', 'El otro localizador, con el otro Key Tag.') +
      li('billetera', 540, 635, 299, 310, 97, 'Billetera', 'La otra tarjeta, en el lugar de una de crédito.') + '</ul>';
  };

  var J = '"Plus Jakarta Sans",Inter,sans-serif', A = 'html.msv ';
  var RAYAS = 'repeating-linear-gradient(90deg,rgba(90,22,2,.34) 0 4px,rgba(255,255,255,.07) 4px 24px,transparent 24px 64px)';
  V.rayas = RAYAS;
  var css = [
    'html.msv{--mv-az:#13294b;--mv-az2:#5a6880;--mv-co:#c9431a;--mv-co2:#a93612;--mv-ar:#efe0c8}',
    /* barra de aviso: correa de valija. La etiqueta cuelga del logo. */
    A + '#msnb{background:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 5px),var(--mv-co);border:solid var(--mv-ar);border-width:3px 0;box-shadow:inset 0 1px 0 var(--mv-co2),inset 0 -1px 0 var(--mv-co2)}',
    A + '.mv-tag{position:absolute;z-index:2;width:12px;height:25px;border-radius:4px 4px 7px 7px;pointer-events:none;background:radial-gradient(circle at 50% 5px,#13294b 2px,transparent 2.5px),linear-gradient(#fff,#fff) 50% 13px/6px 2px no-repeat,linear-gradient(#fff,#fff) 50% 18px/6px 2px no-repeat,#e2653c;transform-origin:50% 0;animation:mv-pend 4s ease-in-out infinite}',
    '@keyframes mv-pend{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}',
    /* piezas comunes */
    A + '.mv{box-sizing:border-box;width:100%;max-width:1180px;margin:0 auto;padding:28px 18px;color:var(--mv-az);font:400 16px/1.5 Inter,sans-serif;text-align:left}' + A + '.mv *{box-sizing:border-box}' + A + '.mv ul{margin:0;padding:0;list-style:none}' + A + '.mv li{margin:0}' + A + '.mv p{margin:0}' + A + '.mv img{border:0}',
    A + '.mv h2{margin:0;color:inherit;font:800 26px/1.15 ' + J + ';letter-spacing:-.02em;text-transform:none;text-align:left}' + A + '.mv .mv-baj{margin-top:4px;color:var(--mv-az2)}',
    A + '.mv-bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:10px 26px;border:0;border-radius:10px;background:var(--mv-co);color:#fff!important;font:700 17px/1.2 ' + J + ';text-align:center;text-decoration:none!important;text-transform:none;letter-spacing:0;cursor:pointer;transition:background .18s,transform .18s}' + A + '.mv-bt:hover{background:var(--mv-co2)}' + A + '.mv-bt:active{transform:scale(.98)}' + A + '.mv-bt:focus-visible{outline:2px solid currentColor;outline-offset:3px}',
    A + '.mv-bt.claro{background:#fff;color:var(--mv-az)!important}' + A + '.mv-bt.claro:hover{background:#efece3}' + A + '.mv-bt.az{background:var(--mv-az)}' + A + '.mv-bt.az:hover{background:#0d1e38}' + A + '.mv-bt[disabled]{opacity:.6;cursor:default}',
    A + '.mv-pr{display:flex;flex-direction:column;color:inherit;font:400 14px/1.35 Inter,sans-serif;font-variant-numeric:tabular-nums}' + A + '.mv-pr s{opacity:.85}' + A + '.mv-pr b{font:800 32px/1.1 ' + J + ';letter-spacing:-.02em}' + A + '.mv-pr small{font-size:14px;opacity:.9}',
    A + '.mv-kp{display:grid;grid-template-columns:1fr 1.25fr .9fr;gap:8px;text-align:center}' + A + '.mv-kp li{display:flex;flex-direction:column;justify-content:flex-end;gap:12px;font:700 13.5px/1.2 ' + J + ';color:var(--mv-az)}' + A + '.mv-kp b{white-space:nowrap;font-weight:700}' + A + '.mv-kp span{display:flex;justify-content:center;align-items:center;height:104px;filter:drop-shadow(0 9px 8px rgba(70,40,15,.35))}',
    A + '.mv-kp img{display:block;width:62%;max-width:none;height:auto;margin:0 -10%}' + A + '.mv-kp img+img{transform:translateY(26%)}' + A + '.mv-kp .t img{width:70%;margin:0 -14%;transform:rotate(-8deg) translateY(-14%)}' + A + '.mv-kp .t img+img{transform:translateY(26%)}' + A + '.mv-kp .k img{width:auto;height:98px;margin:0 2px;transform:rotate(7deg)}' + A + '.mv-kp .k img+img{transform:rotate(-6deg)}',
    /* dónde va cada uno */
    A + '.mv .mv-dv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}' + A + '.mv-dv li{position:relative;overflow:hidden;border-radius:16px;aspect-ratio:3/4.3;color:#fff}' + A + '.mv-dv svg{position:absolute;left:0;top:-24%;width:100%;height:124%;display:block}' + A + '.mv-dv li div{position:absolute;inset:auto 0 0;padding:44px 14px 14px;background:linear-gradient(transparent,rgba(9,18,34,.88) 62%)}' + A + '.mv-dv b{display:block;font:700 19px/1.2 ' + J + '}' + A + '.mv-dv p{font-size:14px;line-height:1.35;color:#fff}',
    A + '.mv-dv circle{fill:none;stroke:#fff;stroke-width:5}' + A + '.mv-dv .o{transform-box:fill-box;transform-origin:center;animation:mv-onda 3.2s ease-out infinite}@keyframes mv-onda{from{transform:scale(1);opacity:.9}to{transform:scale(1.55);opacity:0}}',
    '@media(min-width:768px){' + A + '.mv{padding:36px 30px}' + A + '.mv h2{font-size:32px}' + A + '.mv .mv-dv{grid-template-columns:1.3fr 1.05fr 1fr;grid-template-rows:1fr 1fr;gap:16px;height:clamp(500px,46vw,640px)}' + A + '.mv-dv li{aspect-ratio:auto}' + A + '.mv-dv svg{top:0;height:100%}' + A + '.mv-dv .valija,' + A + '.mv-dv .mochila{grid-row:span 2}' + A + '.mv-dv b{font-size:22px}' + A + '.mv-dv p{font-size:15px}}',
    '@media(prefers-reduced-motion:reduce){' + A + '.mv-tag,' + A + '.mv-dv .o{animation:none!important}}'
  ].join('');
  var st = d.createElement('style'); st.id = 'msv-css'; st.textContent = css; (d.head || H).appendChild(st);
  H.classList.add('msv');

  function etiqueta() {
    var logo = d.querySelector('header #logo img') || d.querySelector('#logo .logo-img');
    if (!logo) return;
    var caja = logo.closest('#logo') || logo.parentNode, t = caja.querySelector('.mv-tag');
    if (!t) {
      if (getComputedStyle(caja).position === 'static') caja.style.position = 'relative';
      t = d.createElement('span'); t.className = 'mv-tag'; t.setAttribute('aria-hidden', 'true'); caja.appendChild(t);
    }
    var r = logo.getBoundingClientRect(), c = caja.getBoundingClientRect();
    if (!r.width) return;
    t.style.left = (r.right - c.left + 5) + 'px'; t.style.top = (r.top - c.top + 3) + 'px';
  }
  function seguro() { try { etiqueta(); } catch (e) { if (window.console) console.error('viaje.js', e); } }
  [0, 400, 1500, 4000].forEach(function (ms) { setTimeout(seguro, ms); });
  addEventListener('resize', seguro);
}();

} catch (e) { if (window.console) console.error('ms.js: viaje.js', e); }

/* ---- sin-popup.js ---- */
try {
/* My Search · Sin el popup de $3.000 (Perfit / Marketing Nube) en las fichas y en el carrito.
   Decisión de los dueños (07/12/2026): tapa la compra. En la home y el resto sigue igual, salvo con el carrito lateral
   abierto (10/12/2026): ahí tampoco se ve. */
!function () {
  var d = document, b = d.body, H = d.documentElement;
  if (!b) return;
  var st = d.createElement('style');
  if (/\btemplate-(product|cart)\b/.test(b.className)) {
    st.textContent = '.p-layer{display:none!important}body.p-popup-open{overflow:auto!important}';
    d.head.appendChild(st);
    return;
  }
  st.textContent = 'html.ms-sinpop .p-layer{display:none!important}';
  d.head.appendChild(st);
  var m = d.getElementById('modal-cart');
  if (!m || !window.MutationObserver) return;
  function mirar() { H.classList.toggle('ms-sinpop', m.classList.contains('modal-show')); }
  new MutationObserver(mirar).observe(m, { attributes: true, attributeFilter: ['class'] });
  mirar();
}();

} catch (e) { if (window.console) console.error('ms.js: sin-popup.js', e); }

/* ---- tira-acc.js ---- */
try {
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

} catch (e) { if (window.console) console.error('ms.js: tira-acc.js', e); }

/* ---- huecos.js ---- */
try {
/* My Search · Sin huecos en las fichas (y, en la versión nueva, WhatsApp flotante y pie).
   El CSS avanzado reserva alto fijo (min-height de 224 a 4.450 px) en los espacios donde dibuja Wigy, para que la
   página no salte mientras carga. Cuando lo de adentro es más bajo que la reserva queda un hueco en blanco (en PC,
   hasta 2.700 px en la Funda). Con lo nuevo (sin Wigy) la reserva no hace falta; con lo viejo se suelta apenas el
   contenido ya se dibujó y dejó de cambiar de alto. */
!function () {
  var d = document;
  // Versión nueva, en todas las páginas: WhatsApp flotante más chico y pegado abajo en celular (con margen, no se saca),
  // pie con el fondo hueso y newsletter con los radios del sistema.
  if (window.msNuevo && d.head) {
    var g = d.createElement('style');
    g.textContent =
      '@media(min-width:768px){html.msnuevo body h1.js-product-name{font-size:30px!important;line-height:1.15!important}}' +
      '@media(max-width:767px){html.msnuevo .js-btn-fixed-bottom{width:44px;height:44px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom))}html.msnuevo .js-btn-fixed-bottom svg{width:24px;height:24px}}' +
      'html.msnuevo footer .footer-legal{background:var(--ms-hueso,#efece3)}' +
      'html.msnuevo footer .newsletter .form-control-rounded,html.msnuevo footer .newsletter .btn{border-radius:10px!important}';
    d.head.appendChild(g);
    // WhatsApp flotante: un solo lugar, siempre 12 px por encima de lo fijo de abajo (barra de compra y aviso de cookies), sin saltos.
    // El tema le pone un margin-bottom suelto y la ficha un translateY: se anulan solo cuando esto ya midió bien (html.mswa-on).
    try {
      var wst = d.createElement('style');
      wst.textContent = 'html.msnuevo.mswa-on .js-btn-fixed-bottom{bottom:calc(var(--ms-wab,12px) + env(safe-area-inset-bottom))!important;margin-bottom:0!important;transform:none!important;transition:bottom .2s cubic-bezier(.2,.7,.2,1)}' +
        '@media(prefers-reduced-motion:reduce){html.msnuevo.mswa-on .js-btn-fixed-bottom{transition:none}}';
      d.head.appendChild(wst);
      var waRaf = 0;
      var waPos = function () {
        waRaf = 0;
        var a = d.querySelector('.js-btn-fixed-bottom'), H = d.documentElement;
        if (!a) return;
        var top = window.innerHeight, ck = d.querySelector('.js-notification-cookie-banner'), bar = d.getElementById('msp-bar');
        if (ck && ck.offsetHeight) top = Math.min(top, ck.getBoundingClientRect().top);
        if (bar && bar.classList.contains('on') && bar.offsetHeight) top = Math.min(top, bar.getBoundingClientRect().top);
        // Solo si cambia: el observer de la clase de <html> volvería a llamar en cada cuadro, sin fin.
        var v = Math.max(12, Math.round(window.innerHeight - top + 12)) + 'px';
        if (H.style.getPropertyValue('--ms-wab') !== v) H.style.setProperty('--ms-wab', v);
        if (!H.classList.contains('mswa-on')) H.classList.add('mswa-on');
      };
      var waPide = function () { if (!waRaf) waRaf = requestAnimationFrame(function () { try { waPos(); } catch (e) { d.documentElement.classList.remove('mswa-on'); } }); };
      waPide();
      addEventListener('scroll', waPide, { passive: true }); addEventListener('resize', waPide);
      d.addEventListener('click', function () { setTimeout(waPide, 120); setTimeout(waPide, 500); }, true);
      [300, 900, 1800, 3500].forEach(function (t) { setTimeout(waPide, t); });
      if (window.MutationObserver) new MutationObserver(waPide).observe(d.documentElement, { attributes: true, attributeFilter: ['class'] });
    } catch (e) {}
  }
  if (!d.querySelector('[data-store^="product-info-"]')) return;
  if (window.msNuevo) {
    var st = d.createElement('style');
    st.textContent = '[data-nubesdk-slot]{min-height:0!important}';
    d.head.appendChild(st);
    return;
  }
  var alto = {}, vueltas = 0;
  function contenido(s) {
    var h = 0;
    for (var i = 0; i < s.children.length; i++) h += s.children[i].getBoundingClientRect().height;
    return Math.round(h);
  }
  var t = setInterval(function () {
    var slots = d.querySelectorAll('[data-nubesdk-slot]'), pendientes = 0;
    for (var i = 0; i < slots.length; i++) {
      var s = slots[i], k = s.getAttribute('data-nubesdk-slot');
      if (s.style.minHeight === '0px') continue;
      if (parseFloat(getComputedStyle(s).minHeight) < 1) continue;
      var h = contenido(s);
      if (h > 40 && alto[k] === h) s.style.minHeight = '0px';
      else { alto[k] = h; pendientes++; }
    }
    if (!pendientes || ++vueltas > 60) clearInterval(t);
  }, 700);
}();

} catch (e) { if (window.console) console.error('ms.js: huecos.js', e); }

/* ---- encabezado.js ---- */
try {
/* My Search · barra de aviso, menu con hover/activo y ficha en dos columnas (version nueva, sin Wigy).
   Corre solo con window.msNuevo (html.msnuevo). Solo CSS sobre el tema Lima y una barra propia; no mueve #msp ni los bloques.
   - No cambia ninguna medida del encabezado: la geometria (barra de 36 px, fila de 56/64 px, logo de 28/32 px) esta en
     css-avanzado-encabezado.css, que va en el CSS avanzado de Tiendanube y llega con el primer dibujo. Aca solo hay texto,
     color, hover y estado activo. La barra roja toma el alto del aviso nativo que reemplaza.
   - Menu en PC: texto al 70 %, hover y pagina actual en blanco con linea de 2 px; submenu en tarjeta blanca. Menu de celular con activo y toque claros.
   - Reemplaza a #msbt de bf-timer.js (que queda oculto por CSS).
   - Ficha desde 1024 px: galeria 58 % y columna de compra 42 %. Aviso de cookies en una linea.
   Con una excepcion, se deshace todo y queda el encabezado del tema. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msenc-css')) return;
  try {

  var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F';

  var HD = 'header.js-head-main';
  var NAV = HD + ' .nav-desktop-list';
  var css =
    /* barra de aviso */
    'html.msenc-bar #msbt{display:none!important}' +
    'html.msenc-bar [data-nubesdk-slot="before_main_content"]{display:none!important}' +
    '#msnb{display:flex;align-items:center;justify-content:center;height:36px;padding:0 12px;box-sizing:border-box;background:' + R + ';color:#fff;font:600 13px/1 Inter,sans-serif;text-decoration:none;white-space:nowrap;overflow:hidden;position:relative;z-index:1041}' +
    '#msnb b{font-weight:700}' +
    '#msnb u{text-decoration:none;margin-left:2px;color:#fff;font-weight:600}' +
    '#msnb span{display:inline-flex;align-items:center;overflow:hidden;text-overflow:ellipsis}' +
    '#msnb svg{flex:none;width:14px;height:14px;margin-left:2px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}' +
    /* nombre del producto: H1 de la escala (26/32), con más peso que la clase h5 del tema */
    'html.msnuevo h1.js-product-name{font:800 26px/1.15 "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:-.02em!important}' +
    '@media(min-width:768px){html.msnuevo h1.js-product-name{font-size:32px!important;line-height:1.1!important}}' +
    /* cookies: una línea */
    'html.msnuevo .js-notification-cookie-banner{padding:4px 12px}' +
    'html.msnuevo .js-notification-cookie-banner .row{flex-wrap:nowrap;margin:0}' +
    'html.msnuevo .js-notification-cookie-banner .col{padding-right:8px;font-size:12px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    'html.msnuevo .js-notification-cookie-banner .btn{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:44px;min-width:44px;white-space:nowrap;padding:0 16px;font-size:13px;letter-spacing:0}' +

    /* menu en PC (desde 1024 px, donde el menu va en linea): hover y pagina actual */
    '@media(min-width:1024px){' +
      'html.msnuevo ' + NAV + '>.nav-main-item{position:relative}' +
      'html.msnuevo ' + NAV + '>.nav-main-item>a,html.msnuevo ' + NAV + ' .nav-item-container>a{color:rgba(255,255,255,.7)!important;transition:color .16s ease}' +
      'html.msnuevo ' + NAV + '>.nav-main-item:hover>a,html.msnuevo ' + NAV + '>.nav-main-item:hover .nav-item-container>a,html.msnuevo ' + NAV + '>.nav-main-item:focus-within>a,html.msnuevo ' + NAV + '>.nav-main-item:focus-within .nav-item-container>a,' +
      'html.msnuevo ' + NAV + '>.msnav-on>a,html.msnuevo ' + NAV + '>.msnav-on .nav-item-container>a{color:#fff!important}' +
      'html.msnuevo ' + NAV + '>.nav-main-item::after{content:"";position:absolute;left:13px;right:13px;bottom:0;height:2px;border-radius:2px 2px 0 0;background:#fff;opacity:0;transform:scaleX(.35);transition:opacity .16s ease,transform .16s ease;pointer-events:none}' +
      'html.msnuevo ' + NAV + '>.nav-main-item:hover::after,html.msnuevo ' + NAV + '>.nav-main-item:focus-within::after{opacity:.55;transform:scaleX(1)}' +
      'html.msnuevo ' + NAV + '>.msnav-on::after,html.msnuevo ' + NAV + '>.msnav-on:hover::after{opacity:1;transform:scaleX(1)}' +
      'html.msnuevo ' + NAV + ' a:focus-visible{outline:2px solid #fff;outline-offset:4px;border-radius:4px}' +
      /* submenu: tarjeta blanca bajo el item */
      'html.msnuevo ' + HD + ' .nav-dropdown .desktop-dropdown{top:calc(100% + 8px);left:0;right:auto;width:max-content;min-width:230px;max-width:320px;height:auto;max-height:none!important;overflow:visible;padding:8px;box-sizing:border-box;background:#fff;border:1px solid rgba(19,41,75,.09);border-radius:14px;box-shadow:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22);z-index:1050;text-align:left}' +
      'html.msnuevo ' + HD + ' .nav-dropdown .desktop-dropdown::before{content:"";position:absolute;left:0;right:0;top:-8px;height:8px}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems{margin:0;padding:0;list-style:none;column-count:1!important;border:0;display:block;background:transparent}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-item{display:block;float:none!important;width:auto!important;padding:0;margin:0}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link{position:relative;display:block;padding:10px 12px;border-radius:10px;white-space:nowrap;font-size:14px;font-weight:500;line-height:1.25;color:' + AZ + '!important;transition:background-color .16s ease}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link:hover,html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link:focus-visible{background:#f1f4f9;outline:0}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .msnav-on>.nav-list-link,html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link.msnav-on{background:#f1f4f9;font-weight:700}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link.msnav-on::before{content:"";position:absolute;left:6px;top:10px;bottom:10px;width:3px;border-radius:2px;background:' + AZ + '}' +
    '}' +

    /* menu lateral de celular y tablet (hasta 1023 px): panel blanco de 86 % (max 360 px), items de 48 px, submenus plegables.
       Todo cuelga de html.msmn-on, que se pone cuando el menu ya esta armado: si algo falla queda el menu del tema. */
    '@media(max-width:1023px){' +
      'html.msmn-on #nav-hamburger{width:86%!important;max-width:360px!important;border-radius:0!important;background:#fff;box-shadow:0 0 40px rgba(19,41,75,.25);transition:transform .2s ease,opacity .2s ease!important}' +
      'html.msmn-on #nav-hamburger .modal-scrollable-area,html.msmn-on #nav-hamburger .modal-body,html.msmn-on #nav-hamburger .nav-primary{background:#fff;padding:0;margin:0}' +
      'html.msmn-on #nav-hamburger>.modal-with-fixed-footer>.modal-scrollable-area>.modal-header{display:flex;align-items:center;justify-content:space-between;height:52px;min-height:0;padding:0 6px 0 16px;margin:0;background:#fff;border-bottom:1px solid rgba(19,41,75,.09)}' +
      'html.msmn-on #nav-hamburger>.modal-with-fixed-footer>.modal-scrollable-area>.modal-header::before{content:"Menú";font:800 18px/1 "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + '}' +
      'html.msmn-on #nav-hamburger .modal-close{position:static;order:2;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin:0!important;padding:0;color:' + AZ + '}' +
      'html.msmn-on #nav-hamburger .modal-close svg{width:20px;height:20px}' +
      'html.msmn-on #nav-hamburger .nav-list{margin:0;padding:0;list-style:none}' +
      'html.msmn-on #nav-hamburger .nav-item{margin:0;padding:0;border:0;background:none}' +
      'html.msmn-on #nav-hamburger .nav-list-link,html.msmn-on #nav-hamburger .nav-list-link.selected{position:relative;display:flex;align-items:center;box-sizing:border-box;width:100%;min-height:48px;margin:0;padding:0 16px;border:0;border-bottom:1px solid rgba(19,41,75,.09);border-radius:0;background:#fff;color:' + AZ + ';font:600 16px/1.2 Inter,sans-serif;text-decoration:none;-webkit-tap-highlight-color:transparent;transition:background-color .16s ease}' +
      'html.msmn-on #nav-hamburger .nav-list-link:active,html.msmn-on #nav-hamburger .nav-list-link:focus-visible{background:#f1f4f9;outline:0}' +
      'html.msmn-on #nav-hamburger .nav-list-link.msnav-on{background:#f1f4f9}' +
      'html.msmn-on #nav-hamburger .nav-list-link.msnav-on::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:' + AZ + '}' +
      'html.msmn-on #nav-hamburger .nav-list-arrow{position:static!important;display:inline-flex;align-items:center;margin:0 0 0 auto!important;padding:0;width:auto;height:auto;transform:none!important;color:' + AZ + '}' +
      'html.msmn-on #nav-hamburger .nav-list-arrow svg{width:16px;height:16px;transform:rotate(90deg);transition:transform .2s ease}' +
      'html.msmn-on #nav-hamburger .msmn-open>.nav-list-link .nav-list-arrow svg{transform:rotate(-90deg)}' +
      /* submenu: se despliega dentro del panel, sin la lamina deslizante del tema */
      'html.msmn-on #nav-hamburger .js-menu-panel{display:block!important;position:static!important;transform:none!important;width:auto;height:auto;max-height:0;overflow:hidden;visibility:hidden;margin:0;padding:0;background:#fafbfd;border:0;transition:max-height .2s ease,visibility 0s .2s}' +
      'html.msmn-on #nav-hamburger .msmn-open>.js-menu-panel{visibility:visible;transition:max-height .2s ease}' +
      'html.msmn-on #nav-hamburger .js-menu-panel>.modal-header{display:none}' +
      'html.msmn-on #nav-hamburger .js-menu-panel .nav-list-link,html.msmn-on #nav-hamburger .js-menu-panel .nav-list-link.selected{min-height:44px;padding-left:32px;background:#fafbfd;font-size:15px;font-weight:500}' +
      'html.msmn-on #nav-hamburger .js-menu-panel li:first-child .nav-list-link{font-weight:600}' +
      'html.msmn-on #nav-hamburger .js-menu-panel .nav-list-link.msnav-on{background:#f1f4f9;font-weight:600}' +
      'html.msmn-on #nav-hamburger .js-menu-panel .nav-list-link.msnav-on::before{left:0}' +
      /* pie: redes en fila y cuenta */
      'html.msmn-on #nav-hamburger .modal-footer{margin:0;padding:0;background:#fff;border-top:1px solid rgba(19,41,75,.09);text-align:left!important}' +
      'html.msmn-on #nav-hamburger .modal-footer .nav-secondary{padding:0 16px;min-height:48px;display:flex;align-items:center;font:500 14px/1.2 Inter,sans-serif;color:' + AZ + '}' +
      'html.msmn-on #nav-hamburger .modal-footer .nav-secondary .utilities-container{display:flex;align-items:center;gap:8px}' +
      'html.msmn-on #nav-hamburger .modal-footer .nav-secondary a{color:' + AZ + '}' +
      'html.msmn-on #nav-hamburger .msmn-redes{display:flex;gap:8px;padding:10px 16px 0}' +
      'html.msmn-on #nav-hamburger .msmn-redes a{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid rgba(19,41,75,.16);border-radius:18px;color:' + AZ + ';font:600 13px/1 Inter,sans-serif;text-decoration:none}' +
      'html.msmn-on #nav-hamburger .msmn-redes svg{width:16px;height:16px;fill:currentColor;flex:none}' +
    '}' +

    '@media(min-width:1024px){' +
      /* ficha en dos columnas */
      'html.msnuevo .section-single-product{display:grid;grid-template-columns:minmax(0,58fr) minmax(0,42fr);align-items:start}' +
      'html.msnuevo .section-single-product>*{grid-column:1/-1}' +
      'html.msnuevo .section-single-product>.col-md-8{grid-column:1;grid-row:1;max-width:none;width:auto;min-width:0;padding-right:20px;align-self:stretch}' +
      'html.msnuevo .section-single-product>.col{grid-column:2;grid-row:1;max-width:none;width:auto;min-width:0;padding-top:0;align-self:start}' +
      'html.msnuevo .section-single-product>#product-description{grid-column:1/-1;grid-row:2}' +
      /* si la columna de compra es más corta que la galería, queda fija; si es más larga, queda fija la galería (regla del sello, html.msl) */
      'html.msenc-colfija .section-single-product>.col{position:sticky;top:112px}' +
      'html.msenc-colfija .section-single-product>#product-description{position:relative;z-index:2;background:#faf8f3}' +
      'html.msenc-colfija.msl .section-single-product>.col-md-8>[data-store^="product-image"]{position:static}' +
      'html.msnuevo .section-single-product>.col>.page-header{padding-top:0}' +
      'html.msnuevo.msl .section-single-product>.col-md-8>[data-store^="product-image"]{top:112px}' +
      /* con la caja de compra propia (html.msp-on) se saca de arriba lo que ella ya dice */
      'html.msnuevo.msp-on .section-single-product>.col>.labels{display:none}' +
      'html.msnuevo.msp-on .section-single-product [data-store^="product-price-"],html.msnuevo.msp-on .section-single-product [data-nubesdk-slot="after_product_detail_price"]{display:none}' +
      'html.msnuevo.msp-on #mspx .b{display:none}' +
      'html.msnuevo.msp-on #mspx{margin:0 0 4px;padding:0;border:0;box-shadow:none;background:none;max-width:none}' +
      'html.msnuevo.msp-on #mspx .t{justify-content:flex-start;gap:14px}' +
      'html.msnuevo.msp-on #mspx .t>div{display:flex;align-items:center;gap:8px}' +
      'html.msnuevo.msp-on #mspx small{margin:0}' +
      'html.msnuevo.msp-on .section-single-product .breadcrumbs{display:none}' +
      'html.msnuevo .section-single-product h1.js-product-name{margin:0 0 4px}' +
    '}';

  // alto del aviso nativo que reemplazamos, medido antes de ocultarlo
  var slot = d.querySelector('[data-nubesdk-slot="before_main_content"]');
  var altoBarra = slot ? slot.offsetHeight : 0;
  if (altoBarra < 28 || altoBarra > 90) altoBarra = 36;

  var st = d.createElement('style'); st.id = 'msenc-css'; st.textContent = css; (d.head || H).appendChild(st);

  /* Barra de aviso */
  var path = location.pathname;
  function texto() {
    var V = window.msViaje;
    if (!V) return null;
    return { href: V.url, html: '<span><b>Kit Viaje</b>&nbsp;·&nbsp;' + V.pct + '% menos&nbsp;·&nbsp;<u>Ver qué trae</u><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></span>' };
  }
  var t = texto();
  var bar = null;
  if (t) {
    bar = d.createElement(t.href ? 'a' : 'div');
    bar.id = 'msnb';
    if (t.href) {
      bar.href = t.href;
      bar.addEventListener('click', function (e) {
        var p = d.getElementById('msp');
        if (p && path.indexOf('/productos/localizador-mysearch') === 0) { e.preventDefault(); d.dispatchEvent(new CustomEvent('ms:kit')); }
      });
    }
    bar.innerHTML = t.html;
    bar.style.height = altoBarra + 'px';
  }

  function norm(p) { return (p || '').replace(/\/+$/, '').toLowerCase(); }
  function marcar() {
    var p = norm(path);
    if (!p) return;
    var links = d.querySelectorAll(HD + ' .nav-list-link,#nav-hamburger .nav-list-link');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], h;
      var raw = a.getAttribute('href') || '';
      if (!raw || raw.charAt(0) === '#' || /^(javascript|mailto|tel):/i.test(raw)) continue;
      try { h = norm(new URL(raw, location.href).pathname); } catch (e) { continue; }
      if (!h || p !== h) continue;
      a.classList.add('msnav-on');
      a.setAttribute('aria-current', 'page');
      var li = a.closest('li');
      while (li) {
        li.classList.add('msnav-on');
        var up = li.parentNode && li.parentNode.closest ? li.parentNode.closest('li') : null;
        var pa = up && up.querySelector(':scope>.nav-item-container>a,:scope>a');
        if (pa) pa.classList.add('msnav-on');
        li = up;
      }
    }
  }

  /* Menu lateral: submenus plegables dentro del panel, redes abajo. Se marca html.msmn-on recien al terminar. */
  var ICO_WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.5A10 10 0 1 0 12 2zm0 18.1c-1.5 0-3-.4-4.2-1.2l-.3-.2-2.9.9.9-2.8-.2-.3A8.1 8.1 0 1 1 12 20.100zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100-.7-.3-1.500-.8-2.200-1.700-.5-.6-.9-1.200-1-1.400-.1-.2 0-.3.100-.5l.4-.4.2-.4v-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.2.300-.9.900-.9 2.200s.9 2.500 1 2.700c.1.200 1.800 2.800 4.400 3.900 1.600.7 2.200.7 3 .6.500-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.2-1.200-.1-.1-.3-.2-.5-.3z"/></svg>';
  var ICO_IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.500 2h9A5.500 5.500 0 0 1 22 7.500v9a5.500 5.500 0 0 1-5.500 5.500h-9A5.500 5.500 0 0 1 2 16.500v-9A5.500 5.500 0 0 1 7.500 2zm0 2A3.500 3.500 0 0 0 4 7.500v9A3.500 3.500 0 0 0 7.500 20h9a3.500 3.500 0 0 0 3.500-3.500v-9A3.500 3.500 0 0 0 16.500 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.200-3.200a1.200 1.200 0 1 1 0 2.400 1.200 1.200 0 0 1 0-2.400z"/></svg>';
  function menuLateral() {
    var nav = d.getElementById('nav-hamburger');
    if (!nav || nav.getAttribute('data-msmn')) return;
    var subs = nav.querySelectorAll('.item-with-subitems');
    if (!nav.querySelector('.nav-list') || !nav.querySelector('.modal-footer')) throw new Error('menu sin la estructura esperada');
    nav.setAttribute('data-msmn', '1');
    function medir(li, abrir) {
      var ul = li.querySelector(':scope>.js-menu-panel');
      li.classList.toggle('msmn-open', abrir);
      var a = li.querySelector(':scope>.js-toggle-menu-panel');
      if (a) a.setAttribute('aria-expanded', abrir ? 'true' : 'false');
      if (ul) ul.style.maxHeight = abrir ? ul.scrollHeight + 'px' : '';
    }
    for (var i = 0; i < subs.length; i++) {
      var a0 = subs[i].querySelector(':scope>.js-toggle-menu-panel');
      if (a0) { a0.setAttribute('role', 'button'); a0.setAttribute('aria-expanded', 'false'); }
      if (subs[i].querySelector('.msnav-on')) medir(subs[i], true);
    }
    // En captura, antes que el tema: el submenu se pliega aca en vez de deslizar una lamina nueva.
    nav.addEventListener('click', function (e) {
      if (!nav.getAttribute('data-msmn')) return;
      var a = e.target.closest ? e.target.closest('.js-toggle-menu-panel') : null;
      if (!a || !nav.contains(a)) return;
      var li = a.closest('.item-with-subitems');
      if (!li) return;
      e.preventDefault(); e.stopPropagation();
      medir(li, !li.classList.contains('msmn-open'));
    }, true);
    var ft = nav.querySelector('.modal-footer');
    if (!ft.querySelector('.msmn-redes')) {
      var wa = d.querySelector('a[href*="wa.me"],a[href*="api.whatsapp.com"],a[href*="web.whatsapp.com"]');
      var ig = d.querySelector('a[href*="instagram.com"]');
      if (wa || ig) {
        var row = d.createElement('div'); row.className = 'msmn-redes';
        if (wa) { var w = d.createElement('a'); w.href = wa.href; w.target = '_blank'; w.rel = 'noopener'; w.innerHTML = ICO_WA + 'WhatsApp'; row.appendChild(w); }
        if (ig) { var g = d.createElement('a'); g.href = ig.href; g.target = '_blank'; g.rel = 'noopener'; g.innerHTML = ICO_IG + 'Instagram'; row.appendChild(g); }
        ft.insertBefore(row, ft.firstChild);
      }
    }
    H.classList.add('msmn-on');
  }

  function poner() {
    var hd = d.querySelector(HD);
    if (bar && hd && hd.parentNode && !d.getElementById('msnb')) { hd.parentNode.insertBefore(bar, hd); H.classList.add('msenc-bar'); }
    marcar();
    try { if (window.msFallaMenu) throw new Error('prueba'); menuLateral(); } catch (e) { deshacerMenu(); if (window.console) console.error('ms menu', e); }
    var ck = d.querySelector('.js-notification-cookie-banner .col');
    if (ck && !ck.getAttribute('data-ms')) { ck.setAttribute('data-ms', '1'); ck.textContent = 'Usamos cookies para que la tienda funcione.'; }
  }
  // Nada queda fijo al bajar (ni fotos ni columna de compra): al dueño no le gusta que se muevan solas.
  function arrancar() {
    try { poner(); } catch (e) { deshacer(); }
  }
  if (d.body) arrancar(); else d.addEventListener('DOMContentLoaded', arrancar);
  } catch (e) { deshacer(); }
  function deshacer() {
    var s = d.getElementById('msenc-css'), b = d.getElementById('msnb');
    if (s && s.parentNode) s.parentNode.removeChild(s);
    if (b && b.parentNode) b.parentNode.removeChild(b);
    H.classList.remove('msenc-bar');
    deshacerMenu();
  }
  function deshacerMenu() {
    H.classList.remove('msmn-on');
    var n = d.getElementById('nav-hamburger');
    if (n) {
      n.removeAttribute('data-msmn');
      [].forEach.call(n.querySelectorAll('.msmn-redes'), function (e) { e.parentNode.removeChild(e); });
      [].forEach.call(n.querySelectorAll('.msmn-open'), function (e) { e.classList.remove('msmn-open'); });
      [].forEach.call(n.querySelectorAll('.js-menu-panel'), function (e) { e.style.maxHeight = ''; });
    }
  }
}();

} catch (e) { if (window.console) console.error('ms.js: encabezado.js', e); }

/* ---- portadas.js ---- */
try {
/* My Search · carrusel de portadas de la home (el nativo del tema Lima) y tarjetas de usos "¿Qué querés cuidar?". Dirección de arte §1.4 y §1.5.
   Corre solo con window.msNuevo y solo en la home. No arma nada nuevo: ajusta el swiper del tema.
   - Puntos dentro de la imagen, abajo al centro a 16 px (inactivos 6x6 translúcidos, activo barra 20x6), sin la franja crema de abajo. Con una sola portada, sin puntos ni flechas.
   - Sin pase automático.
   - Precarga de las dos portadas que siguen, para que no lleguen vacías.
   - Botón del texto (si la portada lo trae en HTML): blanco, azul, alto 44, radio 10, chevron de trazo en lugar de "→".
   - Usos: sombra del sistema, :active scale(.98), hover PC con la foto a scale(1.04).
   Falla abierta: html.mspo-on (que cambia el aspecto) se pone recién cuando se encontró el swiper; si algo falla se saca. */
!function () {
  if (!window.msNuevo) return;
  if (location.pathname !== '/' && location.pathname !== '') return;
  var d = document, H = d.documentElement;
  if (d.getElementById('mspo-css')) return;

  var VARS = ':root{--ms-azul:#13294b;--ms-azul-70:#5a6880;--ms-linea:rgba(19,41,75,.09);--ms-hueso:#efece3;--ms-r-card:14px;--ms-r-ctl:10px;' +
    '--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s2:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22)}';
  if (!d.getElementById('ms-vars')) { var v = d.createElement('style'); v.id = 'ms-vars'; v.textContent = VARS; (d.head || H).appendChild(v); }

  var O = 'html.mspo-on ';
  var P = O + '.js-swiper-home-pagination-mobile,' + O + '.js-swiper-home-pagination';
  var css =
    O + '.js-home-mobile-slider-visibility,' + O + '.js-home-main-slider-visibility{position:relative}' +
    P + '{position:absolute!important;left:0;right:0;bottom:16px;top:auto;z-index:10;display:flex!important;justify-content:center;align-items:center;gap:6px;width:auto!important;height:6px;margin:0!important;padding:0!important;line-height:0;transform:none!important;pointer-events:none}' +
    P.split(',').map(function (s) { return s + ' .swiper-pagination-bullet'; }).join(',') + '{width:6px;height:6px;margin:0!important;border-radius:50%;background:rgba(255,255,255,.5);opacity:1;transition:width .2s,background-color .2s;pointer-events:auto}' +
    P.split(',').map(function (s) { return s + ' .swiper-pagination-bullet-active'; }).join(',') + '{width:20px;border-radius:3px;background:#fff}' +
    O + '.mspo-uno~.js-swiper-home-control,' + O + '.mspo-uno .js-swiper-home-control{display:none!important}' +
    /* flechas de PC: las mismas de la galería */
    '@media(min-width:768px){' +
      O + '.js-swiper-home-prev,' + O + '.js-swiper-home-next{width:40px!important;height:40px!important;margin-top:0;border:0!important;border-radius:50%;background:#fff!important;color:var(--ms-azul)!important;box-shadow:var(--ms-s1);transition:box-shadow .16s}' +
      O + '.js-swiper-home-prev:hover,' + O + '.js-swiper-home-next:hover{box-shadow:var(--ms-s2)}' +
      O + '.js-swiper-home-prev svg,' + O + '.js-swiper-home-next svg{width:20px;height:20px;fill:currentColor!important;color:var(--ms-azul)!important}' +
    '}' +
    /* botón dentro de la portada */
    O + '.section-slider-home .swiper-text .btn{display:inline-flex!important;align-items:center;gap:6px;height:44px;padding:0 18px;border:0;border-radius:var(--ms-r-ctl);background:#fff!important;color:var(--ms-azul)!important;font:700 15px/1 "Plus Jakarta Sans",Inter,sans-serif;text-transform:none;letter-spacing:0}' +
    O + '.section-slider-home .swiper-text .btn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}' +
    /* usos */
    'html.msnuevo [data-store="home-banner-categories"] .js-textbanner-image-container{border-radius:var(--ms-r-card);overflow:hidden;box-shadow:var(--ms-s1)}' +
    'html.msnuevo [data-store="home-banner-categories"] .textbanner-link{display:block;transition:transform .16s;-webkit-tap-highlight-color:transparent}' +
    'html.msnuevo [data-store="home-banner-categories"] .textbanner-link:active{transform:scale(.98)}' +
    'html.msnuevo [data-store="home-banner-categories"] .textbanner-image-effect{transition:transform .4s}' +
    '@media(hover:hover){html.msnuevo [data-store="home-banner-categories"] .textbanner-link:hover .textbanner-image-effect{transform:scale(1.04)}}';
  var st = d.createElement('style'); st.id = 'mspo-css'; st.textContent = css; (d.head || H).appendChild(st);

  var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  function botones(el) {
    [].forEach.call(el.querySelectorAll('.swiper-text .btn'), function (b) {
      if (b.getAttribute('data-ms')) return;
      b.setAttribute('data-ms', '1');
      var t = b.textContent.replace(/\s*(→|->)\s*$/, '');
      if (t !== b.textContent) { b.textContent = t; b.insertAdjacentHTML('beforeend', CHEV); }
    });
  }

  var hechos = {}, intentos = 0;
  function uno(sel) {
    var el = d.querySelector(sel), sw = el && el.swiper;
    if (sw && !hechos[sel] && sw.autoplay && sw.autoplay.running) { try { sw.autoplay.stop(); } catch (e) {} }
    if (!sw || hechos[sel] || !sw.slides || !sw.slides.length) return false;
    hechos[sel] = 1;
    // El tema arranca el pase automático un rato después de iniciar: se frena cada vez que arranca.
    function frenar() { try { if (sw.autoplay && sw.autoplay.running) sw.autoplay.stop(); } catch (e) {} }
    sw.on('autoplayStart', function () { setTimeout(frenar, 0); });
    [0, 800, 2500, 6000].forEach(function (ms) { setTimeout(frenar, ms); });
    var reales = el.querySelectorAll('.swiper-slide:not(.swiper-slide-duplicate)').length;
    if (reales < 2 && el.parentNode) el.parentNode.classList.add('mspo-uno');
    function pre() {
      try { for (var k = 1; k <= 2; k++) sw.lazy.loadInSlide((sw.activeIndex || 0) + k); } catch (e) {}
      botones(el);
    }
    sw.on('slideChange', pre);
    pre();
    return true;
  }
  function buscar() {
    var ok = false;
    try {
      ok = uno('.js-home-slider-mobile') | uno('.js-home-slider');
      if (ok) H.classList.add('mspo-on');
    } catch (e) {
      H.classList.remove('mspo-on');
      if (window.console) console.error('ms portadas', e);
      return;
    }
    if (++intentos < 50 && !(hechos['.js-home-slider-mobile'] && hechos['.js-home-slider'])) setTimeout(buscar, 200);
  }
  if (d.querySelector('[data-store="home-slider"]')) buscar();
  else d.addEventListener('DOMContentLoaded', buscar);
}();

} catch (e) { if (window.console) console.error('ms.js: portadas.js', e); }

/* ---- home-nueva.js ---- */
try {
/* My Search · home más corta para celular (versión nueva, sin Wigy).
   Corre solo con window.msNuevo y solo en la home. Orden final (con CSS `order`, sin mover nodos del tema):
   carrusel · franja de confianza · Elegí el tuyo (Localizador y Tarjeta) · franja del Kit · accesorios · ¿Qué querés cuidar? (videos) ·
   reseñas · preguntas frecuentes · Matías y Franco · (Instagram, fuera del contenedor).
   Precios, fotos y enlaces se leen de las tarjetas nativas de "productos destacados"; lo que no está en la página va en CFG.
   Falla abierta: la clase html.mshn-on (que oculta lo repetido y reordena) se pone recién cuando todo se dibujó bien. */
!function () {
  if (!window.msNuevo) return;
  if (location.pathname !== '/' && location.pathname !== '') return;
  if (window.__msHN) return;
  window.__msHN = 1;

  var d = document, H = d.documentElement;
  // Tiendanube no deja editar el título de la portada sin cambiarle el nombre a la tienda. Google lee este.
  d.title = 'Localizador para iPhone y Android sin abono | MySearch';
  var CFG = {
    usos: 'https://media.mysearchoficial.com/explica/home-uso-',
    resenas: '4,8 · 467 reseñas',
    envioDesde: 95000,
    transf: 0.10,
    kit: { precio: 149800, locs: 2, tarjs: 2, keytags: 2 },
    pack3: { loc: 111900, tarj: 139900 },
    // Solo si la tarjeta nativa no trae el dato.
    precios: { loc: 49900, tarj: 59900, keytag: 6900 },
    locUrl: '/productos/localizador-mysearch/',
    despacho: 'Despachamos de lunes a viernes; si comprás antes de las 13 h, sale ese mismo día',
    // Reseñas reales, transcritas tal cual (nombre solo si el cliente lo dio; el apellido, tapado).
    res: [
      ['Probé el localizador que portaba mi perro que estaba acá desde muy lejos, Madrid, Roma y funcionaba muy bien.', 'WhatsApp', 'nov 2026', 'Aníbal D.'],
      ['Lo tengo en mi camioneta y súper funciona', 'Instagram', 'oct 2026'],
      ['Lo estoy probando espectacular, anda muy bien', 'WhatsApp', 'oct 2026']
    ],
    // Capturas originales para "Ver las 467 reseñas" (sin las dos conversaciones con nombre y apellido).
    capturas: [['s-015', 'Instagram', 'nov 2026'], ['s-003', 'WhatsApp', 'sep 2026'], ['s-016', 'Instagram', 'oct 2026'], ['s-017', 'Instagram', 'oct 2026'], ['s-018', 'Instagram', 'oct 2026'],
      ['s-019', 'Instagram', 'oct 2026'], ['s-020', 'Instagram', 'oct 2026'], ['s-021', 'Instagram', 'oct 2026'], ['s-022', 'Instagram', 'oct 2026'], ['s-002', 'WhatsApp', 'oct 2026'],
      ['s-004', 'WhatsApp', 'sep 2026'], ['s-005', 'WhatsApp', 'oct 2026']],
    capUrl: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-resena-'
  };

  var IC = {
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    ok: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
    chev: '<path d="m9 6 6 6-6 6"/>'
  };
  function svg(k, s, w) { return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.75) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IC[k] + '</svg>'; }
  function estrellas(n, t) { var h = ''; for (var i = 0; i < n; i++) h += '<svg viewBox="0 0 24 24" width="' + t + '" height="' + t + '" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>'; return h; }
  var WA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path d="M12 4.6a7.4 7.4 0 0 0-6.3 11.2L4.6 19.6l3.9-1a7.4 7.4 0 1 0 3.5-14z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.3 8.6c.3-.4.7-.3.9 0l.7 1.1c.2.3.1.6-.1.8l-.4.5c.5 1 1.3 1.8 2.4 2.4l.5-.4c.2-.2.6-.3.8-.1l1.1.7c.3.2.4.6.1.9-.7.9-1.7 1.1-2.7.7-2.2-.8-3.6-2.3-4.3-4.3-.2-.8.2-1.5 1-2.3z" fill="#fff"/></svg>';
  var IG = '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="mshng" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".3" stop-color="#fa7e1e"/><stop offset=".55" stop-color="#d62976"/><stop offset=".8" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#mshng)"/><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.1" cy="7.9" r="1" fill="#fff"/></svg>';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function num(t) { var m = String(t || '').match(/\$\s*([\d.]+)(?:,(\d{1,2}))?/); return m ? Math.round(parseFloat(m[1].replace(/\./g, '') + '.' + (m[2] || '0'))) : 0; }
  function money(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function $(s, r) { return (r || d).querySelector(s); }

  /* ---- datos: tarjetas nativas de productos destacados (sin los duplicados del carrusel) ---- */
  function leer() {
    var F = $('[data-store="home-products-featured"]');
    if (!F) return null;
    var out = [];
    [].slice.call(F.querySelectorAll('.js-item-product')).forEach(function (t) {
      if (t.closest('.swiper-slide-duplicate')) return;
      var n = (($('.js-item-name', t) || {}).textContent || '').trim();
      if (!n) return;
      var a = $('a[href*="/productos/"]', t), img = $('img', t);
      var ss = img && (img.getAttribute('data-srcset') || img.getAttribute('srcset')) || '', src = '', best = 0;
      ss.split(',').forEach(function (x) {
        var p = x.trim().split(/\s+/), w = parseInt(p[1], 10);
        if (p[0] && w > best && w <= 640) { best = w; src = p[0]; }
      });
      if (!src && img) src = img.getAttribute('data-src') || img.getAttribute('src') || '';
      if (src.indexOf('data:') === 0) src = '';
      if (src.indexOf('//') === 0) src = 'https:' + src;
      var txt = t.textContent.replace(/\s+/g, ' ');
      var m3 = txt.match(/3 por \$[\d.]+/);
      out.push({ n: n, u: a ? a.getAttribute('href') : '', i: src, p: num(($('.js-price-display', t) || {}).textContent), x3: m3 ? m3[0] : '' });
    });
    return out;
  }
  function buscar(lista, re) { for (var i = 0; i < lista.length; i++) if (re.test(lista[i].n)) return lista[i]; return null; }

  /* ---- CSS ---- */
  var AZ = '#13294b', LIMA = '#d6f367', RJ = '#E3262F', FD = '#f7f5ef', TX = '#4a5170';
  var C = 'html.mshn-on ';
  var css =
    ':root{--ms-azul:#13294b;--ms-azul-hondo:#0c1c36;--ms-azul-70:#5a6880;--ms-azul-45:#8d97a8;--ms-linea:rgba(19,41,75,.09);--ms-linea-2:rgba(19,41,75,.16);--ms-fondo:#f7f5ef;--ms-hueso:#efece3;--ms-lima:#d6f367;--ms-rojo:#E3262F;--ms-rojo-hondo:#c01d25;--ms-negro:#0b0b0c;--ms-ok:#1f8a4c;--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s2:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22);--ms-ease:cubic-bezier(.2,.7,.2,1);interpolate-size:allow-keywords}' +
    /* orden y limpieza (solo con html.mshn-on) */
    C + '.js-home-sections-container{display:flex;flex-direction:column}' +
    C + '.js-home-sections-container>*{min-width:0;max-width:100%}' +
    C + '.section-slider-home{order:1}' +
    C + '.mshn-conf{order:2}' +
    C + '#mshn-elegi{order:3}' +
    C + '#mshn-kit{order:4}' +
    C + '#mshn-acc{order:5}' +
    C + '#mshn-vid{order:6}' +
    C + '[data-store="home-banner-categories"]{order:7}' +
    C + 'body.template-home .js-home-sections-container>[data-store="home-banner-categories"]{order:7}' +
    C + '#mshn-rv{order:8}' +
    /* el CSS del tema les pone order con más especificidad: por eso el selector largo */
    C + 'body.template-home .js-home-sections-container>#msfaq{order:9}' +
    C + 'body.template-home .js-home-sections-container>[data-store="home-image-text-module"]{order:10}' +
    C + '.js-nubesdk-slot{order:20}' +
    C + '#msel,' + C + '#mscmp,' + C + '#ms3p,' + C + '.section-video-home,' + C + '.section-informative-banners,' + C + 'section.msrv,' + C + '[data-store="home-products-featured"],' + C + '.mshn-off{display:none!important}' +
    /* franja de confianza: grilla 2x2 (4 en PC), sin caja */
    '.mshn-conf{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--ms-linea);border-bottom:1px solid var(--ms-linea);font-family:Inter,sans-serif;color:var(--ms-azul)}' +
    '.mshn-conf .c{display:flex;flex-direction:column;align-items:center;gap:2px;padding:16px;text-align:center;border-right:1px solid var(--ms-linea);border-bottom:1px solid var(--ms-linea)}' +
    '.mshn-conf .c:nth-child(2n){border-right:0}.mshn-conf .c:nth-child(n+3){border-bottom:0}' +
    '.mshn-conf .c svg{width:18px;height:18px;margin-bottom:4px}' +
    '.mshn-conf .c b{font:600 13px/1.3 Inter,sans-serif}.mshn-conf .c span{font:400 12px/1.3 Inter,sans-serif;color:var(--ms-azul-70)}' +
    /* bloques propios */
    '.mshn{padding:24px 16px;box-sizing:border-box;font-family:Inter,sans-serif;color:var(--ms-azul)}' +
    '.mshn .w{max-width:1120px;margin:0 auto}' +
    '.mshn h2{font:700 22px/1.2 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.02em;margin:0 0 4px;color:var(--ms-azul);text-transform:none}' +
    '.mshn .sb{margin:0 0 16px;font:400 14px/1.45 Inter,sans-serif;color:var(--ms-azul-70)}' +
    /* elegí el tuyo */
    '.mshn-g{display:grid;grid-template-columns:1fr 1fr;gap:16px}' +
    '.mshn-c{display:flex;flex-direction:column;background:#fff;border:1px solid var(--ms-linea);border-radius:14px;box-shadow:var(--ms-s1);overflow:hidden;min-width:0}' +
    '.mshn-c .im{display:block;aspect-ratio:1/1;background:#faf8f4 center/contain no-repeat}' +
    '.mshn-c .bd{display:flex;flex-direction:column;flex:1;padding:16px}' +
    '.mshn-c .tg{align-self:flex-start;height:20px;padding:0 7px;border-radius:4px;margin-bottom:8px;font:700 10.5px/20px Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase}' +
    '.mshn-c .tg.of{background:var(--ms-lima);color:var(--ms-azul)}' +
    '.mshn-c .tg.nu{background:var(--ms-azul);color:#fff}' +
    '.mshn-c .nm{font:700 16px/1.25 "Plus Jakarta Sans",Inter,sans-serif;margin:0 0 4px;min-height:40px}' +
    '.mshn-c .pr{font:800 24px/1 "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.01em}' +
    '.mshn-c .pr small{display:block;margin-top:4px;font:500 12.5px/1.2 Inter,sans-serif;letter-spacing:0;color:var(--ms-azul-70)}' +
    '.mshn-c .pt{margin-top:4px;font:500 13px/1.3 Inter,sans-serif;color:var(--ms-azul-70);font-variant-numeric:tabular-nums}' +
    '.mshn-c .of3{margin-top:4px;font:600 12.5px/1.3 Inter,sans-serif;color:var(--ms-azul-70);min-height:16px}' +
    '.mshn-c dl{margin:12px 0 16px;padding:0}' +
    '.mshn-c dl>div{padding:8px 0;border-top:1px solid var(--ms-linea)}.mshn-c dl>div:first-child{border-top:0;padding-top:0}' +
    '.mshn-c dt{font:600 10.5px/1 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--ms-azul-70)}' +
    '.mshn-c dd{margin:4px 0 0;font:400 13.5px/1.35 Inter,sans-serif;color:var(--ms-azul)}' +
    '.mshn-btn{display:flex;align-items:center;justify-content:center;margin-top:auto;height:44px;border-radius:10px;font:700 15px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;text-decoration:none;text-align:center;padding:0 12px;box-sizing:border-box;transition:background-color .16s var(--ms-ease),transform .16s var(--ms-ease)}' +
    '.mshn-btn.a{background:var(--ms-azul);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 8px 20px -8px rgba(19,41,75,.55)}' +
    /* botones principales: llenos, más altos y con flecha, para que se lean como la acción de la tarjeta */
    '.mshn-btn{height:52px;font-size:16px;gap:8px}' +
    '.mshn-btn:after{content:"";flex:none;width:18px;height:18px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12h14M13 6l6 6-6 6%27/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .16s var(--ms-ease)}' +
    '@media(hover:hover){.mshn-btn:hover:after{transform:translateX(3px)}}' +
    '.mshn-btn.a{box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 10px 24px -8px rgba(19,41,75,.7)}' +
    '@media(hover:hover){.mshn-btn.a:hover{background:var(--ms-azul-hondo)}}.mshn-btn:active{transform:scale(.98)}' +
    '.mshn-btn:focus-visible,.mshn-k a:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}' +
    /* kit: la tarjeta de la ficha (banda roja + cuerpo negro) */
    '#mshn-kit{padding:8px 16px 24px}' +
    '.mshn-k{max-width:1120px;margin:0 auto;border-radius:14px;overflow:hidden;background:var(--ms-negro);color:#fff;box-shadow:var(--ms-s1);font-family:Inter,sans-serif}' +
    '.mshn-k .bn{display:flex;align-items:center;justify-content:space-between;gap:12px;height:30px;padding:0 16px;background:var(--ms-rojo);font:700 11px/1 Inter,sans-serif;letter-spacing:.08em;text-transform:uppercase}' +
    '.mshn-k .bn span{display:inline-flex;align-items:center;gap:6px}.mshn-k .bn svg{width:14px;height:14px}' +
    '.mshn-k .bd{display:flex;flex-direction:column;gap:14px;padding:16px}' +
    '.mshn-k .t b{display:block;font:700 17px/1.25 "Plus Jakarta Sans",Inter,sans-serif}' +
    '.mshn-k .t span{display:block;margin-top:4px;font:400 13.5px/1.4 Inter,sans-serif;color:rgba(255,255,255,.72)}' +
    '.mshn-k .t strong{font:800 15px/1 "Plus Jakarta Sans",Inter,sans-serif;color:#fff}' +
    '.mshn-k .cx{display:flex;align-items:center;gap:8px}' +
    '.mshn-k .cx i{flex:none;width:40px;height:40px;border-radius:10px;background:#1c1c1e center/contain no-repeat}.mshn-k .cx u{text-decoration:none;font:600 14px/1 Inter,sans-serif;color:rgba(255,255,255,.4)}' +
    '.mshn-k a{display:flex;align-items:center;justify-content:center;height:44px;padding:0 22px;border-radius:10px;background:var(--ms-rojo);color:#fff;font:700 15px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;text-decoration:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 8px 20px -8px rgba(227,38,47,.55);transition:background-color .16s var(--ms-ease),transform .16s var(--ms-ease)}' +
    '@media(hover:hover){.mshn-k a:hover{background:var(--ms-rojo-hondo)}}.mshn-k a:active{transform:scale(.98)}' +
    /* usos nativos, más bajos */
    C + '[data-store="home-banner-categories"]{padding:28px 0 0}' +
    C + '[data-store="home-banner-categories"] h2{font:800 22px/1.2 "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';letter-spacing:-.02em;margin:0}' +
    C + '[data-store="home-banner-categories"] .row.mb-3{margin-bottom:12px!important;padding-bottom:0!important}' +
    C + '[data-store="home-banner-categories"] .js-textbanner-image-container{border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(19,41,75,.09)}' +
    '@media(max-width:767px){' +
      C + '[data-store="home-banner-categories"] .js-banners-mobile .js-textbanner-image-container{aspect-ratio:1/1.12;background:#eef0f4}' +
      C + '[data-store="home-banner-categories"] .js-banners-mobile img.js-textbanner-image{height:100%;width:100%;object-fit:cover;object-position:center bottom}' +
    '}' +
    /* reseñas */
    '#mshn-rv .rvh{margin:0 0 16px}#mshn-rv .rvh h2{margin:0 0 8px}' +
    '#mshn-rv .top{display:flex;align-items:center;gap:8px;margin:0;font:400 13px/1 Inter,sans-serif;color:var(--ms-azul-70)}' +
    '#mshn-rv .top b{font:800 28px/1 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul);letter-spacing:-.02em}' +
    '#mshn-rv .st{display:inline-flex;gap:2px;color:#f5a524}' +
    '#mshn-rv .rv{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 2px 10px;margin:0 -2px}#mshn-rv .rv::-webkit-scrollbar{display:none}' +
    /* usos en video: 2x2 en celular, 4 en fila en PC */
    '.mshn-v{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0;padding:0;list-style:none}' +
    '.mshn-v figure{position:relative;margin:0;aspect-ratio:4/5;border-radius:14px;overflow:hidden;background:#e9e5da;box-shadow:var(--ms-s1)}' +
    '.mshn-v video{display:block;width:100%;height:100%;object-fit:cover}' +
    '.mshn-v a{display:block;height:100%;color:#fff;text-decoration:none;-webkit-tap-highlight-color:transparent}.mshn-v video{pointer-events:none}' +
    '.mshn-v .cp{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;justify-content:space-between;gap:8px;padding:28px 12px 12px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.6));color:#fff;font:700 14px/1.2 "Plus Jakarta Sans",Inter,sans-serif}' +
    '.mshn-v .cp svg{flex:none;width:16px;height:16px;transition:transform .16s var(--ms-ease)}' +
    '.mshn-v a[href]{transition:transform .16s var(--ms-ease)}.mshn-v a[href]:active{transform:scale(.98)}.mshn-v a:focus-visible{outline:3px solid #fff;outline-offset:-5px;border-radius:14px}' +
    '@media(hover:hover){.mshn-v video{transition:transform .4s}.mshn-v a[href]:hover video{transform:scale(1.04)}.mshn-v a[href]:hover .cp svg{transform:translateX(3px)}}' +
    '@media(min-width:768px){.mshn-v{grid-template-columns:repeat(4,1fr);gap:16px}.mshn-v .cp{padding:40px 16px 16px;font-size:16px}}' +
    /* los usos en video llevan a su categoría: la fila de fotos del tema sobra */
    C.trim() + '.mshn-uso [data-store="home-banner-categories"]{display:none!important}' +
    '#mshn-rv figure{flex:0 0 280px;max-width:86%;scroll-snap-align:start;margin:0;display:flex;flex-direction:column;gap:12px;min-height:168px;padding:16px;background:#fff;border:1px solid var(--ms-linea);border-radius:14px;box-shadow:var(--ms-s1);box-sizing:border-box}' +
    '#mshn-rv blockquote{margin:0;padding:0;border:0;quotes:none;font:400 15px/1.5 Inter,sans-serif;font-style:normal;color:var(--ms-azul);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}' +
    '#mshn-rv figcaption{display:flex;align-items:center;gap:10px;margin-top:auto}' +
    '#mshn-rv .av{flex:none;width:28px;height:28px;border-radius:50%;background:var(--ms-hueso);display:flex;align-items:center;justify-content:center;font:700 12px/1 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)}#mshn-rv .av svg{width:16px;height:16px}' +
    '#mshn-rv .pie{display:flex;flex-direction:column;gap:2px;min-width:0}#mshn-rv .pie b{font:600 13px/1.2 Inter,sans-serif}' +
    '#mshn-rv .or{display:flex;align-items:center;gap:5px;white-space:nowrap;font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-70)}#mshn-rv .or svg{width:12px;height:12px;flex:none}' +
    '#mshn-rv .ln{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:0;padding:0;border:0;background:none;color:var(--ms-azul);font:600 14px/1 Inter,sans-serif;cursor:pointer}' +
    '#mshn-rv .ln svg{transition:transform .16s var(--ms-ease)}@media(hover:hover){#mshn-rv .ln:hover{text-decoration:underline;text-underline-offset:4px}#mshn-rv .ln:hover svg{transform:translateX(2px)}}' +
    '.mshn-m{position:fixed;inset:0;z-index:100000;display:none;overflow-y:auto;padding:24px 12px;background:rgba(11,11,12,.48);font-family:Inter,sans-serif}.mshn-m.on{display:block}' +
    '.mshn-mb{position:relative;box-sizing:border-box;max-width:560px;margin:0 auto;padding:16px;background:var(--ms-fondo);border-radius:14px;box-shadow:var(--ms-s2)}' +
    '.mshn-mb h3{margin:0 40px 12px 0;font:700 20px/1.2 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)}' +
    '.mshn-mb .x{position:absolute;top:8px;right:8px;display:flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border:0;background:none;color:var(--ms-azul);cursor:pointer}.mshn-mb .x svg{width:20px;height:20px}' +
    '.mshn-mb .it{margin:0 0 12px}.mshn-mb .it img{display:block;width:100%;height:auto;border-radius:10px}' +
    '.mshn-mb .or{display:flex;align-items:center;gap:5px;margin-top:6px;font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-70)}.mshn-mb .or svg{width:12px;height:12px}' +
    /* preguntas: el mismo acordeón de filetes de la ficha */
    C + '#msfaq{padding:24px 0}' +
    C + '#msfaq .w{max-width:1120px;padding:0 16px}' +
    C + '#msfaq h2{font:700 22px/1.2 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.02em;margin:0 0 4px}' +
    C + '#msfaq .sb{font:400 14px/1.45 Inter,sans-serif;color:var(--ms-azul-70);margin:0 0 16px}' +
    C + '#msfaq details{padding:0;border-top:1px solid var(--ms-linea);border-bottom:0}' +
    C + '#msfaq details:last-of-type{border-bottom:1px solid var(--ms-linea)}' +
    C + '#msfaq summary{box-sizing:border-box;align-items:center;gap:12px;min-height:56px;padding:16px 0;font:600 15.5px/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)}' +
    C + '#msfaq summary::-webkit-details-marker{display:none}' +
    C + '#msfaq summary::after,' + C + '#msfaq details[open] summary::after{content:"";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s var(--ms-ease)}' +
    C + '#msfaq details[open] summary::after{transform:rotate(45deg)}' +
    C + '#msfaq summary:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}' +
    C + '#msfaq details p{max-width:680px;margin:0;padding:0 32px 18px 0;font:400 15px/1.6 Inter,sans-serif;color:var(--ms-azul-70)}' +
    '@supports selector(::details-content){' + C + '#msfaq details::details-content{block-size:0;overflow:clip;transition:block-size .24s var(--ms-ease),content-visibility .24s allow-discrete}' + C + '#msfaq details[open]::details-content{block-size:auto}}' +
    C + '#msfaq .wa{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-top:24px;padding:0 16px;border:1.5px solid var(--ms-linea-2);border-radius:10px;background:#fff;font:700 14.5px/1 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)!important;text-decoration:none!important}' +
    C + '#msfaq .wa:before{content:"";width:18px;height:18px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Ccircle cx=%2712%27 cy=%2712%27 r=%2712%27 fill=%27%2325D366%27/%3E%3Cpath d=%27M12 4.6a7.4 7.4 0 0 0-6.3 11.2L4.6 19.6l3.9-1a7.4 7.4 0 1 0 3.5-14z%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%271.6%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M9.3 8.6c.3-.4.7-.3.9 0l.7 1.1c.2.3.1.6-.1.8l-.4.5c.5 1 1.3 1.8 2.4 2.4l.5-.4c.2-.2.6-.3.8-.1l1.1.7c.3.2.4.6.1.9-.7.9-1.7 1.1-2.7.7-2.2-.8-3.6-2.3-4.3-4.3-.2-.8.2-1.5 1-2.3z%27 fill=%27%23fff%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    /* matías y franco y reseñas: separación pareja */
    C + 'section.msrv{margin-top:0}' +
    '@media(max-width:1023px){' + C + '.mshn-fq{display:none!important}}' +
    /* PC: título y WhatsApp a la izquierda, las preguntas ocupan el resto */
    '@media(min-width:1024px){' + C + '#msfaq .w{display:grid;grid-template-columns:300px minmax(0,1fr);grid-template-rows:auto auto 1fr;column-gap:64px}' +
      C + '#msfaq .w>h2,' + C + '#msfaq .w>.sb,' + C + '#msfaq .w>.wa{grid-column:1;justify-self:start}' + C + '#msfaq .w>.wa{align-self:start;margin-top:8px}' + C + '#msfaq .mshn-qs{grid-column:2;grid-row:1/4}}' +
    '@media(min-width:768px){' +
      '.mshn{padding:36px 24px}' +
      '.mshn h2{font-size:26px;line-height:1.2}.mshn .sb{font-size:16px;line-height:1.5;margin-bottom:24px}' +
      '.mshn-g{gap:24px}' +
      '.mshn-c{flex-direction:row}' +
      '.mshn-c .im{flex:0 0 42%;aspect-ratio:auto;min-height:260px}' +
      '.mshn-c .bd{padding:20px}.mshn-c .nm{font-size:17px;min-height:0}.mshn-c .pr{font-size:28px}' +
      '.mshn-conf{grid-template-columns:repeat(4,1fr);padding:0 24px}' +
      '.mshn-conf .c{border-bottom:0!important;border-right:1px solid var(--ms-linea)!important;padding:20px 24px}.mshn-conf .c:last-child{border-right:0!important}' +
      '#mshn-kit{padding:12px 24px 36px}' +
      '.mshn-k .bn{padding:0 20px}.mshn-k .bd{flex-direction:row;align-items:center;gap:24px;padding:20px}.mshn-k .t{flex:1 1 auto;min-width:0}.mshn-k .t b{font-size:19px}' +
      '.mshn-k .cx i{width:56px;height:56px}.mshn-k a{flex:none}' +
      '#mshn-rv .rvh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px}#mshn-rv .rvh h2{margin:0}' +
      '#mshn-rv .rv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;overflow:visible;padding:2px;margin:0 0 4px}#mshn-rv figure{flex:none;max-width:none;padding:20px}' +
      C + '#msfaq{padding:36px 0}' + C + '#msfaq .w{padding:0 24px}' + C + '#msfaq h2{font-size:26px;line-height:1.2}' + C + '#msfaq .sb{font-size:16px;line-height:1.5}' + C + '#msfaq summary{font-size:16.5px}' +
    '}' +
    '@media(min-width:768px){' +
      /* "Elegí el tuyo": el producto entero, no recortado; el fondo de la caja es el de la foto (#faf8f4) */
      '.mshn-c .im{background-size:contain;background-position:center}' +
      /* ¿Qué querés cuidar?: H2 de la escala, 4 columnas (las fotos son apaisadas y traen el rótulo dibujado: no se recortan) y el borde izquierdo en x = 80 */
      C + '[data-store="home-banner-categories"] h2{font-size:26px;line-height:1.2}' +
      C + '[data-store="home-banner-categories"] .js-banner-container{max-width:1150px}' +
      C + '[data-store="home-banner-categories"] .js-banners .banners-row{margin-left:-12px;margin-right:-12px}' +
      C + '[data-store="home-banner-categories"] .js-banners .banners-row>.js-banner{flex:0 0 25%;max-width:25%;padding-left:12px;padding-right:12px}' +
      C + '#msfaq .w{max-width:1168px}' +
    '}' +
    /* H3 de la escala (18/20): Matías y Franco y el feed de Instagram */
    C + '[data-store="home-image-text-module"] h3,' + C + '.instafeed-user{font:700 18px/1.25 "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:-.02em}' +
    '@media(min-width:768px){' + C + '[data-store="home-image-text-module"] h3,' + C + '.instafeed-user{font-size:19px!important}}' +
    '@media(prefers-reduced-motion:reduce){' + C + '#msfaq details::details-content,' + C + '#msfaq summary::after{transition:none}.mshn-btn,.mshn-k a{transition:none}}' +
    '@media(max-width:340px){.mshn-g{grid-template-columns:1fr}}';

  function estilo() {
    if (d.getElementById('mshn-css')) return;
    var s = d.createElement('style'); s.id = 'mshn-css'; s.textContent = css; (d.head || H).appendChild(s);
  }

  /* ---- bloques ---- */
  function conf() {
    var r = ($('.msht b') || {}).textContent;
    var res = r && /reseñas/i.test(r) ? r.trim() : CFG.resenas;
    var s = d.createElement('section');
    s.className = 'mshn-conf'; s.id = 'mshn-conf';
    function c(ic, t, sb) { return '<div class="c">' + svg(ic, 18) + '<b>' + esc(t) + '</b><span>' + esc(sb) + '</span></div>'; }
    s.innerHTML = c('star', res, 'de clientes') + c('ok', 'Sin abono', 'Pagás una vez') + c('phone', 'iPhone y Android', 'Con tu app de siempre') + c('truck', 'Envío gratis', 'Desde ' + money(CFG.envioDesde));
    return s;
  }

  function elegi(L, T) {
    var s = d.createElement('section');
    s.id = 'mshn-elegi'; s.className = 'mshn';
    function card(p, tag, of3, rows, btn, cls) {
      return '<div class="mshn-c"><a class="im" href="' + esc(p.u) + '" aria-label="' + esc(p.n) + '"' + (p.i ? ' style="background-image:url(' + esc(p.i) + ')"' : '') + '></a>' +
        '<div class="bd">' + tag + '<div class="nm">' + esc(p.n.replace(/ MySearch$/i, '')) + '</div><div class="pr">' + money(Math.round(p.p * (1 - CFG.transf))) + '<small>por transferencia</small></div>' + (of3 ? '<div class="of3">' + of3 + '</div>' : '') + '<div class="pt">' + money(p.p) + ' con tarjeta</div>' + (of3 ? '' : '<div class="of3">&nbsp;</div>') + '<dl>' + rows + '</dl><a class="mshn-btn ' + cls + '" href="' + esc(p.u) + '">' + btn + '</a></div></div>';
    }
    function fila(t, v) { return '<div><dt>' + t + '</dt><dd>' + v + '</dd></div>'; }
    function of3(p, x) { return '3 por ' + money(Math.round(x * (1 - CFG.transf))) + ' · ahorrás ' + Math.round((3 * p.p - x) / (3 * p.p) * 100) + '%'; }
    s.innerHTML = '<div class="w"><h2>Elegí el tuyo</h2><p class="sb">Dos formatos, la misma tranquilidad.</p><div class="mshn-g">' +
      card(L, '<span class="tg of">Ahorrá hasta ' + Math.round((3 * L.p - CFG.pack3.loc) / (3 * L.p) * 100) + '%</span>', esc(of3(L, CFG.pack3.loc)),
        fila('Ideal para', 'Llaves, auto, mascota, mochila') + fila('Batería', '10 a 12 meses · pila reemplazable') + fila('Tamaño', '32 mm'),
        'Ver localizador', 'a') +
      card(T, '<span class="tg nu">Nuevo</span>', esc(of3(T, CFG.pack3.tarj)),
        fila('Ideal para', 'Billetera, documentos, valija') + fila('Batería', '3 a 6 meses · recargable') + fila('Tamaño', '1,8 mm de espesor'),
        'Ver tarjeta', 'a') +
      '</div></div>';
    return s;
  }

  function kit(L, T, K) {
    if (!window.msViaje) return null;
    var base = CFG.kit.locs * L.p + CFG.kit.tarjs * T.p + CFG.kit.keytags * (K ? K.p : CFG.precios.keytag);
    var pct = Math.round((base - CFG.kit.precio) / base * 100);
    var tr = Math.round(CFG.kit.precio * (1 - CFG.transf));
    function cu(p) { return '<i' + (p && p.i ? ' style="background-image:url(' + esc(p.i) + ')"' : '') + '></i>'; }
    var s = d.createElement('section');
    s.id = 'mshn-kit';
    s.innerHTML = '<div class="mshn-k" data-precio="' + CFG.kit.precio + '" data-tr="' + tr + '" data-ahorro="' + (Math.round(base * (1 - CFG.transf)) - tr) + '" data-pct="' + pct + '"><div class="bn"><span>Kit Viaje</span><span>' + svg('truck', 14, 1.75) + 'Envío gratis' + (CFG.kit.precio >= 145000 ? ' · 3 cuotas' : '') + '</span></div>' +
      '<div class="bd"><div class="t"><b>Pack: ' + CFG.kit.locs + ' localizadores + ' + CFG.kit.tarjs + ' tarjetas + ' + CFG.kit.keytags + '&nbsp;Key&nbsp;Tag</b>' +
      '<span><strong>' + money(tr) + '</strong> por transferencia' + (pct > 0 ? ' · ' + pct + '% menos que por separado' : '') + '</span></div>' +
      '<div class="cx" aria-hidden="true">' + cu(L) + '<u>+</u>' + cu(T) + '<u>+</u>' + cu(K) + '</div>' +
      '<a href="' + esc(L.u || CFG.locUrl) + '">Ver el pack</a></div></div>';
    return s;
  }

  function resenas() {
    var s = d.createElement('section');
    s.id = 'mshn-rv'; s.className = 'mshn';
    var nota = CFG.resenas.split(' · ')[0], cant = (CFG.resenas.match(/(\d+)\s*reseñas/) || [0, '467'])[1];
    var logo = { WhatsApp: WA, Instagram: IG };
    s.innerHTML = '<div class="w"><div class="rvh"><h2>Lo que dicen</h2><p class="top"><b>' + esc(nota) + '</b><span class="st" role="img" aria-label="5 estrellas">' + estrellas(5, 14) + '</span><span>' + cant + ' reseñas</span></p></div><div class="rv">' +
      CFG.res.map(function (r) {
        var lg = logo[r[1]] || '';
        return '<figure><span class="st" aria-hidden="true">' + estrellas(5, 12) + '</span><blockquote>“' + esc(r[0]) + '”</blockquote><figcaption>' +
          (r[3] ? '<span class="av">' + esc(r[3].charAt(0)) + '</span><span class="pie"><b>' + esc(r[3]) + '</b><span class="or">' + lg + esc(r[1]) + ' · ' + esc(r[2]) + '</span></span>'
                : '<span class="av">' + lg + '</span><span class="pie"><b>' + esc(r[1]) + '</b><span class="or">' + esc(r[2]) + '</span></span>') + '</figcaption></figure>';
      }).join('') + '</div><button class="ln" type="button" data-mshn-all>Ver las ' + cant + ' reseñas' + svg('chev', 14, 2) + '</button></div>';
    return s;
  }

  // Usos reales en videos cortos: sin sonido, en loop, se cargan y arrancan recién cuando se ven (y se pausan al salir de pantalla).
  // Con "reducir movimiento" quedan las fotos fijas.
  function video() {
    var us = [['auto', 'En el auto'], ['perro', 'En el collar'], ['llaves', 'En las llaves'], ['billetera', 'En la billetera']];
    var s = d.createElement('section');
    s.id = 'mshn-vid'; s.className = 'mshn';
    s.innerHTML = '<div class="w"><h2>Así lo usan</h2><p class="sb">Va donde lo necesites.</p><div class="mshn-v">' +
      us.map(function (u) {
        return '<figure><a data-uso="' + u[0] + '"><video muted playsinline loop preload="metadata" poster="' + CFG.usos + u[0] + '.webp" data-src="' + CFG.usos + u[0] + '.mp4" aria-label="' + u[1] + '"></video><span class="cp"><span>' + u[1] + '</span></span></a></figure>';
      }).join('') + '</div></div>';
    var vs = [].slice.call(s.querySelectorAll('video'));
    var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!quieto && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          var v = e.target;
          if (e.isIntersecting) {
            if (!v.src) v.src = v.getAttribute('data-src');
            var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
          } else if (v.src) v.pause();
        });
      }, { rootMargin: '600px 0px' });
      vs.forEach(function (v) { io.observe(v); });
    }
    return s;
  }

  function acc() {
    var T = window.msTira;
    if (!T) throw new Error('msTira');
    var l = T.lista(T.leer(d), ['375874883', '334471967']);
    if (l.length < 3) return null;
    T.css();
    var s = d.createElement('section');
    s.id = 'mshn-acc'; s.className = 'mshn';
    s.innerHTML = '<div class="w"><h2>Accesorios</h2><p class="sb">Se usan con tu localizador y tu tarjeta.</p>' + T.html(l) + '</div>';
    return s;
  }

  // Los videos toman el link de las tarjetas "¿Qué querés cuidar?" del tema. Si falta alguno, quedan las dos secciones como estaban.
  function unir() {
    var v = $('#mshn-vid'), b = $('[data-store="home-banner-categories"]');
    if (!v || !b || H.classList.contains('mshn-uso')) return;
    var us = { auto: [/vehiculo|auto/, 'Auto y moto'], perro: [/mascota/, 'Mascota'], llaves: [/llaves/, 'Llaves y mochila'], billetera: [/billetera/, 'Billetera y documentos'] };
    var ls = [].slice.call(b.querySelectorAll('a[href]')), as = [].slice.call(v.querySelectorAll('a[data-uso]'));
    var hs = as.map(function (a) {
      var l = ls.filter(function (x) { return us[a.getAttribute('data-uso')][0].test(x.getAttribute('href').replace(/\/$/, '').split('/').pop()); })[0];
      return l && l.getAttribute('href');
    });
    if (!hs.length || hs.some(function (h) { return !h; })) return;
    as.forEach(function (a, i) {
      var t = us[a.getAttribute('data-uso')][1];
      a.href = hs[i];
      a.setAttribute('aria-label', t);
      $('.cp', a).innerHTML = '<span>' + t + '</span>' + svg('chev', 16, 2.25);
    });
    $('h2', v).textContent = '¿Qué querés cuidar?';
    $('.sb', v).textContent = 'Tocá y mirá cuál te conviene.';
    H.classList.add('mshn-uso');
  }

  /* ---- retoques de texto en bloques nativos o del sello (idempotentes) ---- */
  function retoques() {
    unir();
    [].slice.call(d.querySelectorAll('[data-store="home-banner-categories"] h2')).forEach(function (h) {
      if (/tener localizado/i.test(h.textContent)) h.textContent = '¿Qué querés cuidar?';
    });
    var q = $('#msfaq');
    var ds = q ? [].slice.call(q.querySelectorAll('.w>details')) : [];
    if (ds.length) {
      var qs = d.createElement('div'); qs.className = 'mshn-qs';
      ds[0].parentNode.insertBefore(qs, ds[0]);
      ds.forEach(function (x) { qs.appendChild(x); });
    }
    if (q) [].slice.call(q.querySelectorAll('details')).forEach(function (x) {
      var t = (($('summary', x) || {}).textContent || '');
      if (/abono|Android/i.test(t)) x.classList.add('mshn-fq');
    });
  }

  /* ---- armado ---- */
  var hecho = false;
  function armar() {
    if (hecho) { retoques(); return; }
    var cont = $('.js-home-sections-container');
    var lista = leer();
    if (!cont || !lista) return;
    var L = buscar(lista, /^Localizador/i), T = buscar(lista, /^Tarjeta/i), K = buscar(lista, /^Key Tag/i);
    if (!L || !T || !L.p || !T.p || !L.u || !T.u) return;
    var nodos = [conf(), elegi(L, T), video(), kit(L, T, K), acc(), resenas()].filter(Boolean);
    try {
      var ref = $('[data-store="home-slider"]', cont);
      nodos.forEach(function (n) { cont.insertBefore(n, ref ? ref.nextSibling : cont.firstChild); });
      retoques();
    } catch (e) {
      nodos.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
      throw e;
    }
    hecho = true;
    H.classList.add('mshn-on');
  }

  function intentar() {
    try { armar(); } catch (e) {
      if (window.console) console.error('home-nueva.js', e);
      var o = d.querySelectorAll('#mshn-conf,#mshn-elegi,#mshn-vid,#mshn-kit,#mshn-acc,#mshn-rv');
      [].forEach.call(o, function (n) { n.parentNode && n.parentNode.removeChild(n); });
      H.classList.remove('mshn-on', 'mshn-uso');
      hecho = false; obs && obs.disconnect();
    }
  }

  function modal() {
    var m = d.getElementById('mshn-m');
    if (m) return m;
    m = d.createElement('div'); m.id = 'mshn-m'; m.className = 'mshn-m';
    var logo = { WhatsApp: WA, Instagram: IG };
    m.innerHTML = '<div class="mshn-mb" role="dialog" aria-label="Reseñas"><button class="x" type="button" aria-label="Cerrar" data-mshn-x><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><h3>Lo que dicen</h3>' +
      CFG.capturas.map(function (x) { return '<div class="it"><img src="' + CFG.capUrl + x[0] + '.webp" alt="Captura de un mensaje de un cliente" loading="lazy"><span class="or">' + logo[x[1]] + esc(x[1]) + ' · ' + esc(x[2]) + '</span></div>'; }).join('') + '</div>';
    d.body.appendChild(m);
    return m;
  }
  d.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    if (t.closest('[data-mshn-all]')) { modal().classList.add('on'); return; }
    if (t.closest('[data-mshn-x]') || t.id === 'mshn-m') { var m = d.getElementById('mshn-m'); if (m) m.classList.remove('on'); }
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var m = d.getElementById('mshn-m'); if (m) m.classList.remove('on'); } });

  estilo();
  var obs = null;
  intentar();
  if (window.MutationObserver && d.documentElement) {
    var t;
    obs = new MutationObserver(function () { clearTimeout(t); t = setTimeout(intentar, 200); });
    obs.observe(d.documentElement, { childList: true, subtree: true });
    setTimeout(function () { obs && obs.disconnect(); }, 20000);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', intentar);
}();

} catch (e) { if (window.console) console.error('ms.js: home-nueva.js', e); }

/* ---- viaje-home.js ---- */
try {
/* My Search · Kit Viaje en el inicio: portada con la valija, dónde va cada uno, clientas en el aeropuerto y bloque del kit.
   La portada tapa el carrusel del administrador (html.msv-hero). Si falla el armado o la imagen de la valija, se saca y vuelve el carrusel.
   Los demás bloques entran cuando home-nueva.js terminó (html.mshn-on). */
!function () {
  var V = window.msViaje;
  if (!V || (location.pathname !== '/' && location.pathname !== '')) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msvh-css')) return;
  var J = '"Plus Jakarta Sans",Inter,sans-serif', A = 'html.msv ', P = A + '#mv-hero ', H0 = 'html.msv.msv-hero :is(#mv-hero .g,.mv)', C = A + 'body.template-home .js-home-sections-container>';
  var quieto = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var css = [
    'html.msv-hero .section-slider-home{display:none!important}',
    C + '#mv-hero{order:0}' + C + '#mv-donde,' + C + '#mv-ellas,' + C + '#mshn-kit{order:3}' + C + '#mshn-vid{order:4}' + C + '#mshn-elegi{order:5}' + C + '#mshn-acc{order:6}',
    A + '#mv-hero{position:relative;overflow:hidden;margin:0;background:#0c1c36;color:#fff;isolation:isolate;font:400 16px/1.5 Inter,sans-serif}' + P + '*{box-sizing:border-box}',
    P + '.esc,' + P + '.pai{position:absolute;inset:0;width:100%;height:100%;max-width:none}' + P + '.pai{object-fit:cover;object-position:50% 30%}' + P + '.esc{z-index:-1}' + P + '.esc:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,22,44,.92) 0,rgba(9,22,44,.8) 48%,rgba(9,22,44,.1) 74%)}',
    P + '.g{position:relative;display:grid;max-width:1180px;margin:0 auto;padding:22px 18px 0}' + P + '.t{position:relative;z-index:2;text-align:left}',
    P + 'h2{margin:0;color:#fff;max-width:14ch;font:800 clamp(34px,9.6vw,42px)/1.05 ' + J + ';letter-spacing:-.03em;text-transform:none}' + P + '.b{margin:12px 0 18px;max-width:40ch;color:#e6ecf4}',
    P + '.tab{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 16px;font-weight:600;font-size:15px}' + P + '.tab b{display:flex;gap:2px;min-height:30px}',
    P + '.tab i{display:grid;place-items:center;width:20px;height:30px;border-radius:3px;background:linear-gradient(#1b1d22 49%,#000 49% 51%,#25282e 51%);color:#ffe9c4;font:700 18px/1 ' + J + '}' + P + '.tab i.v{visibility:hidden}' + P + '.tab i.gi{animation:mv-flap .16s}@keyframes mv-flap{0%{transform:scaleY(.55)}100%{transform:none}}',
    P + '.c{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px}',
    P + '.v{position:relative;justify-self:center;width:min(94vw,420px);margin:14px 0 8px}' + P + '.v a{display:block}' + P + '.vj{position:relative;aspect-ratio:1080/1000}' + P + '.vj img{position:absolute;inset:0;width:100%;height:100%;max-width:none}',
    P + '.cin{position:absolute;inset:auto 0 0;height:54px;z-index:-1;background:linear-gradient(#5b6675,#39424f 10%,#1a212b 12%,#0e141c)}' + P + '.cin i{position:absolute;inset:8px 0 0;background:repeating-linear-gradient(100deg,#222b37 0 74px,#0c1118 74px 78px);animation:mv-cinta 3.4s linear 2 forwards}@keyframes mv-cinta{to{background-position-x:-312px}}',
    A + '#mv-hero.va .vj{animation:mv-llega 1.5s cubic-bezier(.2,.7,.25,1) both}@keyframes mv-llega{from{transform:translateX(110vw)}}' + A + '#mv-hero.va .x{animation:mv-cae .55s cubic-bezier(.25,1.2,.5,1) calc(1.35s + var(--i)*.16s) both}@keyframes mv-cae{from{transform:translateY(-9%) scale(1.03);opacity:0}}',
    /* franja de confianza: sigue la cinta */
    A + '.mshn-conf{background:#0e141c!important;color:#fff!important;border:0!important}' + A + '.mshn-conf :is(b,strong,span,small,div){color:#fff!important}' + A + '.mshn-conf svg{color:#ffd08a!important}',
    /* clientas */
    A + '#mv-ellas .e{display:grid;gap:22px;align-items:center}' + A + '#mv-ellas .f{position:relative;overflow:hidden;width:100%;max-width:340px;margin:0 auto;border-radius:22px;background:#efece3;aspect-ratio:4/5}' + A + '#mv-ellas .f button{display:block;width:100%;height:100%;padding:0;border:0;background:none;cursor:pointer}' + A + '#mv-ellas .f :is(img,video){display:block;width:100%;height:100%;object-fit:cover;object-position:50% 14%}' + A + '#mv-ellas .f video{object-fit:contain;background:#0e141c}',
    A + '#mv-ellas .f span{position:absolute;left:14px;bottom:14px;display:flex;align-items:center;gap:8px;padding:10px 18px 10px 12px;border-radius:24px;background:var(--mv-az);color:#fff;font:700 15px/1.2 ' + J + '}',
    A + '#mv-ellas blockquote{margin:0 0 10px;padding:0;border:0;color:inherit;font:700 clamp(23px,3vw,36px)/1.2 ' + J + ';letter-spacing:-.02em}' + A + '#mv-ellas p{color:var(--mv-az2)}',
    /* kit */
    A + '#mshn-kit{margin:0!important;padding:0!important}',
    A + '.mv-kv{display:grid;gap:22px;padding:26px 20px;border-radius:26px;overflow:hidden;color:#fff;background:linear-gradient(180deg,#a93612 58%,rgba(169,54,18,0) 66%),' + V.rayas + ',#a93612}' + A + '.mv-kv :is(.mv-pr s,.mv-pr small){opacity:1}' + A + '.mv .mv-kv h2{margin-bottom:8px;font-size:clamp(28px,4vw,42px)}' + A + '.mv-kv .mv-pr{margin:16px 0 8px}' + A + '.mv-kv .mv-pr b{font-size:38px}' + A + '.mv .mv-kv .a{margin-bottom:18px;font-weight:600}',
    A + '.mv-kv .p{min-width:0;padding:16px 8px;border-radius:18px;background:var(--mv-ar);box-shadow:inset 0 0 0 3px #d8c19b,inset 0 0 0 6px var(--mv-ar),inset 0 0 0 7px rgba(19,41,75,.25)}' + A + '.mv-kv .mv-kp span{height:130px}' + A + '.mv-kv .mv-kp .k img{height:124px}',
    '@media(max-width:767px){html.msv-arriba .btn-whatsapp,html.msv-arriba .js-btn-fixed-bottom{opacity:0!important;visibility:hidden!important}}',
    '@media(min-width:768px){' + P + '.pai{width:109%}' + P + '.esc:after{background:linear-gradient(90deg,rgba(9,22,44,.93) 0,rgba(9,22,44,.82) 30%,rgba(9,22,44,.5) 41%,transparent 53%)}',
    P + '.g{grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);align-items:center;gap:20px;min-height:clamp(480px,46vw,660px);padding:0 30px}' + P + '.t{padding:28px 0 82px}' + P + 'h2{font-size:clamp(40px,5vw,72px)}' + P + '.b{font-size:18px}' + P + '.v{width:min(108%,660px);align-self:end;margin:26px 0 14px}' + P + '.cin{height:72px}',
    A + '.mv-kv{background:linear-gradient(90deg,#a93612 46%,rgba(169,54,18,0) 54%),' + V.rayas + ',#a93612;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:center;gap:40px;padding:44px 48px}' + A + '.mv-kv .p{padding:40px 26px}' + A + '.mv-kv .mv-kp span{height:190px}' + A + '.mv-kv .mv-kp .k img{height:184px}' + A + '.mv-kv .mv-kp li{font-size:17px}' + A + '#mv-ellas .e{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:56px}' + A + '#mv-ellas .f{max-width:none}}',
    '@media(min-width:768px) and (max-width:1023px){' + A + '.mv-kv{gap:24px;padding:32px 26px}' + A + '.mv-kv .p{padding:30px 12px}' + A + '.mv-kv .mv-kp span{height:130px}' + A + '.mv-kv .mv-kp .k img{height:124px}' + A + '.mv-kv .mv-kp li{font-size:13.5px}}',
    /* mismos márgenes que las secciones propias de la tienda, en cada ancho */
    H0 + '{padding-left:16px;padding-right:16px}@media(min-width:768px){' + H0 + '{max-width:1168px;padding-left:24px;padding-right:24px}}@media(min-width:1200px){' + H0 + '{max-width:1158px}}@media(min-width:1400px){' + H0 + '{max-width:1318px}}',
    '@media(prefers-reduced-motion:reduce){' + P + '*{animation:none!important}}'
  ].join('');
  var st = d.createElement('style'); st.id = 'msvh-css'; st.textContent = css; (d.head || H).appendChild(st);

  var hero = null, giro = 0;
  function sacar(e) {
    if (e && window.console) console.error('viaje-home.js: vuelve el carrusel', e);
    clearInterval(giro); H.classList.remove('msv-hero', 'msv-arriba');
    if (hero && hero.parentNode) hero.parentNode.removeChild(hero);
    hero = null;
  }
  function portada(caja) {
    var im = V.img, p = ' fetchpriority="high"';
    hero = d.createElement('section'); hero.id = 'mv-hero';
    hero.innerHTML = '<div class="esc" aria-hidden="true"><picture><source media="(max-width:767px)" srcset="' + im + 'lago-m.webp"><img class="pai" src="' + im + 'lago.webp" width="1920" height="880" alt=""></picture></div>' +
      '<div class="g"><div class="t"><p class="tab" aria-hidden="true"><span>Tu valija en</span><b></b></p><h2>Tu valija viaja.<br>Vos sabés <span style="white-space:nowrap">dónde está.</span></h2>' +
      '<p class="b">2 localizadores, 2 tarjetas y 2 Key Tag para la valija, la mochila, la billetera y las llaves. Los ves en el mapa de tu celular, sin abono.</p>' +
      '<div class="c"><a class="mv-bt" href="' + V.url + '">Ver el Kit Viaje</a>' + V.precioHtml() + '</div></div>' +
      '<div class="v"><a href="' + V.url + '" tabindex="-1" aria-hidden="true"><div class="vj">' + V.foto('valija', 1080, 1000, p) +
      [1, 2, 3].map(function (n) { return V.foto('valija-' + n, 1080, 1000, ' class="x" style="--i:' + (n - 1) + '"'); }).join('') + '</div></a></div></div>' +
      '<div class="cin" aria-hidden="true"><i></i></div>';
    var vs = hero.querySelector('.vj img');
    vs.onerror = function () { sacar(new Error('no cargó la valija')); };
    if (!quieto) hero.classList.add('va');
    caja.insertBefore(hero, caja.firstChild);
    H.classList.add('msv-hero');
    cartel(hero.querySelector('.tab b'));
    function arriba() { H.classList.toggle('msv-arriba', !!hero && (window.pageYOffset || 0) < 500); }
    arriba(); addEventListener('scroll', arriba, { passive: true });
  }
  function cartel(f) {
    var ds = ['EZEIZA', 'BARILOCHE', 'CATARATAS', 'MADRID', 'TU CASA'], AZ = 'ABCDEFGHIJLMNOPRSTUVZ', cs = [], i = 0, k;
    for (k = 0; k < 9; k++) cs.push(f.appendChild(d.createElement('i')));
    function poner(p, ya) {
      cs.forEach(function (c, j) {
        var fin = p[j] && p[j] !== ' ' ? p[j] : ' ', v = ya || c.textContent === fin ? 0 : 2 + j % 3;
        (function gira() {
          c.classList.toggle('v', !v && fin === ' '); c.textContent = v ? AZ[Math.floor(Math.random() * AZ.length)] : fin;
          if (v) { c.classList.remove('gi'); void c.offsetWidth; c.classList.add('gi'); v--; setTimeout(gira, 70); }
        })();
      });
    }
    poner(ds[0], true);
    if (!quieto) giro = setInterval(function () { if (!d.hidden) poner(ds[i = (i + 1) % ds.length]); }, 4600);
  }

  function bloque(id, html) { var s = d.createElement('section'); s.id = id; s.innerHTML = '<div class="mv">' + html + '</div>'; return s; }
  function bloques(kit) {
    var caja = kit.parentNode, vid = 'https://media.mysearchoficial.com/videos/video-aeropuerto';
    var ellas = bloque('mv-ellas', '<div class="e"><div class="f"><button type="button"><img src="' + vid + '.webp" width="360" height="640" alt="Dos clientas en el aeropuerto con su localizador" loading="lazy"><span><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>Ver el video</span></button></div>' +
      '<div><blockquote>“Estamos aquí viajando, y estamos felices y re tranquilas porque tenemos MySearch en la valija.”</blockquote><p>Clientas de MySearch, en el aeropuerto</p></div></div>');
    ellas.querySelector('button').addEventListener('click', function () {
      var v = d.createElement('video'); v.src = vid + '.mp4'; v.controls = true; v.playsInline = true; v.autoplay = true;
      this.parentNode.replaceChild(v, this); v.focus();
      var p = v.play(); if (p && p.catch) p.catch(function () { });
    });
    caja.insertBefore(bloque('mv-donde', V.donde()), kit);
    caja.insertBefore(ellas, kit);
    kit.innerHTML = '<div class="mv"><div class="mv-kv"><div><h2>Kit Viaje</h2><p>Lo que llevás encima y lo que despachás, en un solo kit.</p>' + V.precioHtml() +
      '<p class="a">Ahorrás ' + V.plata(V.ahorro) + ' (' + V.pct + '%) contra comprar las seis piezas sueltas. Envío gratis. Con tarjeta, ' + V.cuotas + ' cuotas sin interés de ' + V.plata(Math.floor(V.precio / V.cuotas)) + '.</p>' +
      '<a class="mv-bt claro" href="' + V.url + '">Elegir el mío</a></div><div class="p">' + V.piezas() + '</div></div></div>';
  }

  var n = 0;
  (function tick() {
    try {
      var caja = d.querySelector('.js-home-sections-container');
      if (caja && !hero && !n) { n = 1; portada(caja); }
      var kit = d.getElementById('mshn-kit');
      if (kit && H.classList.contains('mshn-on') && !d.getElementById('mv-donde')) return bloques(kit);
    } catch (e) { return sacar(e); }
    if (++n < 100) setTimeout(tick, 150);
  })();
}();

} catch (e) { if (window.console) console.error('ms.js: viaje-home.js', e); }
};
if (location.pathname === '/' || location.pathname === '') window.msPrimero();
