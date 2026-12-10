/* My Search · Videos de la ficha: «Así lo usan» (Localizador, 9 videos) y «Mirala en acción» (Tarjeta, 5). Dirección de arte §1.2.
   Reemplaza el slider_video de Wigy. Tira sin panel con scroll-snap, miniatura webp; el mp4 recién al tocar (capa a pantalla completa en celular,
   capa 9:16 de 80 vh en PC). Nada de autoplay: ni un byte de video hasta que la persona elige uno. Sin iframes.
   Todos los videos llevan rótulo adentro (el producto, con enlace, o el uso). Flechas de la galería a los costados, solo en PC y con hover.
   Corre solo con window.msNuevo. Los mp4 y las miniaturas webp salen de Cloudflare R2 (BASE, termina en /; IMG puede apuntar a otro lado). Si existe #msb-vid (ficha corta, ficha-bloques.js) va ahí. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  var BASE = 'https://media.mysearchoficial.com/videos/';
  var IMG = BASE;

  var PROD = {
    funda: { n: 'Funda imantada', u: '/productos/funda-imantada-para-localizador-mysearch-1rekf/' },
    collar: { n: 'Collar Perro', u: '/productos/collar-perro/' },
    keytag: { n: 'Key Tag', u: '/productos/key-tag/' }
  };
  var FICHAS = {
    '334471967': {
      titulo: 'Así lo usan',
      antes: ['.msfi'], despues: ['.msl-rv'],
      videos: [
        ['video-emi-web', 0, 'Su experiencia'], ['video-aeropuerto', 0, 'Viajando'], ['video-interactivo', 0, 'Cómo se usa'],
        ['1-funda-en-la-carroceria', 'funda'], ['2-funda-en-el-porton-del-baul', 'funda'],
        ['3-collar-en-el-perro', 'collar'], ['4-key-tag-en-las-llaves', 'keytag'],
        ['5-key-tag-en-la-mochila', 'keytag'], ['6-key-tag-llaves-de-casa', 'keytag']
      ]
    },
    '375874883': {
      titulo: 'Mirala en acción',
      antes: [], despues: ['.msft', '.msl-rv'],
      videos: [
        ['tarjeta-1-en-tu-billetera', 0, 'En la billetera'], ['tarjeta-5-la-haces-sonar', 0, 'La hacés sonar'], ['tarjeta-2-papeles-del-auto', 0, 'Papeles del auto'],
        ['tarjeta-3-en-la-valija', 0, 'En la valija'], ['tarjeta-4-se-carga-apoyandola', 0, 'Se carga apoyándola']
      ]
    }
  };

  var F, id;
  for (id in FICHAS) if (d.querySelector('[data-store^="product-image-' + id + '"]')) { F = FICHAS[id]; break; }
  if (!F) return;
  H.classList.add('msv-on');

  var VARS = ':root{--ms-azul:#13294b;--ms-azul-70:#5a6880;--ms-linea:rgba(19,41,75,.09);--ms-linea-2:rgba(19,41,75,.16);--ms-fondo:#f7f5ef;--ms-hueso:#efece3;--ms-r-card:14px;--ms-r-ctl:10px;--ms-r-tag:4px;' +
    '--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s2:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22)}';
  if (!d.getElementById('ms-vars')) { var vv = d.createElement('style'); vv.id = 'ms-vars'; vv.textContent = VARS; d.head.appendChild(vv); }

  // El prefijo #msv.msv le gana a las reglas de #msb-vid de ficha-bloques.js (ancho de tarjeta, alto mínimo, margen).
  var S = '#msv.msv ';
  var CHEV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
  var css = d.createElement('style');
  css.id = 'msv-css';
  css.textContent =
    'html.msnuevo .msv-wigy,html.msnuevo #msvid{display:none!important}' +
    S + '{font-family:Inter,sans-serif;color:var(--ms-azul);margin:0 0 20px;padding:0;min-height:0;box-sizing:border-box;max-width:100%}' +
    S + '*{box-sizing:border-box}' +
    S + '.msv-t{font:700 22px/1.2 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.02em;margin:0 0 12px!important;padding:0;color:var(--ms-azul)!important;text-transform:none!important}' +
    S + '.msv-w{position:relative}' +
    S + '.msv-tr{list-style:none;margin:0 -15px;padding:2px 15px 16px;display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 15px;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain}' +
    S + '.msv-tr::-webkit-scrollbar{display:none}' +
    S + '.msv-c{flex:0 0 min(168px,calc(50% - 12px));scroll-snap-align:start;margin:0;padding:0;list-style:none}' +
    S + '.msv-m{position:relative;width:100%;aspect-ratio:9/16;border-radius:var(--ms-r-card);overflow:hidden;background:var(--ms-hueso);box-shadow:var(--ms-s1)}' +
    S + '.msv-p{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;background:transparent;cursor:pointer;display:block;-webkit-tap-highlight-color:transparent}' +
    S + '.msv-p img{width:100%;height:100%;object-fit:cover;display:block}' +
    S + '.msv-p:before{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(11,11,12,.6),transparent 45%)}' +
    S + '.msv-pl{position:absolute;left:12px;bottom:12px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.92);display:flex;align-items:center;justify-content:center}' +
    S + '.msv-pl:after{content:"";margin-left:3px;border-style:solid;border-width:7px 0 7px 12px;border-color:transparent transparent transparent var(--ms-azul)}' +
    S + '.msv-ch{position:absolute;left:60px;right:10px;bottom:12px;min-height:40px;display:flex;align-items:center;justify-content:space-between;gap:4px;color:#fff!important;font:600 13px/1.2 Inter,sans-serif;text-decoration:none!important;text-shadow:0 1px 6px rgba(11,11,12,.45);pointer-events:none}' +
    S + 'a.msv-ch{pointer-events:auto}' +
    S + '.msv-ch span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}' +
    S + '.msv-ch svg{flex:none;width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}' +
    S + '.msv-p:focus-visible,' + S + '.msv-ch:focus-visible,' + S + '.msv-a:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}' +
    S + '.msv-p:active{opacity:.92}' +
    /* flechas: las de la galería, solo PC con mouse */
    S + '.msv-a{display:none;position:absolute;top:calc(50% - 28px);z-index:3;width:40px;height:40px;margin:0;padding:0;border:0;border-radius:50%;background:#fff;color:var(--ms-azul);box-shadow:var(--ms-s1);cursor:pointer;align-items:center;justify-content:center;opacity:0;transition:opacity .16s,box-shadow .16s}' +
    S + '.msv-a.p{left:12px}' + S + '.msv-a.n{right:12px}' +
    S + '.msv-a svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}' +
    S + '.msv-a:disabled{cursor:default;box-shadow:none}' +
    '@media(min-width:768px){' +
      S + '.msv-t{font-size:30px;line-height:1.15;margin-bottom:16px!important}' +
      S + '.msv-tr{margin:0;padding:2px 0 18px;scroll-padding:0}' +
      S + '.msv-c{flex:0 0 220px}' +
      '#msv.msv.msv-mr .msv-tr{-webkit-mask-image:linear-gradient(to right,#000 90%,transparent);mask-image:linear-gradient(to right,#000 90%,transparent)}' +
      '#msv.msv.msv-ml .msv-tr{-webkit-mask-image:linear-gradient(to left,#000 90%,transparent);mask-image:linear-gradient(to left,#000 90%,transparent)}' +
      '#msv.msv.msv-ml.msv-mr .msv-tr{-webkit-mask-image:linear-gradient(to right,transparent,#000 8%,#000 90%,transparent);mask-image:linear-gradient(to right,transparent,#000 8%,#000 90%,transparent)}' +
    '}' +
    '@media(min-width:768px) and (hover:hover){' +
      S + '.msv-a{display:flex}' +
      S + '.msv-ns .msv-a{display:none}' +
      S + '.msv-a{opacity:1;box-shadow:var(--ms-s2)}' +
      S + '.msv-a:disabled{opacity:0;pointer-events:none}' +
      S + '.msv-a:not(:disabled):hover{box-shadow:var(--ms-s2)}' +
    '}' +
    /* capa de reproducción */
    '#msv-ly{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:#000;font-family:Inter,sans-serif}' +
    '#msv-ly .msv-lv{position:relative;width:100%;height:100%;background:#000;overflow:hidden}' +
    '#msv-ly video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#000}' +
    '#msv-ly .msv-x{position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;z-index:2;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgba(11,11,12,.55);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '#msv-ly .msv-x svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}' +
    '#msv-ly .msv-x:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '@media(min-width:768px){#msv-ly{background:rgba(11,11,12,.7)}#msv-ly .msv-lv{width:auto;height:80vh;aspect-ratio:9/16;border-radius:var(--ms-r-card)}}';
  d.head.appendChild(css);

  var box = d.createElement('section');
  box.id = 'msv';
  box.className = 'msv';
  box.setAttribute('aria-label', F.titulo);
  var h = d.createElement('h2');
  h.className = 'msv-t';
  h.textContent = F.titulo;
  box.appendChild(h);
  var wr = d.createElement('div');
  wr.className = 'msv-w';
  box.appendChild(wr);
  var tr = d.createElement('ul');
  tr.className = 'msv-tr';
  wr.appendChild(tr);
  var ar = [];
  [['p', 'Anteriores', '<path d="m15 5-7 7 7 7"/>', -1], ['n', 'Siguientes', '<path d="m9 5 7 7-7 7"/>', 1]].forEach(function (c) {
    var a = d.createElement('button');
    a.type = 'button';
    a.className = 'msv-a ' + c[0];
    a.setAttribute('aria-label', c[1]);
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + c[2] + '</svg>';
    a.addEventListener('click', function () { tr.scrollBy({ left: c[3] * tr.clientWidth * 0.8, behavior: 'smooth' }); });
    wr.appendChild(a);
    ar.push(a);
  });

  var imgs = [];
  F.videos.forEach(function (v, i) {
    var li = d.createElement('li'), m = d.createElement('div'), b = d.createElement('button'), im = d.createElement('img');
    li.className = 'msv-c';
    m.className = 'msv-m';
    b.type = 'button';
    b.className = 'msv-p';
    b.setAttribute('aria-label', 'Ver video ' + (i + 1) + ' de ' + F.videos.length);
    im.alt = '';
    im.width = 360; im.height = 640;
    im.decoding = 'async';
    im.setAttribute('loading', 'lazy');
    im.setAttribute('data-s', IMG + v[0] + '.webp');
    imgs.push(im);
    b.appendChild(im);
    b.insertAdjacentHTML('beforeend', '<span class="msv-pl"></span>');
    m.appendChild(b);
    var p = v[1] && PROD[v[1]], r;
    if (p) {
      r = d.createElement('a');
      r.href = p.u;
      r.innerHTML = '<span></span>' + CHEV;
      r.firstChild.textContent = p.n;
    } else if (v[2]) {
      r = d.createElement('div');
      r.innerHTML = '<span></span>';
      r.firstChild.textContent = v[2];
    }
    if (r) { r.className = 'msv-ch'; m.appendChild(r); }
    li.appendChild(m);
    li._f = v[0];
    tr.appendChild(li);
  });

  var ly, prevOv, vuelta;
  function cerrar() {
    if (!ly) return;
    var v = ly.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    if (ly.parentNode) ly.parentNode.removeChild(ly);
    ly = null;
    H.style.overflow = prevOv;
    d.removeEventListener('keydown', tecla, true);
    if (vuelta && vuelta.focus) vuelta.focus();
  }
  function tecla(e) { if (e.key === 'Escape') { e.stopPropagation(); cerrar(); } }
  function reproducir(li, boton) {
    cerrar();
    try {
      ly = d.createElement('div');
      ly.id = 'msv-ly';
      ly.setAttribute('role', 'dialog');
      ly.setAttribute('aria-modal', 'true');
      ly.setAttribute('aria-label', 'Video');
      var w = d.createElement('div'), x = d.createElement('button'), v = d.createElement('video');
      w.className = 'msv-lv';
      x.type = 'button';
      x.className = 'msv-x';
      x.setAttribute('aria-label', 'Cerrar');
      x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
      x.addEventListener('click', cerrar);
      v.setAttribute('playsinline', '');
      v.playsInline = true;
      v.controls = true;
      v.loop = true;
      v.preload = 'auto';
      v.poster = IMG + li._f + '.webp';
      v.src = BASE + li._f + '.mp4';
      w.appendChild(v);
      w.appendChild(x);
      ly.appendChild(w);
      ly.addEventListener('click', function (e) { if (e.target === ly) cerrar(); });
      vuelta = boton;
      prevOv = H.style.overflow;
      H.style.overflow = 'hidden';
      d.body.appendChild(ly);
      d.addEventListener('keydown', tecla, true);
      x.focus();
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () {});
    } catch (e) {
      cerrar();
      window.open(BASE + li._f + '.mp4', '_blank');
    }
  }
  tr.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.msv-p') : null;
    if (b) reproducir(b.parentNode.parentNode, b);
  });

  function flechas() {
    box.classList.toggle('msv-ns', tr.scrollWidth <= tr.clientWidth + 4);
    ar[0].disabled = tr.scrollLeft < 4;
    ar[1].disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4;
    box.classList.toggle('msv-ml', !ar[0].disabled);
    box.classList.toggle('msv-mr', !ar[1].disabled && !box.classList.contains('msv-ns'));
  }
  var raf;
  tr.addEventListener('scroll', function () {
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; flechas(); });
  }, { passive: true });
  addEventListener('resize', flechas);
  if (window.ResizeObserver) new ResizeObserver(flechas).observe(tr);

  function cargarImgs() {
    imgs.forEach(function (im) { if (!im.src) im.src = im.getAttribute('data-s'); });
  }
  if (window.IntersectionObserver) {
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { io.disconnect(); cargarImgs(); }
    }, { rootMargin: '700px 0px' });
    io.observe(box);
  } else cargarImgs();

  // Ficha corta: dentro de #msb-vid. Si no existe, el mismo lugar que hoy: Localizador, entre la reseña y la firma; Tarjeta, después de la ficha técnica.
  function ubicar() {
    var a = null, i, sl = d.getElementById('msb-vid');
    if (sl) {
      if (box.parentNode !== sl) sl.appendChild(box);
      return true;
    }
    for (i = 0; i < F.antes.length && !a; i++) a = d.querySelector(F.antes[i]);
    if (a) {
      if (a.previousSibling !== box) a.parentNode.insertBefore(box, a);
      return true;
    }
    for (i = 0; i < F.despues.length && !a; i++) a = d.querySelector(F.despues[i]);
    if (!a) return false;
    if (a.nextSibling !== box) a.parentNode.insertBefore(box, a.nextSibling);
    return true;
  }

  // El sello arma la reseña y la ficha técnica un rato después de cargar: se reubica hasta que se asienta.
  var t, fin = Date.now() + 8000;
  function ocultarWigy() {
    var ifs = d.querySelectorAll('iframe[src*="video-player"],iframe[data-ms*="video-player"]');
    [].forEach.call(ifs, function (f) {
      var e = f, s;
      while (e && e.parentElement) {
        var pp = e.parentElement, gp = pp.parentElement;
        if (pp.id === 'msvid' || (gp && /^nube-sdk-slot-/.test(gp.id || ''))) { s = e; break; }
        e = pp;
      }
      if (s) s.classList.add('msv-wigy');
      if (f.getAttribute('src') !== 'about:blank') { f.setAttribute('data-ms', f.getAttribute('src') || f.getAttribute('data-ms')); f.src = 'about:blank'; }
    });
  }
  function tick() {
    t = 0;
    if (!box.isConnected || !ubicar()) {
      if (!box.isConnected && Date.now() > fin - 4600) {
        var fm = d.querySelector('.js-product-form');
        if (fm) fm.parentNode.insertBefore(box, fm.nextSibling);
      }
    }
    ocultarWigy();
    flechas();
  }
  var mo = new MutationObserver(function () {
    if (!t) t = setTimeout(tick, 120);
    if (Date.now() > fin) { mo.disconnect(); }
  });
  mo.observe(d.documentElement, { childList: true, subtree: true });
  tick();
  setTimeout(tick, 3600);
  setTimeout(tick, 7500);
}();
