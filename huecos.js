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
