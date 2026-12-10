/* My Search · galería de fotos de la ficha (versión nueva, sin Wigy). Dirección de arte §1.1.
   Corre solo con window.msNuevo. Se apoya en el swiper del tema Lima (.js-swiper-product): el deslizar y el zoom siguen siendo los nativos.
   - Celular (hasta 767 px): foto a sangre sobre --ms-hueso, contador "2 / 8" abajo a la derecha en lugar de las miniaturas, sin etiqueta "3x2" suelta.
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

    /* celular: a sangre, hueso, contador */
    '@media(max-width:767px){' +
      'html.msg-on #single-product{padding-top:0!important}' +
      G + '>.col-md-2{display:none}' +
      G + ' .product-image-container{padding:0;position:relative;background:var(--ms-hueso)}' +
      G + ' .js-swiper-product{margin:0!important;border-radius:0;background:var(--ms-hueso)}' +
      G + ' .js-product-slide{background:var(--ms-hueso)}' +
      'html.msg-on .msg-n{display:block;position:absolute;right:12px;bottom:12px;z-index:100;padding:4px 8px;border-radius:var(--ms-r-tag);background:rgba(19,41,75,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#fff;font:600 12px/1.2 Inter,sans-serif;font-variant-numeric:tabular-nums;pointer-events:none}' +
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

  var st = d.createElement('style'); st.id = 'msg-css'; st.textContent = css; (d.head || H).appendChild(st);

  var hechos = [];
  function deshacer() {
    H.classList.remove('msg-on');
    [].forEach.call(d.querySelectorAll('.msg-up,.msg-dn'), function (e) { e.classList.remove('msg-up', 'msg-dn'); });
    hechos.forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
    hechos = [];
  }

  function armar(sw, cont) {
    var n = sw.slides.length;
    if (n < 2) return;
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
      [].forEach.call(d.querySelectorAll('[data-store^="product-image"] .js-product-thumb'), function (t, k) { t.classList.toggle('selected', k === i); });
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
      if (sw && cont && sw.slides && sw.slides.length) { armar(sw, cont); return; }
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
