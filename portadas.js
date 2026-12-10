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
