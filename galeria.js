/* My Search · galería de fotos de la ficha (versión nueva, sin Wigy). Dirección de arte §1.1.
   Corre solo con window.msNuevo. Se apoya en el swiper del tema Lima (.js-swiper-product): el zoom sigue siendo el nativo.
   En celular la foto acompaña al dedo (el tema las fundía en el lugar) y el video se abre en una capa propia, entero.
   - Celular (hasta 767 px): foto a sangre sobre --ms-hueso, contador "2 / 8" debajo de la foto en lugar de las miniaturas, sin etiqueta "3x2" suelta.
   - Desde 768 px: foto en tarjeta con radio 14 (las fotos ya traen el fondo hueso: sin aire interior), miniaturas con estado activo, flechas sobre la foto al pasar el mouse.
   Falla abierta: html.msg-on (que cambia el aspecto) se pone recién cuando el swiper existe y los botones se armaron;
   si algo falla se saca la clase y lo agregado, y queda la galería de hoy. */
!function () {
  if (!window.msNuevo || location.pathname.indexOf('/productos/') !== 0) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msg-css')) return;

  var VARS = ':root{--ms-azul:#13294b;--ms-azul-70:#5a6880;--ms-linea:rgba(19,41,75,.09);--ms-linea-2:rgba(19,41,75,.16);--ms-fondo:#f7f5ef;--ms-hueso:#efece3;--ms-r-card:14px;--ms-r-ctl:10px;--ms-r-tag:4px;' +
    '--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s2:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22)}';
  if (!d.getElementById('ms-vars')) { var v = d.createElement('style'); v.id = 'ms-vars'; v.textContent = VARS; (d.head || H).appendChild(v); }

  var G = 'html.msg-on [data-store^="product-image"]';
  var css =
    G + ' .js-swiper-product{margin-bottom:0!important}' +
    'html.msg-on .section-single-product>.col>.labels{display:none}' +
    '.msg-n,.msg-a{display:none}' +

    /* video: miniatura entera y centrada en todos los anchos */
    G + ' .js-product-video-slide{position:relative;aspect-ratio:1;background:var(--ms-hueso)}' +
    G + ' .js-product-video-slide .product-video-container{position:absolute;left:0;top:0;width:100%}' +
    G + ' .js-product-video-slide :is(.product-video-container,.product-video,.js-video-product){height:100%!important;padding:0!important;background:var(--ms-hueso)}' +
    G + ' .js-product-video-slide .js-video-product::before{display:none}' +
    G + ' .js-product-video-slide :is(.js-video-image,.js-video-native-image){position:absolute;left:0;top:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center}' +
    G + ' .js-product-video-slide img.video-image{position:static!important;width:auto!important;height:calc(100% - 24px)!important;max-width:calc(100% - 24px)!important;min-width:0!important;min-height:0!important;margin:0!important;transform:none!important;object-fit:contain;border-radius:14px;box-shadow:var(--ms-s2)}' +

    /* celular: a sangre, hueso, contador */
    '@media(max-width:767px){' +
      'html.msg-on #single-product{padding-top:0!important}' +
      G + '>.col-md-2{display:none}' +
      G + ' .product-image-container{padding:0;position:relative;background:var(--ms-hueso)}' +
      G + ' .js-swiper-product{margin:0!important;border-radius:0;background:var(--ms-hueso)}' +
      G + ' .js-product-slide{background:var(--ms-hueso)}' +
      /* la guirnalda cuelga sobre la foto: se le hace lugar para que no tape los títulos */
      'html.msn3 [data-store^="product-image"] .product-image-container{padding-top:34px!important;background:#faf9f4}' +
      G + ' .js-swiper-product{touch-action:pan-y}' +
      /* el contador va debajo de la foto: encima tapaba texto de las fotos */
      G + ' .product-image-container{padding-bottom:24px!important;background:#faf9f4}' +
      'html.msg-on .msg-n{display:block;position:absolute;left:0;right:0;bottom:4px;text-align:center;color:var(--ms-azul-70);font:600 12px/1.3 Inter,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none}' +
    '}' +

    /* desde 768: tarjeta, miniaturas, flechas */
    '@media(min-width:768px){' +
      G + ' .js-swiper-product{border-radius:var(--ms-r-card);background:var(--ms-hueso);box-shadow:var(--ms-s1);border:1px solid var(--ms-linea)}' +
      G + ' .js-product-slide{background:var(--ms-hueso)}' +
      G + ' .js-swiper-product-thumbs{padding:4px}' +
      G + ' .product-thumb{position:relative;padding-bottom:100%!important;border-radius:var(--ms-r-ctl);overflow:hidden;background:var(--ms-hueso);opacity:.55;transition:opacity .16s}' +
      G + ' .product-thumb:hover{opacity:.85}' +
      G + ' .product-thumb.selected{opacity:1}' +
      /* la marca va por dentro (borde de 2 px sobre la miniatura): ningun contenedor con overflow la recorta */
      G + ' .product-thumb::after{content:"";position:absolute;left:0;top:0;right:0;bottom:0;box-sizing:border-box;border:2px solid var(--ms-azul);border-radius:var(--ms-r-ctl);opacity:0;transition:opacity .16s;pointer-events:none;z-index:2}' +
      G + ' .product-thumb.selected::after{opacity:1}' +
      G + ' .product-thumb img{object-fit:contain;padding:4px;box-sizing:border-box}' +
      /* la miniatura del video traia su propia caja 16:9: se la fuerza al mismo cuadrado que las demas */
      G + ' .js-video-thumb .embed-responsive{position:absolute;left:0;top:0;right:0;bottom:0;width:auto;height:auto;padding:0}' +
      G + ' .js-video-thumb .embed-responsive::before{display:none}' +
      G + ' .js-video-thumb .js-video-image,' + G + ' .js-video-thumb .js-video-image img{position:absolute;left:0;top:0;width:100%;height:100%}' +
      G + ' .js-video-thumb .js-video-image img{object-fit:cover;padding:0}' +
      /* si quedan miniaturas fuera de la tira, el borde se desvanece en vez de cortarlas en seco */
      G + ' .js-swiper-product-thumbs.msg-dn{-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 44px),transparent)}' +
      G + ' .js-swiper-product-thumbs.msg-up{-webkit-mask-image:linear-gradient(to top,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(to top,#000 calc(100% - 44px),transparent)}' +
      G + ' .js-swiper-product-thumbs.msg-up.msg-dn{-webkit-mask-image:linear-gradient(to bottom,transparent,#000 44px,#000 calc(100% - 44px),transparent);mask-image:linear-gradient(to bottom,transparent,#000 44px,#000 calc(100% - 44px),transparent)}' +
      G + ' .js-swiper-product-thumb-controls .swiper-product-thumb-control{width:28px;height:28px;margin:0 4px;border:0;background:none;color:var(--ms-azul-70)}' +
      'html.msg-on .msg-a{position:absolute;top:50%;z-index:100;width:40px;height:40px;margin-top:-20px;padding:0;border:0;border-radius:50%;background:#fff;color:var(--ms-azul);box-shadow:var(--ms-s1);cursor:pointer;display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .16s,box-shadow .16s}' +
      'html.msg-on .msg-a.p{left:27px}html.msg-on .msg-a.n{right:27px}' +
      'html.msg-on .msg-a svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}' +
      'html.msg-on .msg-a:disabled{cursor:default;box-shadow:none}' +
      'html.msg-on .msg-a:focus-visible{opacity:1;outline:2px solid var(--ms-azul);outline-offset:2px}' +
    '}' +
    '@media(min-width:768px) and (hover:hover){' +
      G + ' .product-image-container:hover .msg-a{opacity:1}' +
      G + ' .product-image-container:hover .msg-a:disabled{opacity:.35}' +
      'html.msg-on .msg-a:not(:disabled):hover{box-shadow:var(--ms-s2)}' +
    '}' +
    '@media(min-width:768px) and (hover:none){html.msg-on .msg-a{opacity:.9}html.msg-on .msg-a:disabled{opacity:.35}}';

  /* ampliación: flechas que se ven sobre fotos claras */
  css += 'html.msg-on .fancybox__container .svg-circle-invert{width:44px;height:44px;border:0!important;border-radius:50%;background:#fff!important;box-shadow:0 2px 12px rgba(0,0,0,.28);opacity:1;display:flex;align-items:center;justify-content:center}' +
    'html.msg-on .fancybox__container .svg-circle-invert svg{width:16px;height:16px;margin:0;fill:#13294b!important;color:#13294b!important;filter:none;stroke:none}' +
    'html.msg-on .fancybox__container .svg-circle-invert[disabled]{opacity:0}' +
    '@media(max-width:767px){html.msg-on .fancybox__container .svg-circle-invert{top:auto!important;bottom:max(28px,env(safe-area-inset-bottom));transform:none!important;margin:0!important}html.msg-on .fancybox__container .svg-circle-invert.swiper-button-prev{left:calc(50% - 52px)!important}html.msg-on .fancybox__container .svg-circle-invert.swiper-button-next{right:calc(50% - 52px)!important}}' +
    /* capa del video */
    '#msg-ly{position:fixed;inset:0;z-index:2147483000;background:#0b0b0c;display:flex;align-items:center;justify-content:center}' +
    '#msg-ly iframe{width:min(100vw,56.25vh);height:min(100%,177.78vw);border:0;background:#000}' +
    '#msg-ly button{position:absolute;top:max(12px,env(safe-area-inset-top));right:12px;z-index:2;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgba(11,11,12,.6);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '@media(min-width:768px){#msg-ly{background:rgba(11,11,12,.8)}#msg-ly iframe{width:min(90vw,calc(82vh * .5625));height:82vh;border-radius:14px}}' +
    '#msg-ly button svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round}';

  var st = d.createElement('style'); st.id = 'msg-css'; st.textContent = css; (d.head || H).appendChild(st);

  var hechos = [];
  function deshacer() {
    H.classList.remove('msg-on');
    [].forEach.call(d.querySelectorAll('.msg-up,.msg-dn'), function (e) { e.classList.remove('msg-up', 'msg-dn'); });
    hechos.forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
    hechos = [];
  }

  function seVe(e) { return getComputedStyle(e).display !== 'none'; }

  /* ---- video: miniatura entera y reproductor propio ---- */
  function ytId(sl) {
    var v = sl.querySelector('[data-video-url]'), m = v && /(?:v=|shorts\/|youtu\.be\/|embed\/)([\w-]{11})/.exec(v.getAttribute('data-video-url') || '');
    return m && m[1];
  }
  function fuente(sl) {
    var y = ytId(sl), f;
    if (y) return 'https://www.youtube-nocookie.com/embed/' + y + '?autoplay=1&playsinline=1&rel=0';
    f = sl.querySelector('iframe[data-src]');
    return f && f.getAttribute('data-src');
  }
  /* miniaturas propias, livianas: la de YouTube es de 1080x1920 */
  var MINI = { '-1bADc4OJhk': 1, 'Bn510IFfQjM': 1 };
  var MINI_URL = 'https://cdn.jsdelivr.net/gh/mysearchoficial/mysearch-cdn@779766722b8c0577f6d317e957bba980cfd6920f/img/desc/';
  function miniaturas(el) {
    [].forEach.call(el.querySelectorAll('.js-product-video-slide'), function (sl) {
      /* fuera del grupo de la ampliación: ahí la miniatura salía recortada */
      [].forEach.call(sl.querySelectorAll('[data-fancybox]'), function (a) { a.removeAttribute('data-fancybox'); });
      [].forEach.call(sl.querySelectorAll('a'), function (a) { if (!a.getAttribute('aria-label')) a.setAttribute('aria-label', 'Ver el video'); });
      var y = ytId(sl), im = sl.querySelector('img.video-image');
      if (!y || !im) return;
      var p = new Image();
      p.onload = function () {
        if (p.naturalWidth > p.naturalHeight * 1.2) return;
        im.removeAttribute('srcset'); im.setAttribute('data-src', p.src); im.src = p.src; im.style.display = '';
      };
      p.src = MINI[y] ? MINI_URL + 'yt-' + y + '.webp' : 'https://img.youtube.com/vi/' + y + '/oardefault.jpg';
    });
  }
  var capa, foco;
  function cerrarVideo() {
    if (!capa) return;
    capa.parentNode.removeChild(capa); capa = null;
    H.style.overflow = '';
    d.removeEventListener('keydown', tecla, true);
    if (foco && foco.focus) foco.focus({ preventScroll: true });
  }
  function tecla(e) { if (e.key === 'Escape') cerrarVideo(); }
  function alTocar(e) {
    var sl = e.target.closest && e.target.closest('[data-store^="product-image"] .js-product-video-slide'), f = sl && fuente(sl);
    if (!f) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var el = sl.closest('.js-swiper-product');
    if (el && el.swiper && el.swiper.allowClick === false) return;
    cerrarVideo();
    foco = sl.querySelector('a');
    capa = d.createElement('div'); capa.id = 'msg-ly';
    capa.setAttribute('role', 'dialog'); capa.setAttribute('aria-modal', 'true'); capa.setAttribute('aria-label', 'Video');
    capa.innerHTML = '<iframe allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe><button type="button" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
    capa.firstChild.src = f;
    capa.lastChild.addEventListener('click', cerrarVideo);
    capa.addEventListener('click', function (x) { if (x.target === capa) cerrarVideo(); });
    d.body.appendChild(capa);
    H.style.overflow = 'hidden';
    capa.lastChild.focus({ preventScroll: true });
    d.addEventListener('keydown', tecla, true);
  }

  /* En celular el tema funde una foto sobre otra sin seguir el dedo: se pasa a deslizar. */
  function aDeslizar(sw, el) {
    if (innerWidth >= 768 || sw.params.effect !== 'fade') return;
    sw.params.effect = 'slide';
    sw.params.virtualTranslate = false;
    sw.params.longSwipesRatio = 0.18;
    el.classList.remove('swiper-container-fade');
    [].forEach.call(sw.slides, function (s) { s.style.opacity = ''; s.style.transform = ''; s.style.transitionDuration = ''; });
    sw.update();
    sw.slideTo(sw.activeIndex || 0, 0);
  }

  function armar(sw, cont, el) {
    /* un video oculto por CSS seguía contando como foto y dejaba al siguiente sin responder al clic */
    var ocultos = [].filter.call(sw.slides, function (x) { return !seVe(x); });
    if (ocultos.length) { ocultos.forEach(function (x) { x.parentNode.removeChild(x); }); sw.update(); }
    var n = sw.slides.length;
    if (n < 2) return;
    aDeslizar(sw, el);
    miniaturas(el);
    window.addEventListener('click', alTocar, true);
    /* las fotos siguientes se bajan apenas la página queda libre, así no aparecen en blanco al deslizar */
    function traer() { [].forEach.call(el.querySelectorAll('img.lazyload'), function (i) { i.classList.add('lazypreload'); }); }
    if (d.readyState === 'complete') setTimeout(traer, 600); else window.addEventListener('load', function () { setTimeout(traer, 600); });
    var cnt = d.createElement('div');
    cnt.className = 'msg-n';
    cnt.setAttribute('aria-live', 'polite');
    var pv = d.createElement('button'), nx = d.createElement('button');
    pv.type = nx.type = 'button';
    pv.className = 'msg-a p'; nx.className = 'msg-a n';
    pv.setAttribute('aria-label', 'Foto anterior'); nx.setAttribute('aria-label', 'Foto siguiente');
    pv.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5-7 7 7 7"/></svg>';
    nx.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
    cont.appendChild(cnt); cont.appendChild(pv); cont.appendChild(nx);
    hechos.push(cnt, pv, nx);
    var th = d.querySelector('[data-store^="product-image"] .js-swiper-product-thumbs');
    function bordes() {
      var ts = th && th.swiper;
      if (!ts) return;
      th.classList.toggle('msg-up', !ts.isBeginning);
      th.classList.toggle('msg-dn', !ts.isEnd);
    }
    function act() {
      var i = sw.activeIndex || 0;
      // El tema marca la miniatura activa solo al tocarla: se sigue también al deslizar o usar las flechas.
      [].filter.call(d.querySelectorAll('[data-store^="product-image"] .js-product-thumb'), seVe).forEach(function (t, k) { t.classList.toggle('selected', k === i); });
      if (th && th.swiper && th.swiper.slideTo && th.offsetWidth) th.swiper.slideTo(Math.max(0, i - 1));
      bordes();
      cnt.textContent = (i + 1) + ' / ' + n;
      pv.disabled = i <= 0;
      nx.disabled = i >= n - 1;
    }
    pv.addEventListener('click', function () { sw.slidePrev(); });
    nx.addEventListener('click', function () { sw.slideNext(); });
    sw.on('slideChange', act);
    sw.on('transitionEnd', act);
    if (th && th.swiper && th.swiper.on) { th.swiper.on('slideChange', bordes); th.swiper.on('transitionEnd', bordes); th.swiper.on('setTranslate', bordes); }
    act();
    H.classList.add('msg-on');
    // El swiper midió los slides antes de que el CSS cambiara el ancho: se vuelve a medir.
    [0, 300, 1200].forEach(function (ms) { setTimeout(function () { try { sw.update(); act(); } catch (e) {} }, ms); });
  }

  var intentos = 0;
  function buscar() {
    try {
      var el = d.querySelector('[data-store^="product-image"] .js-swiper-product');
      var sw = el && el.swiper;
      var cont = el && el.parentNode;
      if (sw && cont && sw.slides && sw.slides.length) { armar(sw, cont, el); return; }
    } catch (e) {
      deshacer();
      if (window.console) console.error('ms galeria', e);
      return;
    }
    if (++intentos < 50) setTimeout(buscar, 150);
  }
  if (d.querySelector('[data-store^="product-image"]')) buscar();
  else d.addEventListener('DOMContentLoaded', buscar);
}();
