/* My Search · Videos de la ficha: «Así lo usan» (Localizador, 9 videos) y «Mirala en acción» (Tarjeta, 5).
   Reemplaza el slider_video de Wigy. Tira con scroll-snap, miniatura webp y el mp4 recién al tocar
   (nada de autoplay: ni un byte de video hasta que la persona elige uno). Sin iframes.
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
        ['video-emi-web'], ['video-aeropuerto'], ['video-interactivo'],
        ['1-funda-en-la-carroceria', 'funda'], ['2-funda-en-el-porton-del-baul', 'funda'],
        ['3-collar-en-el-perro', 'collar'], ['4-key-tag-en-las-llaves', 'keytag'],
        ['5-key-tag-en-la-mochila', 'keytag'], ['6-key-tag-llaves-de-casa', 'keytag']
      ]
    },
    '375874883': {
      titulo: 'Mirala en acción',
      antes: [], despues: ['.msft', '.msl-rv'],
      videos: [
        ['tarjeta-1-en-tu-billetera'], ['tarjeta-5-la-haces-sonar'], ['tarjeta-2-papeles-del-auto'],
        ['tarjeta-3-en-la-valija'], ['tarjeta-4-se-carga-apoyandola']
      ]
    }
  };

  var F, id;
  for (id in FICHAS) if (d.querySelector('[data-store^="product-image-' + id + '"]')) { F = FICHAS[id]; break; }
  if (!F) return;
  H.classList.add('msv-on');

  var css = d.createElement('style');
  css.id = 'msv-css';
  css.textContent =
    'html.msnuevo .msv-wigy,html.msnuevo #msvid{display:none!important}' +
    '.msv{font-family:Inter,sans-serif;color:#13294b;background:#f7f5ef;border-radius:14px;padding:16px 0 14px;margin:0 0 16px;overflow:hidden;box-sizing:border-box;max-width:100%;min-height:340px}' +
    '.msv *{box-sizing:border-box}' +
    '.msv-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:0 16px;margin:0 0 12px}' +
    '.msv-t{font:800 20px "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;word-spacing:.06em;margin:0!important;color:#13294b!important;text-transform:none!important;line-height:1.15}' +
    '.msv-ar{display:none;gap:8px}' +
    '.msv-a{width:36px;height:36px;border-radius:50%;border:1px solid #d9d5c8;background:#fff;color:#13294b;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 2px 6px rgba(19,41,75,.08)}' +
    '.msv-ns .msv-ar{display:none!important}' +
    '.msv-a:disabled{opacity:.35;cursor:default}' +
    '.msv-a svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
    '.msv-tr{list-style:none;margin:0;padding:0 16px 4px;display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-padding:0 16px;-webkit-overflow-scrolling:touch;scrollbar-width:none;overscroll-behavior-x:contain}' +
    '.msv-tr::-webkit-scrollbar{display:none}' +
    '.msv-c{flex:0 0 158px;scroll-snap-align:start;margin:0;padding:0;list-style:none}' +
    '.msv-m{position:relative;width:100%;aspect-ratio:9/16;border-radius:14px;overflow:hidden;background:#13294b;box-shadow:0 6px 16px rgba(19,41,75,.14)}' +
    '.msv-p{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;margin:0;background:transparent;cursor:pointer;display:block}' +
    '.msv-p img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.msv-pl{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(255,255,255,.94);box-shadow:0 4px 12px rgba(0,0,0,.28);display:flex;align-items:center;justify-content:center}' +
    '.msv-pl:after{content:"";margin-left:3px;border-style:solid;border-width:8px 0 8px 13px;border-color:transparent transparent transparent #13294b}' +
    '.msv-p:focus-visible,.msv-ch:focus-visible,.msv-a:focus-visible{outline:3px solid #d6f367;outline-offset:2px}' +
    '.msv-m video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}' +
    '.msv-ch{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:8px;padding:8px 11px;border-radius:999px;background:#13294b;color:#fff!important;font:700 12.5px Inter,sans-serif;text-decoration:none!important;white-space:nowrap}' +
    '.msv-ch span{overflow:hidden;text-overflow:ellipsis}' +
    '.msv-ch i{font-style:normal;color:#d6f367;flex:none}' +
    '@media (min-width:768px){.msv{padding:20px 0 16px;min-height:420px}.msv-h{padding:0 20px}.msv-t{font-size:24px}.msv-tr{padding:0 20px 4px;scroll-padding:0 20px;gap:14px;scrollbar-width:thin}.msv-c{flex-basis:190px}}' +
    '@media (min-width:768px) and (hover:hover){.msv-ar{display:flex}}';
  d.head.appendChild(css);

  var box = d.createElement('section');
  box.id = 'msv';
  box.className = 'msv';
  box.setAttribute('aria-label', F.titulo);
  var h = d.createElement('div');
  h.className = 'msv-h';
  h.innerHTML = '<h2 class="msv-t"></h2><div class="msv-ar"><button type="button" class="msv-a" data-d="-1" aria-label="Anteriores"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button type="button" class="msv-a" data-d="1" aria-label="Siguientes"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button></div>';
  h.firstChild.textContent = F.titulo;
  box.appendChild(h);
  var tr = d.createElement('ul');
  tr.className = 'msv-tr';
  box.appendChild(tr);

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
    li.appendChild(m);
    var p = v[1] && PROD[v[1]];
    if (p) {
      var a = d.createElement('a');
      a.className = 'msv-ch';
      a.href = p.u;
      a.innerHTML = '<span></span><i>›</i>';
      a.firstChild.textContent = p.n;
      li.appendChild(a);
    }
    li._f = v[0];
    tr.appendChild(li);
  });

  var actual;
  function cerrar() {
    if (!actual) return;
    var m = actual.querySelector('.msv-m'), v = m.querySelector('video');
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); m.removeChild(v); }
    m.querySelector('.msv-p').style.display = '';
    actual = null;
  }
  function reproducir(li) {
    if (actual === li) return;
    cerrar();
    var m = li.querySelector('.msv-m'), b = m.querySelector('.msv-p'), v = d.createElement('video');
    v.setAttribute('playsinline', '');
    v.playsInline = true;
    v.controls = true;
    v.loop = true;
    v.preload = 'auto';
    v.poster = IMG + li._f + '.webp';
    v.src = BASE + li._f + '.mp4';
    m.appendChild(v);
    b.style.display = 'none';
    actual = li;
    var pr = v.play();
    if (pr && pr.catch) pr.catch(function () {});
    if (window.IntersectionObserver) {
      var o = new IntersectionObserver(function (e) {
        if (!e[0].isIntersecting) { o.disconnect(); if (actual === li) cerrar(); }
      }, { threshold: 0.25 });
      o.observe(m);
    }
  }
  tr.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.msv-p') : null;
    if (b) reproducir(b.parentNode.parentNode);
  });

  var ar = h.querySelectorAll('.msv-a');
  function flechas() {
    box.classList.toggle('msv-ns', tr.scrollWidth <= tr.clientWidth + 4);
    ar[0].disabled = tr.scrollLeft < 4;
    ar[1].disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4;
  }
  var raf;
  tr.addEventListener('scroll', function () {
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; flechas(); });
  }, { passive: true });
  [].forEach.call(ar, function (a) {
    a.addEventListener('click', function () {
      tr.scrollBy({ left: a.getAttribute('data-d') * tr.clientWidth * 0.8, behavior: 'smooth' });
    });
  });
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
