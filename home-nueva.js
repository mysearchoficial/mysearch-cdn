/* My Search · home más corta para celular (versión nueva, sin Wigy).
   Corre solo con window.msNuevo y solo en la home. Orden final (con CSS `order`, sin mover nodos del tema):
   carrusel · franja de confianza · Elegí el tuyo (Localizador y Tarjeta) · franja del Kit · accesorios · ¿Qué querés cuidar? (videos) ·
   reseñas · preguntas frecuentes · Matías y Franco · (Instagram, fuera del contenedor).
   Precios, fotos y enlaces se leen de las tarjetas nativas de "productos destacados"; lo que no está en la página va en CFG.
   Falla abierta: la clase html.mshn-on (que oculta lo repetido y reordena) se pone recién cuando todo se dibujó bien.
   Para probar fechas: window.msAhora = <ms> antes del script. */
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
    kit: { precio: 149800, hasta: '2026-12-31T23:59:59-03:00', locs: 2, tarjs: 2, keytags: 2 },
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
    '.mshn-c dt{font:600 10.5px/1 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--ms-azul-45)}' +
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
    '#mshn-rv .or{display:flex;align-items:center;gap:5px;white-space:nowrap;font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-45)}#mshn-rv .or svg{width:12px;height:12px;flex:none}' +
    '#mshn-rv .ln{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:0;padding:0;border:0;background:none;color:var(--ms-azul);font:600 14px/1 Inter,sans-serif;cursor:pointer}' +
    '#mshn-rv .ln svg{transition:transform .16s var(--ms-ease)}@media(hover:hover){#mshn-rv .ln:hover{text-decoration:underline;text-underline-offset:4px}#mshn-rv .ln:hover svg{transform:translateX(2px)}}' +
    '.mshn-m{position:fixed;inset:0;z-index:100000;display:none;overflow-y:auto;padding:24px 12px;background:rgba(11,11,12,.48);font-family:Inter,sans-serif}.mshn-m.on{display:block}' +
    '.mshn-mb{position:relative;box-sizing:border-box;max-width:560px;margin:0 auto;padding:16px;background:var(--ms-fondo);border-radius:14px;box-shadow:var(--ms-s2)}' +
    '.mshn-mb h3{margin:0 40px 12px 0;font:700 20px/1.2 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)}' +
    '.mshn-mb .x{position:absolute;top:8px;right:8px;display:flex;align-items:center;justify-content:center;width:40px;height:40px;padding:0;border:0;background:none;color:var(--ms-azul);cursor:pointer}.mshn-mb .x svg{width:20px;height:20px}' +
    '.mshn-mb .it{margin:0 0 12px}.mshn-mb .it img{display:block;width:100%;height:auto;border-radius:10px}' +
    '.mshn-mb .or{display:flex;align-items:center;gap:5px;margin-top:6px;font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-45)}.mshn-mb .or svg{width:12px;height:12px}' +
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
    var hasta = Date.parse(CFG.kit.hasta), ahora = +window.msAhora || Date.now();
    if (window.msBF === 0 || window.msBF === false || ahora > hasta) return null;
    var base = CFG.kit.locs * L.p + CFG.kit.tarjs * T.p + CFG.kit.keytags * (K ? K.p : CFG.precios.keytag);
    var pct = Math.round((base - CFG.kit.precio) / base * 100);
    var tr = Math.round(CFG.kit.precio * (1 - CFG.transf));
    function cu(p) { return '<i' + (p && p.i ? ' style="background-image:url(' + esc(p.i) + ')"' : '') + '></i>'; }
    var s = d.createElement('section');
    s.id = 'mshn-kit';
    s.innerHTML = '<div class="mshn-k" data-precio="' + CFG.kit.precio + '" data-tr="' + tr + '" data-ahorro="' + (Math.round(base * (1 - CFG.transf)) - tr) + '" data-pct="' + pct + '"><div class="bn"><span>Pack Navidad</span><span>' + svg('truck', 14, 1.75) + 'Envío gratis' + (CFG.kit.precio >= 145000 ? ' · 3 cuotas' : '') + '</span></div>' +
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
