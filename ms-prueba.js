!function(){try{if(document.getElementById('ms-css-avanzado'))return;var s=document.createElement('style');s.id='ms-css-avanzado';s.textContent="/* My Search \u00b7 encabezado compacto \u2014 CSS avanzado de Tiendanube (tema Lima).\n   Va en el CSS avanzado de la tienda para que llegue con el primer dibujo; encabezado.js no cambia ninguna medida.\n   No depende de clases que ponga el JS: sin ms.js el encabezado se ve igual y con el aviso nativo del tema, en 36 px.\n   - Aviso: 36 px (el nativo, que ms.js reemplaza por la barra roja de igual alto).\n   - Celular y tablet (hasta 1023 px): hamburguesa, logo de 28 px, fila de 56 px (55 en celular).\n   - Escritorio (desde 1024 px): una sola fila de 64 px, logo de 32 px, menu en linea, carrito a la derecha.\n   El prefijo html:root sube la especificidad por encima de las reglas del tema. */\n\nhtml:root [data-nubesdk-slot=\"before_main_content\"]{height:36px!important;min-height:36px!important;max-height:36px!important;overflow:hidden}\n\n/* carrito: solo la cantidad, sin parentesis */\nhtml:root #ajax-cart .btn>span.d-md-inline-block:not(.js-cart-widget-amount){display:none!important}\nhtml:root #ajax-cart .js-cart-widget-amount{display:inline-flex!important;position:absolute;top:-2px;right:-4px;min-width:17px;height:17px;margin:0;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#d6f367;color:#13294b;font:800 10.5px/17px Inter,sans-serif;align-items:center;justify-content:center}\nhtml:root #ajax-cart .btn-utility{position:relative;padding:8px!important;display:inline-flex!important;align-items:center}\n\n/* celular y tablet */\n@media(max-width:1023px){\n  html:root header.js-head-main{display:block}\n  html:root body.template-product header.js-head-main{position:static}\n  html:root header.js-head-main>.container-fluid{padding:0}\n  html:root header.js-head-main>.container-fluid>.row{margin:0;height:56px;flex-wrap:nowrap;align-items:center}\n  html:root header.js-head-main>.container-fluid>.row>.col-utility.d-md-none{display:flex!important;flex:0 0 56px;max-width:56px;padding:0 0 0 6px!important;align-items:center}\n  html:root header.js-head-main>.container-fluid>.row>.col-utility.order-1{display:none!important}\n  html:root header.js-head-main>.container-fluid>.row>.col.text-center{flex:1 1 auto;min-width:0;margin:0;padding:0;max-width:none;text-align:center}\n  html:root header.js-head-main>.container-fluid>.row>.col-utility-cart{flex:0 0 56px;max-width:56px;width:56px;padding:0 8px 0 0!important;text-align:right}\n  html:root header.js-head-main>.container-fluid>.row>.col-utility-cart .utilities-container{display:block}\n  html:root #logo{display:block;height:auto;width:100%;max-width:none}\n  html:root #logo img.logo-img{height:28px!important;width:auto!important;max-width:none!important;max-height:28px!important;margin:0!important;padding:0!important}\n  html:root header.js-head-main .js-menu-and-banners-row{display:none!important}\n}\n@media(max-width:767px){\n  html:root header.js-head-main>.container-fluid>.row{height:55px}\n}\n\n/* escritorio */\n@media(min-width:1024px){\n  html:root header.js-head-main>.container-fluid{display:flex;flex-wrap:nowrap;align-items:center;height:64px;padding:0 24px;max-width:1400px;margin:0 auto}\n  html:root header.js-head-main>.container-fluid>.row{display:contents}\n  html:root header.js-head-main>.container-fluid>.row>.col-utility.order-1{display:none!important}\n  html:root header.js-head-main>.container-fluid>.row>.col.text-center{order:1;flex:0 0 auto;width:auto;max-width:none;margin:0 28px 0 0;padding:0;text-align:left}\n  html:root #logo{display:block;height:auto;width:auto;max-width:none}\n  html:root #logo img.logo-img{height:32px!important;width:auto!important;max-width:none!important;max-height:32px!important;margin:0!important;display:block}\n  html:root header.js-head-main>.container-fluid>.row>.col-utility-cart{order:3;flex:0 0 auto;width:auto;max-width:none;padding:0;margin-left:auto}\n  html:root header.js-head-main .js-menu-and-banners-row{order:2;flex:1 1 auto;min-width:0;margin:0;border:0;height:64px;align-items:stretch}\n  html:root header.js-head-main .js-desktop-nav-col{padding:0;text-align:left;flex:1 1 auto;max-width:none}\n  html:root header.js-head-main .nav-desktop{height:64px}\n  html:root header.js-head-main .nav-desktop-list{display:flex;align-items:stretch;height:64px;padding:0;margin:0!important;overflow:visible}\n  html:root header.js-head-main .nav-desktop-list-arrow{display:none!important}\n  html:root header.js-head-main .nav-desktop-list>.nav-main-item{display:flex;align-items:center;height:64px;padding:0 13px;position:relative}\n  html:root header.js-head-main .nav-desktop-list .nav-item-container{display:flex;align-items:center;height:64px}\n  html:root header.js-head-main .nav-desktop-list>.nav-main-item>a,html:root header.js-head-main .nav-desktop-list .nav-item-container>a{display:flex;align-items:center;height:64px;padding:0;font-size:14px;font-weight:600;line-height:1;white-space:nowrap}\n  html:root header.js-head-main .nav-dropdown .desktop-dropdown{top:100%;left:0;width:max-content;min-width:230px;max-width:320px}\n}\n@media(min-width:1200px){\n  html:root header.js-head-main>.container-fluid{max-width:1140px;padding:0 15px}\n}\n@media(min-width:1400px){\n  html:root header.js-head-main>.container-fluid{max-width:1300px}\n}\n\n/* galeria de la ficha: la marca de la miniatura activa va por dentro (antes era un box-shadow de 2 px por fuera,\n   y el contenedor del swiper, con overflow:hidden, la recortaba arriba y a los lados). Pisa las reglas de la galeria del contenido. */\n@media(min-width:768px){\n  html:root body.template-product [data-store^=\"product-image\"] .js-swiper-product-thumbs{padding:4px}\n  html:root body.template-product [data-store^=\"product-image\"] .product-thumb{position:relative}\n  html:root body.template-product [data-store^=\"product-image\"] .product-thumb.selected{box-shadow:none}\n  html:root body.template-product [data-store^=\"product-image\"] .product-thumb::after{content:\"\";position:absolute;left:0;top:0;right:0;bottom:0;box-sizing:border-box;border:2px solid #13294b;border-radius:10px;opacity:0;pointer-events:none;z-index:2}\n  html:root body.template-product [data-store^=\"product-image\"] .product-thumb.selected::after{opacity:1}\n  html:root body.template-product [data-store^=\"product-image\"] .js-video-thumb .embed-responsive{position:absolute;left:0;top:0;right:0;bottom:0;width:auto;height:auto;padding:0}\n  html:root body.template-product [data-store^=\"product-image\"] .js-video-thumb .embed-responsive::before{display:none}\n  html:root body.template-product [data-store^=\"product-image\"] .js-video-thumb .js-video-image,html:root body.template-product [data-store^=\"product-image\"] .js-video-thumb .js-video-image img{position:absolute;left:0;top:0;width:100%;height:100%}\n  html:root body.template-product [data-store^=\"product-image\"] .js-video-thumb .js-video-image img{object-fit:cover;padding:0}\n}\n/* My Search \u00b7 contenido que ms.js reemplaza al cargar - CSS avanzado de Tiendanube (tema Lima).\n   Llega con el primer dibujo: la pagina ya sale con la geometria final y lo nativo que ms.js reemplaza se esconde sin dejar saltos.\n   Anti-flicker: visibility:hidden con salida de emergencia (animacion a los 4 s). ms.js lo saca antes con html.msp-on / html.msac-on.\n   No depende de clases que ponga el JS para mostrarse. */\n\n@keyframes ms-ver{to{visibility:visible}}\n/* ficha: galeria a sangre en celular (igual que galeria.js) */\n@media(max-width:767px){\n  body.template-product #single-product{padding-top:0!important}\n  body.template-product [data-store^=\"product-image\"]>.col-md-2{display:none}\n  body.template-product [data-store^=\"product-image\"] .product-image-container{padding:0;position:relative;background:#efece3}\n  body.template-product [data-store^=\"product-image\"] .js-swiper-product{margin:0!important;border-radius:0;background:#efece3}\n  body.template-product [data-store^=\"product-image\"] .js-product-slide{background:#efece3}\n}\n/* resena: lugar reservado hasta que la pagina la dibuja (alto + margen finales) y medida final */\n@media(max-width:767px){\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) .page-header:not(:has(#mspx))::before{content:\"\";display:block;height:60px}\n  body.template-product:is(:has([data-store^=\"product-image-334472039\"]),:has([data-store^=\"product-image-334472089\"]),:has([data-store^=\"product-image-334472124\"]),:has([data-store^=\"product-image-375889757\"]),:has([data-store^=\"product-image-375890360\"])) .page-header:not(:has(#mspx))::before{content:\"\";display:block;height:76px}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx{padding:6px 12px!important;margin-bottom:8px!important}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx .t>div{display:flex;align-items:center;flex-wrap:wrap;gap:0 8px}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx .t small{font-size:12.5px}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx .go{font-size:13px}\n}\n@media(min-width:768px){\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"]),:has([data-store^=\"product-image-334472039\"]),:has([data-store^=\"product-image-334472089\"]),:has([data-store^=\"product-image-334472124\"]),:has([data-store^=\"product-image-375889757\"]),:has([data-store^=\"product-image-375890360\"])) .page-header:not(:has(#mspx))::before{content:\"\";display:block;height:76px}\n}\n@media(min-width:1024px){\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) .page-header:not(:has(#mspx))::before{height:24px}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx{margin:0 0 4px;padding:0;border:0;box-shadow:none;background:none;max-width:none}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx .t{justify-content:flex-start;gap:14px}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx .t>div{display:flex;align-items:center;gap:8px}\n  body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) #mspx small{margin:0}\n  body.template-product .section-single-product h1.js-product-name{margin:0 0 4px}\n}\n/* ficha en dos columnas desde 1024 px (igual que encabezado.js) */\n@media(min-width:1024px){\n  html:root body.template-product .section-single-product{display:grid;grid-template-columns:minmax(0,58fr) minmax(0,42fr);align-items:start}\n  html:root body.template-product .section-single-product>*{grid-column:1/-1}\n  html:root body.template-product .section-single-product>.col-md-8{grid-column:1;grid-row:1;max-width:none;width:auto;min-width:0;padding-right:20px;align-self:stretch}\n  html:root body.template-product .section-single-product>.col{grid-column:2;grid-row:1;max-width:none;width:auto;min-width:0;padding-top:0;align-self:start}\n  html:root body.template-product .section-single-product>#product-description{grid-column:1/-1;grid-row:2}\n}\nbody.template-product .section-single-product>.col>.labels{display:none}\nbody.template-product [data-store^=\"product-image\"] .js-swiper-product{margin-bottom:0!important}\n@media(min-width:768px){\n  body.template-product [data-store^=\"product-image\"] .js-swiper-product{border-radius:14px;background:#efece3;box-shadow:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);border:1px solid rgba(19,41,75,.09)}\n  body.template-product [data-store^=\"product-image\"] .js-product-slide{background:#efece3}\n  body.template-product [data-store^=\"product-image\"] .js-swiper-product-thumbs{padding:2px}\n  body.template-product [data-store^=\"product-image\"] .product-thumb{padding-bottom:100%!important;border-radius:10px;overflow:hidden;background:#efece3;opacity:.55}\n  body.template-product [data-store^=\"product-image\"] .product-thumb.selected{opacity:1;box-shadow:0 0 0 2px #13294b}\n  body.template-product [data-store^=\"product-image\"] .product-thumb img{object-fit:contain;padding:4px;box-sizing:border-box}\n  body.template-product [data-store^=\"product-image\"] .js-swiper-product-thumb-controls .swiper-product-thumb-control{width:28px;height:28px;margin:0 4px;border:0;background:none;color:#5a6880}\n}\n/* cookies en una linea (igual que encabezado.js) */\nbody .js-notification-cookie-banner{padding:4px 12px}\nbody .js-notification-cookie-banner .row{flex-wrap:nowrap;margin:0}\nbody .js-notification-cookie-banner .col{padding-right:8px;font-size:12px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nbody .js-notification-cookie-banner .btn{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:44px;min-width:44px;white-space:nowrap;padding:0 16px;font-size:13px;letter-spacing:0}\n/* ficha: nombre, resena y cookies con la medida final */\nbody.template-product h1.js-product-name{font:800 26px/1.15 \"Plus Jakarta Sans\",Inter,sans-serif!important;letter-spacing:-.02em!important}\n@media(min-width:768px){body.template-product h1.js-product-name{font-size:32px!important;line-height:1.1!important}}\nbody.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"]),:has([data-store^=\"product-image-334472039\"]),:has([data-store^=\"product-image-334472089\"]),:has([data-store^=\"product-image-334472124\"]),:has([data-store^=\"product-image-375889757\"]),:has([data-store^=\"product-image-375890360\"])) #mspx .b,body.template-product:is(:has([data-store^=\"product-image-334472039\"]),:has([data-store^=\"product-image-334472089\"]),:has([data-store^=\"product-image-334472124\"]),:has([data-store^=\"product-image-375889757\"]),:has([data-store^=\"product-image-375890360\"])) .page-header .breadcrumbs{display:none!important}\n@media(max-width:767px),(min-width:1024px){body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) .page-header .breadcrumbs{display:none!important}}\n/* lo nativo que ms.js reemplaza (precio, formulario, descripcion) no se dibuja hasta que ms.js termino o pasan 4 s */\nhtml:not(.msp-on) body.template-product:is(:has([data-store^=\"product-image-334471967\"]),:has([data-store^=\"product-image-375874883\"])) .section-single-product>.col>.page-header~*{visibility:hidden;animation:ms-ver .01s linear 4s forwards}\nhtml:not(.msac-on) body.template-product:is(:has([data-store^=\"product-image-334472039\"]),:has([data-store^=\"product-image-334472089\"]),:has([data-store^=\"product-image-334472124\"]),:has([data-store^=\"product-image-375889757\"]),:has([data-store^=\"product-image-375890360\"])) .section-single-product>.col>.page-header~*{visibility:hidden;animation:ms-ver .01s linear 4s forwards}\n/* home: el orden final sale del CSS (igual que home-nueva.js). Lo nativo que home-nueva.js reemplaza queda reservado e invisible */\nbody.template-home .js-home-sections-container{display:flex;flex-direction:column}\nbody.template-home .js-home-sections-container>*{min-width:0;max-width:100%}\nbody.template-home .js-home-sections-container>.section-slider-home{order:1}\nbody.template-home .js-home-sections-container>[data-store=\"home-banner-categories\"]{order:6}\nbody.template-home .js-home-sections-container>[data-store=\"home-image-text-module\"]{order:8}\nbody.template-home .js-home-sections-container>#msfaq{order:9}\nbody.template-home .js-home-sections-container>.js-nubesdk-slot{order:20}\nbody.template-home .js-home-sections-container>:is(.section-informative-banners,#msel,#mscmp,#ms3p,.section-video-home,section.msrv,[data-store=\"home-products-featured\"]){order:2}\nhtml:not(.mshn-on) body.template-home .js-home-sections-container>:not(.section-slider-home){visibility:hidden;animation:ms-ver .01s linear 4s forwards}\n/* home: puntos del carrusel dentro de la imagen (igual que portadas.js) */\nbody.template-home :is(.js-home-mobile-slider-visibility,.js-home-main-slider-visibility){position:relative}\nbody.template-home .js-swiper-home-pagination-mobile,body.template-home .js-swiper-home-pagination{position:absolute!important;left:0;right:0;bottom:16px;top:auto;z-index:10;display:flex!important;justify-content:center;align-items:center;gap:6px;width:auto!important;height:6px;margin:0!important;padding:0!important;line-height:0;transform:none!important;pointer-events:none}\nbody.template-home :is(.js-swiper-home-pagination-mobile,.js-swiper-home-pagination) .swiper-pagination-bullet{width:6px;height:6px;margin:0!important;border-radius:50%;background:rgba(255,255,255,.5);opacity:1;pointer-events:auto}\nbody.template-home :is(.js-swiper-home-pagination-mobile,.js-swiper-home-pagination) .swiper-pagination-bullet-active{width:20px;border-radius:3px;background:#fff}\n";document.head.appendChild(s)}catch(e){}}();
/* My Search · ms.js — generado por build.sh, no editar a mano. */

/* ---- nuevo-flag.js ---- */
try {
/* Versión nueva (sin Wigy) para todos desde el 09/12/2026.
   ?nuevo=0 vuelve a la anterior en este navegador por 24 h (para comparar); ?nuevo=1 vuelve a la nueva.
   Con la nueva, build.sh deja afuera los scripts viejos que dependen de Wigy. */
!function () {
  var q = location.search.match(/[?&]nuevo=([01])/), on = true, DIA = 864e5;
  try {
    if (q) { if (q[1] === '0') localStorage.setItem('msnuevo', '0:' + Date.now()); else localStorage.removeItem('msnuevo'); }
    var t = localStorage.getItem('msnuevo');
    if (t && t.indexOf('0:') === 0 && Date.now() - +t.slice(2) < DIA) on = false;
    else if (t) localStorage.removeItem('msnuevo');
  } catch (e) {}
  window.msNuevo = on;
  if (on) { document.documentElement.classList.add('msnuevo'); return; }
  var poner = function () {
    if (!document.body || document.getElementById('msnuevo-tag')) return;
    var a = document.createElement('a');
    a.id = 'msnuevo-tag'; a.href = '?nuevo=1'; a.textContent = 'Versión anterior · volver a la nueva';
    a.style.cssText = 'position:fixed;left:8px;top:100px;z-index:2147483000;background:#13294b;color:#fff;font:600 11px Inter,sans-serif;padding:4px 8px;border-radius:6px;opacity:.85;text-decoration:none';
    document.body.appendChild(a);
  };
  if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
}();

} catch (e) { if (window.console) console.error('ms.js: nuevo-flag.js', e); }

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
    fetch('/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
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

/* ---- faq-plegable.js ---- */
try {
/* My Search · Preguntas frecuentes plegables.
   El editor de páginas de Tiendanube borra <details>, así que la página trae cada pregunta como
   <h3 class="msfaq-q"> seguida de su respuesta (<p>). Acá se arma el acordeón.
   Versión nueva (window.msNuevo): el mismo acordeón de filetes de las fichas y la home, con "+" que gira.
   Sin este script la página se lee igual, con todas las respuestas a la vista. */
!function () {
  var d = document, qs = d.querySelectorAll('h3.msfaq-q');
  if (!qs.length) return;
  var N = !!window.msNuevo;
  var st = d.createElement('style');
  st.textContent = N ?
    '.msfaq{max-width:760px;margin:0 auto;padding:0;border-bottom:1px solid rgba(19,41,75,.09)}' +
    '.msfaq:not(.msfaq+.msfaq){border-top:1px solid rgba(19,41,75,.09)}' +
    '.msfaq h3.msfaq-q{box-sizing:border-box;display:flex!important;align-items:center;justify-content:space-between;gap:12px;min-height:56px;margin:0!important;padding:16px 0!important;cursor:pointer;font:600 15.5px/1.3 "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:#13294b!important;-webkit-tap-highlight-color:transparent}' +
    '.msfaq h3.msfaq-q:after{content:"";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s cubic-bezier(.2,.7,.2,1)}' +
    '.msfaq.on h3.msfaq-q:after{transform:rotate(45deg)}' +
    '.msfaq h3.msfaq-q:focus-visible{outline:2px solid #13294b;outline-offset:2px}' +
    '.msfaq .msfaq-a{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .24s cubic-bezier(.2,.7,.2,1),visibility 0s .24s}' +
    '.msfaq.on .msfaq-a{grid-template-rows:1fr;visibility:visible;transition-delay:0s}' +
    '.msfaq .msfaq-i{min-height:0;overflow:hidden}' +
    '.msfaq .msfaq-a p{margin:0!important;padding:0 32px 18px 0;font:400 15px/1.6 Inter,sans-serif;color:#5a6880}' +
    '@media(min-width:768px){.msfaq h3.msfaq-q{font-size:16.5px!important}}' +
    '@media(prefers-reduced-motion:reduce){.msfaq .msfaq-a,.msfaq h3.msfaq-q:after{transition:none}}' :
    '.msfaq{background:#fff;border:1px solid #e2e2dc;border-radius:12px;margin:0 0 10px;padding:0 16px}' +
    '.msfaq h3.msfaq-q{margin:0!important;padding:15px 28px 15px 0!important;cursor:pointer;position:relative;font-size:16px!important}' +
    '.msfaq h3.msfaq-q:after{content:"";position:absolute;right:4px;top:50%;width:9px;height:9px;margin-top:-7px;border-right:2px solid #13294b;border-bottom:2px solid #13294b;transform:rotate(45deg);transition:transform .2s}' +
    '.msfaq.on h3.msfaq-q:after{transform:rotate(-135deg);margin-top:-2px}' +
    '.msfaq .msfaq-a{display:none;padding:0 0 15px}.msfaq.on .msfaq-a{display:block}' +
    '.msfaq .msfaq-a p{margin:0!important}';
  d.head.appendChild(st);
  [].forEach.call(qs, function (q) {
    var a = q.nextElementSibling;
    if (!a || a.tagName !== 'P') return;
    var box = d.createElement('div'); box.className = 'msfaq';
    var cuerpo = d.createElement('div'); cuerpo.className = 'msfaq-a';
    q.parentNode.insertBefore(box, q);
    box.appendChild(q);
    if (N) { var i = d.createElement('div'); i.className = 'msfaq-i'; i.appendChild(a); cuerpo.appendChild(i); } else cuerpo.appendChild(a);
    box.appendChild(cuerpo);
    q.setAttribute('role', 'button'); q.setAttribute('tabindex', '0'); q.setAttribute('aria-expanded', 'false');
    function cambiar() { var on = box.classList.toggle('on'); q.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    q.addEventListener('click', cambiar);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cambiar(); } });
    if (q.id && location.hash === '#' + q.id) { box.classList.add('on'); q.setAttribute('aria-expanded', 'true'); }
  });
}();

} catch (e) { if (window.console) console.error('ms.js: faq-plegable.js', e); }

/* ---- paginas.js ---- */
try {
/* My Search · Arreglos del tema en páginas de contenido y en el carrito.
   Páginas: el editor de Tiendanube borra display, box-sizing y object-fit de los estilos inline,
   y los botones con fondo quedaban en línea y encimados.
   Carrito (/comprar/): el bloque de envío medía el ancho de la pantalla y dejaba scroll horizontal,
   y en celular el precio tachado salía dos veces por renglón.
   Versión nueva (window.msNuevo): escala tipográfica única de los títulos de página, columna de 760 px centrada en
   Preguntas y Quiénes somos, botón de WhatsApp secundario, categoría con tarjetas del sistema (sin filtros cuando hay
   pocos productos) y tarjetas nativas parejas, sin centavos ni "3X2" suelto. Falla abierta: todo es CSS de html.msnuevo
   más retoques de texto dentro de try/catch; si algo falla queda el tema de hoy. */
!function () {
  var d = document;
  if (!d.body) return;
  var css = '';
  if (/template-page/.test(d.body.className)) css +=
    '.template-page .user-content a[style*="background"]{display:block!important;box-sizing:border-box;max-width:100%;text-align:center;border-radius:12px}' +
    '.template-page .user-content ul[style*="background"]{border-radius:12px}' +
    '.template-page .user-content img[width][height]{object-fit:cover;object-position:center 30%}';
  if (/template-cart/.test(d.body.className)) css +=
    '.template-cart .js-fulfillment-info{width:auto!important;max-width:100%}' +
    '@media(max-width:767px){.template-cart .js-cart-item .col-auto .js-cart-item-subtotal-compare-price-container{display:none!important}}';
  if (window.msNuevo) {
    var JK = '"Plus Jakarta Sans",Inter,sans-serif', N = 'html.msnuevo .js-item-product';
    // Versión nueva: radios del sistema (botones 10, tarjetas 14) y el acordeón del pie con el mismo "+" que el resto del sitio.
    css +=
      '.template-page .user-content a[style*="background"]{border-radius:10px!important}' +
      '.template-page .user-content ul[style*="background"]{border-radius:14px!important}' +
      'footer .js-accordion-toggle-mobile .h4{font:600 15.5px/1.3 ' + JK + ';letter-spacing:0;color:#13294b}' +
      'footer .js-accordion-toggle-mobile svg{width:18px;height:18px;color:#13294b}' +
      // Pie en el celular: Ayuda y Contacto abiertos lado a lado, sin acordeón (eran dos barras con + en el medio del pie)
      '@media(max-width:767px){' +
        'html.msnuevo footer .h4{font:600 15.5px/1.3 ' + JK + '!important;letter-spacing:0;color:#13294b;margin:0 0 12px!important;padding:0!important}' +
        'html.msnuevo footer .js-accordion-toggle-mobile{pointer-events:none;cursor:default;margin:0!important}' +
        'html.msnuevo footer .js-accordion-toggle-mobile .d-md-none{display:none!important}' +
        'html.msnuevo footer .js-accordion-content-mobile{display:block!important}' +
        'html.msnuevo footer .col-md-6>.row{display:grid;grid-template-columns:.85fr 1.15fr;gap:0 16px;margin:0}' +
        'html.msnuevo footer .col-md-6>.row>.accordion{padding:0;max-width:none;border:0!important;margin:0!important}' +
        'html.msnuevo footer .footer-menu-item{margin:0 0 8px;font-size:14px;line-height:1.4;overflow-wrap:anywhere}' +
        'html.msnuevo footer .col-12.col-md.mb-4{margin-bottom:24px!important}' +
      '}' +
      // WhatsApp flotante: en el celular el tema le deja el ícono en 4 px (24 de ancho con 10 de relleno)
      'html.msnuevo a.btn-whatsapp{display:flex!important;align-items:center;justify-content:center;width:48px!important;height:48px!important;padding:0!important}' +
      'html.msnuevo a.btn-whatsapp svg{display:block;width:100%!important;height:100%!important;padding:11px!important;box-sizing:border-box}' +

      /* escala: H1 26/32, H2 22/30, H3 18/20 */
      'html.msnuevo body:is(.template-page,.template-contact,.template-category) .page-header h1{font:800 26px/1.15 ' + JK + '!important;letter-spacing:-.02em!important;text-transform:none!important}' +
      'html.msnuevo body.template-page .user-content h2{font:800 22px/1.2 ' + JK + '!important;letter-spacing:-.02em!important;text-transform:none!important}' +
      'html.msnuevo body.template-page .user-content h3:not(.msfaq-q){font:700 18px/1.25 ' + JK + '!important;letter-spacing:-.02em!important}' +
      '@media(min-width:768px){' +
        'html.msnuevo body:is(.template-page,.template-contact,.template-category) .page-header h1{font-size:30px!important;line-height:1.15!important}' +
        'html.msnuevo body.template-page .user-content h2{font-size:26px!important;line-height:1.2!important}' +
        'html.msnuevo body.template-page .user-content h3:not(.msfaq-q){font-size:19px!important}' +
      '}' +

      /* Quiénes somos y Preguntas: una columna de 760 px centrada, con el título en el mismo borde que el cuerpo */
      '@media(min-width:768px){' +
        'html.msnuevo body.template-page .page-header>.container,html.msnuevo body.template-page .user-content>.container{max-width:790px}' +
        'html.msnuevo body.template-page .user-content .col-md-8{flex:0 0 100%;max-width:100%}' +
      '}' +
      'html.msnuevo body.template-page .user-content .col-md-8>div{max-width:none!important;padding:0!important}' +
      /* los dos botones apilados: el principal relleno y WhatsApp secundario, con borde */
      'html.msnuevo body.template-page .user-content a[style*="background"]{display:flex!important;align-items:center;justify-content:center;gap:8px;min-height:44px;font:700 15px/1.2 ' + JK + '!important;padding:12px 18px!important}' +
      'html.msnuevo body.template-page .user-content a[href*="wa.me"][style*="background"]{background:#fff!important;color:#13294b!important;border:1.5px solid rgba(19,41,75,.16)}' +
      'html.msnuevo body.template-page .user-content a[href*="wa.me"][style*="background"]:before{content:"";flex:none;width:18px;height:18px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Ccircle cx=%2712%27 cy=%2712%27 r=%2712%27 fill=%27%2325D366%27/%3E%3Cpath d=%27M12 4.6a7.4 7.4 0 0 0-6.3 11.2L4.6 19.6l3.9-1a7.4 7.4 0 1 0 3.5-14z%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%271.6%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M9.3 8.6c.3-.4.7-.3.9 0l.7 1.1c.2.3.1.6-.1.8l-.4.5c.5 1 1.3 1.8 2.4 2.4l.5-.4c.2-.2.6-.3.8-.1l1.1.7c.3.2.4.6.1.9-.7.9-1.7 1.1-2.7.7-2.2-.8-3.6-2.3-4.3-4.3-.2-.8.2-1.5 1-2.3z%27 fill=%27%23fff%27/%3E%3C/svg%3E") center/contain no-repeat}' +

      /* tarjetas de producto nativas (categoría y respaldo de las fichas): del sistema, parejas, precio al pie */
      'html.msnuevo .swiper-wrapper:has(.js-item-product){align-items:stretch}' +
      'html.msnuevo .swiper-slide:has(.js-item-product){height:auto}' +
      N + '{display:flex;flex-direction:column}' +
      N + ' .js-item-info-container{position:relative;flex:1;display:flex;flex-direction:column;overflow:hidden;background:#fff;border:1px solid var(--ms-linea,rgba(19,41,75,.09))!important;border-radius:14px!important;box-shadow:var(--ms-s1,0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10))}' +
      N + ' .product-item-image-container,' + N + ' .js-item-image-padding,' + N + ' .product-item-slider-slide{background:#faf8f4}' +
      N + ' .product-item-image{object-fit:contain;object-position:center;mix-blend-mode:normal}' +
      N + ' .item-description{display:flex;flex-direction:column;flex:1;padding:12px 14px 14px}' +
      N + ' .item-link{display:flex;flex-direction:column;flex:1;text-decoration:none}' +
      N + ' .item-description .labels,' + N + ' .msx-cat{display:none!important}' +
      N + ' .msx-tag{position:absolute;top:10px;left:10px;z-index:2;margin:0}' +
      N + ' .item-slider-pagination-container{display:none!important}' +
      N + ' .placeholder-fade{display:none!important}' +
      N + ' .js-item-image-padding{overflow:hidden}' +
      N + ' .js-product-item-slider-slide-private:not(:first-child){visibility:hidden}' +
      N + ' .js-item-name{min-height:2.5em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin:0 0 6px!important;font:700 14.5px/1.25 ' + JK + ';color:#13294b}' +
      N + ' .item-price-container{min-height:52px;margin:0!important}' +
      N + ' .item-price{font:800 16px/1.2 ' + JK + ';font-variant-numeric:tabular-nums;color:#13294b}' +
      N + ' .payment-discount-price-product-container{margin-top:2px!important}' +
      N + ' .js-payment-discount-name-product{text-transform:lowercase}' +

      /* categoría: pocos productos, sin filtros ni orden; la grilla en dos columnas */
      'html.msnuevo.msc-pocos .category-body .row>.col-md-2,html.msnuevo.msc-pocos .js-category-controls,html.msnuevo.msc-pocos .js-category-controls-prev{display:none!important}' +
      'html.msnuevo.msc-pocos .category-body .row>.col{flex:0 0 100%;max-width:100%}' +
      'html.msnuevo.msc-pocos .category-body{margin-top:24px!important;margin-bottom:24px}' +
      'html.msnuevo.msc-pocos .js-product-table{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0;align-items:stretch}' +
      'html.msnuevo.msc-pocos .js-product-table>.js-item-product{width:auto;max-width:none;flex:none;padding:0;margin:0}' +
      '@media(max-width:767px){html.msnuevo .template-category .category-banner-image{object-position:100% 50%}}' +
      '@media(min-width:768px){' +
        'html.msnuevo.msc-pocos .js-product-table{gap:24px}' +
        'html.msnuevo.msc-pocos .js-product-table .js-item-info-container{flex-direction:row}' +
        'html.msnuevo.msc-pocos .js-product-table .product-item-image-container{flex:0 0 44%;max-width:44%}' +
        'html.msnuevo.msc-pocos .js-product-table .item-description{padding:20px;justify-content:center}' +
        'html.msnuevo.msc-pocos .js-product-table .msx-tag{left:calc(44% + 20px);top:14px}' +
        'html.msnuevo.msc-pocos .js-product-table .item-description{padding-top:58px;justify-content:flex-start}' +
        'html.msnuevo.msc-pocos .js-product-table .js-item-name{font-size:17px}' +
        'html.msnuevo.msc-pocos .js-product-table .item-price{font-size:22px}' +
        'html.msnuevo .template-category .category-banner:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(19,41,75,.80),rgba(19,41,75,.5) 42%,rgba(19,41,75,0) 72%);pointer-events:none}' +
        'html.msnuevo .template-category .category-banner{position:relative}' +
        'html.msnuevo .template-category .category-banner-info{z-index:2}' +
        'html.msnuevo .template-category .category-banner .container{max-width:1120px;padding-left:0;padding-right:0}' +
        'html.msnuevo .template-category .category-banner p.row{margin-left:0;margin-right:0}' +
        'html.msnuevo .template-category .category-body>.container{max-width:1150px}' +
      '}';
    // Encabezado de las categorías ("Elegí por uso" y sus 4 páginas): más bajo, con el aire parejo (24 celular, 32 PC), imagen con alto máximo
    // (200 celular, 280 PC), título de la escala, bajada de 1 o 2 líneas y los productos en el primer pantallazo.
    var CT = 'html.msnuevo .template-category ';
    css +=
      // Las fotos son de 2400x900 con la mitad izquierda azul lisa para el texto de PC: en el celular se muestra solo la parte de la foto
      CT + '.category-banner-image{display:block;width:100%;height:240px!important;max-height:none;object-fit:cover;object-position:100% 50%}' +
      CT + '.category-banner-info{padding:24px 16px!important}' +
      CT + '.category-banner .breadcrumb,' + CT + '.category-banner .breadcrumbs{display:none}' +
      CT + '.category-banner .page-header h1{margin:0 0 8px!important}' +
      CT + '.category-banner p.row{display:block;margin:0!important;padding:0!important;font:400 15px/1.45 Inter,sans-serif}' +
      CT + '.category-banner .container{padding-left:0;padding-right:0}' +
      '@media(min-width:768px){' +
        CT + '.category-banner{height:280px;max-height:280px;overflow:hidden}' +
        CT + '.category-banner-image{height:280px!important;max-height:280px;object-position:center 40%}' +
        CT + '.category-banner-info{left:0;right:0;width:100%;padding:0!important;display:flex;flex-direction:column;justify-content:center}' +
        CT + '.category-banner .breadcrumb,' + CT + '.category-banner .breadcrumbs{display:block;margin:0 0 8px}' +
        CT + '.category-banner-info .container{width:100%;box-sizing:border-box}' +
        CT + '.category-banner p.row{font-size:16px;line-height:1.5;max-width:520px}' +
      '}';
  }
  if (!css) return;
  var st = d.createElement('style');
  st.textContent = css;
  d.head.appendChild(st);

  if (!window.msNuevo) return;
  // Retoques de texto (idempotentes, con falla abierta)
  function limpiar() {
    try {
      // pie: el mismo número salía dos veces (WhatsApp y teléfono, sin formato). Queda uno, con formato; en Contacto, ninguno (ya está en el botón).
      // pie: "Categorías" lista páginas de ayuda, no categorías
      [].forEach.call(d.querySelectorAll('footer .h4'), function (h) {
        var t = h.textContent.trim();
        if (t === 'Categorías') h.textContent = 'Ayuda';
        else if (t === 'Contactános') h.textContent = 'Contacto';
      });
      var fl = d.querySelectorAll('footer a.contact-link'), vistos = 0, enContacto = /template-contact/.test(d.body.className);
      for (var f = 0; f < fl.length; f++) {
        var dg = fl[f].textContent.replace(/\D/g, '');
        if (!/^\+?\d{10,}$/.test(fl[f].textContent.trim())) continue;
        var li = fl[f].closest('li') || fl[f];
        if (enContacto || vistos) li.style.display = 'none';
        else if (/^549\d{10}$/.test(dg)) fl[f].textContent = '+54 9 ' + dg.slice(3, 6) + ' ' + dg.slice(6, 9) + '-' + dg.slice(9);
        vistos++;
      }
      var h1 = d.querySelector('body.template-page .page-header h1');
      if (h1 && /^\s*Preguntas Frecuentes\s*$/.test(h1.textContent)) h1.textContent = 'Preguntas frecuentes';
      // La categoría madre se llama "Quiero localizar mi..." en Tiendanube: como título parece cortado
      var hc = d.querySelector('.template-category .category-banner h1');
      if (hc && /^\s*Quiero localizar mi\s*(\.\.\.|…)\s*$/.test(hc.textContent)) hc.textContent = '¿Qué querés cuidar?';
      if (/template-category/.test(d.body.className)) {
        var n = d.querySelectorAll('.js-product-table .js-item-product').length;
        if (n && n <= 6) d.documentElement.classList.add('msc-pocos');
      }
      var l = d.querySelectorAll('.js-item-product .js-price-display,.js-item-product .js-compare-price-display,.js-item-product .js-payment-discount-price-product');
      for (var i = 0; i < l.length; i++) {
        var t = l[i].textContent;
        if (/,00(?!\d)/.test(t)) l[i].textContent = t.replace(/,00(?!\d)/g, '');
      }
      var bj = d.querySelector('.template-category .category-banner p.row');
      if (bj && !bj.getAttribute('data-ms-bj')) {
        bj.setAttribute('data-ms-bj', '1');
        var tx = bj.textContent.trim(), fr = tx.match(/[^.!?]+[.!?]+/g) || [tx], cor = '';
        for (var z = 0; z < fr.length; z++) { if (cor && (cor + fr[z]).length > (innerWidth < 768 ? 70 : 110)) break; cor += fr[z]; }
        if (cor && cor.length < tx.length) { bj.title = tx; bj.textContent = cor.trim(); }
      }
      var tg = d.querySelectorAll('.js-item-product .msx-tag');
      for (var k = 0; k < tg.length; k++) if (/Llev\S*\s*3/i.test(tg[k].textContent)) tg[k].textContent = '3x2';
      var c = d.querySelectorAll('.js-item-product .js-payment-discount-price-product-container>span');
      for (var j = 0; j < c.length; j++) {
        if (c[j].className === '' && c[j].textContent.trim() === 'con') c[j].textContent = 'por';
        else if (c[j].classList.contains('js-payment-discount-name-product') && /^\s*Transferencia\s*$/.test(c[j].textContent)) c[j].textContent = 'transferencia';
      }
    } catch (e) {}
  }
  limpiar();
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', limpiar);
  if (window.MutationObserver) {
    var tm, ob = new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(limpiar, 150); });
    ob.observe(d.body, { childList: true, subtree: true });
    setTimeout(function () { ob.disconnect(); }, 30000);
  }
}();

} catch (e) { if (window.console) console.error('ms.js: paginas.js', e); }

/* ---- contacto.js ---- */
try {
/* My Search · Contacto: WhatsApp grande primero, horario, Instagram, mail, despacho y links a FAQ y garantía.
   El texto de la página lo arma Tiendanube desde la configuración (solo texto plano): acá se reemplaza el párrafo de arriba.
   Abajo sigue lo nativo (teléfonos, mail, dirección y el formulario).
   Versión nueva (window.msNuevo): títulos con la escala (H2 22/30), links de §3.4 en lugar de botones lima, "Enviar" azul
   en vez de gris, y en PC dos columnas (datos 380 px + formulario) sin la lista repetida de teléfonos. */
!function () {
  var d = document;
  if (!d.body || !/template-contact/.test(d.body.className)) return;
  var p = d.querySelector('.contact-page p.mb-4');
  if (!p) return;
  var N = !!window.msNuevo;
  var chev = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
  var box = d.createElement('div');
  box.id = 'mscontacto';
  var lnk = N ? 'class="mscl" style="color:#13294b;"' : 'style="display:block;box-sizing:border-box;max-width:100%;text-align:center;background:#d6f367;color:#13294b;text-decoration:none;font-weight:700;font-size:16px;padding:14px 18px;border-radius:12px;margin:0 0 12px;"';
  box.innerHTML = "<div style=\"max-width:720px;margin:0 auto;box-sizing:border-box;overflow-wrap:break-word;\">\n<p style=\"margin:0 0 16px;font-size:16px;line-height:1.55;color:#181818;\">Escribinos y te contestamos nosotros, Matías y Franco. Del otro lado no hay un bot.</p>\n<a href=\"https://wa.me/5493816155468?text=Hola%21%20Tengo%20una%20consulta\" target=\"_blank\" rel=\"noopener\" style=\"display:block;box-sizing:border-box;max-width:100%;text-align:center;background:#1a9e4f;color:#ffffff;text-decoration:none;font-weight:700;font-size:19px;padding:20px 18px;border-radius:12px;margin:0 0 12px;" + (N ? 'white-space:nowrap;' : '') + "\">Escribinos por WhatsApp<br><span style=\"font-weight:400;font-size:14px;\">+54 9 381 615-5468</span></a>\n<ul style=\"list-style:none;margin:18px 0 8px;padding:0;\">\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Horario:</b> todos los días de 8 a 20" + (N ? '&nbsp;' : ' ') + "h.</li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Instagram:</b> <a href=\"https://www.instagram.com/mysearchoficial/\" target=\"_blank\" rel=\"noopener\" style=\"color:#13294b;\">@mysearchoficial</a></li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Mail:</b> <a href=\"mailto:mysearchoficial@gmail.com\" style=\"color:#13294b;" + (N ? 'overflow-wrap:anywhere;' : 'word-break:break-all;') + "\">mysearchoficial@gmail.com</a></li>\n<li style=\"margin:0 0 12px;font-size:16px;line-height:1.45;color:#181818;\"><b>Envíos:</b> despachamos de lunes a viernes. Si comprás antes de las 13" + (N ? '&nbsp;' : ' ') + "h, sale ese mismo día.</li>\n</ul>\n<h2 class=\"mscl-h\" style=\"margin:26px 0 10px;font-size:22px;line-height:1.25;color:#13294b;\">Antes de escribir</h2>\n<a href=\"/preguntas-frecuentes/\" " + lnk + ">Preguntas frecuentes" + (N ? chev : '') + "</a>\n<a href=\"/preguntas-frecuentes/#garantia\" " + lnk + ">Garantía de 30 días" + (N ? chev : '') + "</a>\n<h2 class=\"mscl-h\" style=\"margin:26px 0 10px;font-size:22px;line-height:1.25;color:#13294b;\">¿Preferís dejar un mensaje?</h2>\n<p style=\"margin:0 0 15px;font-size:15px;line-height:1.55;color:#181818;\">Completá el formulario y te respondemos por mail.</p>\n</div>";
  if (N) {
    var JK = '"Plus Jakarta Sans",Inter,sans-serif';
    var st = d.createElement('style');
    st.textContent =
      '#mscontacto .mscl{display:flex;align-items:center;justify-content:space-between;min-height:44px;max-width:360px;margin:0;padding:0;border-bottom:1px solid rgba(19,41,75,.09);font:600 14px/1.3 Inter,sans-serif;text-decoration:none}' +
      '#mscontacto .mscl:hover{text-decoration:underline;text-underline-offset:4px}' +
      '#mscontacto h2.mscl-h{font:800 22px/1.2 ' + JK + '!important;letter-spacing:-.02em;margin:0 0 16px!important}' +
      /* "Enviar" no se ve apagado: el captcha lo habilita, pero el botón sigue siendo el principal */
      '.template-contact #contact-form button[type=submit][disabled]{background:#13294b;color:#fff;opacity:1;border-radius:10px;height:48px;cursor:not-allowed}' +
      '.template-contact #contact-form button[type=submit]{border-radius:10px;height:48px}' +
      '.template-contact .contact-page .js-contact-hide-dup{display:none}' +
      '@media(min-width:768px){' +
        '#mscontacto h2.mscl-h{font-size:26px!important;line-height:1.2!important;margin-bottom:24px!important}' +
        '.template-contact .contact-page>.container,.template-contact .page-header .container{max-width:1150px}' +
        '.template-contact .contact-page>.container>.row{display:grid;grid-template-columns:380px minmax(0,1fr);gap:48px;margin:0;align-items:start}' +
        '.template-contact .contact-page>.container>.row>[class*=col-md]{max-width:none;width:auto;flex:none;padding:0}' +
        '.template-contact .contact-page #contact-form{max-width:560px}' +
      '}';
    d.head.appendChild(st);
  }
  p.parentNode.replaceChild(box, p);
  if (N) try {
    // la lista nativa repite los teléfonos del pie (y el WhatsApp de arriba): se esconden los renglones que son solo un número
    [].forEach.call(d.querySelectorAll('.contact-page ul.contact-info>li'), function (li) {
      if (/^\+?\d[\d\s]{8,}$/.test(li.textContent.trim())) li.classList.add('js-contact-hide-dup');
    });
  } catch (e) {}
}();

} catch (e) { if (window.console) console.error('ms.js: contacto.js', e); }

/* ---- sello-wigy.js ---- */
try {
if (!window.msNuevo) {
/* Scripts del sello que dependen de Wigy (07/12/2026)
   Movidos del sello del diseño a este repo con las clases de Wigy con el prefijo app-23370_ que pone NubeSDK.
   El sello no se podía guardar más grande (el servidor rechaza el cambio). Copia fiel del sello salvo el prefijo,
   en el mismo orden. Las reglas de CSS de Wigy del «CSS avanzado» del diseño van al principio, también con el prefijo.
   Se van con la migración fuera de Wigy. */
!function(){if(document.getElementById('mssw-css'))return;var s=document.createElement('style');s.id='mssw-css';s.textContent="html.mspk .app-23370_wigy-bundle-cantidad-producto{overflow:hidden!important}html.msl [style*=\"background-color: rgb(26, 142, 69)\"], html.msl .app-23370_wigy-bundle-cantidad-savings-badge, html.msl [style*=\"background-color: rgb(214, 243, 103)\"] { background-color: rgb(207, 224, 90) !important; color: rgb(19, 41, 75) !important; font-weight: 800 !important; }html.msl .app-23370_wigy-bundle-cantidad-savings-badge { width: fit-content; border-radius: 8px !important; padding: 3px 7px !important; font-size: 11px !important; line-height: 1.25 !important; margin-top: 4px !important; }html.msl .app-23370_wigy-bundle-cantidad-producto { padding: 10px 12px !important; margin-bottom: 8px !important; border-radius: 14px !important; }html.msl .app-23370_wigy-bundle-cantidad-unit-image { object-fit: contain; width: 44px !important; height: 32px !important; }html.msl .app-23370_wigy-bundle-cantidad-label, html.msl .app-23370_wigy-precio-total, html.msl .app-23370_wigy-precio-prom:only-child { font-size: 0px !important; line-height: 1.2 !important; }html.msl .app-23370_wigy-bundle-cantidad-label::after { content: attr(data-t); font: 800 15px \"Plus Jakarta Sans\", sans-serif; color: rgb(19, 41, 75); }html.msl .app-23370_wigy-precio-total::after, html.msl .app-23370_wigy-precio-prom:only-child::after { content: attr(data-t); font: 800 17px \"Plus Jakarta Sans\", sans-serif; color: rgb(17, 17, 17); }html.msl .app-23370_wigy-bundle-cantidad-producto-precio { flex-direction: column-reverse; align-items: flex-end; display: flex !important; }html.msl .app-23370_wigy-precio-prom:not(:only-child) { font: 400 11px Inter, sans-serif !important; color: rgb(107, 114, 128) !important; }html.msl .app-23370_wigy-bundle-cantidad-badge-free-shipping { background: rgb(207, 224, 90) !important; }html.msl .app-23370_wigy-bundle-cantidad-badge-free-shipping p { color: rgb(19, 41, 75) !important; }html.msl .app-23370_wigy-gift-product-row { padding-top: 6px !important; margin-top: 8px !important; }html.msl .app-23370_wigy-gift-product-row img { width: 28px !important; height: 28px !important; }html.msl .app-23370_wigy-bundle-cantidad-variantes { display: none !important; }html.msl .app-23370_wigy-bundle-cantidad-producto { position: relative !important; }html.msl .app-23370_wigy-bundle-cantidad-badges-container { top: -11px; right: 10px; position: absolute !important; margin: 0px !important; width: auto !important; }html.msl .app-23370_wigy-bundle-cantidad-indicator-wrap { width: auto !important; min-width: 0px !important; height: auto !important; gap: 8px !important; align-items: center !important; }html.msl .app-23370_wigy-bundle-cantidad-indicator-wrap img { position: static !important; width: 44px !important; min-width: 44px !important; height: 32px !important; object-fit: contain !important; background: transparent !important; margin: 0px !important; }html.msl .app-23370_wigy-bundle-cantidad-radio { flex: 0 0 auto !important; position: static !important; margin: 0px !important; }html.msl .app-23370_wigy-bundle-cantidad-regalo { padding: 0px !important; margin: 0px !important; }#nube-sdk-slot-after_cart_summary .app-23370_wigy-widget-bundle-complementarios { display: none !important; }html.mst .app-23370_wigy-bundle-cantidad-boton[data-mst-total]::after { font-weight: 800; content: \" · \"attr(data-mst-total) !important; color: rgb(255, 255, 255) !important; white-space: pre !important; background: none !important; }html.mst form[data-store=\"product-form-375874883\"] #nube-sdk-slot-after_product_detail_add_to_cart button.nube-button:not(.app-23370_wigy-bundle-cantidad-boton)::after { content: none !important; display: none !important; }.app-23370_wigy-bundle-cantidad-boton[data-msfx-total]::after { font-weight: 800; content: \"  · \"attr(data-msfx-total) !important; color: rgb(255, 255, 255) !important; white-space: pre !important; background: none !important; }html.mspk .app-23370_wigy-bundle-cantidad-badges-container, html.mspk .app-23370_wigy-bundle-cantidad-unit-image, html.mspk .app-23370_wigy-bundle-cantidad-savings-badge, html.mspk .app-23370_wigy-bundle-cantidad-regalo, html.mspk .msfx-units, html.mspk .msfx-for, html.mspk #msl-uno { display: none !important; }html.mspk .app-23370_wigy-bundle-cantidad-producto { overflow: hidden; position: relative; padding: 14px !important; margin-bottom: 10px !important; border-radius: 14px !important; }html.mspk .app-23370_wigy-bundle-cantidad-main-row { width: 100%; display: flex !important; align-items: center !important; gap: 12px !important; }html.mspk .app-23370_wigy-bundle-cantidad-producto-detalles { flex: 1 1 0% !important; text-align: left !important; }html.mspk .app-23370_wigy-bundle-cantidad-producto-precio { opacity: 0; position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; }html.mspk .app-23370_wigy-bundle-cantidad-boton[data-mspk-tr]::after { font-weight: 800; content: \" · \"attr(data-mspk-tr) !important; white-space: pre !important; }";(document.head||document.documentElement).appendChild(s);}();

/* -- MS Ficha Localizador v6 -- */
/*MS Ficha Localizador v6*/!function(){if(!window.__msFx&&/^\/productos\/localizador-mysearch\/?$/.test(location.pathname)){window.__msFx=1;var t=document,e=[],n={iPhone:"https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findmy.png",Android:"https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findhub.png"},a={iPhone:"iOS",Android:"Android"},i='',o={g:'<svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/></svg>',e:'<svg viewBox="0 0 24 24"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>',w:'<svg viewBox="0 0 24 24"><path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L4 20.5l1.2-4.2A8.5 8.5 0 1 1 21 12z"/></svg>'};t.addEventListener("click",(function(n){var a=n.target,i=a.closest&&a.closest("[data-msfx-os]");if(i){var o=i.getAttribute("data-msfx-os"),s=Math.max(d().length,1);e=[];for(var r=0;r<s;r++)e.push(o);var m=t.getElementById("msfx-os");m&&m.classList.remove("err");var u=t.getElementById("msfx-units");return u&&u.classList.remove("err"),p("","ok"),void c()}var x=a.closest&&a.closest("[data-msfx-u]");if(x){n.preventDefault(),n.stopPropagation(),e[+x.getAttribute("data-msfx-u")]=x.getAttribute("data-o");var g=t.getElementById("msfx-units");g&&g.classList.remove("err");var h=t.getElementById("msfx-os");return h&&h.classList.remove("err"),p("","ok"),void c()}var b=l();if(b&&(a===b||a.closest&&a.closest("input[type=submit],button")===b)){var v=f();if("iPhone"===v||"Android"===v||"mix"===v)return;n.preventDefault(),n.stopImmediatePropagation();var y="partial"===v&&t.getElementById("msfx-units")||t.getElementById("msfx-os");y&&(y.classList.add("err"),y.scrollIntoView({behavior:"smooth",block:"center"})),p("partial"===v?"Elegí iPhone o Android para cada localizador.":"Elegí iPhone o Android para seguir.","err")}}),!0),t.addEventListener("click",(function(t){t.target.closest&&t.target.closest(".app-23370_wigy-bundle-cantidad")&&(setTimeout(m,250),setTimeout(m,900))})),u();var s=new MutationObserver((function(){clearTimeout(s._t),s._t=setTimeout(u,200)}));s.observe(t.body,{childList:!0,subtree:!0})}function r(t){return t&&null!==t.offsetParent}function l(){for(var e=t.querySelectorAll("input[type=submit],button"),n=0;n<e.length;n++){var a=e[n];if(r(a)&&/Agregar al carrito/i.test(a.value||a.innerText||""))return a}return null}function d(){return[].slice.call(t.querySelectorAll('select[name^="dc_dim_334471967"]'))}function f(){var t=e.filter(Boolean);return t.length?t.length===e.length&&t.every((function(e){return e===t[0]}))?t[0]:t.length===e.length?"mix":"partial":null}function c(){var n=d();if(n.forEach((function(t){var e=t.closest(".nube-row")||t.parentElement;e&&!e.classList.contains("msfx-unit")&&e.classList.add("msfx-unit")})),[].forEach.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad p,.app-23370_wigy-bundle-cantidad span,.app-23370_wigy-bundle-cantidad div"),(function(t){!t.childElementCount&&/^SISTEMA OPERATIVO$/i.test((t.textContent||"").trim())&&t.classList.add("msfx-unit")})),e.length!==n.length){for(var i=f(),o="iPhone"===i||"Android"===i?i:null,s=[],r=0;r<n.length;r++)s.push(void 0!==e[r]&&"iPhone"!==i&&"Android"!==i?e[r]:o);e=s}n.forEach((function(t,n){e[n]&&t.value!==a[e[n]]&&(t.value=a[e[n]],t.dispatchEvent(new Event("change",{bubbles:!0})))}));var l=f(),c=t.querySelector('form#product_form select[name="variation[0]"]');c&&e[0]&&c.value!==a[e[0]]&&(c.value=a[e[0]],c.dispatchEvent(new Event("change",{bubbles:!0}))),[].forEach.call(t.querySelectorAll("[data-msfx-os]"),(function(t){t.classList.toggle("on",t.getAttribute("data-msfx-os")===l)}));var p=t.getElementById("msfx-units");if(n.length>1){var m=n[0].closest(".app-23370_wigy-bundle-cantidad"),u=m&&(m.querySelector("button .nube-column")||m),x="<p>¿Para qué celular es cada uno?</p>"+n.map((function(t,n){return'<div class="msfx-u"><span>Localizador '+(n+1)+'</span><span class="p">'+["iPhone","Android"].map((function(t){return'<em data-msfx-u="'+n+'" data-o="'+t+'" class="'+(e[n]===t?"on":"")+'">'+t+"</em>"})).join("")+"</span></div>"})).join("");p&&p.parentElement!==u&&(p.remove(),p=null),!p&&u&&((p=t.createElement("div")).id="msfx-units",p.className="msfx-units",u.appendChild(p)),p&&p.getAttribute("data-h")!==x&&(p.innerHTML=x,p.setAttribute("data-h",x))}else p&&p.remove();var g="iPhone"===l||"Android"===l?"para "+l:"mix"===l?"combinás iPhone y Android":"",h=n.length?n[0].closest(".app-23370_wigy-bundle-cantidad"):null;[].forEach.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad > button"),(function(e){var n=e.querySelector(".msfx-for"),a="mix"===l&&e.parentElement!==h?"":g;a?(n||((n=t.createElement("div")).className="msfx-for",(e.querySelector(".nube-column")||e).appendChild(n)),n.textContent!==a&&(n.textContent=a)):n&&n.remove()}));var b=t.querySelector("[data-msfx-msg]");b&&!b.classList.contains("err")&&(b.className="msfx-msg ok",b.textContent="iPhone"===l||"Android"===l?"Listo: tus localizadores van para "+l+".":"mix"===l?"Listo: combinás iPhone y Android.":"")}function p(e,n){var a=t.querySelector("[data-msfx-msg]");a&&(a.textContent=e,a.className="msfx-msg "+(n||""))}function m(){var e=l();if(e){var n=[].slice.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad > button")).filter((function(t){return(t.getAttribute("style")||"").indexOf("19, 41, 75")>=0}))[0],a="";if(n){var i=(n.innerText||"").replace(/\s+/g," "),o=i.match(/Total:\s*\$\s*([\d.]+)/)||i.match(/\$\s*([\d.]+)\s*c\/u/);o&&(a="$"+o[1])}a?e.getAttribute("data-msfx-total")!==a&&e.setAttribute("data-msfx-total",a):e.hasAttribute("data-msfx-total")&&e.removeAttribute("data-msfx-total")}}function u(){try{!function(){if(!t.getElementById("msfx-css")){var e=t.createElement("style");e.id="msfx-css",e.textContent=i,t.head.appendChild(e)}}(),function(){if(!t.getElementById("msfx-trust")){var e=l();if(e){for(var n=e,a=0;a<4&&n.parentElement&&n.parentElement.offsetWidth<=n.offsetWidth+40;a++)n=n.parentElement;var i=t.createElement("div");i.id="msfx-trust",i.className="msfx-trust",i.innerHTML='<div class="msfx-r"><div class="msfx-i">'+o.g+'</div><div><b>30 días de garantía</b><span>Si no te gusta, lo devolvés y te reintegramos el total.</span></div></div><div class="msfx-r"><div class="msfx-i">'+o.e+'</div><div><b>Envío a todo el país</b><span>Gratis desde $95.000. Despachamos de lunes a viernes.</span></div></div><div class="msfx-r"><div class="msfx-i">'+o.w+"</div><div><b>Te ayudamos a vincularlo</b><span>Por WhatsApp, con una persona del equipo.</span></div></div>",n.parentElement.insertBefore(i,n.nextSibling)}}}(),function(){if(!t.getElementById("msfx-os")){var e=[].slice.call(t.querySelectorAll(".app-23370_wigy-bundle-cantidad-title")).filter(r)[0];if(e){var a=t.createElement("div");a.id="msfx-os",a.className="msfx-os",a.innerHTML='<p class="l">Funciona con tu celular:</p><div class="msfx-seg" role="group" aria-label="Elegí tu celular"><button type="button" data-msfx-os="iPhone"><img src="'+n.iPhone+'" alt=""><span><b>iPhone</b><small>App Encontrar (Find My)</small></span></button><button type="button" data-msfx-os="Android"><img src="'+n.Android+'" alt=""><span><b>Android</b><small>App Localizador (Find Hub)</small></span></button></div><p class="msfx-hint">¿En casa hay de los dos? Cambiá el de cada localizador en tu pack.</p><div class="msfx-msg" data-msfx-msg></div>',e.parentElement.insertBefore(a,e)}}}(),c(),function(){var e=t.getElementById("nube-sdk-slot-after_product_detail_shipping_options");if(e){var n=e.querySelector(".nube-column");if(n){var a=[].slice.call(n.children),i=x(/^Te faltan/),o=x(/^Completá tu localizador/),s=x(/^Así lo usan/),r=x(/^Se conecta en 3 pasos/),l=x(/^¿Localizador o GPS/),d=x(/^Preguntas frecuentes/),f=x(/^🛡️ Garantía/),c=x(/^COMPRA 2 LOCALIZADORES/);if(f&&"none"!==f.style.display&&(f.style.display="none"),c&&"none"!==c.style.display&&(c.style.display="none"),i){var p=i.parentElement,m=[o,r,l,d].filter(Boolean),u=[].slice.call(p.children).filter((function(t){return m.indexOf(t)>=0}));u.length===m.length&&u.every((function(t,e){return t===m[e]}))||m.forEach((function(t){p.appendChild(t)})),s&&4&i.compareDocumentPosition(s)&&p.insertBefore(s,i)}}}function x(t){for(var e=0;e<a.length;e++)if(t.test((a[e].innerText||"").trim()))return a[e];return null}}(),m()}catch(t){}}}();

/* -- MS ficha Localizador v2 -- */
/*MS ficha Localizador v2*/!function(){if(document.querySelector('[data-store^="product-image-334471967"]')){var e=document,t=e.documentElement;t.classList.add("msl");var a,n={p:'<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',k:'<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',c:'<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',b:'<rect x="3" y="8" width="15" height="8" rx="2"/><path d="M21 11v2M6.5 11v2M9.5 11v2"/>'},o=[["p","Encontrá tus cosas","desde tu celular, en el mapa."],["k","Sin abono mensual:","lo pagás una sola vez."],["c","iPhone o Android:","elegís la versión de tu celular."],["b","Pila de 10 a 12 meses:","no hay que cargarlo."]],r=[["¿Lo veo en tiempo real?","Se actualiza cada vez que pasa cerca un celular. Siempre ves el último lugar y hace cuánto."],["¿Cuándo me llega?","Si pagás antes de las 13 h, sale ese día por Andreani. A CABA y GBA en 2 días hábiles; al resto, 2 o 3 (Patagonia, 3 a 5)."],["¿Es difícil de configurar?","Son 3 pasos, y si te trabás te ayudamos por WhatsApp de 8 a 20 h."]],s=Date.now();new MutationObserver(function(){clearTimeout(a),a=setTimeout(m,150)}).observe(e.body,{childList:!0,subtree:!0}),m(),setTimeout(m,15500)}function i(t,a){return(a||e).querySelector(t)}function l(t,a){return[].slice.call((a||e).querySelectorAll(t))}function c(t,a,n){var o=e.createElement(t);return o.id=a,o.innerHTML=n,o}function u(e,t){e&&e.getAttribute("data-t")!==t&&e.setAttribute("data-t",t)}function d(){return l("button").filter(function(e){return!e.closest("#msl-bar")&&/Agregar al carrito/.test(e.textContent)&&e.offsetHeight})[0]}function p(){var e=i("#msl-bar"),a=d();if(e&&a){var n=a.getBoundingClientRect().bottom<0;e.classList.toggle("on",n),t.classList.toggle("msl-bon",n);var o=i(".app-23370_wigy-bundle-cantidad-producto.app-23370_wigy-selected"),r=o&&((i(".app-23370_wigy-bundle-cantidad-label",o)||{}).textContent||"").replace(/\D/g,"")||"1",s=o&&i(".app-23370_wigy-precio-total",o),l=i("#msfx-os button.on b"),c=a.getAttribute("data-msfx-total")||(a.textContent.match(/\$[\d.]+/)||[])[0]||s&&(s.textContent.match(/\$[\d.]+/)||[])[0]||((i(".js-price-display")||{}).textContent||"").trim();void function(x,y){x.textContent!==y&&(x.textContent=y)}(e.querySelector("small"),(r>1?"Pack x"+r:"1 localizador")+" · "+(l?l.textContent.trim():"iPhone y Android")),function(x,y){x.textContent!==y&&(x.textContent=y)}(e.querySelector("span"),c),e.classList.toggle("eg",+c.replace(/\D/g,"")>=95e3)}}function m(){var a;(a=function(){var x=[].filter.call(document.querySelectorAll("button"),function(b){return/Encontrá tus cosas/.test(b.textContent)&&/Pila de/.test(b.textContent)})[0];return x&&(x.style.display="none"),x}())&&!i("#msl-ben")&&a.parentNode.insertBefore(c("div","msl-ben",o.map(function(e){return'<div><i><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#FAF8F3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+n[e[0]]+"</svg></i><p><b>"+e[1]+"</b> "+e[2]+"</p></div>"}).join("")),a.nextSibling),function(){var e=i("#button-23370-1lux4q");if(e&&!i("#msl-pasos")){var t=(i("a.btn-whatsapp")||{}).href||"";e.parentNode.insertBefore(c("section","msl-pasos",'<h2 class="msl-t">Se conecta en un minuto</h2><p class="msl-s">Con la app que ya tenés: Encontrar en iPhone o Localizador en Android.</p><ol><li><b>1</b>Abrí la app</li><li><b>2</b>Prendelo y acercalo</li><li><b>3</b>Ponele nombre</li></ol><div class="msl-v"><iframe src="https://customer-nupyy2ilucqme8tt.cloudflarestream.com/d816a3f239dc11d97b432edb038d4258/iframe" loading="lazy" allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture" allowfullscreen title="Cómo lo conecto"></iframe></div><p class="msl-w">¿Te trabás? '+(t?'<a href="'+t.split("?")[0]+"?text="+encodeURIComponent("Hola! Necesito ayuda para vincular mi localizador")+'" target="_blank" rel="noopener">Escribinos por WhatsApp</a>':"Escribinos por WhatsApp")+" y lo hacemos juntos.</p>"),e.nextSibling)}}(),l('select[name^="dc_gift_"]').forEach(function(e){var t=[].filter.call(e.options,function(e){return/Negro/.test(e.textContent)})[0];t&&e.value!=t.value&&(e.value=t.value,e.dispatchEvent(new Event("change",{bubbles:!0}))),(e.closest(".select-container")||e.parentNode).style.display="none"}),l(".js-price-display,.js-compare-price-display,.js-payment-discount-price-product").forEach(function(e){var t=e.textContent;/,00\s*$/.test(t)&&(e.textContent=t.replace(/,00\s*$/,"").trim())}),l("h5.font-big").forEach(function(e){"Descripción"==e.textContent.trim()&&e.classList.add("msl-t")}),function(){u(i("#txt-23370-13pb2st"),"Elegí tu pack"),u(i("#msfx-os>p"),"¿Qué celular tenés?"),l(".app-23370_wigy-bundle-cantidad-label").forEach(function(e){var t=(e.textContent.match(/\d+/)||["1"])[0];u(e,t+(t>1?" localizadores":" localizador"))}),l(".app-23370_wigy-precio-total").forEach(function(e){u(e,(e.textContent.match(/\$[\d.]+/)||[""])[0])}),l(".app-23370_wigy-precio-prom").forEach(function(e){u(e,e.textContent.replace(/\s*c\/u/,""))});var e=i("#button-23370-1ctwjki");if(e&&!i("#msl-uno")){var a=c("a","msl-uno","¿En casa hay iPhone y Android? Elegí uno por uno ›");a.href="#",a.onclick=function(e){e.preventDefault(),a.textContent=t.classList.toggle("msl-u")?"Listo, ocultar ‹":"¿En casa hay iPhone y Android? Elegí uno por uno ›"},e.parentNode.insertBefore(a,e)}var n=i("#msfx-trust");if(n&&!i("#msl-after")){var o=c("div","msl-after",'<div class="msl-rv"><div class="st">★★★★★ <span>4,8 · 467 reseñas</span></div><p>“Funciona excelente, la verdad estoy muy conforme. Gracias”</p><div class="w"><span>Ramón G. · comentario en Instagram</span><a href="#">Ver más ›</a></div></div><div class="msl-faq"><h4>Lo que más nos preguntan</h4>'+r.map(function(e){return"<div><b>"+e[0]+"</b>"+e[1]+"</div>"}).join("")+'</div><div class="msl-ch"><span>30 días de garantía</span><span>Devolución del total</span><span>Ayuda por WhatsApp</span></div>');o.querySelector(".w a").onclick=function(e){e.preventDefault();var t=i(".msrv");t&&t.scrollIntoView({behavior:"smooth",block:"start"})},n.parentNode.insertBefore(o,n)}}(),(i(".msft")&&i("#msfx-os")||Date.now()-s>15e3)&&(function(){var e=i("#msfx-os");if(e&&!e.getAttribute("data-msl")&&(e.setAttribute("data-msl",1),!i("button.on",e))){var t=l("button",e).filter(function(e){return/^Android/.test(e.textContent.trim())})[0];t&&t.click()}}(),function(){if(!i("#msl-bar")&&d()){var t=c("div","msl-bar",'<div><small></small><b><span></span><em>ENVÍO GRATIS</em></b></div><a href="#" role="button">Agregar al carrito</a>');e.body.appendChild(t),t.querySelector("a").onclick=function(e){e.preventDefault();var t=d();t&&t.scrollIntoView({behavior:"smooth",block:"center"})},addEventListener("scroll",p,{passive:!0})}}()),p()}}();

/* -- MS ficha Tarjeta -- */
/*MS ficha Tarjeta*/!function(){var t=document;if(t.querySelector('[data-store^="product-image-375874883"]')){t.documentElement.classList.add("msl","mst");var e,a=[['<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M3 11h18"/>',"Encontrá tu billetera","desde el celular, en el mapa."],['<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',"Sin abono mensual:","la pagás una sola vez."],['<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',"Dual:","la misma tarjeta sirve para iPhone y Android."],['<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',"Recargable:","de 3 a 6 meses por carga, sin pilas."]],n=[["¿Entra en mi billetera?","Sí: mide como una tarjeta de crédito y tiene 1,8 mm de espesor."],["¿Con qué la cargo?","Con el cargador MySearch o con cualquier cargador inalámbrico de celular."],["¿La veo en tiempo real?","Se actualiza cada vez que pasa cerca un celular. Ves el último lugar y hace cuánto."]];new MutationObserver(function(){clearTimeout(e),e=setTimeout(s,150)}).observe(t.body,{childList:!0,subtree:!0}),s()}function r(e,a){return(a||t).querySelector(e)}function i(e,a){return[].slice.call((a||t).querySelectorAll(e))}function o(e,a,n){var r=t.createElement(e);return r.id=a,r.innerHTML=n,r}function c(t,e){t&&t.getAttribute("data-t")!==e&&t.setAttribute("data-t",e)}function s(){i(".js-price-display,.js-compare-price-display,.js-payment-discount-price-product").forEach(function(t){var e=t.textContent;/,00\s*$/.test(e)&&(t.textContent=e.replace(/,00\s*$/,"").trim())}),i("p").forEach(function(t){!t.children.length&&"¡Aprovechá las promociones!"==t.textContent.trim()&&(t.classList.add("mst-t"),c(t,"Elegí tu pack"))}),i(".app-23370_wigy-bundle-cantidad-label").forEach(function(t){var e=(t.textContent.match(/\d+/)||[1])[0];c(t,e+(e>1?" tarjetas":" tarjeta"))}),i(".app-23370_wigy-precio-total").forEach(function(t){c(t,(t.textContent.match(/\$[\d.]+/)||[""])[0])}),i(".app-23370_wigy-precio-prom").forEach(function(t){c(t,t.textContent.replace(/\s*c\/u/,""))});var t=i(".app-23370_wigy-bundle-cantidad-producto").filter(function(t){return/10, 39, 130|19, 41, 75/.test(t.getAttribute("style")||"")})[0],e=t&&((r(".app-23370_wigy-precio-total",t)||r(".app-23370_wigy-precio-prom",t)||{}).textContent||"").match(/\$[\d.]+/),s=i(".app-23370_wigy-bundle-cantidad-boton").filter(function(t){return t.offsetHeight})[0];s&&e&&s.getAttribute("data-mst-total")!==e[0]&&s.setAttribute("data-mst-total",e[0]);var l=i("button").filter(function(t){return/Encontrá tu billetera/.test(t.textContent)&&/Recargable/.test(t.textContent)})[0];l&&!r("#msl-ben")&&(l.style.display="none",l.parentNode.insertBefore(o("div","msl-ben",a.map(function(t){return'<div><i><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#FAF8F3" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+t[0]+"</svg></i><p><b>"+t[1]+"</b> "+t[2]+"</p></div>"}).join("")),l.nextSibling));var d=r(".msfi");d&&!r("#msl-after")&&d.parentNode.insertBefore(o("div","msl-after",'<div class="msl-rv"><div class="st">★★★★★ <span>4,8 · 467 reseñas</span></div><p>“Funciona excelente, la verdad estoy muy conforme. Gracias”</p><div class="w"><span>Ramón G. · comentario en Instagram</span><a href="#" onclick="var v=document.querySelector(\'.msrv\');v&&v.scrollIntoView({behavior:\'smooth\'});return false">Ver más ›</a></div></div><div class="msl-faq"><h4>Lo que más nos preguntan</h4>'+n.map(function(t){return"<div><b>"+t[0]+"</b>"+t[1]+"</div>"}).join("")+'</div><div class="msl-ch"><span>30 días de garantía</span><span>Devolución del total</span><span>Ayuda por WhatsApp</span></div>'),d)}}();

/* -- MS packs premium -- */
/*MS packs premium*/!function(t){var e=t.querySelector('[data-store^="product-image-334471967"]'),n=t.querySelector('[data-store^="product-image-375874883"]');if(e||n){t.documentElement.classList.add("mspk");var M,a,r=!1,i=function(){return""},o="<span>MÁS ELEGIDO</span><span>"+(e?"<em>3x2</em>":"")+"<em>ENVÍO GRATIS</em></span>";(M=new MutationObserver(function(){b(),M.takeRecords()})).observe(t.body,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style","class"]}),b()}function s(e,n){return(n||t).querySelector(e)}function u(e,n){return[].slice.call((n||t).querySelectorAll(e))}function c(t){var e=(t||"").match(/\$\s*([\d.]+)/);return e?+e[1].replace(/\./g,""):0}function d(t){return"$"+Math.round(t).toLocaleString("es-AR")}function l(t,e){t.getAttribute("data-h")!==e&&(t.innerHTML=e,t.setAttribute("data-h",e))}function p(e,n,a,r){var i=t.createElement(e);return i.className=n,r?a.insertBefore(i,r):a.appendChild(i),i}function m(){return u(".app-23370_wigy-bundle-cantidad-producto").filter(function(t){return/10, 39, 130|19, 41, 75/.test(t.getAttribute("style")||"")})[0]}function f(){var t=s("#msfx-os");if(e&&t){var n=s("#mspk-mix");n||((n=p("div","",t.parentNode,t.nextSibling)).id="mspk-mix",n.innerHTML='<a href="#" class="l"></a><div class="u"></div>',n.addEventListener("click",function(t){var e=t.target.closest(".l"),n=t.target.closest("[data-i]");if(e||n){if(t.preventDefault(),e)r=!r;else{var a=m(),i=a&&u(".msfx-u",a)[+n.getAttribute("data-i")],o=i&&u("em",i).filter(function(t){return t.getAttribute("data-o")==n.getAttribute("data-o")})[0];o&&o.click()}setTimeout(f,60)}}));var a=m(),i=a?u(".msfx-u",a):[];n.style.display=i.length?"":"none",l(n.firstChild,r?"Listo, ocultar ‹":"¿En casa hay iPhone y Android? Elegí uno por uno ›");var o=n.lastChild;o.style.display=r&&i.length?"":"none",l(o,"<p>Elegí el celular de cada uno. Se ajusta al pack que elijas.</p>"+i.map(function(t,e){return'<div class="r"><span>Localizador '+(e+1)+"</span><span>"+["iPhone","Android"].map(function(n){var a=u("em",t).some(function(t){return t.getAttribute("data-o")==n&&t.classList.contains("on")});return'<button type="button" data-i="'+e+'" data-o="'+n+'" class="'+(a?"on":"")+'">'+n+"</button>"}).join("")+"</span></div>"}).join(""))}}function b(){u(".app-23370_wigy-bundle-cantidad-producto").forEach(function(t,e){var n=+(s(".app-23370_wigy-bundle-cantidad-label",t)||{textContent:""}).textContent.replace(/\D/g,"")||e+1,a=s(".app-23370_wigy-precio-total",t),r=s(".app-23370_wigy-precio-prom",t),u=a&&c(a.textContent)||r&&c(r.textContent)*n;if(u){var m=s(".app-23370_wigy-bundle-cantidad-main-row",t),f=s(".mspk-pr",t)||m&&p("div","mspk-pr",m);f&&l(f,"<small>por transferencia</small><b>"+d(.9*u)+"</b><s>"+d(u)+(/3x2/.test(o)?" con tarjeta":" precio de lista")+"</s>");var b=s(".app-23370_wigy-bundle-cantidad-producto-detalles",t),g=i(n),v=s(".mspk-g",t)||g&&b&&p("p","mspk-g",b);v&&l(v,g),3==n&&!s(".mspk-band",t)&&l(p("div","mspk-band",t,t.firstChild),o)}}),function(){var t=m(),e=u(".app-23370_wigy-bundle-cantidad-boton").filter(function(t){return t.offsetHeight})[0];if(t&&e){var n=s(".mspk-pr b",t),a=s(".mspk-pr s",t);n&&e.getAttribute("data-mspk-tr")!==n.textContent&&e.setAttribute("data-mspk-tr",n.textContent)}}(),/3x2/.test(o)&&!s(".mspk-nt")&&function(b){b&&l(p("p","mspk-nt",b.parentNode,b),"El ahorro compara con comprar los localizadores sueltos y pagar por transferencia.")}(u(".app-23370_wigy-bundle-cantidad-boton").filter(function(t){return t.offsetHeight})[0]),f()}}(document);

/* -- MS packs miniaturas -- */
/*MS packs miniaturas*/!function(e){var t=e.querySelector('[data-store^="product-image-334471967"]'),r=e.querySelector('[data-store^="product-image-375874883"]');if(t||r){var N,a,o="https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-",c=o+(t?"keytag":"cargador")+".jpg";(N=new MutationObserver((function(e){e.every((function(e){return e.target.closest&&e.target.closest(".msfx-msg,.mspk-th,.mspk-ah")}))||(s(),N.takeRecords())}))).observe(e.body,{childList:!0,subtree:!0}),s()}function n(e){var t=(e||"").match(/\$\s*([\d.]+)/);return t?+t[1].replace(/\./g,""):0}function s(){var a=[].slice.call(e.querySelectorAll(".app-23370_wigy-bundle-cantidad-producto")),s=a[0]&&a[0].querySelector(".mspk-pr s"),u=s&&n(s.textContent);u&&a.forEach((function(a,s){var l=+(a.querySelector(".app-23370_wigy-bundle-cantidad-label")||{textContent:""}).textContent.replace(/\D/g,"")||s+1,i=a.querySelector(".mspk-pr b"),d=i&&n(i.textContent),m=a.querySelector(".app-23370_wigy-bundle-cantidad-producto-detalles"),p=a.querySelector(".mspk-pr"),g=a.querySelector('img[alt^="Imagen unidad"]');if(d&&m&&g){var h,y=0,b='<i class="u" style="background-image:url('+(r&&l>2?o+"tarjeta3.jpg":g.currentSrc||g.src)+')"></i>';if(y)for(b+="<b>+</b>",h=0;h<y;h++)b+='<i class="g" style="background-image:url('+c+')"></i>';var f=l*u-d,v="Ahorrás $"+f.toLocaleString("es-AR")+(l>1?" · "+Math.round(f/(l*u)*100)+"%":""),k=a.querySelector(".mspk-th")||m.appendChild(e.createElement("div"));k.className="mspk-th",k.getAttribute("data-h")!==b&&(k.innerHTML=b,k.setAttribute("data-h",b));var S=a.querySelector(".mspk-ah")||p.appendChild(e.createElement("em"));S.className="mspk-ah",S.textContent!==v&&(S.textContent=v)}}))}}(document);

}

} catch (e) { if (window.console) console.error('ms.js: sello-wigy.js', e); }

/* ---- wigy-clases.js ---- */
try {
/* Wigy · selectores con y sin prefijo (07/12/2026)
   Desde diciembre de 2026 NubeSDK le antepone «app-23370_» a cada clase de Wigy («wigy-selected» pasa a ser
   «app-23370_wigy-selected») y renombra cualquier clase sin prefijo que se le agregue, así que no se
   pueden copiar. window.msW(sel) devuelve el selector en las dos formas; los scripts de este repo lo
   usan en querySelector, closest y CSS. Va primero en ms.js. */
window.msW = function (sel) {
  var p = sel.replace(/\.wigy-/g, '.app-23370_wigy-');
  return p === sel ? sel : sel + ',' + p;
};

} catch (e) { if (window.console) console.error('ms.js: wigy-clases.js', e); }

/* ---- wigy-caja.js ---- */
try {
if (!window.msNuevo) {
/* Wigy · caja del botón «Agregar al carrito» (30/11/2026)
   Wigy empezó a envolver el botón en una caja propia con display:flex en fila. Los bloques que el sello
   agrega después del botón (nota del ahorro, reseñas, videos, FAQ, ficha técnica) quedaban adentro de esa
   caja y se veían en columnas angostas, una al lado de la otra. Esto la vuelve una columna. */
(function () {
  var d = document;
  if (d.getElementById('mswc-css')) return;
  var st = d.createElement('style');
  st.id = 'mswc-css';
  st.textContent =
    msW('.wigy-widget-bundle-cantidad .nube-box:has(> .wigy-bundle-cantidad-boton)') + '{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important}' +
    msW('.wigy-widget-bundle-cantidad .nube-box:has(> .wigy-bundle-cantidad-boton)>*') + '{width:auto!important;max-width:100%!important;flex:none!important}';
  (d.head || d.documentElement).appendChild(st);
})();

}

} catch (e) { if (window.console) console.error('ms.js: wigy-caja.js', e); }

/* ---- bf-timer.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Black Friday: barra negra con cuenta regresiva arriba de todo.
   Va dentro del encabezado fijo del tema, así que acompaña al bajar (celular y computadora).
   Mientras está, se oculta la barra de anuncios (slot before_main_content de NubeSDK, 53px).
   NO se apaga sola (decisión de Matías, 29/11): se apaga a mano con window.msBF = 0 en el sello, antes de la línea de ms.js.
   Pasado el 01/12/2026 00:00 deja de mostrar la cuenta regresiva y queda «BLACK FRIDAY · Ver el kit · 40% OFF» hasta el 31/12/2026 23:59 (después se apaga sola).
   Para probar antes de fecha: ?msbt=1 */
!function () {
  var d = document, html = d.documentElement;
  var INI = new Date('2026-11-25T00:00:00-03:00').getTime();
  var FIN = new Date('2026-12-01T00:00:00-03:00').getTime();
  var forzar = /[?&]msbt=1/.test(location.search);
  var ahora = Date.now();
  if (window.msBF === 0 || window.msBF === false || Date.now() > Date.parse('2026-12-31T23:59:59-03:00')) return;
  if (!forzar && ahora < INI) return;
  if (d.getElementById('msbt')) return;

  var LOC = '/productos/localizador-mysearch/';
  var SLOT = '[data-nubesdk-slot="before_main_content"]';

  var css =
    'html.msbt-on ' + SLOT + '{display:none!important}' +
    'header.js-head-main>#msbt{flex:0 0 100%;width:100%}' +
    '#msbt{font-family:Inter,sans-serif;color:#fff;background:#0b0b0c;height:53px;display:flex;align-items:center;justify-content:center;gap:22px;padding:0 16px;border-bottom:2px solid #E3262F;box-sizing:border-box;text-decoration:none;position:relative;z-index:2}' +
    '#msbt *{box-sizing:border-box}' +
    '#msbt .t{background:#E3262F;color:#fff;font-weight:800;font-size:13px;letter-spacing:.08em;padding:5px 10px;border-radius:4px;white-space:nowrap}' +
    '#msbt .l{font-size:13px;letter-spacing:.06em;color:#b9bdc6;text-transform:uppercase;white-space:nowrap}' +
    '#msbt .c{display:flex;gap:6px;align-items:center}' +
    '#msbt .b{background:#1c1d21;border:1px solid #3a3d44;border-radius:5px;padding:3px 7px;font-size:16px;font-weight:800;min-width:44px;text-align:center;font-variant-numeric:tabular-nums;color:#fff;line-height:1.3}' +
    '#msbt .b small{font-size:10px;color:#9aa0ab;font-weight:600;margin-left:2px}' +
    '#msbt .cta{color:#fff;font-weight:700;font-size:13px;border-bottom:1px solid #E3262F;padding-bottom:1px;white-space:nowrap}' +
    '#msbt.fin .l,#msbt.fin .c{display:none!important}#msbt.fin .cta{display:inline!important}' +
    '@media(max-width:767px){#msbt{height:46px;gap:8px;padding:0 10px}#msbt .l,#msbt .cta{display:none}#msbt .t{font-size:11px;padding:4px 7px}#msbt .b{min-width:0;font-size:14px;padding:3px 5px}#msbt .c{gap:4px}}' +
    '@media(max-width:340px){#msbt .t{font-size:10px;padding:3px 5px}#msbt .b{font-size:13px;padding:2px 4px}#msbt .b small{font-size:9px}}';

  var st = d.createElement('style'); st.id = 'msbt-css'; st.textContent = css; d.head.appendChild(st);

  var bar = d.createElement('a');
  bar.id = 'msbt'; bar.href = LOC;
  bar.setAttribute('aria-label', 'Black Friday: ver el Kit Black Friday');
  bar.innerHTML = '<span class="t">BLACK FRIDAY</span><span class="l">Termina en</span>' +
    '<span class="c" role="timer"><span class="b" data-u="d"></span><span class="b" data-u="h"></span><span class="b" data-u="m"></span><span class="b" data-u="s"></span></span>' +
    '<span class="cta">Ver el kit · 40% OFF →</span>';

  // En las fichas que ya muestran el kit (Localizador y Tarjeta), en vez de cambiar de página, baja hasta el kit.
  bar.addEventListener('click', function (e) {
    var kit = d.getElementById('msbf');
    if (kit) { e.preventDefault(); kit.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });

  function cabecera() { return d.querySelector('header.js-head-main'); }
  function poner() {
    if (!d.body) return false;
    var hd = cabecera();
    if (hd) { if (hd.firstChild !== bar) hd.insertBefore(bar, hd.firstChild); }
    else if (!bar.parentNode) d.body.insertBefore(bar, d.body.firstChild);
    html.classList.add('msbt-on');
    return true;
  }

  function p(n) { return (n < 10 ? '0' : '') + n; }
  var celdas, timer;
  function tick() {
    var r = FIN - Date.now();
    if (r <= 0 && !forzar) { bar.classList.add('fin'); clearInterval(timer); return; }
    r = Math.max(0, r);
    var s = Math.floor(r / 1e3), D = Math.floor(s / 86400), H = Math.floor(s % 86400 / 3600), M = Math.floor(s % 3600 / 60), S = s % 60;
    celdas = celdas || bar.querySelectorAll('[data-u]');
    var v = { d: D + '<small>d</small>', h: p(H) + '<small>h</small>', m: p(M) + '<small>m</small>', s: p(S) + '<small>s</small>' };
    for (var i = 0; i < celdas.length; i++) celdas[i].innerHTML = v[celdas[i].getAttribute('data-u')];
  }
  function sacar() {
    clearInterval(timer);
    html.classList.remove('msbt-on');
    bar.parentNode && bar.parentNode.removeChild(bar);
  }

  tick();
  if (!poner()) d.addEventListener('DOMContentLoaded', poner);
  timer = setInterval(tick, 1000);
  // Si el tema o una app vuelve a dibujar el principio de la página, la barra vuelve a su lugar.
  var t;
  new MutationObserver(function () {
    clearTimeout(t);
    t = setTimeout(function () { var hd = cabecera(); if (html.classList.contains('msbt-on') && (!bar.parentNode || (hd && hd.firstChild !== bar))) poner(); }, 100);
  }).observe(cabecera() || d.body || html, { childList: true });
}();
}

} catch (e) { if (window.console) console.error('ms.js: bf-timer.js', e); }

/* ---- combo-os.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Selector de celular (iPhone / Android) al pie del combo elegido.
   Estilos compartidos (.mso) para las fichas del Localizador y la Tarjeta; el kit Black Friday
   (kit-bf.js) arma su propio pie con estas mismas clases.
   En la ficha del Localizador reemplaza el selector de arriba («¿Qué celular tenés?») por uno al pie
   del pack elegido de Wigy. Usa los atributos data-msfx-os / data-msfx-u del script «MS Ficha Localizador v6»
   del sello, que es el que guarda la elección y la pasa a los selectores de Wigy. */
!function () {
  var d = document, H = d.documentElement;
  var esLoc = !!d.querySelector('[data-store^="product-image-334471967"]');
  var esTarj = !!d.querySelector('[data-store^="product-image-375874883"]');
  if (!esLoc && !esTarj) return;

  var IMG = {
    iPhone: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findmy.png',
    Android: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findhub.png'
  };
  var OS = ['iPhone', 'Android'];

  var css =
    '#msfx-os,#mspk-mix,#msfx-units,.msfx-for{display:none!important}' +
    '.mso{display:block;background:#fff;color:#13294b;font-family:Inter,sans-serif;text-align:left;white-space:normal;cursor:default;line-height:1.3}' +
    msW('.wigy-bundle-cantidad-producto .mso') + '{border-top:1px solid #e6e8ee;margin:12px -14px -14px;padding:12px 14px 14px;border-radius:0 0 12px 12px}' +
    '#msbf .mso{padding:12px 14px 14px}#msbf:not(.on) .mso{display:none}' +
    '.mso .h{margin:0 0 8px;padding:0;font:700 13px Inter,sans-serif!important;color:#13294b;text-transform:none;letter-spacing:0}' +
    '.mso .h b{font-weight:700}.mso .h .t2,.mso.mix .h .t1{display:none}.mso.mix .h .t2{display:inline}' +
    '.mso .seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mso.mix .seg{display:none}' +
    '.mso .seg span{display:flex;align-items:center;justify-content:center;gap:8px;height:46px;border:1.5px solid #d5d9e2;border-radius:10px;background:#fff;font:700 15px Inter,sans-serif;color:#13294b;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.mso .seg img{width:22px;height:22px}' +
    '.mso .seg span.on{background:#13294b;border-color:#13294b;color:#fff}' +
    '#msbf .mso .seg span.on,#msbf .mso .pl em.on{background:#0b0b0c;border-color:#0b0b0c;color:#fff}' +
    '.mso .uu{display:none}.mso.mix .uu{display:block}' +
    '.mso .u{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #f0f1f4}.mso .u:first-child{border-top:0}' +
    '.mso .u>span:first-child{font:600 13.5px Inter,sans-serif}' +
    '.mso .pl{display:inline-flex;background:#f1f3f7;border-radius:999px;padding:3px}' +
    '.mso .pl em{font:700 13px Inter,sans-serif;font-style:normal;padding:7px 14px;border-radius:999px;color:#13294b;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.mso .pl em.on{background:#13294b;color:#fff}' +
    '.mso .mix{display:inline-block;margin-top:10px;font:600 12.5px Inter,sans-serif;color:#13294b;text-decoration:underline;cursor:pointer}' +
    '.mso .mix .m2,.mso.mix .mix .m1{display:none}.mso.mix .mix .m2{display:inline}' +
    '.mso.err{box-shadow:inset 0 0 0 2px #E3262F}' +
    '@media(max-width:360px){.mso .pl em{padding:6px 11px}.mso .seg span{font-size:14px}}';
  var st = d.createElement('style'); st.id = 'mso-css'; st.textContent = css; d.head.appendChild(st);

  /* Arma el pie. a = atributo para "todos" (p. ej. data-msfx-os), u = atributo por unidad (data-msfx-u).
     oss = sistema de cada localizador ("iPhone"/"Android"/null). */
  window.msoHTML = function (n, oss, a, u, mix) {
    var todos = oss.every(function (x) { return x && x === oss[0]; }) ? oss[0] : null;
    var h = '<p class="h"><span class="t1">¿Para qué tipo de celular buscás el localizador?</span><span class="t2">¿Para qué celular es cada uno?</span></p>' +
      '<div class="seg">' + OS.map(function (o) {
        return '<span role="button" tabindex="0" ' + a + '="' + o + '" class="' + (todos === o ? 'on' : '') + '"><img src="' + IMG[o] + '" alt="">' + o + '</span>';
      }).join('') + '</div>';
    if (n > 1) {
      h += '<div class="uu">';
      for (var i = 0; i < n; i++) {
        h += '<div class="u"><span>Localizador ' + (i + 1) + '</span><span class="pl">' + OS.map(function (o) {
          return '<em role="button" tabindex="0" ' + u + '="' + i + '" data-o="' + o + '" class="' + (oss[i] === o ? 'on' : '') + '">' + o + '</em>';
        }).join('') + '</span></div>';
      }
      h += '</div><a class="mix" role="button" tabindex="0"><span class="m1">¿En casa hay iPhone y Android? Elegí uno por uno ›</span><span class="m2">‹ Mismo celular para todos</span></a>';
    }
    return h;
  };

  d.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('.mso [role=button]')) { e.preventDefault(); e.target.click(); }
  });

  if (!esLoc) return;

  /* ---- Ficha del Localizador: pie de los packs de Wigy ---- */
  var mix = false, firma = '';
  function selects() { return [].slice.call(d.querySelectorAll('select[name^="dc_dim_334471967"]')); }
  function estado() { return selects().map(function (s) { return s.value === 'iOS' ? 'iPhone' : s.value === 'Android' ? 'Android' : null; }); }
  function pintar() {
    var viejo = d.querySelector(msW('.wigy-bundle-cantidad-producto .mso'));
    var card = H.classList.contains('msbf-on') ? null : d.querySelector(msW('.wigy-bundle-cantidad-producto.wigy-selected'));
    if (!card) { if (viejo) viejo.remove(); firma = ''; return; }
    var oss = estado(), n = Math.max(oss.length, 1);
    if (n < 2) mix = false;
    var f = n + '|' + oss.join(',') + '|' + mix;
    var pie = card.querySelector('.mso');
    if (viejo && viejo !== pie) viejo.remove();
    if (pie && f === firma) return;
    if (!pie) { pie = d.createElement('div'); pie.className = 'mso'; pie.addEventListener('click', tocar); }
    pie.classList.toggle('mix', mix);
    pie.innerHTML = window.msoHTML(n, oss, 'data-msfx-os', 'data-msfx-u', mix);
    if (pie.parentNode !== card) card.appendChild(pie);
    firma = f;
  }
  // Toques dentro del pie: el script v6 del sello ya guardó la elección (escucha en captura);
  // acá se corta el clic para que no vuelva a elegir el pack, y se repinta.
  function tocar(e) {
    e.stopPropagation(); e.preventDefault();
    if (e.target.closest('.mix')) mix = !mix;
    firma = ''; setTimeout(pintar, 20);
  }
  d.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest(msW('.wigy-bundle-cantidad,#msbf'))) { setTimeout(pintar, 120); setTimeout(pintar, 500); }
  }, true);
  setInterval(pintar, 700);
  // Desde diciembre de 2026 el script v6 del sello no encuentra el título de Wigy (clases con prefijo) y no arma su
  // selector #msfx-os; sin una elección guardada, frena «Agregar al carrito» sin avisar. Si falta, se pone
  // uno oculto con los mismos atributos para que v6 guarde la elección.
  function sostenV6() {
    if (d.getElementById('msfx-os') || !d.body) return;
    var s = d.createElement('div'); s.id = 'msfx-os'; s.hidden = true;
    s.innerHTML = OS.map(function (o) { return '<button type="button" data-msfx-os="' + o + '"></button>'; }).join('');
    d.body.appendChild(s);
  }
  // v6 guarda la elección solo cuando se toca un [data-msfx-os] y la pierde cuando Wigy redibuja los packs.
  // Antes de que v6 mire el clic en «Agregar al carrito» (escucha en document), se le pasa lo que muestran los selects.
  window.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest(msW('.wigy-bundle-cantidad-boton'))) return;
    var oss = estado(), todos = oss.length && oss.every(function (x) { return x && x === oss[0]; }) ? oss[0] : null;
    sostenV6();
    var b = todos && d.querySelector('#msfx-os [data-msfx-os="' + todos + '"]');
    if (b) { b.click(); return; }
    oss.forEach(function (o, i) {
      var u = o && d.querySelector('.mso [data-msfx-u="' + i + '"][data-o="' + o + '"]');
      if (u) u.click();
    });
  }, true);
  // Si nadie eligió todavía, arranca en Android (como hasta ahora).
  function iniciar() {
    sostenV6();
    if (!d.querySelector('#msfx-os [data-msfx-os].on')) {
      var b = d.querySelector('#msfx-os [data-msfx-os="Android"]'); if (b) b.click();
    }
    pintar();
  }
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(pintar, 120); })
    .observe(d.body, { childList: true, subtree: true });
  setTimeout(iniciar, 300);
  iniciar();
}();

}

} catch (e) { if (window.console) console.error('ms.js: combo-os.js', e); }

/* ---- carrito-lateral.js ---- */
try {
/* My Search · Agregar al carrito y abrir el carrito lateral (desde el 26/11/2026).
   window.msCarrito(pasos): agrega varios productos y, en vez de ir a /comprar/, abre el carrito lateral.
   Cada paso es una lista de campos del formulario de compra, ej. [['add_to_cart','383780051'],['quantity','1']].
   Todos los pasos menos el último se mandan directo; el último pasa por la función del tema
   (LS.addToCartEnhanced), que devuelve el carrito completo y redibuja el carrito lateral con todo.
   Si algo falla, va a /comprar/ como antes.
   También reemplaza, en el carrito, la barra de Wigy "Envío gratis / 3 Cuotas sin intereses" (169380):
   Wigy la calcula mal cuando hay un pack (kit nativo) y el carrito cambia sin recargar (resta dos veces
   el descuento del pack), y sus etiquetas se pisaban. La nuestra usa el Total real del carrito
   (sin el envío para la meta de envío gratis, desde el 29/11),
   con las mismas metas ($95.000 envío gratis, $145.000 tres cuotas) y etiquetas alineadas a su marca. */
!function () {
  var d = document, META_ENVIO = 95000, META_CUOTAS = 145000;
  var AZ = '#13294b', LIMA = '#d6f367';

  var css = '[data-component-id^="wigy-bp-169380"]{display:none!important}' +
    '.ms-meta{background:#fff;border-radius:12px;padding:12px 14px 6px;margin:10px 0;font-family:Inter,sans-serif;color:#181818}' +
    '.ms-meta .mm-t{margin:0 0 10px;font-size:13px;line-height:1.4}' +
    '.ms-meta .mm-t b{color:' + AZ + '}' +
    '.ms-meta .mm-bar{position:relative;height:8px;border-radius:99px;background:#eeeee9;margin:0 8px 0 0}' +
    '.ms-meta .mm-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:' + LIMA + ';transition:width .3s}' +
    '.ms-meta .mm-dot{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#eeeee9;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.08)}' +
    '.ms-meta .mm-dot.ok{background:' + LIMA + '}' +
    '.ms-meta .mm-lab{position:relative;height:56px;margin:6px 8px 0 0;font-size:10px;line-height:1.3}' +
    '.ms-meta .mm-lab span{position:absolute;top:0;width:96px;text-align:right;transform:translateX(-100%)}' +
    // La 2.ª etiqueta va angosta para que entre entre las dos marcas aun en celular (el tramo es ~21% del ancho).
    '.ms-meta .mm-lab span:last-child{width:60px}' +
    '.ms-meta .mm-lab span b{display:block;color:' + AZ + ';font-weight:700}';
  var st = d.createElement('style'); st.textContent = css; (d.head || d.documentElement).appendChild(st);

  function num(t) {
    var m = (t || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  var POS_ENVIO = (META_ENVIO / META_CUOTAS * 100).toFixed(2);
  // Costo de envío que está sumando el Total (0 si es gratis o no se calculó). El envío gratis se gana
  // con el monto de los productos, así que la barra lo descuenta; transf-carrito.js también lo usa.
  function envioDe(tot) {
    var modal = tot.closest('#modal-cart');
    var els = [].filter.call(d.querySelectorAll('#shipping-cost, .js-shipping-cost'), function (e) {
      return !!e.closest('#modal-cart') === !!modal && (!modal || modal.contains(e));
    });
    for (var i = 0; i < els.length; i++) {
      if (els[i].offsetParent === null) continue;
      var v = num(els[i].textContent);
      if (v) return v;
    }
    return 0;
  }
  window.msEnvioCarrito = envioDe;

  function metas() {
    [].forEach.call(d.querySelectorAll('.js-cart-total'), function (tot) {
      if (tot.offsetParent === null) return;
      var fila = tot.closest('.cart-total') || tot.parentNode;
      var caja = fila.parentNode;
      var total = num(tot.textContent);
      var el = caja.querySelector('.ms-meta');
      if (!total) { if (el) el.remove(); return; }
      if (!el) {
        el = d.createElement('div'); el.className = 'ms-meta';
        el.innerHTML = '<p class="mm-t"></p><div class="mm-bar"><i></i><span class="mm-dot e" style="left:' + POS_ENVIO + '%"></span><span class="mm-dot c" style="left:100%"></span></div>' +
          '<div class="mm-lab"><span style="left:' + POS_ENVIO + '%"><b>Envío gratis</b>' + plata(META_ENVIO) + '</span><span style="left:100%"><b>3 Cuotas sin intereses</b>' + plata(META_CUOTAS) + '</span></div>';
        caja.insertBefore(el, fila);
      }
      var prod = total - envioDe(tot);
      var t = prod < META_ENVIO ? 'Te faltan <b>' + plata(META_ENVIO - prod) + '</b> para Envío gratis'
        : total < META_CUOTAS ? 'Te faltan <b>' + plata(META_CUOTAS - total) + '</b> para 3 Cuotas sin intereses'
        : '¡<b>3 Cuotas sin intereses</b> desbloqueado! 🎉';
      var p = el.querySelector('.mm-t'); if (p.innerHTML !== t) p.innerHTML = t;
      el.querySelector('.mm-bar i').style.width = Math.min(100, prod / META_CUOTAS * 100).toFixed(1) + '%';
      el.querySelector('.mm-dot.e').classList.toggle('ok', prod >= META_ENVIO);
      el.querySelector('.mm-dot.c').classList.toggle('ok', total >= META_CUOTAS);
    });
  }
  metas(); setInterval(metas, 600);

  function abierto() { var m = d.getElementById('modal-cart'); return !!(m && m.classList.contains('modal-show')); }
  function abrir() {
    if (abierto()) return true;
    var bs = [].slice.call(d.querySelectorAll('a.js-modal-open[data-toggle="#modal-cart"]'));
    var b = bs.filter(function (a) { return a.offsetParent; })[0] || bs[0];
    if (!b) return false;
    b.click(); return true;
  }
  window.msAbrirCarrito = abrir;

  function fd(c) { var f = new FormData(); c.forEach(function (x) { f.append(x[0], x[1]); }); return f; }
  function items() { try { return JSON.stringify((window.LS && LS.cart && LS.cart.items || []).map(function (i) { return i.item_id + ':' + i.quantity; })); } catch (e) { return ''; } }

  function avisar(n) { try { d.dispatchEvent(new CustomEvent(n)); } catch (e) {} }
  // El carrito lateral se abre al tocar (con "Agregando…", lo dibuja carrito-nuevo.js) y los pasos intermedios
  // no siguen la redirección a /comprar/: el pedido ya agregó el producto y bajar la página entera costaba ~0,5 s por paso.
  window.msCarrito = function (pasos) {
    var resto = pasos.slice(0, -1), ult = pasos[pasos.length - 1];
    var p = Promise.resolve();
    avisar('ms:agregando');
    if (window.msNuevo) abrir();
    resto.forEach(function (c) {
      p = p.then(function () { return fetch('/comprar/', { method: 'POST', body: fd(c), credentials: 'same-origin', redirect: 'manual' }).catch(function () {}); });
    });
    return p.then(function () {
      var J = window.jQueryNuvem, L = window.LS;
      if (!ult || !J || !L || typeof L.addToCartEnhanced !== 'function' || !d.getElementById('modal-cart')) throw new Error('sin carrito lateral');
      var f = d.createElement('form');
      f.action = '/comprar/'; f.method = 'post'; f.style.display = 'none';
      ult.forEach(function (x) { var i = d.createElement('input'); i.type = 'hidden'; i.name = x[0]; i.value = x[1]; f.appendChild(i); });
      d.body.appendChild(f);
      var antes = items();
      L.addToCartEnhanced(J(f));
      return new Promise(function (ok, ko) {
        var t0 = Date.now();
        (function esperar() {
          if (items() !== antes) { f.remove(); return ok(); }
          if (Date.now() - t0 > 8000) { f.remove(); return ko(new Error('sin respuesta')); }
          setTimeout(esperar, 200);
        })();
      });
    }).then(function () {
      avisar('ms:agregado');
      if (!abrir()) location.href = '/comprar/';
    }).catch(function () { avisar('ms:agregado'); location.href = '/comprar/'; });
  };
}();

/* Envío del carrito siempre al día (desde el 29/11/2026).
   El tema guarda 30 minutos las opciones de envío que calculó (sessionStorage "shippingData") y, cada
   vez que se carga una página, las vuelve a mostrar sin fijarse si el carrito cambió. Ejemplo: el
   cliente calcula el envío con 1 localizador ($11.082,96), suma el pack y el carrito sigue cobrando
   envío aunque la checkout lo da gratis; o al revés, promete "Gratis" y la checkout cobra el envío.
   Anotamos para qué carrito se calculó cada envío; si al cargar la página el carrito es otro, borramos
   lo guardado y le pedimos al tema que recalcule con el mismo código postal. */
!function () {
  var d = document, CACHE = 'shippingData', NOTA = 'ms_envio_carrito';
  function leer(k) { try { return JSON.parse(sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function anotar(v) { try { sessionStorage.setItem(NOTA, JSON.stringify(v)); } catch (e) {} }
  function firma() {
    var c = window.LS && window.LS.cart;
    if (!c || !c.items) return null;
    return c.items.map(function (i) { return i.id + ':' + i.quantity; }).sort().join(',') + '|' + c.subtotal;
  }
  function conCodigoPostal() {
    var i = d.querySelector('#cart-shipping-container .js-shipping-input, #shipping-zipcode');
    if (!i) return false;
    if (i.value && i.value.trim()) return true;
    var m = d.cookie.match(/(?:^|;\s*)(?:calculator_zipcode|ns-zipcode)=([^;]+)/);
    if (!m) return false;
    i.value = decodeURIComponent(m[1]);
    return true;
  }
  // El tema arma el Total con LS.data.cart.total, que se completa recién cuando terminó de cargar.
  // Si se recalcula antes, el Total queda solo con el envío (pasó en vivo el 29/11 17:44, se volvió atrás).
  // Por eso se espera a que la página esté completa y ese dato tenga el monto, y después se controla.
  function temaListo() {
    var L = window.LS;
    return d.readyState === 'complete' && L && typeof L.calculateShippingOnCart === 'function' &&
      L.data && L.data.cart && L.data.cart.total > 0;
  }
  function totalMostrado() {
    var t = d.querySelector('.js-cart-total');
    var m = t && (t.textContent || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function recalcular(intentos) {
    if (temaListo() && conCodigoPostal()) {
      setTimeout(function () {
        try { window.LS.calculateShippingOnCart(); } catch (e) {}
        // Control: el Total nunca puede ser menor que los productos.
        setTimeout(function () {
          var prod = window.LS.data.cart.total / 100, tot = totalMostrado();
          if (tot && tot + 1 < prod) { try { window.LS.calculateShippingOnCart(); } catch (e) {} }
        }, 5000);
      }, 1200);
      return;
    }
    if (intentos > 0) setTimeout(function () { recalcular(intentos - 1); }, 500);
  }
  var revisado = false;
  function revisar() {
    var f = firma();
    if (!f) return;
    var g = leer(CACHE), n = leer(NOTA);
    if (!g) { revisado = true; if (n) sessionStorage.removeItem(NOTA); return; }
    if (!revisado) {
      revisado = true;
      // Al cargar la página: si el envío guardado es de otro carrito (o no sabemos de cuál), se recalcula.
      if (!n || n.exp !== g.expiresAt || n.firma !== f) {
        sessionStorage.removeItem(CACHE);
        sessionStorage.removeItem(NOTA);
        recalcular(40);
        return;
      }
    }
    // Envío nuevo calculado por el tema: anotamos para qué carrito fue.
    if (!n || n.exp !== g.expiresAt) anotar({ exp: g.expiresAt, firma: f });
  }
  function arrancar() { revisar(); setInterval(revisar, 1000); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar); else arrancar();
}();

} catch (e) { if (window.console) console.error('ms.js: carrito-lateral.js', e); }

/* ---- kit-bf.js ---- */
try {
if (!window.msNuevo) {
/* My Search · "Kit Black Friday" como opción elegible dentro del selector de packs
   de las fichas del Localizador y la Tarjeta. Viene elegido de entrada; con él elegido,
   "Agregar al carrito" carga los productos por separado (3 localizadores, 1 tarjeta y 2 Key Tag negros)
   y lleva al carrito. El precio del kit sale de dos descuentos: el 3x2 de Wigy en localizadores y la
   promoción de Tiendanube "Black Friday kit" ($39.510 fijos solo sobre la "Tarjeta Localizadora MySearch (Kit Black Friday)", carrito desde $173.500).
   Se muestra desde el 25/11/2026 y NO se apaga sola (decisión de Matías, 29/11): se apaga a mano con window.msBF = 0
   en el sello. Ojo: el precio depende de la promoción «Black Friday kit» de Tiendanube; si esa promo vence o se
   desactiva con el kit todavía visible, el carrito no aplica el descuento.
   Para verlo fuera de fecha: ?msbf=1 en la URL de la ficha (queda guardado en ese navegador; ?msbf=0 lo apaga). */
!function () {
  var d = document, H = d.documentElement, IDS = ['334471967', '375874883'];
  var P_LOC = '334471967', P_TARJ = '375874883', P_KT = '334472124';
  // Tarjeta exclusiva del kit (sin listar): la promo "Black Friday kit" aplica solo a este producto.
  var P_TARJ_KIT = '383743858';
  var DESDE = Date.parse('2026-11-25T00:00:00-03:00'), HASTA = Date.parse('2026-12-01T00:00:00-03:00');
  var q = location.search.match(/[?&]msbf=([01])/);
  try { if (q) localStorage.setItem('msbf', q[1]); } catch (e) {}
  var forzado = false;
  try { forzado = localStorage.getItem('msbf') === '1'; } catch (e) {}
  var ahora = Date.now();
  if (!forzado && (ahora < DESDE || ahora > Date.parse('2026-12-31T23:59:59-03:00') || window.msBF === 0 || window.msBF === false)) return;
  if (!IDS.some(function (id) { return d.querySelector('[data-store^="product-image-' + id + '"]'); })) return;
  var esTarjeta = !!d.querySelector('[data-store^="product-image-375874883"]');

  var IMG_LOC3 = 'https://wigy.nyc3.digitaloceanspaces.com/images/widgets/store_1301_Wja2pv8yGTFQK7kyiDza_1793132085.webp';
  var IMG_TARJ = 'https://wigy.nyc3.digitaloceanspaces.com/images/widgets/store_1301_QKNwJfJZctGhiyu5JMS1_1793132207.webp';
  var IMG_KT = 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-keytag.jpg';
  var R = '#E3262F', R2 = '#FF5A5F';
  var estado = { on: true, oss: ['Android', 'Android', 'Android'], mix: false, tocado: false };

  var S = '#msbf.mbf';
  var css = '' +
    S + '{display:block;position:relative;margin:0 0 10px;border:2px solid #3a2224;border-radius:14px;overflow:hidden;background:#0b0b0c;color:#fff;cursor:pointer;font-family:Inter,sans-serif;text-align:left;-webkit-tap-highlight-color:transparent}' +
    S + '.on{border-color:' + R + ';box-shadow:0 6px 18px rgba(227,38,47,.25)}' +
    S + ' .mbf-band{display:flex;justify-content:space-between;align-items:center;gap:6px;background:' + R + ';padding:7px 10px;white-space:nowrap}' +
    S + ' .mbf-band b{font:800 11px Inter,sans-serif;letter-spacing:.6px}' +
    S + ' .mbf-band span{display:flex;gap:4px}' +
    S + ' .mbf-band em{font:800 9.5px Inter,sans-serif;font-style:normal;background:#0b0b0c;color:#fff;border-radius:99px;padding:3px 6px;letter-spacing:.1px}' +
    S + ' .mbf-in{display:flex;gap:9px;padding:12px 12px 13px;align-items:center}' +
    S + ' .mbf-rd{flex:none;width:20px;height:20px;border-radius:50%;border:1.5px solid #6b6f78;background:transparent;display:flex;align-items:center;justify-content:center}' +
    S + '.on .mbf-rd{border-color:' + R + '}' +
    S + '.on .mbf-rd:after{content:"";width:10px;height:10px;border-radius:50%;background:' + R + '}' +
    S + ' .mbf-l{flex:1;min-width:0}' +
    S + ' .mbf-l p{margin:0;font:700 14px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.35;color:#fff}' +
    S + ' .mbf-l small{display:block;margin:4px 0 8px;color:' + R2 + ';font:700 12px Inter,sans-serif}' +
    S + ' .mbf-th{display:flex;align-items:center;flex-wrap:nowrap}' +
    S + ' .mbf-th i{display:block;flex:none;position:relative;overflow:hidden;width:36px;height:32px;border-radius:9px;border:1px solid #2a2c31;background:#fff center/contain no-repeat}' +
    S + ' .mbf-th b{color:#fff;margin:0 2px;font-size:12px}' +
    S + ' .mbf-th i span{position:absolute;top:0;width:32px;height:32px;background:url(' + IMG_KT + ') center/contain no-repeat;mix-blend-mode:multiply}' +
    S + ' .mbf-r{flex:none;text-align:right;line-height:1.15}' +
    S + ' .mbf-r small{display:block;font:500 11px Inter,sans-serif;color:#b9bdc6;margin-bottom:2px}' +
    S + ' .mbf-r strong{display:block;font:800 20px "Plus Jakarta Sans",sans-serif;color:#fff}' +
    S + ' .mbf-r s{display:block;text-decoration:none;font:500 11px Inter,sans-serif;color:#9aa0ab;margin-top:3px}' +
    S + ' .mbf-r u{display:block;text-decoration:none;margin:4px 0 5px;color:' + R2 + ';font:700 11.5px Inter,sans-serif;line-height:1.25}' +
    S + ' .mbf-r em{display:inline-block;font:800 11px Inter,sans-serif;font-style:normal;background:' + R + ';color:#fff;border-radius:99px;padding:3px 8px}' +
    '@media (max-width:374px){' + S + ' .mbf-band em:last-child{display:none}' + S + ' .mbf-in{gap:7px;padding:11px 9px 12px}' + S + ' .mbf-l p{font-size:13px}' + S + ' .mbf-l small{font-size:11px}' + S + ' .mbf-th{display:none}' + S + ' .mbf-l small{margin-bottom:0}' + S + ' .mbf-r strong{font-size:18px}}' +
    msW('html.msbf-on .wigy-bundle-cantidad-producto.wigy-selected') + '{border-color:#ddd!important}' +
    msW('html.msbf-on .wigy-bundle-cantidad-radio.wigy-checked') + '{border-color:#ccc!important}' +
    msW('html.msbf-on .wigy-bundle-cantidad-radio-dot') + '{display:none!important}' +
    msW('html.msbf-on.msbf-on .wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton::after') + '{content:" · $120.636"!important}' +
    // Orden visual fijo, aunque Wigy reordene el bloque al redibujarlo (por ejemplo, mientras agrega al carrito):
    // packs, kit, nota del ahorro y botón. Va con !important porque Wigy pone estilos en línea («order: unset»).
    msW('.wigy-widget-bundle-cantidad .nube-column:has(> #msbf)') + '{display:flex!important;flex-direction:column!important;align-items:stretch!important}' +
    '.nube-column:has(> #msbf) > *{order:0!important}.nube-column:has(> #msbf) > #msbf{order:1!important}' +
    '.nube-column:has(> #msbf) > .mspk-nt{order:2!important}' + msW('.nube-column:has(> #msbf) > .wigy-bundle-cantidad-boton') + '{order:3!important}' +
    // Desde el 30/11 Wigy mete el botón dentro de su propia caja: esa caja va debajo del kit.
    msW('.nube-column:has(> #msbf) > .nube-box:has(> .wigy-bundle-cantidad-boton)') + '{order:3!important}';

  var html = '<div class="mbf" id="msbf" role="radio" tabindex="0">' +
    '<div class="mbf-band"><b>KIT BLACK FRIDAY</b><span><em>ENVÍO GRATIS</em></span></div>' +
    '<div class="mbf-in"><i class="mbf-rd"></i><div class="mbf-l">' +
    '<p>3 localizadores<br>+ 1 tarjeta<br>+ 2 Key Tag</p>' +
    (ahora < HASTA ? '<small>Solo válido hasta el 30/11</small>' : '') +
    '<div class="mbf-th"><i style="background-image:url(' + IMG_LOC3 + ')"></i><b>+</b><i style="background-image:url(' + IMG_TARJ + ')"></i><b>+</b><i><span style="left:-6px"></span><span style="left:9px"></span></i></div>' +
    '</div><div class="mbf-r">' +
    '<small>por transferencia</small><strong>$120.636</strong><s>$134.040 con tarjeta</s>' +
    '<em>Ahorrás $80.424 · 40%</em>' +
    '</div></div>' +
    '<div class="mso"></div></div>';

  var st = d.createElement('style'); st.id = 'msbf-css'; st.textContent = css; d.head.appendChild(st);

  // Sistema de cada uno de los 3 localizadores: el elegido al pie del kit (todos iguales o uno por uno).
  function sistemas() {
    return estado.oss.map(function (o) { return o === 'iPhone' ? 'iOS' : 'Android'; });
  }
  // En el Localizador, si todavía no se tocó el pie del kit, arranca con lo elegido en los packs de Wigy.
  function desdeWigy() {
    if (esTarjeta || estado.tocado) return;
    var v = [].map.call(d.querySelectorAll('select[name^="dc_dim_334471967"]'), function (s) { return s.value === 'iOS' ? 'iPhone' : 'Android'; });
    if (v.length && v.every(function (x) { return x === v[0]; })) estado.oss = [v[0], v[0], v[0]];
  }
  function pie() {
    var m = d.querySelector('#msbf .mso');
    if (!m || !window.msoHTML) return;
    m.classList.toggle('mix', estado.mix);
    var h = window.msoHTML(3, estado.oss, 'data-k-os', 'data-k-u');
    if (m.getAttribute('data-h') !== h) { m.innerHTML = h; m.setAttribute('data-h', h); }
  }
  function pintar() {
    var c = d.getElementById('msbf');
    H.classList.toggle('msbf-on', estado.on);
    if (!c) return;
    c.classList.toggle('on', estado.on);
    c.setAttribute('aria-checked', estado.on ? 'true' : 'false');
    pie();
  }
  function sumar(prod, opcion, cant) {
    var fd = new FormData();
    fd.append('add_to_cart', prod);
    if (opcion) fd.append('variation[0]', opcion);
    fd.append('quantity', String(cant));
    return fetch('/comprar/', { method: 'POST', body: fd, credentials: 'same-origin' }).catch(function () {});
  }
  function agregarKit(btn) {
    if (btn) { btn.disabled = true; btn.style.opacity = '.7'; }
    var cuenta = {};
    sistemas().forEach(function (os) { cuenta[os] = (cuenta[os] || 0) + 1; });
    var pasos = Object.keys(cuenta).map(function (os) { return [P_LOC, os, cuenta[os]]; })
      .concat([[P_TARJ_KIT, null, 1], [P_KT, 'Negro', 2]]);
    // Abre el carrito lateral con todo cargado (carrito-lateral.js). Si no está, va a /comprar/ como antes.
    if (window.msCarrito) {
      window.msCarrito(pasos.map(function (x) {
        var c = [['add_to_cart', x[0]]]; if (x[1]) c.push(['variation[0]', x[1]]); c.push(['quantity', String(x[2])]); return c;
      })).then(function () { if (btn) { btn.disabled = false; btn.style.opacity = ''; } });
      return;
    }
    var p = Promise.resolve();
    pasos.forEach(function (x) { p = p.then(function () { return sumar(x[0], x[1], x[2]); }); });
    p.then(function () { location.href = '/comprar/'; });
  }

  d.addEventListener('click', function (e) {
    var t = e.target;
    var c = t.closest && t.closest('#msbf');
    if (c) {
      var o = t.closest('[data-k-os]'), u = t.closest('[data-k-u]'), mx = t.closest('.mso .mix');
      if (o) {
        var os = o.getAttribute('data-k-os');
        estado.oss = [os, os, os]; estado.tocado = true;
        // En el Localizador, que los packs de Wigy queden con el mismo celular.
        var w = d.querySelector('#msfx-os [data-msfx-os="' + os + '"]'); if (w) w.click();
      } else if (u) {
        estado.oss[+u.getAttribute('data-k-u')] = u.getAttribute('data-o'); estado.tocado = true;
      } else if (mx) {
        e.preventDefault(); estado.mix = !estado.mix;
      } else if (!estado.on) desdeWigy();
      estado.on = true; pintar(); return;
    }
    if (estado.on && t.closest && t.closest(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton'))) {
      e.preventDefault(); e.stopImmediatePropagation();
      agregarKit(t.closest(msW('.wigy-bundle-cantidad-boton'))); return;
    }
    if (t.closest && t.closest(msW('.wigy-bundle-cantidad-producto'))) { estado.on = false; pintar(); }
  }, true);
  d.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'msbf') { e.preventDefault(); estado.on = true; pintar(); }
  });

  function poner() {
    var cards = d.querySelectorAll(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad'));
    var ult = cards[cards.length - 1];
    if (!ult || !ult.parentNode) return;
    var k = d.getElementById('msbf');
    if (!k) { ult.insertAdjacentHTML('afterend', html); pintar(); return; }
    // Wigy redibuja el bloque (por ejemplo, después de agregar al carrito) y deja su botón
    // arriba del kit. Se vuelve a ordenar: packs, kit, nota del ahorro y botón.
    if (k.previousElementSibling !== ult) ult.parentNode.insertBefore(k, ult.nextSibling);
    var btn = ult.parentNode.querySelector(msW(':scope > .wigy-bundle-cantidad-boton'));
    var nt = ult.parentNode.querySelector(':scope > .mspk-nt');
    if (btn && nt && (nt.compareDocumentPosition(btn) & 2 || k.compareDocumentPosition(nt) & 2)) ult.parentNode.insertBefore(nt, btn);
  }
  var t;
  new MutationObserver(function () {
    clearTimeout(t); t = setTimeout(poner, 60);
  }).observe(d.body, { childList: true, subtree: true });
  pintar(); poner();
}();
}

} catch (e) { if (window.console) console.error('ms.js: kit-bf.js', e); }

/* ---- pack3-tarjeta.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Pack de 3 tarjetas como kit nativo de Tiendanube (desde el 26/11/2026).
   En la ficha de la Tarjeta, con "Lleva 3" elegido en el bundle de Wigy (197758), "Agregar al carrito"
   agrega el kit nativo "Pack 3 Tarjetas Localizadoras MySearch" (producto 383780051: 3 tarjetas, 23% sobre
   el precio promocional = $138.369) en lugar de 3 tarjetas sueltas, más los complementarios tildados (cargador).
   Así el descuento es solo del pack: 4 tarjetas = pack + 1 suelta. Después abre el carrito lateral.
   La promo automática de Wigy en la tarjeta está apagada: el precio lo pone el kit.
   Con el Kit Black Friday elegido (html.msbf-on) no hace nada: lo maneja kit-bf.js. */
!function () {
  var d = document, H = d.documentElement;
  if (!d.querySelector('[data-store^="product-image-375874883"]')) return;
  var KIT = '383780051', COMP = 71589, TARJ_V = 1624006946;
  // Complementarios del bundle de la tarjeta: título → producto.
  var EXTRA = [[/cargador/i, '375890360']];

  function post(campos) {
    var f = new FormData();
    campos.forEach(function (c) { f.append(c[0], c[1]); });
    return fetch('/comprar/', { method: 'POST', body: f, credentials: 'same-origin' }).catch(function () {});
  }

  d.addEventListener('click', function (e) {
    var t = e.target;
    var btn = t.closest && t.closest(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton'));
    if (!btn || H.classList.contains('msbf-on')) return;
    var card = d.querySelector(msW('.wigy-bundle-cantidad-producto.wigy-selected'));
    var tx = card ? (card.innerText || card.textContent || '').replace(/\s+/g, ' ') : '';
    if (+((tx.match(/Lleva (\d+)/) || [])[1] || 1) !== 3) return;
    e.preventDefault(); e.stopImmediatePropagation();
    btn.disabled = true; btn.style.opacity = '.7';
    var pasos = [[['add_to_cart', KIT],
      ['kit_selections', JSON.stringify([{ kit_component_id: COMP, variant_id: TARJ_V, quantity: 3 }])],
      ['quantity', '1']]];
    [].forEach.call(card.querySelectorAll(msW('.wigy-complementary-check.wigy-checked')), function (ck) {
      var w = ck.closest(msW('.wigy-complementary-product')) || ck.parentNode;
      var ti = ((w && w.querySelector(msW('.wigy-complementary-title'))) || {}).textContent || '';
      EXTRA.forEach(function (x) { if (x[0].test(ti)) pasos.push([['add_to_cart', x[1]], ['quantity', '1']]); });
    });
    // Abre el carrito lateral con el pack (carrito-lateral.js). Si no está, va a /comprar/ como antes.
    if (window.msCarrito) {
      window.msCarrito(pasos).then(function () { btn.disabled = false; btn.style.opacity = ''; });
      return;
    }
    var p = Promise.resolve();
    pasos.forEach(function (c) { p = p.then(function () { return post(c); }); });
    p.then(function () { location.href = '/comprar/'; });
  }, true);
}();

}

} catch (e) { if (window.console) console.error('ms.js: pack3-tarjeta.js', e); }

/* ---- autopack-tarjeta.js ---- */
try {
/* My Search · Armado automático del pack de tarjetas (desde el 26/11/2026).
   Si el carrito tiene 3 o más Tarjetas Localizadoras sueltas (producto 375874883, fuera de un kit),
   cambia cada 3 por un "Pack 3 Tarjetas Localizadoras MySearch" (kit nativo 383780051) y muestra el aviso
   "Armamos tu pack de 3". En la tienda abre el carrito lateral (carrito-lateral.js); en /comprar/ recarga.
   Ej.: 3 sueltas → 1 pack; 4 → pack + 1; 6 → 2 packs.
   Se dispara al cargar la página y cada vez que cambia el total del carrito (lateral o /comprar/). */
!function () {
  var d = document, TARJ = 375874883, KIT = '383780051', COMP = 71589, TARJ_V = 1624006946, AHORRO = 41331;
  var K_MSG = 'ms_autopack_msg', K_BUSY = 'ms_autopack_busy';
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }

  // Aviso en la página del carrito después del cambio.
  function aviso() {
    // El mensaje queda 20 s: la página del carrito se redibuja al cargar y puede borrar el aviso,
    // así que se vuelve a poner mientras dure.
    var m = ss(K_MSG); if (!m) return;
    var partes = m.split('|'), n = +partes[0] || 1, ts = +partes[1] || 0;
    if (Date.now() - ts > 20000) { ss(K_MSG, null); return; }
    var f = /^\/comprar\/?$/.test(location.pathname)
      ? (d.querySelector('[data-store="cart-form"]') || d.querySelector('#shoppingCartPage') || d.querySelector('main'))
      : d.querySelector('#modal-cart .js-ajax-cart-list');
    if (!f || d.getElementById('ms-autopack')) return;
    var el = d.createElement('div');
    el.id = 'ms-autopack';
    el.style.cssText = 'background:#e8f6ee;border:1px solid #1a8e45;color:#0f5c2c;border-radius:12px;padding:12px 14px;margin:0 0 14px;font:600 14px Inter,sans-serif;line-height:1.35';
    el.textContent = '✔ Armamos ' + (n > 1 ? 'tus ' + n + ' packs de 3 tarjetas' : 'tu pack de 3 tarjetas') + ': ahorrás ' + plata(AHORRO * n) + '.';
    f.parentNode.insertBefore(el, f);
  }

  function post(url, body, json) {
    return fetch(url, { method: 'POST', body: body, credentials: 'same-origin',
      headers: json ? { 'Content-Type': 'application/x-www-form-urlencoded' } : undefined }).catch(function () {});
  }

  // El carrito real del servidor: /comprar/ trae "LS.cart = {...}". LS.cart en la página puede quedar
  // desactualizado después de agregar sin recargar, y con eso se armaban packs de más.
  function carritoServidor() {
    return fetch('/comprar/', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (h) {
      var i = h.indexOf('LS.cart = '); if (i < 0) return null;
      var s = h.slice(i + 10), prof = 0, str = false, esc = false, fin = -1;
      for (var k = 0; k < s.length; k++) {
        var ch = s[k];
        if (str) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') str = false; continue; }
        if (ch === '"') str = true; else if (ch === '{') prof++; else if (ch === '}') { prof--; if (!prof) { fin = k + 1; break; } }
      }
      return fin > 0 ? JSON.parse(s.slice(0, fin)) : null;
    }).catch(function () { return null; });
  }
  function sueltasDe(c) { return (c && c.items || []).filter(function (i) { return +i.product_id === TARJ && !i.is_part_of_kit; }); }
  function cuantas(l) { return l.reduce(function (s, i) { return s + (+i.quantity || 0); }, 0); }

  function revisar() {
    var c = window.LS && LS.cart; if (!c || !c.items) return;
    if (cuantas(sueltasDe(c)) < 3) return;
    // Bloqueo de 15 s (no se libera antes): evita que se dispare dos veces seguidas.
    var b = +ss(K_BUSY) || 0; if (Date.now() - b < 15000) return;
    ss(K_BUSY, String(Date.now()));
    carritoServidor().then(function (srv) {
      var sueltas = sueltasDe(srv), q = cuantas(sueltas);
      if (q < 3) return;
      convertir(sueltas, q);
    });
  }

  function convertir(sueltas, q) {
    var packs = Math.floor(q / 3), resto = q % 3;
    // Deja "resto" en la primera línea suelta y saca las demás.
    var p = Promise.resolve();
    sueltas.forEach(function (it, k) {
      var nueva = k === 0 ? resto : 0;
      p = p.then(function () { return post('/cart/update/', 'quantity%5B' + it.item_id + '%5D=' + nueva + '&cart_page=0', true); });
    });
    var kit = [['add_to_cart', KIT],
      ['kit_selections', JSON.stringify([{ kit_component_id: COMP, variant_id: TARJ_V, quantity: 3 }])],
      ['quantity', String(packs)]];
    var enCarrito = /^\/comprar\/?$/.test(location.pathname);
    p.then(function () {
      if (!enCarrito && window.msCarrito) {
        // Agrega el pack con la función del tema y abre el carrito lateral con el aviso adentro.
        ss(K_MSG, packs + '|' + Date.now());
        return window.msCarrito([kit]).then(function () { aviso(); });
      }
      var f = new FormData(); kit.forEach(function (x) { f.append(x[0], x[1]); });
      return post('/comprar/', f).then(function () {
        ss(K_MSG, packs + '|' + Date.now());
        if (enCarrito) location.reload(); else location.href = '/comprar/';
      });
    });
  }

  // Cada 0,7 s mira si cambió el carrito (LS.cart se actualiza al tocar +/− o agregar productos).
  var ultimo = '';
  function mirar() {
    var c = window.LS && LS.cart;
    var k = c && c.items ? c.items.map(function (i) { return i.item_id + ':' + i.quantity; }).join(',') : '';
    if (k !== ultimo) { ultimo = k; revisar(); }
    aviso();
  }
  function arrancar() { mirar(); setInterval(mirar, 700); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar); else arrancar();
}();

} catch (e) { if (window.console) console.error('ms.js: autopack-tarjeta.js', e); }

/* ---- transf-carrito.js ---- */
try {
/* My Search · Línea "O $X con Transferencia" en el carrito (desde el 26/11/2026).
   El tema oculta su línea de precio por transferencia cuando el carrito tiene promociones
   (Kit Black Friday, 3x2 de localizadores). En ese caso agregamos la nuestra, con el Total del
   carrito menos 10% de los productos (el envío no tiene descuento), y la recalculamos cada vez que cambia el Total. Si la línea del tema está
   visible, la nuestra no aparece. */
!function () {
  var d = document, DESC = 0.10;
  function num(t) {
    var m = (t || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function plata(n) { return '$' + n.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  function visible(el) { return !!(el && el.offsetParent !== null && getComputedStyle(el).display !== 'none'); }

  function pintar() {
    [].forEach.call(d.querySelectorAll('.js-cart-total'), function (tot) {
      var caja = tot.closest('.js-ajax-cart-panel, .js-cart-totals, form, [data-store="cart-form"]') || tot.parentNode.parentNode;
      var tema = caja.querySelector('.js-payment-discount-price-cart-container');
      var precioTema = tema && tema.querySelector('.js-payment-discount-price-cart');
      var temaOk = visible(tema) && num(precioTema && precioTema.textContent) > 0;
      var mia = caja.querySelector('.ms-transf');
      var total = num(tot.textContent);
      if (temaOk || !total || !visible(tot)) { if (mia) mia.remove(); return; }
      // El 10% es solo sobre los productos: el envío se cobra entero (igual que la checkout).
      var envio = typeof window.msEnvioCarrito === 'function' ? window.msEnvioCarrito(tot) : 0;
      var txt = 'O ' + plata(Math.round(((total - envio) * (1 - DESC) + envio) * 100) / 100) + ' con Transferencia';
      if (!mia) {
        mia = d.createElement('div');
        mia.className = 'ms-transf font-small text-right';
        mia.style.cssText = 'margin-top:2px';
        var fila = tot.closest('.cart-total') || tot.parentNode;
        fila.parentNode.insertBefore(mia, fila.nextSibling);
      }
      if (mia.textContent !== txt) mia.textContent = txt;
    });
  }
  // La página cambia todo el tiempo (contador, animaciones): en vez de esperar a que se calme,
  // se recalcula cada 0,6 s. Es liviano: solo lee el Total y escribe si cambió.
  function arrancar() { pintar(); setInterval(pintar, 600); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar); else arrancar();
}();

} catch (e) { if (window.console) console.error('ms.js: transf-carrito.js', e); }

/* ---- barra-compra.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Barra de compra fija abajo, en celular, en las fichas del Localizador y la Tarjeta.
   Muestra lo que está elegido (pack de Wigy o Kit Black Friday) con su precio por transferencia, y el botón
   «Agregar al carrito» toca el botón principal del pack, así que la compra sigue el mismo camino.
   Reemplaza a la barra vieja del Localizador (#msl-bar). Se oculta con el carrito o el menú abiertos.
   También suma al total los productos complementarios tildados en el pack (p. ej. el cargador en la Tarjeta):
   en la barra y en el botón «Agregar al carrito · $X», que Wigy no actualiza. */
!function () {
  var d = document, H = d.documentElement;
  var esLoc = !!d.querySelector('[data-store^="product-image-334471967"]');
  var esTarj = !!d.querySelector('[data-store^="product-image-375874883"]');
  if (!esLoc && !esTarj) return;

  var css =
    msW('html:not(.msbf-on) .wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton[data-ms-tot]::after') + '{content:" · " attr(data-ms-tot)!important}' +
    '#msl-bar{display:none!important}#msbar{display:none}' +
    '@media(max-width:767px){' +
    '#msbar{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));background:#faf8f3;border-top:2px solid #13294b;box-shadow:0 -6px 20px rgba(19,41,75,.08);font-family:Inter,sans-serif;box-sizing:border-box}' +
    '#msbar.k{background:#0b0b0c;border-top-color:#E3262F}' +
    '#msbar>div{min-width:0}' +
    '#msbar small{display:block;font:700 12px Inter,sans-serif;color:#13294b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#msbar.k small{color:#fff}' +
    '#msbar small i{font-style:normal;background:#E3262F;color:#fff;border-radius:4px;padding:2px 5px;font-size:10px;letter-spacing:.04em;margin-right:4px}' +
    '#msbar b{display:flex;align-items:center;gap:7px;margin-top:3px;font:800 20px "Plus Jakarta Sans",Inter,sans-serif;color:#13294b;white-space:nowrap}#msbar.k b{color:#fff}' +
    '#msbar b em{font:800 10px Inter,sans-serif;font-style:normal;background:#cfe05a;color:#13294b;border-radius:999px;padding:3px 7px}#msbar.k b em{background:#E3262F;color:#fff}' +
    '#msbar a{flex:none;display:flex;align-items:center;height:48px;padding:0 16px;border-radius:14px;background:#13294b;color:#fff;font:700 15px Inter,sans-serif;text-decoration:none;white-space:nowrap}#msbar.k a{background:#E3262F}' +
    'body.overflow-none #msbar{display:none}' +
    'body{padding-bottom:84px}.btn-whatsapp{bottom:96px!important}' +
    '}' +
    '@media(max-width:374px){#msbar{gap:8px;padding-left:12px;padding-right:12px}#msbar b{font-size:18px}#msbar a{padding:0 12px;font-size:14px}}';
  var st = d.createElement('style'); st.id = 'msbar-css'; st.textContent = css; d.head.appendChild(st);

  var bar = d.createElement('div'); bar.id = 'msbar';
  bar.innerHTML = '<div><small></small><b></b></div><a href="#" role="button">Agregar al carrito</a>';
  var sm = bar.querySelector('small'), pr = bar.querySelector('b');

  function principal() { return d.querySelector(msW('.wigy-widget-bundle-cantidad .wigy-bundle-cantidad-boton')); }
  function os() {
    var v = [].map.call(d.querySelectorAll('select[name^="dc_dim_334471967"]'), function (s) { return s.value === 'iOS' ? 'iPhone' : 'Android'; });
    if (!v.length) return '';
    return v.every(function (x) { return x === v[0]; }) ? v[0] : 'iPhone y Android';
  }
  function num(t) { var m = (t || '').match(/\$\s*([\d.]+)/); return m ? +m[1].replace(/\./g, '') : 0; }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  // Complementarios tildados en el pack: precio y nombre corto ("cargador").
  function extras(card) {
    var tot = 0, nombres = [];
    [].forEach.call(card.querySelectorAll(msW('.wigy-complementary-check.wigy-checked')), function (ck) {
      var w = ck.closest(msW('.wigy-complementary-product')) || ck.parentNode;
      var p = w && w.querySelector(msW('.wigy-price-promo'));
      var t = w && w.querySelector(msW('.wigy-complementary-title'));
      if (p) { tot += num(p.textContent); nombres.push(((t && t.textContent) || 'extra').trim().split(/\s+/)[0].toLowerCase()); }
    });
    return { tot: tot, nombres: nombres };
  }
  function boton(valor) {
    var btn = principal(); if (!btn) return;
    if (valor) { if (btn.getAttribute('data-ms-tot') !== valor) btn.setAttribute('data-ms-tot', valor); }
    else if (btn.hasAttribute('data-ms-tot')) btn.removeAttribute('data-ms-tot');
  }
  var antes = '';
  function pintar() {
    if (!bar.parentNode && d.body) d.body.appendChild(bar);
    var kit = H.classList.contains('msbf-on'), cl = '', a, b;
    if (kit) {
      boton('');
      cl = 'k'; a = '<i>BLACK FRIDAY</i>Kit completo'; b = '$120.636<em>40% OFF</em>';
    } else {
      var card = d.querySelector(msW('.wigy-bundle-cantidad-producto.wigy-selected'));
      if (!card) { bar.style.display = 'none'; boton(''); return; }
      var tx = (card.innerText || card.textContent).replace(/\s+/g, ' ');
      var n = +((tx.match(/Lleva (\d+)/) || [])[1] || 1);
      var p = (tx.match(/por transferencia\s*\$\s*([\d.]+)/) || [])[1];
      var nombre = esLoc ? (n === 1 ? '1 localizador' : n + ' localizadores') : (n === 1 ? '1 tarjeta' : n + ' tarjetas');
      var o = esLoc ? os() : '';
      // Total por transferencia: el del pack más los complementarios tildados con el 10% de transferencia.
      var ex = extras(card), tr = p ? +p.replace(/\./g, '') + ex.tot * 0.9 : 0;
      boton(ex.tot && tr ? plata(tr) : '');
      a = nombre + (ex.nombres.length ? ' + ' + ex.nombres.join(' + ') : '') + (o ? ' · ' + o : '');
      b = tr ? plata(tr) + (n > 1 && /ENV[IÍ]O GRATIS/i.test(tx) ? '<em>ENVÍO GRATIS</em>' : '') : '';
    }
    bar.style.display = '';
    var f = cl + a + b;
    if (f === antes) return;
    antes = f; bar.className = cl; sm.innerHTML = a; pr.innerHTML = b;
  }
  bar.querySelector('a').addEventListener('click', function (e) {
    e.preventDefault();
    var btn = principal(); if (btn) btn.click();
  });
  // En captura: Wigy corta la propagación de los clics en sus packs.
  d.addEventListener('click', function () { setTimeout(pintar, 150); setTimeout(pintar, 600); }, true);
  setInterval(pintar, 700);
  d.addEventListener('change', function () { setTimeout(pintar, 50); });
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(pintar, 200); })
    .observe(d.body, { childList: true, subtree: true });
  pintar();
}();

}

} catch (e) { if (window.console) console.error('ms.js: barra-compra.js', e); }

/* ---- videos-arriba.js ---- */
try {
if (!window.msNuevo) {
/* My Search · Ficha del Localizador: sube el slider de videos "Así lo usan" (Wigy) abajo de la reseña escrita.
   El SDK de Tiendanube escribe los estilos del widget atados al contenedor original
   (#nube-sdk-slot-after_product_detail_shipping_options), así que se copian esas reglas
   al contenedor nuevo (#msvid) antes de mover el bloque. */
!function () {
  var d = document, SLOT = '#nube-sdk-slot-after_product_detail_shipping_options';
  if (!d.querySelector('[data-store^="product-image-334471967"]')) return;
  var hechas = {}, st;

  function copiarReglas() {
    if (!st) { st = d.createElement('style'); st.id = 'msvid-css'; d.head.appendChild(st); }
    var nuevas = '';
    function recorrer(lista, envolver) {
      for (var i = 0; i < lista.length; i++) {
        var r = lista[i];
        if (r.cssRules && r.media) { recorrer(r.cssRules, '@media ' + r.media.mediaText); continue; }
        var t = r.cssText;
        if (!t || t.indexOf(SLOT) < 0) continue;
        var k = (envolver || '') + t;
        if (hechas[k]) continue;
        hechas[k] = 1;
        var c = t.split(SLOT).join('#msvid');
        nuevas += envolver ? envolver + '{' + c + '}' : c;
      }
    }
    [].forEach.call(d.styleSheets, function (s) {
      if (s.ownerNode === st) return;
      try { recorrer(s.cssRules, ''); } catch (e) {}
    });
    if (nuevas) st.appendChild(d.createTextNode(nuevas));
  }

  function slider() {
    return [].filter.call(d.querySelectorAll(SLOT + ' .nube-column'), function (c) {
      var p = c.querySelector(':scope > .nube-column > p.nube-text');
      return p && p.textContent.trim() === 'Así lo usan';
    })[0];
  }

  function mover() {
    var rv = d.querySelector('#msl-after .msl-rv');
    var col = slider();
    if (!rv || !col) return;
    copiarReglas();
    var box = d.getElementById('msvid');
    if (!box) { box = d.createElement('div'); box.id = 'msvid'; }
    if (rv.nextSibling !== box) rv.parentNode.insertBefore(box, rv.nextSibling);
    while (box.firstChild) box.removeChild(box.firstChild);
    box.appendChild(col);
  }

  var t;
  new MutationObserver(function () {
    clearTimeout(t);
    t = setTimeout(function () { copiarReglas(); if (slider()) mover(); }, 80);
  }).observe(d.documentElement, { childList: true, subtree: true });
  mover();
}();

}

} catch (e) { if (window.console) console.error('ms.js: videos-arriba.js', e); }

/* ---- accesorios.js ---- */
try {
/* My Search · Zona de compra de los accesorios (Collar Perro, Collar Gato, Key Tag, Funda y Cargador).
   Mismo formato que el Localizador y la Tarjeta: checks marinos, tarjeta del producto con miniatura,
   precio por transferencia, «Ahorrás $X», selectores de color/talle, botón con el total y, debajo,
   reseña, «Lo que más nos preguntan», garantía y «Completá tu …».
   No depende de Wigy: se dibuja apenas carga la página y agrega al carrito por el camino nativo
   (window.msCarrito de carrito-lateral.js, que abre el carrito lateral). Oculta, solo en estas 5 fichas,
   el bundle de Wigy, sus checks de arriba, el botón nativo y el bloque de complementarios de Wigy.
   Con window.msNuevo (versión nueva): ficha corta. Una línea bajo el título, caja de compra con el lenguaje de ficha-packs.js
   (tarjeta blanca, precio grande por transferencia, "con tarjeta" chico, "Ahorrás" lima, selector con botones), botón, tres líneas
   de confianza y "Completá tu …" como renglón. Lo de abajo (reseñas, pasos, preguntas) lo dibuja ficha-bloques.js.
   Falla abierta: lo nativo se esconde recién cuando todo se dibujó (html.msac-on); si algo tira excepción se limpia. */
!function () {
  var d = document, H = d.documentElement, N = !!window.msNuevo;
  var IMG = 'https://cdn.jsdelivr.net/gh/mysearchoficial/mysearch-cdn@9d907284a173b61a90116dd5981011a382d68a72/img/acc/';
  var RTE = 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/';
  var LLEGA = ['¿Cuándo me llega?', 'Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani. Tarda 2 a 3 días hábiles; a la Patagonia, 3 a 5.'];
  var TRAE = ['¿Trae el localizador?', 'No, se compra aparte. Lo podés sumar acá abajo.'];
  var LOC = { id: '334471967', url: '/productos/localizador-mysearch/', nombre: 'Localizador MySearch', th: RTE + 'ms-th-localizador.jpg', os: true };
  var TARJ = { id: '375874883', url: '/productos/tarjeta-localizadora-mysearch-1pxep/', nombre: 'Tarjeta Localizadora', th: RTE + 'ms-th-tarjeta.jpg' };

  var P = {
    '334472039': {
      nombre: 'Collar Perro', nota: 'Localizador no incluido', titulo: 'Elegí tu talle', props: ['Color', 'Talle'],
      th: { _: 'ms-th-collar-perro.jpg' }, linea: 'Collar acolchado y reflectante, con soporte con tornillo para tu localizador.',
      obliga: 1, elegi: 'Elegí tu talle', hint: { 1: 'S: 30 a 37 cm · M: 38 a 45 cm · L: 43 a 50 cm' },
      checks: ['Soporte con tornillo: el localizador no se sale', 'Acolchado y con franja reflectante', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [['¿Trae el localizador?', 'No, se compra aparte. El collar tiene el soporte con tornillo.'], ['¿Qué talle elijo?', 'Mirá la tabla de talles en la galería. Si dudás, escribinos.'], LLEGA],
      comp: 'Completá tu collar', con: LOC
    },
    '334472089': {
      nombre: 'Collar Gato', nota: 'Localizador no incluido', titulo: 'Elegí tu color', props: ['Color'],
      th: { Negro: 'ms-th-collar-gato-negro.jpg', Rosa: 'ms-th-collar-gato-rosa.jpg', _: 'ms-th-collar-gato-negro.jpg' },
      linea: 'Collar reflectante con cascabel y hebilla de seguridad, para tu localizador.', obliga: 0, elegi: 'Elegí tu color',
      checks: ['Soporte para tu localizador MySearch', 'Reflectante, con cascabel y hebilla de seguridad', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [TRAE, ['¿Le va a quedar a mi gato?', 'Es de nylon de 1 cm, mide 32,5 cm y se regula. Si dudás, escribinos.'], LLEGA],
      comp: 'Completá tu collar', con: LOC
    },
    '334472124': {
      nombre: 'Key Tag', nota: 'Localizador no incluido', titulo: 'Elegí tu color', props: ['Color'],
      th: { Negro: 'ms-th-keytag-negro.jpg', Azul: 'ms-th-keytag-azul.jpg', _: 'ms-th-keytag-negro.jpg' },
      linea: 'Estuche para tu localizador: va en las llaves, la mochila, la cartera o la valija.', def: { 0: 'Negro' },
      checks: ['Estuche que protege tu localizador MySearch', 'Va en las llaves, la mochila, la cartera o la valija', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [TRAE, ['¿Dónde lo puedo usar?', 'En tus llaves, la mochila, la cartera o la valija.'], LLEGA],
      comp: 'Completá tu Key Tag', con: LOC
    },
    '375889757': {
      nombre: 'Funda imantada', nota: 'Localizador no incluido', titulo: '', props: [],
      th: { _: 'ms-th-funda.jpg' }, linea: 'Se pega sola a cualquier metal: auto, moto o camioneta. Trae 2 chapitas para plástico.',
      checks: ['Se pega sola a cualquier metal: auto, moto o camioneta', 'Trae 2 chapitas adhesivas para plástico', 'Localizador no incluido: lo comprás aparte', '30 días de garantía'],
      faq: [TRAE, ['¿Y si no es de metal?', 'Pegás una de las 2 chapitas que vienen incluidas y la funda se agarra con el imán.'], LLEGA],
      comp: 'Completá tu funda', con: LOC
    },
    '375890360': {
      nombre: 'Cargador inalámbrico', nota: 'Cable incluido', titulo: '', props: [],
      th: { _: 'ms-th-cargador.jpg' }, linea: 'Carga rápida de 15 W para tu Tarjeta Localizadora y tu celular. Trae el cable.',
      checks: ['Hasta 15 W de carga rápida', 'Carga tu Tarjeta Localizadora: la apoyás y listo', 'También carga tu celular si tiene carga inalámbrica', 'Conector USB-C y USB-A: lo enchufás donde quieras'],
      faq: [['¿Qué puedo cargar?', 'Tu Tarjeta, iPhone 8 en adelante, Android con carga inalámbrica y auriculares. Uno por vez.'], ['¿Con qué lo enchufo?', 'Trae el cable, con USB-C y USB-A. Para los 15 W, usá un cabezal de carga rápida.'], LLEGA],
      aviso: ['Funciona con celulares con carga inalámbrica', 'Muchos Moto G y Galaxy A no la traen. ¿Dudás? Escribinos.'],
      comp: '¿Todavía no tenés tu Tarjeta?', con: TARJ
    }
  };

  var id = null;
  for (var k in P) if (d.querySelector('[data-store^="product-image-' + k + '"]')) { id = k; break; }
  if (!id) return;
  var C = P[id];
  H.classList.add('msac');
  if (N) H.classList.add('msac-n');

  var AZ = '#13294b', LIMA = '#d6f367';
  var css =
    'html.msac #single-product .col>.mb-4~.js-nubesdk-slot,html.msac #product_form>.js-nubesdk-slot,html.msac #product_form>.form-row,' +
    'html.msac #product_form>.js-product-variants,html.msac #product_form>.js-last-product,html.msac #product_form>.text-accent,' +
    (window.msW || function (s) { return s; })('html.msac .wigy-widget-bundle-complementarios:not(.wigy-widget-bundle-complementarios-cart)') + '{display:none!important}' +
    '.msac-z,.msac-a{font-family:Inter,sans-serif;color:#13294b;text-align:left}' +
    '.msac-a{margin:4px 0 22px}' +
    '.msac-env{display:inline-flex;align-items:center;gap:8px;background:#13294b;color:#fff;border-radius:999px;padding:9px 16px;font:600 14px Inter,sans-serif;margin-bottom:16px}' +
    '.msac-env svg{width:18px;height:18px}' +
    '.msac-ck{display:grid;gap:11px}' +
    '.msac-ck div{display:flex;align-items:center;gap:12px;font-size:15px;line-height:1.35}' +
    '.msac-ck i{flex:none;width:24px;height:24px;border-radius:50%;background:#13294b;display:flex;align-items:center;justify-content:center}' +
    '.msac-ck i:after{content:"";width:8px;height:4px;border-left:2px solid #fff;border-bottom:2px solid #fff;transform:rotate(-45deg) translate(1px,-1px)}' +
    '.msac-z{margin:0 0 24px}' +
    '.msac-h{font:800 24px "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:-.02em;margin:0 0 12px!important;color:#13294b!important;text-transform:none!important}' +
    '.msac-card{background:#fff;border:2px solid #13294b;border-radius:16px;padding:14px}' +
    '.msac-top{display:flex;gap:12px;align-items:flex-start}' +
    '.msac-th{flex:none;width:72px;height:72px;border-radius:12px;background:#faf8f3 center/cover;border:1px solid #eceae4}' +
    '.msac-nm{flex:1;min-width:0}.msac-nm b{display:block;font:700 16px Inter,sans-serif}.msac-nm span{font-size:13px;color:#5d6472}' +
    '.msac-pr{text-align:right;white-space:nowrap}.msac-pr small{display:block;font-size:11.5px;color:#5d6472}' +
    '.msac-pr strong{display:block;font:800 22px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.1}' +
    '.msac-pr em{display:block;font-style:normal;font-size:12px;color:#5d6472;margin-top:2px}' +
    '.msac-pr u{display:inline-block;text-decoration:none;margin-top:6px;background:#cfe05a;color:#13294b;font:700 12px Inter,sans-serif;padding:3px 9px;border-radius:999px}' +
    '.msac-sel{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-top:14px;border-top:1px solid #eceae4;padding-top:12px}' +
    '.msac-sel label{display:block;font:700 11px Inter,sans-serif;letter-spacing:.06em;color:#8a90a0;text-transform:uppercase;margin:0}' +
    '.msac-sel select{display:block;width:100%;margin-top:5px;height:44px;border:1.5px solid #d5d9e2;border-radius:10px;padding:0 10px;font:600 15px Inter,sans-serif;color:#13294b;background:#fff}' +
    '.msac-btn{display:flex;align-items:center;justify-content:center;width:100%;height:54px;margin:14px 0 18px;border:0;border-radius:14px;background:#13294b;color:#fff;font:700 17px Inter,sans-serif;cursor:pointer}' +
    '.msac-btn[disabled]{opacity:.6;cursor:default}' +
    '.msac-box{background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:13px 14px;margin-bottom:10px}' +
    '.msac-rv .s{color:#f5a623;letter-spacing:1px}.msac-rv p{font-style:italic;margin:4px 0;font-size:14.5px}' +
    '.msac-rv small{display:flex;justify-content:space-between;gap:8px;color:#5d6472;font-size:12.5px}.msac-rv a{color:#13294b;font-weight:700;cursor:pointer;white-space:nowrap}' +
    '.msac-fq b{display:block;font-size:15px;margin:0 0 2px}.msac-fq p{margin:8px 0 0;font-size:14px;color:#5d6472;line-height:1.4}' +
    '.msac-fq p strong{display:block;color:#13294b;font-weight:700}' +
    '.msac-ch{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 20px}.msac-ch span{background:#eef1f7;border-radius:999px;padding:6px 12px;font-size:13px}' +
    '.msac-co{display:flex;gap:12px;align-items:center}' +
    '.msac-co .th{flex:none;width:60px;height:60px;border-radius:12px;background:#faf8f3 center/cover}' +
    '.msac-co .tx{flex:1;min-width:0;font-size:14px}.msac-co .tx b{display:block;font-size:15px}.msac-co s{color:#8a90a0;margin-left:4px}' +
    '.msac-co select{margin-top:6px;height:36px;border:1.5px solid #d5d9e2;border-radius:8px;padding:0 8px;font:600 14px Inter,sans-serif;color:#13294b;background:#fff}' +
    '.msac-co button{flex:none;border:0;background:#13294b;color:#fff;border-radius:999px;padding:10px 16px;font:700 14px Inter,sans-serif;cursor:pointer}' +
    '.msac-co button[disabled]{opacity:.6}';
  // versión nueva: lo nativo se esconde solo con html.msac-on (cuando la caja terminó de dibujarse)
  var cssN =
    'html.msac-n.msac-on #single-product .col>.mb-4~.js-nubesdk-slot,html.msac-n.msac-on #product_form>.js-nubesdk-slot,html.msac-n.msac-on #product_form>.form-row,' +
    'html.msac-n.msac-on #product_form>.js-product-variants,html.msac-n.msac-on #product_form>.js-last-product,html.msac-n.msac-on #product_form>.text-accent,' +
    'html.msac-n.msac-on #single-product .col>.mb-4,html.msac-n.msac-on [data-store^="product-info-"]>.labels,html.msac-n.msac-on #mspx .b,' +
    'html.msac-n.msac-on #nube-sdk-slot-after_product_detail_add_to_cart,' + (C.aviso ? 'html.msac-n.msac-on #msb-al,' : '') +
    (window.msW || function (s) { return s; })('html.msac-n.msac-on .wigy-widget-bundle-complementarios:not(.wigy-widget-bundle-complementarios-cart)') +
    '{display:none!important}' +
    '#msac-z,#msac-l,#msac-z *{box-sizing:border-box}' +
    '#msac-l{margin:0 0 12px;font:500 15px/1.4 Inter,sans-serif;color:#4a5160}' +
    '#msac-av{display:flex;gap:10px;align-items:flex-start;margin:0 0 14px;padding:12px 14px;border-radius:12px;background:#f1f4f9;color:' + AZ + ';font-family:Inter,sans-serif}' +
    '#msac-av svg{flex:none;margin-top:1px}#msac-av b{display:block;font:700 14.5px/1.3 Inter,sans-serif}#msac-av span{display:block;margin-top:2px;font:400 13.5px/1.35 Inter,sans-serif;color:#5a6880}' +
    '#msac-z{margin:0 0 20px;font-family:Inter,sans-serif;color:' + AZ + ';text-align:left;line-height:1.3}' +
    '#msac-z .a-c{margin:0 0 12px;border:2px solid ' + AZ + ';border-radius:14px;background:#fff;box-shadow:0 6px 18px rgba(19,41,75,.14);overflow:hidden}' +
    '#msac-z .a-hd{display:grid;grid-template-columns:52px minmax(0,1fr) auto;column-gap:10px;row-gap:8px;align-items:center;padding:12px}' +
    '#msac-z .a-im{display:block;width:52px;height:52px;padding:4px;border-radius:10px;border:0;background:#faf8f4 center/contain no-repeat;background-origin:content-box}' +
    '#msac-z .a-m{min-width:0}#msac-z .a-m b{display:block;font:700 15px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.3}' +
    '#msac-z .a-m small{display:block;margin-top:2px;font:500 12px Inter,sans-serif;color:#5d6678}' +
    '#msac-z .a-pr{text-align:right;line-height:1.15;white-space:nowrap}' +
    '#msac-z .a-pr small{display:block;font:500 11px Inter,sans-serif;color:#5d6678}' +
    '#msac-z .a-pr strong{display:block;font:800 22px "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums}' +
    '#msac-z .a-pr s{display:block;text-decoration:none;margin-top:2px;font:500 11.5px Inter,sans-serif;font-variant-numeric:tabular-nums;color:#5d6678}' +
    '#msac-z .a-fo{grid-column:2 / -1;text-align:right}' +
    '#msac-z .a-ah{display:inline-block;background:' + LIMA + ';color:' + AZ + ';font:800 11.5px Inter,sans-serif;border-radius:99px;padding:4px 10px;white-space:nowrap}' +
    '#msac-z .a-ah:empty{display:none}' +
    '#msac-z .a-op{padding:12px;border-top:1px solid #eceae4}' +
    '#msac-z .a-q{margin:0 0 8px;font:700 13px Inter,sans-serif}' +
    '#msac-z .a-op+.a-op{padding-top:0;border-top:0}' +
    '#msac-z .a-sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:8px}' +
    '#msac-z .a-sg button{display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:0;height:46px;margin:0;padding:0 6px;border:2px solid #d5d9e2;border-radius:10px;background:#fff;color:' + AZ + ';font:700 15px/1.1 Inter,sans-serif;cursor:pointer}' +
    '#msac-z .a-sg button small{display:block;margin-top:1px;font:500 10.5px Inter,sans-serif;color:#5d6678}' +
    '#msac-z .a-sg button[aria-pressed=true]{background:#f1f4f9;border-color:' + AZ + ';color:' + AZ + '}' +
    '#msac-z .a-sg button:disabled{background:#eceae4;border-color:#e3e1d8;color:#8a90a0;cursor:default}' +
    '#msac-z .a-sg.err{border-radius:12px;box-shadow:0 0 0 2px #E3262F}#msac-z .a-sg.err button{border-color:#E3262F}#msac-z .a-op.err .a-q{color:#E3262F}' +
    '#msac-z .a-sg button:focus-visible,#msac-z .a-add:focus-visible,#msac-z .a-ar button:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
    '#msac-z .a-ht{margin:8px 0 0;font:500 12px Inter,sans-serif;color:#5d6678}' +
    '#msac-z .a-add{display:block;width:100%;min-height:56px;margin:0;padding:8px 12px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 17px/1.2 Inter,sans-serif;cursor:pointer;box-shadow:0 6px 16px rgba(19,41,75,.22)}' +
    '#msac-z .a-add:disabled{opacity:.65;cursor:default}' +
    '#msac-z .a-er{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#fdecee;color:#a3121c;font:600 13px/1.35 Inter,sans-serif}#msac-z .a-er a{color:inherit;text-decoration:underline;text-underline-offset:2px}' +
    '#msac-z .a-tr{list-style:none;margin:16px 0 18px;padding:0;display:grid;gap:12px}.a-tr li{display:flex;gap:10px;align-items:flex-start;margin:0;font:500 14px/1.4 Inter,sans-serif;color:' + AZ + '}.a-tr svg{flex:none;margin-top:1px;color:' + AZ + '}.a-tr .t{display:block}.a-tr .s{display:block;font:400 13px/1.4 Inter,sans-serif;color:#5a6880}.a-tr .wa a{display:flex;gap:10px;align-items:flex-start;width:100%;min-height:44px;margin:-6px 0;padding:6px 0;color:inherit;text-decoration:none}.a-tr .wa a>span{flex:1;min-width:0}.a-tr .wa a>svg:last-child{align-self:center;color:#5a6880}' +
    '#msac-z .a-h2{margin:0 0 8px;font:800 15px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + '}' +
    '#msac-z .a-ar{display:grid;grid-template-columns:48px minmax(0,1fr) auto auto;column-gap:12px;align-items:center;padding:10px 12px;border-radius:10px;background:#fff;border:1.5px solid rgba(19,41,75,.09);box-shadow:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10)}' +
    '#msac-z .a-ai{display:block;width:48px;height:48px;padding:4px;border-radius:10px;background:#faf8f4 center/contain no-repeat;background-origin:content-box}' +
    '#msac-z .a-an{min-width:0}#msac-z .a-an b{display:block;font:600 14px Inter,sans-serif;line-height:1.25}' +
    '#msac-z .msac-os{display:none}' +
    '#msac-z .a-vs{grid-column:1 / -1;margin-top:10px;padding-top:12px;border-top:1px solid rgba(19,41,75,.09)}#msac-z .a-os{display:grid;grid-template-columns:1fr 1fr;gap:2px;padding:3px;border-radius:10px;background:#efece3}' +
    '#msac-z .a-os button{min-width:0;height:36px;margin:0;padding:0 6px;border:0;border-radius:8px;background:transparent;color:#5a6880;font:600 13.5px Inter,sans-serif;cursor:pointer}' +
    '#msac-z .a-os button[aria-pressed=true]{background:#fff;color:' + AZ + ';font-weight:700;box-shadow:0 1px 2px rgba(19,41,75,.12)}' +
    '#msac-z .a-os button:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
    '#msac-z .a-qr{display:flex;align-items:center;justify-content:space-between;gap:12px}#msac-z .a-os+.a-qr{margin-top:10px}#msac-z .a-qr>span:first-child{font:600 13px Inter,sans-serif;color:#5a6880}' +
    '#msac-z .a-qt{display:inline-flex;align-items:center;border:1px solid rgba(19,41,75,.16);border-radius:10px;background:#fff;overflow:hidden}' +
    '#msac-z .a-qt button{display:flex;align-items:center;justify-content:center;width:44px;height:40px;margin:0;padding:0;border:0;background:#fff;color:' + AZ + ';font:600 20px/1 Inter,sans-serif;cursor:pointer}' +
    '#msac-z .a-qt button:disabled{color:#8d97a8;cursor:default}#msac-z .a-qt button:focus-visible{outline:3px solid #5b8def;outline-offset:-3px}' +
    '#msac-z .a-qt output{display:block;min-width:36px;text-align:center;font:700 15px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + '}' +
    '#msac-z .a-ap{text-align:right;white-space:nowrap;line-height:1.15}#msac-z .a-ap strong{display:block;font:800 15px "Plus Jakarta Sans",Inter,sans-serif}' +
    '#msac-z .a-ar .msac-add{min-width:76px;height:44px;margin:0;padding:0 10px;border:1.5px solid ' + AZ + ';border-radius:10px;background:#fff;color:' + AZ + ';font:700 13.5px Inter,sans-serif;cursor:pointer}' +
    '#msac-z .a-ar .msac-add[disabled]{opacity:.6;cursor:default}' +
    '@media(max-width:374px){#msac-z .a-hd{column-gap:8px;padding:11px 9px}#msac-z .a-pr strong{font-size:19px}#msac-z .a-ar{grid-template-columns:48px minmax(0,1fr) auto;row-gap:6px}#msac-z .a-ar .msac-add{grid-column:1 / -1}}';
  var st = d.createElement('style'); st.id = 'msac-css'; st.textContent = N ? cssN : css; d.head.appendChild(st);

  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function num(s) { var m = String(s || '').match(/[\d.]+(,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') : 0; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function variantes(doc) {
    var c = (doc || d).querySelector('[data-variants]');
    try { return JSON.parse(c.getAttribute('data-variants')) || []; } catch (e) { return []; }
  }
  function transf(v) { return v.price_with_payment_discount_short ? num(v.price_with_payment_discount_short) : v.price_number * 0.9; }

  var VS = variantes();
  if (!VS.length) { H.classList.remove('msac', 'msac-n'); return; }
  // Valores de cada propiedad en el orden de la tienda; "sin stock" si ninguna variante con ese valor está disponible.
  var opciones = C.props.map(function (_, i) {
    var vals = [];
    VS.forEach(function (v) { var x = v['option' + i]; if (x && vals.indexOf(x) < 0) vals.push(x); });
    return vals;
  });
  // Propiedades con un solo valor (p. ej. el Collar Perro, que solo viene en Negro) no muestran selector.
  var ELEG = {};
  function hay(x, i) { return VS.some(function (v) { return v['option' + i] === x && v.available; }); }
  // Lo preelegido es lo que la persona ve marcado. Las propiedades "obligatorias" (talle del Collar Perro, color del Collar Gato)
  // arrancan sin elegir; el Key Tag arranca en Negro.
  function inicial() {
    var v0 = VS.filter(function (v) { return v.available; })[0] || VS[0];
    C.props.forEach(function (_, i) {
      if (opciones[i].length < 2 || C.obliga === i) return;
      var df = C.def && C.def[i];
      ELEG[i] = df && opciones[i].indexOf(df) >= 0 && hay(df, i) ? df : v0['option' + i];
    });
  }
  // Variante pedida; null si falta elegir una propiedad obligatoria.
  function elegida() {
    if (N) {
      if (C.obliga !== undefined && opciones[C.obliga].length > 1 && ELEG[C.obliga] === undefined) return null;
      var q = VS.filter(function (v) { return C.props.every(function (_, i) { return ELEG[i] === undefined || v['option' + i] === ELEG[i]; }); });
      return q.filter(function (v) { return v.available; })[0] || q[0] || null;
    }
    var sel = {};
    [].forEach.call(d.querySelectorAll('#msac-z .msac-sel select'), function (s) { sel[s.getAttribute('data-i')] = s.value; });
    return VS.filter(function (v) { return Object.keys(sel).every(function (i) { return v['option' + i] === sel[i]; }) && v.available; })[0] ||
      VS.filter(function (v) { return Object.keys(sel).every(function (i) { return v['option' + i] === sel[i]; }); })[0] || VS[0];
  }
  var CAMION = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 7h13v9H1zM14 10h4l3 3v3h-7"/><circle cx="5.5" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg>';
  function ico(p) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var WA = '5493816155468';
  function confianza() {
    var t = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hola! Tengo una consulta sobre ' + C.nombre + ' MySearch');
    function li(p, ti, sb) { return '<li>' + ico(p) + '<span><span class="t">' + ti + '</span><span class="s">' + sb + '</span></span></li>'; }
    return '<ul class="a-tr">' +
      li('<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>', 'Sale el mismo día si comprás antes de las 13 h (lun. a vie.)', 'Envío gratis desde $95.000') +
      li('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>', '30 días de garantía', 'Si tiene una falla de fábrica, escribinos y lo resolvemos') +
      '<li class="wa"><a href="' + t + '" target="_blank" rel="noopener">' + ico('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>') + '<span><span class="t">Te ayudamos por WhatsApp</span><span class="s">De 8 a 20 h</span></span><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a></li></ul>';
  }

  function arriba() {
    return '<div class="msac-env">' + CAMION + 'Envío gratis a partir de $95.000</div>' +
      '<div class="msac-ck">' + C.checks.map(function (t) { return '<div><i></i>' + esc(t) + '</div>'; }).join('') + '</div>';
  }
  function opcionesN() {
    return C.props.map(function (p, i) {
      if (opciones[i].length < 2) return '';
      return '<div class="a-op"><p class="a-q">' + esc(p) + '</p><div class="a-sg" data-i="' + i + '">' + opciones[i].map(function (x) {
        var ok = hay(x, i);
        return '<button type="button" data-i="' + i + '" data-v="' + esc(x) + '" aria-pressed="' + (ELEG[i] === x ? 'true' : 'false') + '"' + (ok ? '' : ' disabled') + '>' + esc(x) + (ok ? '' : '<small>Sin stock</small>') + '</button>';
      }).join('') + '</div>' + (C.hint && C.hint[i] ? '<p class="a-ht">' + esc(C.hint[i]) + '</p>' : '') + '</div>';
    }).join('');
  }
  function filaCompl() {
    var c = C.con;
    return '<p class="a-h2">' + esc(C.comp) + '</p><div class="a-ar"><span class="a-ai" style="background-image:url(' + c.th + ')"></span>' +
      '<span class="a-an"><b>' + esc(c.nombre) + '</b>' + '</span>' +
      '<span class="a-ap"></span><button type="button" class="msac-add">Agregar</button>' +
      '<div class="a-vs">' + (c.os ? '<select class="msac-os" aria-hidden="true" tabindex="-1"><option value="Android">Android</option><option value="iOS">iPhone</option></select>' +
        '<span class="a-os" role="group" aria-label="Tipo de celular"><button type="button" data-os="iOS" aria-pressed="false">iPhone</button><button type="button" data-os="Android" aria-pressed="true">Android</button></span>' : '') +
        '<div class="a-qr"><span>Cantidad</span><span class="a-qt" role="group" aria-label="Cantidad de ' + esc(c.nombre) + '"><button type="button" data-q="-1" aria-label="Una menos" disabled>&minus;</button><output aria-live="polite">1</output><button type="button" data-q="1" aria-label="Una más">+</button></span></div></div></div>';
  }
  function zonaN() {
    return '<div class="a-c"><div class="a-hd"><span class="a-im"></span><div class="a-m"><b>' + esc(C.nombre) + '</b><small>' + esc(C.nota) + '</small></div>' +
      '<div class="a-pr"><small>por transferencia</small><strong></strong><s></s></div><div class="a-fo"><span class="a-ah"></span></div></div>' + opcionesN() + '</div>' +
      '<button type="button" class="a-add msac-btn">Agregar al carrito</button>' + confianza() + filaCompl();
  }
  function zona() {
    if (N) return zonaN();
    var v0 = VS.filter(function (v) { return v.available; })[0] || VS[0];
    var vis = C.props.filter(function (_, i) { return opciones[i].length > 1; });
    var sel = vis.length ? '<div class="msac-sel">' + C.props.map(function (p, i) {
      if (opciones[i].length < 2) return '';
      return '<div><label>' + esc(p) + '</label><select data-i="' + i + '">' + opciones[i].map(function (x) {
        var ok = hay(x, i);
        return '<option value="' + esc(x) + '"' + (x === v0['option' + i] ? ' selected' : '') + (ok ? '' : ' disabled') + '>' + esc(x) + (ok ? '' : ' (sin stock)') + '</option>';
      }).join('') + '</select></div>';
    }).join('') + '</div>' : '';
    var c = C.con;
    return (C.titulo ? '<p class="msac-h">' + esc(C.titulo) + '</p>' : '') +
      '<div class="msac-card"><div class="msac-top"><div class="msac-th"></div>' +
      '<div class="msac-nm"><b>' + esc(C.nombre) + '</b><span>' + esc(C.nota) + '</span></div>' +
      '<div class="msac-pr"><small>por transferencia</small><strong></strong><em></em><u></u></div></div>' + sel + '</div>' +
      '<button type="button" class="msac-btn">Agregar al carrito</button>' +
      '<div class="msac-box msac-rv"><span class="s">★★★★★</span> 4,8 · 467 reseñas<p>Funciona excelente, la verdad estoy muy conforme. Gracias</p>' +
      '<small><span>Ramón G. · comentario en Instagram</span><a role="button" tabindex="0" class="msac-vm">Ver más ›</a></small></div>' +
      '<div class="msac-box msac-fq"><b>Lo que más nos preguntan</b>' + C.faq.map(function (q) { return '<p><strong>' + esc(q[0]) + '</strong>' + esc(q[1]) + '</p>'; }).join('') + '</div>' +
      '<div class="msac-ch"><span>30 días de garantía</span><span>Falla de fábrica: lo resolvemos</span><span>Ayuda por WhatsApp</span></div>' +
      '<p class="msac-h">' + esc(C.comp) + '</p>' +
      '<div class="msac-box msac-co"><span class="th" style="background-image:url(' + c.th + ')"></span>' +
      '<div class="tx"><b>' + esc(c.nombre) + '</b><span class="cp">&nbsp;</span>' +
      (c.os ? '<br><select class="msac-os" aria-label="Tipo de celular"><option value="Android">Android</option><option value="iOS">iPhone</option></select>' : '') +
      '</div><button type="button" class="msac-add">Agregar</button></div>';
  }
  function pintarN() {
    var z = d.getElementById('msac-z'); if (!z) return;
    var v = elegida();
    // sin elección obligatoria se muestra el precio de las variantes disponibles (hoy es igual en todas)
    var base = v || VS.filter(function (x) { return x.available; })[0] || VS[0];
    var col = (v && v.option0) || (C.obliga === 0 ? '_' : base.option0) || '_';
    var tr = transf(base), lista = base.price_number;
    z.querySelector('.a-im').style.backgroundImage = 'url(' + IMG + (C.th[col] || C.th._) + ')';
    z.querySelector('.a-pr strong').textContent = plata(tr);
    z.querySelector('.a-pr s').textContent = plata(lista) + ' con tarjeta';
    z.querySelector('.a-ah').textContent = lista > tr ? 'Ahorrás ' + plata(lista - tr) : '';
    [].forEach.call(z.querySelectorAll('.a-sg button'), function (b) { b.setAttribute('aria-pressed', ELEG[b.getAttribute('data-i')] === b.getAttribute('data-v') ? 'true' : 'false'); });
    var b = z.querySelector('.msac-btn');
    if (!b.hasAttribute('data-busy')) {
      b.classList.toggle('need', !v);
      b.disabled = !!v && !v.available;
      b.textContent = !v ? C.elegi : v.available ? 'Agregar al carrito' : 'Sin stock';
    }
  }
  function pintar() {
    if (N) return pintarN();
    var z = d.getElementById('msac-z'); if (!z) return;
    var v = elegida(), tr = transf(v), lista = v.price_number;
    var col = v.option0 || '_';
    z.querySelector('.msac-th').style.backgroundImage = 'url(' + IMG + (C.th[col] || C.th._) + ')';
    z.querySelector('.msac-pr strong').textContent = plata(tr);
    z.querySelector('.msac-pr em').textContent = plata(lista) + ' con tarjeta';
    z.querySelector('.msac-pr u').textContent = 'Ahorrás ' + plata(lista - tr);
    var b = z.querySelector('.msac-btn');
    if (!b.hasAttribute('data-busy')) {
      b.disabled = !v.available;
      b.textContent = v.available ? 'Agregar al carrito · ' + plata(lista) : 'Sin stock';
    }
  }
  // Precio del producto de «Completá»: se lee de su ficha una vez por sesión.
  function precioCompl() {
    var c = C.con, k = 'msac-p-' + c.id + (N ? 'n2' : ''), z = d.getElementById('msac-z');
    function poner(t) { var e = z && z.querySelector(N ? '.a-ap' : '.msac-co .cp'); if (e && t) e.innerHTML = t; }
    try { var g = sessionStorage.getItem(k); if (g) return poner(g); } catch (e) {}
    fetch(c.url, { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var doc = new DOMParser().parseFromString(h, 'text/html'), v = variantes(doc)[0];
      if (!v) return;
      var s = v.compare_at_price_number > v.price_number ? '<s>' + plata(v.compare_at_price_number) + '</s>' : '';
      var t = N ? '<strong>' + plata(v.price_number) + '</strong>' : plata(v.price_number) + s;
      try { sessionStorage.setItem(k, t); } catch (e) {}
      poner(t);
    }).catch(function () {});
  }
  function sinAviso() { [].forEach.call(d.querySelectorAll('#msac-z .a-er'), function (e) { e.parentNode.removeChild(e); }); }
  function avisoTope(btn) {
    var p = d.createElement('p'), ref = btn.closest('.a-ar') || btn;
    p.className = 'a-er'; p.setAttribute('role', 'alert');
    p.innerHTML = 'No pudimos agregarlo. Probá de nuevo o escribinos por <a href="https://wa.me/5493816155468" target="_blank" rel="noopener">WhatsApp</a>';
    ref.parentNode.insertBefore(p, ref.nextSibling);
  }
  function agregar(pasos, btn, txt, ok) {
    btn.disabled = true; btn.setAttribute('data-busy', ''); btn.textContent = 'Agregando…';
    var vivo = true, tope = 0;
    function fin() { if (!vivo) return; vivo = false; clearTimeout(tope); btn.removeAttribute('data-busy'); btn.disabled = false; btn.textContent = txt; pintar(); if (ok) try { ok(); } catch (x) {} }
    if (N) {
      sinAviso();
      tope = setTimeout(function () {
        if (!vivo) return;
        vivo = false; btn.removeAttribute('data-busy'); btn.disabled = false; btn.textContent = txt; pintar(); avisoTope(btn);
      }, 10000);
    }
    if (window.msCarrito) { window.msCarrito(pasos).then(fin, fin); return; }
    var f = d.createElement('form'); f.action = '/comprar/'; f.method = 'post'; f.style.display = 'none';
    pasos[0].forEach(function (x) { var i = d.createElement('input'); i.type = 'hidden'; i.name = x[0]; i.value = x[1]; f.appendChild(i); });
    d.body.appendChild(f); f.submit();
  }
  function limpiar() {
    ['msac-z', 'msac-l', 'msac-a', 'msac-av'].forEach(function (i) { var e = d.getElementById(i); if (e && e.parentNode) e.parentNode.removeChild(e); });
  }
  function osSync() {
    var sl = d.querySelector('#msac-z .msac-os'); if (!sl) return;
    [].forEach.call(d.querySelectorAll('#msac-z .a-os button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-os') === sl.value ? 'true' : 'false'); });
  }
  var fallo = false, cant = 1;
  function pintarCant() {
    var q = d.querySelector('#msac-z .a-qt'); if (!q) return;
    q.querySelector('output').textContent = cant;
    q.querySelector('[data-q="-1"]').disabled = cant <= 1;
    q.querySelector('[data-q="1"]').disabled = cant >= 10;
  }

  function poner() {
    if (fallo) return false;
    var precio = d.querySelector('#single-product .col>.mb-4'), form = d.getElementById('product_form');
    if (!precio || !form) return false;
    try {
      if (!N && !d.getElementById('msac-a')) {
        var a = d.createElement('div'); a.id = 'msac-a'; a.className = 'msac-a'; a.innerHTML = arriba();
        precio.parentNode.insertBefore(a, precio.nextSibling);
      }
      if (N && !d.getElementById('msac-l')) {
        var l = d.createElement('p'); l.id = 'msac-l'; l.textContent = C.linea;
        precio.parentNode.insertBefore(l, precio.nextSibling);
      }
      if (N && C.aviso && !d.getElementById('msac-av')) {
        var av = d.createElement('div'); av.id = 'msac-av';
        av.innerHTML = ico('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>') + '<div><b>' + esc(C.aviso[0]) + '</b><span>' + esc(C.aviso[1]) + '</span></div>';
        var ln = d.getElementById('msac-l'); ln.parentNode.insertBefore(av, ln.nextSibling);
      }
      if (!d.getElementById('msac-z')) {
        inicial();
        var z = d.createElement('div'); z.id = 'msac-z'; z.className = 'msac-z'; z.innerHTML = zona();
        var ref = form.querySelector(':scope>.row') || null;
        form.insertBefore(z, ref);
        z.addEventListener('change', function (e) { if (e.target.closest('.msac-sel')) pintar(); });
        z.addEventListener('click', function (e) {
          var so = e.target.closest('.a-os button');
          if (so) { e.preventDefault(); var sl = z.querySelector('.msac-os'); sl.value = so.getAttribute('data-os'); osSync(); return; }
          var qb = e.target.closest('.a-qt button');
          if (qb) { e.preventDefault(); cant = Math.max(1, Math.min(10, cant + (+qb.getAttribute('data-q')))); pintarCant(); return; }
          var ob = e.target.closest('.a-sg button');
          if (ob) {
            e.preventDefault(); ELEG[ob.getAttribute('data-i')] = ob.getAttribute('data-v');
            [].forEach.call(z.querySelectorAll('.a-sg.err,.a-op.err'), function (x) { x.classList.remove('err'); });
            pintar(); return;
          }
          var b = e.target.closest('.msac-btn, .msac-add, .msac-vm'); if (!b) return;
          e.preventDefault(); e.stopPropagation();
          if (b.classList.contains('msac-vm')) {
            var r = [].filter.call(d.querySelectorAll('h1,h2,h3,h4,p,span,div'), function (x) { return x.childElementCount === 0 && /^Lo que nos escriben/.test(x.textContent.trim()); })[0];
            if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
          if (b.classList.contains('msac-btn')) {
            var v = elegida();
            if (!v) {
              var g = z.querySelector('.a-sg[data-i="' + C.obliga + '"]');
              if (g) { g.classList.add('err'); if (g.parentNode) g.parentNode.classList.add('err'); g.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
              return;
            }
            if (!v.available) return;
            var paso = [['add_to_cart', id]];
            C.props.forEach(function (_, i) { paso.push(['variation[' + i + ']', v['option' + i]]); });
            paso.push(['quantity', '1']);
            agregar([paso], b, 'Agregar al carrito');
          } else {
            var c = C.con, p2 = [['add_to_cart', c.id]];
            if (c.os) p2.push(['variation[0]', z.querySelector('.msac-os').value]);
            p2.push(['quantity', String(cant)]);
            agregar([p2], b, 'Agregar', function () { cant = 1; pintarCant(); });
          }
        });
        var os = z.querySelector('.msac-os');
        if (os && N && /iPhone|iPad|iPod/.test(navigator.userAgent)) os.value = 'iOS';
        osSync();
        pintar(); precioCompl();
      }
      if (N) H.classList.add('msac-on');
    } catch (e) {
      if (!N) throw e;
      fallo = true; limpiar(); H.classList.remove('msac-on', 'msac-n');
      // El sello de Wigy esconde con su propio CSS el botón y las variantes nativas: se vuelven a mostrar para que la
      // ficha siga siendo comprable (igual que ficha-packs.js).
      if (!d.getElementById('msac-fallback')) {
        var f = 'html #product_form ', fb = d.createElement('style');
        fb.id = 'msac-fallback';
        fb.textContent = f + '.js-addtocart,' + f + '.btn-add-to-cart,' + f + '.js-product-variants{display:block!important}';
        (d.head || H).appendChild(fb);
      }
      if (window.console) console.error('accesorios.js', e);
      return false;
    }
    return true;
  }
  if (!poner()) d.addEventListener('DOMContentLoaded', poner);
  // Si el tema redibuja la ficha, se vuelve a poner.
  var t;
  new MutationObserver(function () { clearTimeout(t); t = setTimeout(poner, 150); })
    .observe(d.getElementById('single-product') || d.body, { childList: true, subtree: false });
}();

} catch (e) { if (window.console) console.error('ms.js: accesorios.js', e); }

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
   Con una excepcion, se deshace todo y queda el encabezado del tema.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msenc-css')) return;
  try {

  var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F';
  var LOC = '/productos/localizador-mysearch/';
  var DESDE = Date.parse('2027-01-01T00:00:00-03:00');
  var ahora = +window.msAhora || Date.now();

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
    if (ahora >= DESDE) return null;
    return { href: LOC, html: '<span><b>Kit Navidad</b>&nbsp;·&nbsp;<u>Ver el kit</u><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></span>' };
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
        if (p && path.indexOf('/productos/localizador-mysearch') === 0) { e.preventDefault(); p.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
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

/* ---- galeria.js ---- */
try {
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

} catch (e) { if (window.console) console.error('ms.js: galeria.js', e); }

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
   carrusel · franja de confianza · Elegí el tuyo (Localizador y Tarjeta) · franja del Kit · accesorios · Así lo usan ·
   ¿Qué querés cuidar? · reseñas · Matías y Franco · preguntas frecuentes · (Instagram, fuera del contenedor).
   Precios, fotos y enlaces se leen de las tarjetas nativas de "productos destacados"; lo que no está en la página va en CFG.
   Falla abierta: la clase html.mshn-on (que oculta lo repetido y reordena) se pone recién cuando todo se dibujó bien.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  if (location.pathname !== '/' && location.pathname !== '') return;
  if (window.__msHN) return;
  window.__msHN = 1;

  var d = document, H = d.documentElement;
  var CFG = {
    usos: 'https://media.mysearchoficial.com/explica/home-uso-',
    resenas: '4,8 · 467 reseñas',
    envioDesde: 95000,
    transf: 0.10,
    kit: { precio: 134040, hasta: '2026-12-31T23:59:59-03:00', locs: 3, keytags: 2 },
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
    C + '[data-store="home-image-text-module"]{order:9}' +
    C + '#msfaq{order:10}' +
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
    '.mshn-v figcaption{position:absolute;left:0;right:0;bottom:0;padding:28px 12px 10px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.55));color:#fff;font:700 14px/1.2 "Plus Jakarta Sans",Inter,sans-serif}' +
    '@media(min-width:768px){.mshn-v{grid-template-columns:repeat(4,1fr);gap:16px}.mshn-v figcaption{padding:40px 16px 14px;font-size:16px}}' +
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
    C + '#msfaq details{max-width:760px;padding:0;border-top:1px solid var(--ms-linea);border-bottom:0}' +
    C + '#msfaq details:last-of-type{border-bottom:1px solid var(--ms-linea)}' +
    C + '#msfaq summary{box-sizing:border-box;align-items:center;gap:12px;min-height:56px;padding:16px 0;font:600 15.5px/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)}' +
    C + '#msfaq summary::-webkit-details-marker{display:none}' +
    C + '#msfaq summary::after,' + C + '#msfaq details[open] summary::after{content:"";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s var(--ms-ease)}' +
    C + '#msfaq details[open] summary::after{transform:rotate(45deg)}' +
    C + '#msfaq summary:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}' +
    C + '#msfaq details p{margin:0;padding:0 32px 18px 0;font:400 15px/1.6 Inter,sans-serif;color:var(--ms-azul-70)}' +
    '@supports selector(::details-content){' + C + '#msfaq details::details-content{block-size:0;overflow:clip;transition:block-size .24s var(--ms-ease),content-visibility .24s allow-discrete}' + C + '#msfaq details[open]::details-content{block-size:auto}}' +
    C + '#msfaq .wa{display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-top:24px;padding:0 16px;border:1.5px solid var(--ms-linea-2);border-radius:10px;background:#fff;font:700 14.5px/1 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)!important;text-decoration:none!important}' +
    C + '#msfaq .wa:before{content:"";width:18px;height:18px;background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Ccircle cx=%2712%27 cy=%2712%27 r=%2712%27 fill=%27%2325D366%27/%3E%3Cpath d=%27M12 4.6a7.4 7.4 0 0 0-6.3 11.2L4.6 19.6l3.9-1a7.4 7.4 0 1 0 3.5-14z%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%271.6%27 stroke-linejoin=%27round%27/%3E%3Cpath d=%27M9.3 8.6c.3-.4.7-.3.9 0l.7 1.1c.2.3.1.6-.1.8l-.4.5c.5 1 1.3 1.8 2.4 2.4l.5-.4c.2-.2.6-.3.8-.1l1.1.7c.3.2.4.6.1.9-.7.9-1.7 1.1-2.7.7-2.2-.8-3.6-2.3-4.3-4.3-.2-.8.2-1.5 1-2.3z%27 fill=%27%23fff%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    /* matías y franco y reseñas: separación pareja */
    C + 'section.msrv{margin-top:0}' +
    C + '.mshn-fq{display:none!important}' +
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
        '<div class="bd">' + tag + '<div class="nm">' + esc(p.n.replace(/ MySearch$/i, '')) + '</div><div class="pr">' + money(Math.round(p.p * (1 - CFG.transf))) + '<small>por transferencia</small></div><div class="pt">' + money(p.p) + ' con tarjeta</div>' +
        '<div class="of3">' + of3 + '</div><dl>' + rows + '</dl><a class="mshn-btn ' + cls + '" href="' + esc(p.u) + '">' + btn + '</a></div></div>';
    }
    function fila(t, v) { return '<div><dt>' + t + '</dt><dd>' + v + '</dd></div>'; }
    var of3 = L.x3 || ('3 por ' + money(2 * L.p));
    s.innerHTML = '<div class="w"><h2>Elegí el tuyo</h2><p class="sb">Dos formatos, la misma tranquilidad.</p><div class="mshn-g">' +
      card(L, '<span class="tg of">3x2</span>', esc(of3),
        fila('Ideal para', 'Llaves, auto, mascota, mochila') + fila('Batería', '10 a 12 meses · pila reemplazable') + fila('Tamaño', '32 mm'),
        'Ver localizador', 'a') +
      card(T, '<span class="tg nu">Nuevo</span>', '&nbsp;',
        fila('Ideal para', 'Billetera, documentos, valija') + fila('Batería', '3 a 6 meses · recargable') + fila('Tamaño', '1,8 mm de espesor'),
        'Ver tarjeta', 'a') +
      '</div></div>';
    return s;
  }

  function kit(L, T, K) {
    var hasta = Date.parse(CFG.kit.hasta), ahora = +window.msAhora || Date.now();
    if (window.msBF === 0 || window.msBF === false || ahora > hasta) return null;
    var base = CFG.kit.locs * L.p + T.p + CFG.kit.keytags * (K ? K.p : CFG.precios.keytag);
    var pct = Math.round((base - CFG.kit.precio) / base * 100);
    var tr = Math.round(CFG.kit.precio * (1 - CFG.transf));
    function cu(p) { return '<i' + (p && p.i ? ' style="background-image:url(' + esc(p.i) + ')"' : '') + '></i>'; }
    var s = d.createElement('section');
    s.id = 'mshn-kit';
    s.innerHTML = '<div class="mshn-k"><div class="bn"><span>Kit Navidad</span><span>' + svg('truck', 14, 1.75) + 'Envío gratis</span></div>' +
      '<div class="bd"><div class="t"><b>Kit: ' + CFG.kit.locs + ' localizadores + tarjeta + ' + CFG.kit.keytags + '&nbsp;Key&nbsp;Tag</b>' +
      '<span><strong>' + money(tr) + '</strong> por transferencia' + (pct > 0 ? ' · ' + pct + '% menos que por separado' : '') + '</span></div>' +
      '<div class="cx" aria-hidden="true">' + cu(L) + '<u>+</u>' + cu(T) + '<u>+</u>' + cu(K) + '</div>' +
      '<a href="' + esc(L.u || CFG.locUrl) + '">Ver el kit</a></div></div>';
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
        return '<figure><video muted playsinline loop preload="metadata" poster="' + CFG.usos + u[0] + '.webp" data-src="' + CFG.usos + u[0] + '.mp4" aria-label="' + u[1] + '"></video><figcaption>' + u[1] + '</figcaption></figure>';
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

  /* ---- retoques de texto en bloques nativos o del sello (idempotentes) ---- */
  function retoques() {
    [].slice.call(d.querySelectorAll('[data-store="home-banner-categories"] h2')).forEach(function (h) {
      if (/tener localizado/i.test(h.textContent)) h.textContent = '¿Qué querés cuidar?';
    });
    var q = $('#msfaq');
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
      H.classList.remove('mshn-on');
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

/* ---- ficha-packs.js ---- */
try {
/* My Search · Selector de packs propio de las fichas del Localizador y la Tarjeta (versión 3, 08/12/2026).
   Reemplaza el widget de packs de Wigy. Corre solo con window.msNuevo. Dibuja #msp antes del formulario nativo
   del producto y, recién cuando terminó bien, pone html.msp-on (que oculta el formulario nativo y el widget de Wigy).
   Si algo tira excepción se deshace todo y queda el formulario nativo. No lee el DOM de Wigy.
   Lo externo: LS / data-variants de la página, las fichas de los accesorios (fetch) y window.msCarrito (carrito-lateral.js).
   Precios y stock salen de la página; lo que no está va en CFG. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;

  var CFG = {
    loc: '334471967', tarj: '375874883',
    transf: 0.10,
    // Precios de venta (con tarjeta). La ficha pisa los de su propio producto con LS.variants.
    precios: { loc: { lista: 54900, precio: 49900 }, tarj: { lista: 79900, precio: 59900 } },
    keytag: { id: '334472124', variante: 'Negro', precio: 6900, cant: 2 },
    cargador: { id: '375890360', precio: 19900 },
    pack3Tarj: { id: '383780051', componente: 71589, variante: 1624006946, precio: 138369 },
    kit: { hasta: '2026-12-31T23:59:59-03:00', tarjeta: '383743858', precio: 134040 },
    // Valores reales de la variante del Localizador y cómo se muestran.
    os: [['iOS', 'iPhone'], ['Android', 'Android']],
    locUrl: '/productos/localizador-mysearch/',
    // Accesorios ofrecidos como renglones dentro de la tarjeta elegida (en: en qué fichas; ord: orden único en pantalla, el del
    // arreglo es el de los POST; hoja: si salen en la hoja "¿Le sumás algo?").
    // Precio, variantes, stock e imagen se leen de su ficha.
    acc: [
      { k: 'funda', en: 'loc', ord: { loc: 2 }, id: '375889757', url: '/productos/funda-imantada-para-localizador-mysearch-1rekf/', nombre: 'Funda imantada', corto: 'funda', uso: 'auto', props: [], hoja: 2 },
      { k: 'keytag', en: 'loc tarj', ord: { loc: 1, tarj: 3 }, id: '334472124', url: '/productos/key-tag/', nombre: 'Key Tag', corto: 'Key Tag', uso: 'llaves', props: ['Color'], pref: 'Negro', hoja: 1 },
      { k: 'perro', en: 'loc tarj', ord: { loc: 3, tarj: 4 }, id: '334472039', url: '/productos/collar-perro/', nombre: 'Collar para perro', corto: 'collar', uso: 'mascota-perro', props: ['Color', 'Talle'], hoja: 3 },
      { k: 'gato', en: 'loc tarj', ord: { loc: 4, tarj: 5 }, id: '334472089', url: '/productos/collar-gato/', nombre: 'Collar para gato', corto: 'collar', uso: 'mascota-gato', props: ['Color'] },
      { k: 'tarjeta', en: 'loc', ord: { loc: 6 }, id: '375874883', url: '/productos/tarjeta-localizadora-mysearch-1pxep/', nombre: 'Tarjeta Localizadora', corto: 'tarjeta', uso: 'billetera', props: [] },
      { k: 'cargador', en: 'tarj', ord: { tarj: 1 }, id: '375890360', url: '/productos/cargador-inalambrico-mysearch-83pei/', nombre: 'Cargador inalámbrico', corto: 'cargador', props: [], hoja: 2, respaldo: { lista: 23900, precio: 19900 } },
      { k: 'loc1', en: 'tarj', ord: { tarj: 2 }, id: '334471967', url: '/productos/localizador-mysearch/', nombre: 'Localizador MySearch', corto: 'localizador', props: ['Celular'], os: true, hoja: 3 }
    ],
    img: {
      loc: 'https://media.mysearchoficial.com/packs/loc-1.webp',
      loc3: 'https://media.mysearchoficial.com/packs/loc-3.webp',
      tarj: 'https://media.mysearchoficial.com/packs/tarj-1.webp',
      tarj3: 'https://media.mysearchoficial.com/packs/tarj-3.webp',
      key: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-keytag.jpg',
      app: { iOS: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findmy.png', Android: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-app-findhub.png' }
    },
    cacheMin: 10
  };

  var esLoc = !!d.querySelector('[data-store^="product-image-' + CFG.loc + '"]');
  var esTarj = !esLoc && !!d.querySelector('[data-store^="product-image-' + CFG.tarj + '"]');
  if (!esLoc && !esTarj) return;
  var ID = esLoc ? CFG.loc : CFG.tarj;
  var OSV = CFG.os.map(function (x) { return x[0]; });
  function osNombre(o) { for (var i = 0; i < CFG.os.length; i++) if (CFG.os[i][0] === o) return CFG.os[i][1]; return o; }

  var root, bar, st;
  var IC = {
    camion: '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 5.5h10v8h-10zM11.5 8.5h3.5l3 3v2h-6.5"/><circle cx="5.5" cy="14.5" r="1.6"/><circle cx="14.5" cy="14.5" r="1.6"/></svg>',
    chev: '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.5 4.5l5.5 5.5-5.5 5.5"/></svg>',
    chevI: '<svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4.5L7 10l5.5 5.5"/></svg>',
    ok: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10.5l3.7 3.7 7.3-8"/></svg>',
    cruz: '<svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>',
    spin: '<svg class="p-sp" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 9 9" /></svg>'
  };
  var COLORES = { Negro: '#16181d', Azul: '#2b59c3', Rosa: '#f19ab8', Blanco: '#ffffff', Rojo: '#d92b2b', Verde: '#2f9b5a', Gris: '#9aa0a8' };

  function caer(e) {
    try { if (window.console) console.error('ficha-packs: se deja el formulario nativo', e); } catch (x) {}
    H.classList.remove('msp-on', 'msp-bar-on', 'msp-sel', 'msp-hoja');
    [root, bar, st, d.getElementById('msp-hoja')].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
    // La página oculta con su propio CSS el botón, la cantidad y las variantes del formulario nativo (el sello de
    // Wigy); acá se vuelven a mostrar para que la ficha siga siendo comprable.
    if (!d.getElementById('msp-fallback')) {
      var f = 'html form[data-store="product-form-' + ID + '"] ', fb = d.createElement('style');
      fb.id = 'msp-fallback';
      fb.textContent = f + '.js-addtocart,' + f + '.btn-add-to-cart,' + f + '.js-product-variants{display:block!important}';
      (d.head || H).appendChild(fb);
    }
    try { delete window.msPacks; } catch (x) { window.msPacks = undefined; }
  }

  function montar() {
    var form = d.querySelector('form[data-store="product-form-' + ID + '"]') || d.querySelector('form.js-product-form');
    if (!form || !form.parentNode || d.getElementById('msp')) return;
    var t0 = window.performance && performance.now ? performance.now() : 0;

    // ---------- datos de la página ----------
    function parseVars(doc) {
      var c = doc.querySelector('[data-variants]');
      try { return JSON.parse(c.getAttribute('data-variants')) || []; } catch (e) { return []; }
    }
    function num(s) { var m = String(s || '').match(/[\d.]+(,\d+)?/); return m ? +m[0].replace(/\./g, '').replace(',', '.') : 0; }
    function norm(vs) {
      return (vs || []).map(function (v) {
        var n = typeof v.stock === 'number' ? v.stock : null;
        var precio = +v.price_number || 0;
        return {
          id: v.id, o: [v.option0, v.option1, v.option2], stock: n,
          disp: v.available !== false && !(n !== null && n <= 0),
          precio: precio, lista: +v.compare_at_price_number || 0,
          transf: v.price_with_payment_discount_short ? num(v.price_with_payment_discount_short) : Math.round(precio * (1 - CFG.transf))
        };
      });
    }
    var propias = norm(parseVars(d));
    if (!propias.length && window.LS && LS.variants) propias = norm(LS.variants);
    var pv = propias[0];
    if (pv && pv.precio) {
      var pp = CFG.precios[esLoc ? 'loc' : 'tarj'];
      pp.precio = pv.precio;
      if (pv.lista) pp.lista = pv.lista;
    }

    // Stock por sistema del Localizador. null en n = la tienda no publica la cantidad (solo "disponible").
    var SO = {};
    OSV.forEach(function (o) { SO[o] = { disp: true, n: null }; });
    function cargarStockLoc(vs) {
      var hay = false;
      OSV.forEach(function (o) {
        var v = vs.filter(function (x) { return x.o[0] === o; })[0];
        if (v) hay = true;
        SO[o] = v ? { disp: v.disp, n: v.stock } : { disp: false, n: null };
      });
      if (!hay) OSV.forEach(function (o) { SO[o] = { disp: true, n: null }; });
      return hay;
    }
    function cap(o) { return SO[o].disp ? (SO[o].n === null ? 1e9 : SO[o].n) : 0; }

    function leerCache(k) {
      try { var c = JSON.parse(sessionStorage.getItem(k)); if (c && Date.now() - c.t < CFG.cacheMin * 6e4) return c.v; } catch (e) {}
      return null;
    }
    function guardarCache(k, v) { try { sessionStorage.setItem(k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} }

    var kitHasta = Date.parse(CFG.kit.hasta);
    function kitVigente() { return window.msBF !== 0 && window.msBF !== false && Date.now() < kitHasta; }
    function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
    function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function tr(n) { return Math.round(n * (1 - CFG.transf)); }

    // ---------- packs ----------
    var L = CFG.precios.loc, T = CFG.precios.tarj;
    function pack(k, titulo, sub, base, precio, thumb, etiqueta) {
      var t = tr(precio), bt = tr(base);
      return { k: k, titulo: titulo, sub: sub, precio: precio, transf: t, ahorro: bt - t, pct: bt > 0 ? Math.round((bt - t) / bt * 100) : 0, etiqueta: etiqueta, thumb: thumb };
    }
    var KITB = 3 * L.precio + T.precio + CFG.keytag.cant * CFG.keytag.precio;
    var PACKS = esLoc ? [
      pack('1', '1 localizador', '', L.precio, L.precio, CFG.img.loc, ''),
      pack('3', '3 localizadores', 'Pagás 2', 3 * L.precio, 2 * L.precio, CFG.img.loc3, ''),
      pack('kit', '3 localizadores<br>+ 1 tarjeta<br>+ 2 Key Tag', '', KITB, CFG.kit.precio, CFG.img.loc, '')
    ] : [
      pack('1', '1 tarjeta', '', T.precio, T.precio, CFG.img.tarj, ''),
      pack('3', '3 tarjetas', '', 3 * T.precio, CFG.pack3Tarj.precio, CFG.img.tarj3, ''),
      pack('kit', 'Esta tarjeta<br>+ 3 localizadores<br>+ 2 Key Tag', '', KITB, CFG.kit.precio, CFG.img.tarj, '')
    ];
    PACKS.forEach(function (x) { if (x.ahorro > 0) x.etiqueta = 'Ahorrás ' + plata(x.ahorro) + ' · ' + x.pct + '%'; });
    var RIB = { '3': '<span>MÁS ELEGIDO</span><span class="p-env">' + IC.camion + 'ENVÍO GRATIS</span>', kit: '<span>KIT NAVIDAD</span><span class="p-env">' + IC.camion + 'ENVÍO GRATIS</span>' };
    if (!kitVigente()) PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; });

    // ---------- estado ----------
    function detectarOs() {
      var ua = navigator.userAgent || '';
      if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'iOS';
      return 'Android';
    }
    var est = { k: kitVigente() ? 'kit' : '3', os: detectarOs(), mezcla: false, mix: [], accs: {}, mas: false, agregando: false, error: false };
    var ACC = {};

    function pk() { for (var i = 0; i < PACKS.length; i++) if (PACKS[i].k === est.k) return PACKS[i]; return PACKS[0]; }
    function visibles() { return PACKS.filter(function (x) { return x.k !== 'kit' || kitVigente(); }); }
    function nLoc(k) { return esLoc ? (k === '1' ? 1 : 3) : (k === 'kit' ? 3 : 0); }
    function unidades(k) { return k === 'kit' ? 3 : esLoc ? (k === '1' ? 1 : 3) : (k === '1' ? 1 : 3); }
    function hayTotal(n) { var s = 0; OSV.forEach(function (o) { s += Math.min(cap(o), 1e9); }); return s >= n; }
    function sinStock(k) { var n = nLoc(k); return n > 0 && !hayTotal(n); }
    function cuenta(lista) { var c = {}; OSV.forEach(function (o) { c[o] = 0; }); lista.forEach(function (o) { c[o]++; }); return c; }

    // Reparte n unidades entre los sistemas con stock, empezando por el preferido.
    function repartir(n, pref) {
      var out = [], orden = [pref].concat(OSV.filter(function (o) { return o !== pref; })), c = {};
      orden.forEach(function (o) { c[o] = 0; });
      for (var i = 0; i < n; i++) {
        var puesto = false;
        for (var j = 0; j < orden.length && !puesto; j++) {
          var o = orden[j];
          if (c[o] < cap(o)) { c[o]++; out.push(o); puesto = true; }
        }
        if (!puesto) out.push(pref);
      }
      return out;
    }
    // Deja el estado de celular coherente con el stock y el pack elegido.
    function acomodar() {
      var n = nLoc(est.k);
      if (!n) return;
      if (est.mezcla && n === 3) {
        var c = cuenta(est.mix), mal = est.mix.length !== 3;
        OSV.forEach(function (o) { if (c[o] > cap(o)) mal = true; });
        if (mal) est.mix = repartir(3, est.os);
        return;
      }
      if (cap(est.os) >= n) return;
      // Le queda stock de su sistema pero no alcanza para los 3: se muestra el reparto en vez de cambiarle el celular.
      if (n === 3 && cap(est.os) > 0 && hayTotal(3)) { est.mezcla = true; est.mix = repartir(3, est.os); return; }
      var otro = OSV.filter(function (o) { return o !== est.os && cap(o) >= n; })[0];
      if (otro) { est.os = otro; return; }
      if (n === 3 && hayTotal(3)) { est.mezcla = true; est.mix = repartir(3, est.os); }
    }
    function osLista() {
      var n = nLoc(est.k);
      if (!n) return [];
      if (est.mezcla && n === 3) return est.mix.slice(0, 3);
      var o = []; for (var i = 0; i < n; i++) o.push(est.os);
      return o;
    }
    function osTexto() {
      var l = osLista(); if (!l.length) return '';
      var c = cuenta(l), vivos = OSV.filter(function (o) { return c[o] > 0; });
      if (vivos.length === 1) return osNombre(vivos[0]);
      return vivos.map(function (o) { return c[o] + ' ' + osNombre(o); }).join(', ');
    }

    // ---------- accesorios ----------
    function lista() { var f = esLoc ? 'loc' : 'tarj'; return CFG.acc.filter(function (c) { return c.en.split(' ').indexOf(f) >= 0; }); }
    function porOrden(l) { var f = esLoc ? 'loc' : 'tarj'; return l.slice().sort(function (x, y) { return x.cfg.ord[f] - y.cfg.ord[f]; }); }
    function accCfg(k) { for (var i = 0; i < CFG.acc.length; i++) if (CFG.acc[i].k === k) return CFG.acc[i]; return null; }
    function accDisponibles(A) { return (A.vs || []).filter(function (v) { return v.disp; }); }
    function accSel(k) { return (est.accs[k] || { sel: {} }).sel; }
    // Cantidad de cada accesorio tildado: de 1 a 10 (o lo que quede en stock).
    function accMax(k) { var v = accVariante(k), n = v && typeof v.stock === 'number' && v.stock > 0 ? v.stock : 10; return Math.max(1, Math.min(10, n)); }
    function accQ(k) { var q = est.accs[k] && est.accs[k].q; return q > 0 ? Math.min(q, accMax(k)) : 1; }
    function cambiarQ(k, dq) { est.accs[k] = est.accs[k] || { on: false, sel: {} }; est.accs[k].q = Math.max(1, Math.min(accMax(k), accQ(k) + dq)); }
    function accVariante(k) {
      var A = ACC[k], c = accCfg(k);
      if (!A || A.estado !== 'ok') return null;
      var vs = accDisponibles(A);
      if (!vs.length) return null;
      var sel = accSel(k);
      var m = vs.filter(function (v) { return c.props.every(function (_, i) { return sel[i] === undefined || v.o[i] === sel[i]; }); })[0];
      var libre = c.props.every(function (_, i) { return sel[i] === undefined; });
      var pf = c.os ? est.os : c.pref;
      var p = libre && pf && vs.filter(function (v) { return v.o[0] === pf; })[0];
      return p || m || vs[0];
    }
    function accValores(k, i) {
      var A = ACC[k], c = accCfg(k), sel = accSel(k), out = [];
      accDisponibles(A).forEach(function (v) {
        var ok = c.props.every(function (_, j) { return j === i || sel[j] === undefined || v.o[j] === sel[j]; });
        if (ok && v.o[i] && out.indexOf(v.o[i]) < 0) out.push(v.o[i]);
      });
      return out;
    }
    // Los cargados que tienen alguna variante con stock, en el orden de CFG.
    function accOfrecidos() {
      var r = [];
      lista().forEach(function (c) {
        var v = accVariante(c.k);
        if (v) r.push({ clave: c.k, cfg: c, v: v, A: ACC[c.k] });
      });
      return r;
    }
    function accActivos() { return accOfrecidos().filter(function (a) { return est.accs[a.clave] && est.accs[a.clave].on; }); }
    function cargarAcc(k) {
      if (ACC[k]) return;
      var c = accCfg(k), o = ACC[k] = { estado: 'cargando' };
      var ca = leerCache('msp-acc-' + c.id);
      if (ca) { o.vs = ca.vs; o.img = ca.img; o.estado = 'ok'; return; }
      fetch(c.url, { credentials: 'same-origin' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
        return r.text();
      }).then(function (h) {
        var doc = new DOMParser().parseFromString(h, 'text/html'), vs = norm(parseVars(doc));
        if (!vs.length) throw new Error('sin variantes');
        var im = doc.querySelector('meta[property="og:image"]');
        o.vs = vs; o.img = im ? im.getAttribute('content') || '' : ''; o.estado = 'ok';
        guardarCache('msp-acc-' + c.id, { vs: vs, img: o.img });
      }).catch(function () {
        if (c.respaldo) { o.vs = [{ id: null, o: [null, null, null], stock: null, disp: true, precio: c.respaldo.precio, lista: c.respaldo.lista, transf: tr(c.respaldo.precio) }]; o.img = ''; o.estado = 'ok'; }
        else o.estado = 'error';
      }).then(function () { seg(pintar)(); });
    }

    // ---------- cuentas ----------
    function accTransf() { return accActivos().reduce(function (t, a) { return t + a.v.transf * accQ(a.clave); }, 0); }
    function accPrecio() { return accActivos().reduce(function (t, a) { return t + a.v.precio * accQ(a.clave); }, 0); }
    function total() { return pk().transf + accTransf(); }
    function totalTarjeta() { return pk().precio + accPrecio(); }
    function textoAcc() {
      var a = accActivos(), u = a.reduce(function (t, x) { return t + accQ(x.clave); }, 0);
      return a.length === 1 ? ' + ' + a[0].cfg.corto + (u > 1 ? ' ×' + u : '') : a.length ? ' + ' + u + ' accesorios' : '';
    }
    function etiqueta() {
      var k = est.k, n = unidades(k);
      var x = k === 'kit' ? 'el kit' : esLoc ? (n === 1 ? '1 localizador' : '3 localizadores') : (k === '1' ? '1 tarjeta' : '3 tarjetas');
      var o = osTexto();
      return 'Agregar ' + x + (o ? ' · ' + o : '') + textoAcc();
    }

    // ---------- estilos ----------
    var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F', S = '#msp';
    var T = '--ms-azul:#13294b;--ms-hondo:#0c1c36;--ms-a70:#5a6880;--ms-a45:#8d97a8;--ms-linea:rgba(19,41,75,.09);--ms-linea2:rgba(19,41,75,.16);--ms-fondo:#f7f5ef;--ms-hueso:#efece3;--ms-lima:#d6f367;--ms-rojo:#E3262F;--ms-negro:#0b0b0c;' +
      '--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s2:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22);--ms-sb:inset 0 1px 0 rgba(255,255,255,.10),0 8px 20px -8px rgba(19,41,75,.55);--ms-sf:0 -12px 40px -8px rgba(19,41,75,.22);' +
      '--ms-ease:.16s cubic-bezier(.2,.7,.2,1);';
    var JK = '"Plus Jakarta Sans",Inter,sans-serif', IN = 'Inter,sans-serif';
    var css =
      'html.msp-on form[data-store="product-form-' + ID + '"],html.msp-on .wigy-widget-bundle-cantidad,html.msp-on .app-23370_wigy-widget-bundle-cantidad{display:none!important}' +
      S + ',#msp-bar,#msp-hoja{' + T + '}' +
      S + '{display:block;margin:0 0 24px;font-family:' + IN + ';color:var(--ms-azul);text-align:left;line-height:1.3;-webkit-tap-highlight-color:transparent;font-variant-numeric:tabular-nums}' +
      S + ' *,#msp-hoja *{box-sizing:border-box}' +
      S + ' button,#msp-hoja button{font-family:' + IN + ';transition:transform var(--ms-ease),background-color var(--ms-ease),border-color var(--ms-ease),box-shadow var(--ms-ease),color var(--ms-ease)}' +
      S + ' button,#msp-hoja button,#msp-bar button{opacity:1!important}' +
      S + ' button:active:not(:disabled),#msp-hoja button:active:not(:disabled),#msp-bar button:active:not(:disabled){transform:scale(.98)}' +
      S + ' :focus:not(:focus-visible),#msp-hoja :focus:not(:focus-visible),#msp-bar :focus:not(:focus-visible){outline:none}' +
      S + ' :focus-visible,#msp-hoja :focus-visible,#msp-bar :focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}' +
      S + ' .p-c.k :focus-visible{outline-color:#fff}' +
      S + ' .p-h{margin:0 0 12px;font:800 18px ' + JK + ';color:var(--ms-azul);letter-spacing:0;text-transform:none}' +
      S + ' .p-z{margin:16px 0 12px}' +
      S + ' .p-box{margin:0}' +
      S + ' .p-c{position:relative;margin:0 0 12px;border:2px solid transparent;border-radius:14px;overflow:hidden;background:#fff;color:var(--ms-azul);box-shadow:0 0 0 1px var(--ms-linea),var(--ms-s1);transition:border-color var(--ms-ease),box-shadow var(--ms-ease)}' +
      S + ' .p-c.on{border-color:var(--ms-azul);box-shadow:var(--ms-s2)}' +
      S + ' .p-c.k{background:var(--ms-negro);color:#fff;box-shadow:0 0 0 1px rgba(227,38,47,.35),var(--ms-s1)}' +
      S + ' .p-c.k.on{border-color:var(--ms-rojo);box-shadow:var(--ms-s2)}' +
      S + ' .p-c.g{background:var(--ms-hueso);color:var(--ms-a45);box-shadow:none}' +
      S + ' .p-c.g.on{border-color:transparent}' +
      S + ' .p-rib{display:flex;justify-content:space-between;align-items:center;gap:8px;background:var(--ms-azul);color:#fff;padding:8px 14px;font:800 10.5px ' + JK + ';letter-spacing:.6px;text-transform:uppercase;white-space:nowrap}' +
      S + ' .p-c.k .p-rib{background:var(--ms-rojo)}' +
      S + ' .p-rib span{display:inline-flex;align-items:center;gap:6px}' +
      S + ' .p-rib .p-env{color:var(--ms-lima)}' +
      S + ' .p-c.k .p-rib .p-env{color:#fff}' +
      S + ' .p-rib svg{flex:none}' +
      S + ' .p-hd{display:grid;grid-template-columns:20px 52px minmax(0,1fr) auto;column-gap:12px;row-gap:8px;align-items:center;padding:14px;cursor:pointer}' +
      S + ' .p-c.g .p-hd{cursor:default}' +
      S + ' .p-hd:focus-visible{outline-offset:-6px;border-radius:12px}' +
      S + ' .p-rd{width:20px;height:20px;border-radius:50%;border:1.5px solid var(--ms-linea2);display:flex;align-items:center;justify-content:center;background:#fff;transition:border-color var(--ms-ease)}' +
      S + ' .p-c.on .p-rd{border-color:var(--ms-azul)}' +
      S + ' .p-c.on .p-rd:after{content:"";width:10px;height:10px;border-radius:50%;background:var(--ms-azul)}' +
      S + ' .p-c.k .p-rd{border-color:rgba(255,255,255,.3);background:transparent}' +
      S + ' .p-c.k.on .p-rd{border-color:var(--ms-rojo)}' +
      S + ' .p-c.k.on .p-rd:after{background:var(--ms-rojo)}' +
      S + ' .p-c.g .p-rd{border-color:var(--ms-linea2)}' +
      S + ' .p-c.g.on .p-rd:after{display:none}' +
      S + ' .p-im{position:relative;display:block;width:52px;height:52px;padding:3px;border-radius:10px;background:#fff center/contain no-repeat;background-origin:content-box}' +
      S + ' .p-c.g .p-im{opacity:.45}' +
      S + ' .p-im b{position:absolute;right:-2px;bottom:-2px;background:var(--ms-azul);color:#fff;font:800 10px ' + JK + ';padding:2px 5px;border-radius:4px}' +
      S + ' .p-m{min-width:0}' +
      S + ' .p-m b{display:block;font:700 15.5px ' + JK + ';line-height:1.25;letter-spacing:0}' +
      S + ' .p-c.k .p-m{grid-column:2 / 4}' +
      S + ' .p-c.k .p-m b{font-size:16px}' +
      S + ' .p-m small{display:block;margin-top:2px;font:600 12px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-c.k .p-m small{color:rgba(255,255,255,.65)}' +
      S + ' .p-pr{text-align:right;line-height:1.15;white-space:nowrap}' +
      S + ' .p-pr small{display:block;font:500 11px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-pr strong{display:block;font:800 23px ' + JK + ';color:var(--ms-azul);letter-spacing:0}' +
      S + ' .p-pr s{display:block;text-decoration:none;margin-top:3px;font:500 11.5px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-c.k .p-pr small,' + S + ' .p-c.k .p-pr s{color:rgba(255,255,255,.65)}' +
      S + ' .p-c.k .p-pr strong{color:#fff}' +
      S + ' .p-c.g .p-pr strong{font:700 14px ' + IN + ';color:var(--ms-a45)}' +
      S + ' .p-fo{grid-column:2 / -1;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
      S + ' .p-ah{display:inline-block;max-width:100%;margin-left:auto;background:var(--ms-hueso);color:var(--ms-azul);font:700 11.5px ' + IN + ';border-radius:4px;padding:4px 8px;white-space:nowrap}' +
      S + ' .p-c.k .p-ah{background:var(--ms-rojo);color:#fff}' +
      S + ' .p-th{display:flex;align-items:center;gap:4px}' +
      S + ' .p-th i{display:block;width:40px;height:40px;padding:3px;border-radius:10px;background:#fff center/contain no-repeat;background-origin:content-box}' +
      S + ' .p-th b{font-size:12px;color:rgba(255,255,255,.6)}' +
      S + ' .p-pie{display:none;background:#fff;color:var(--ms-azul);border-top:1px solid var(--ms-linea);padding:16px 14px 16px}' +
      S + ' .p-c.k .p-pie{background:var(--ms-negro);color:#fff;border-top-color:rgba(255,255,255,.12)}' +
      S + ' .p-c.on .p-pie{display:block}' +
      S + ' .p-pie:empty{display:none!important}' +
      // celular: control segmentado deslizante
      S + ' .p-ql{margin:0 0 8px;font:600 13px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-c.k .p-ql{color:rgba(255,255,255,.7)}' +
      S + ' .p-seg,#msp-hoja .p-seg{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:12px;background:var(--ms-hueso)}' +
      S + ' .p-c.k .p-seg{background:#1c1c1e}' +
      S + ' .p-c.k .p-seg button{color:rgba(255,255,255,.8)}' +
      S + ' .p-c.k .p-seg button[aria-pressed=true]{color:var(--ms-azul)}' +
      S + ' .p-c.k .p-seg button:disabled{color:rgba(255,255,255,.4)}' +
      S + ' .p-c.k .p-seg button small{color:rgba(255,255,255,.7)}' +
      S + ' .p-seg:before,#msp-hoja .p-seg:before{content:"";position:absolute;left:4px;top:4px;width:calc(50% - 4px);height:calc(100% - 8px);border-radius:9px;background:#fff;box-shadow:var(--ms-s1);opacity:0;transition:transform .22s cubic-bezier(.2,.7,.2,1),opacity var(--ms-ease)}' +
      S + ' .p-seg[data-sel="0"]:before,' + S + ' .p-seg[data-sel="1"]:before{opacity:1}' +
      S + ' .p-seg[data-sel="1"]:before,#msp-hoja .p-seg[data-sel="1"]:before{transform:translateX(100%)}' +
      S + ' .p-seg button,#msp-hoja .p-seg button{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:8px;min-width:0;height:44px;margin:0;padding:0 6px;border:0;border-radius:9px;background:transparent;color:var(--ms-a70);font:600 15px ' + IN + ';line-height:1.1;cursor:pointer}' +
      S + ' .p-seg button img,#msp-hoja .p-seg button img{flex:none;width:22px;height:22px}' +
      S + ' .p-seg button span,#msp-hoja .p-seg button span{display:block;min-width:0;text-align:left}' +
      S + ' .p-seg button small,#msp-hoja .p-seg button small{display:block;margin-top:1px;font:500 10.5px ' + IN + ';color:var(--ms-a45)}' +
      S + ' .p-seg button[aria-pressed=true],#msp-hoja .p-seg button[aria-pressed=true]{color:var(--ms-azul);font-weight:700}' +
      S + ' .p-seg button:disabled,#msp-hoja .p-seg button:disabled{color:var(--ms-a45);cursor:default}' +
      S + ' .p-seg button:disabled img,#msp-hoja .p-seg button:disabled img{opacity:.4}' +
      S + ' .p-seg.s button,#msp-hoja .p-seg.s button{height:36px;font-size:13.5px}' +
      S + ' .p-u{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 0}' +
      S + ' .p-u>span{font:600 13.5px ' + IN + ';white-space:nowrap}' +
      S + ' .p-u .p-seg{width:176px;flex:none}' +
      S + ' .p-lk,#msp-hoja .p-lk{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:0;padding:0;border:0;background:none;color:var(--ms-azul);font:600 14px ' + IN + ';text-align:left;cursor:pointer}' +
      S + ' .p-lk.l,#msp-hoja .p-lk.l{min-height:40px;margin-top:6px;font-size:13px;color:var(--ms-a70)}' +
      S + ' .p-c.k .p-lk.l{color:rgba(255,255,255,.75)}' +
      S + ' .p-lk svg,#msp-hoja .p-lk svg{flex:none}' +
      // accesorios: mini tarjetas
      S + ' .p-fs{margin:0}' +
      S + ' .p-h2{margin:0 0 8px;font:600 13px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-u2{margin:24px 0 0}' +
      S + ' .p-ar,#msp-hoja .p-ar{position:relative;display:grid;grid-template-columns:48px minmax(0,1fr) auto 24px;column-gap:12px;align-items:center;margin:0 0 8px;padding:10px 12px;border:1.5px solid var(--ms-linea);border-radius:10px;background:#fff;box-shadow:var(--ms-s1);cursor:pointer;color:var(--ms-azul);transition:border-color var(--ms-ease),box-shadow var(--ms-ease)}' +
      S + ' .p-ar.on,#msp-hoja .p-ar.on{border-color:var(--ms-azul)}' +
      S + ' .p-tkw,#msp-hoja .p-tkw{position:relative;display:block;width:24px;height:24px}' +
      S + ' .p-tkw input,#msp-hoja .p-tkw input{position:absolute;left:0;top:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:2}' +
      S + ' .p-tk,#msp-hoja .p-tk{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border:1.5px solid #8d97a8;border-radius:6px;background:#fff;color:#fff;transition:background-color var(--ms-ease),border-color var(--ms-ease)}' +
      S + ' .p-tk svg,#msp-hoja .p-tk svg{opacity:0;transform:scale(.6);transition:opacity var(--ms-ease),transform var(--ms-ease)}' +
      S + ' .p-tkw input:checked+.p-tk,#msp-hoja .p-tkw input:checked+.p-tk{background:var(--ms-azul);border-color:var(--ms-azul)}' +
      S + ' .p-tkw input:checked+.p-tk svg,#msp-hoja .p-tkw input:checked+.p-tk svg{opacity:1;transform:none}' +
      S + ' .p-tkw input:focus-visible+.p-tk,#msp-hoja .p-tkw input:focus-visible+.p-tk{outline:2px solid var(--ms-azul);outline-offset:2px}' +
      S + ' .p-ai,#msp-hoja .p-ai{display:block;width:48px;height:48px;padding:4px;border-radius:10px;background:#faf8f4 center/contain no-repeat;background-origin:content-box}' +
      S + ' .p-ld .p-ai,#msp-hoja .p-ld .p-ai{background:var(--ms-hueso)}' +
      S + ' .p-an,#msp-hoja .p-an{min-width:0}' +
      S + ' .p-an b,#msp-hoja .p-an b{display:block;font:600 14px ' + IN + ';line-height:1.25}' +
      S + ' .p-ap,#msp-hoja .p-ap{text-align:right;white-space:nowrap;line-height:1.15}' +
      S + ' .p-ap s,#msp-hoja .p-ap s{display:block;font:500 11.5px ' + IN + ';color:var(--ms-a45)}' +
      S + ' .p-ap strong,#msp-hoja .p-ap strong{display:block;font:800 15px ' + JK + '}' +
      S + ' .p-vs,#msp-hoja .p-vs{grid-column:1 / -1;display:flex;flex-direction:column;gap:10px;margin-top:10px;padding-top:12px;border-top:1px solid var(--ms-linea);cursor:default}' +
      S + ' .p-vr,#msp-hoja .p-vr{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:0}' +
      S + ' .p-vl,#msp-hoja .p-vl{flex:none;min-width:48px;font:600 12px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-vn,#msp-hoja .p-vn{font:500 13px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-sw,#msp-hoja .p-sw{flex:none;width:28px;height:28px;margin:0 2px;padding:0;border:1px solid var(--ms-linea2);border-radius:50%;cursor:pointer}' +
      S + ' .p-sw[aria-pressed=true],#msp-hoja .p-sw[aria-pressed=true]{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--ms-azul)}' +
      S + ' .p-tl,#msp-hoja .p-tl{flex:none;min-width:44px;height:36px;margin:0;padding:0 12px;border:1px solid var(--ms-linea2);border-radius:10px;background:#fff;color:var(--ms-azul);font:600 13.5px ' + IN + ';cursor:pointer}' +
      S + ' .p-tl[aria-pressed=true],#msp-hoja .p-tl[aria-pressed=true]{background:var(--ms-azul);border-color:var(--ms-azul);color:#fff}' +
      S + ' .p-se,#msp-hoja .p-se{height:40px;min-width:120px;padding:0 10px;border:1px solid var(--ms-linea2);border-radius:10px;background:#fff;color:var(--ms-azul);font:600 14px ' + IN + '}' +
      S + ' .p-vr .p-seg,#msp-hoja .p-vr .p-seg{flex:1;min-width:0}' +
      S + ' .p-qt,#msp-hoja .p-qt{display:inline-flex;align-items:center;border:1px solid var(--ms-linea2);border-radius:10px;background:#fff;overflow:hidden}' +
      S + ' .p-qt button,#msp-hoja .p-qt button{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:40px;margin:0;padding:0;border:0;background:#fff;color:var(--ms-azul);font:600 20px/1 ' + IN + ';cursor:pointer}' +
      S + ' .p-qt button:disabled,#msp-hoja .p-qt button:disabled{color:var(--ms-a45);cursor:default}' +
      S + ' .p-qt output,#msp-hoja .p-qt output{display:block;min-width:36px;text-align:center;font:700 15px ' + JK + ';color:var(--ms-azul)}' +
      S + ' .p-ar.h,#msp-hoja .p-ar.h{grid-template-columns:48px minmax(0,1fr) auto auto;cursor:default}' +
      // boton principal
      S + ' .p-x{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:11px 12px;border:1px solid var(--ms-linea);border-radius:10px;background:#fff;font:600 13.5px ' + IN + ';cursor:pointer}' +
      S + ' .p-add,#msp-hoja .p-add{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:56px;margin:0;padding:8px 16px;border:0;border-radius:10px;background:var(--ms-azul);color:#fff;font:700 16px ' + JK + ';line-height:1.2;letter-spacing:0;cursor:pointer;box-shadow:var(--ms-sb);text-align:center}' +
      S + ' .p-add:disabled,#msp-hoja .p-add:disabled{opacity:1;cursor:progress}' +
      S + ' .p-add.p-off,#msp-bar button.p-off{background:#c9cfd9;color:var(--ms-a70);box-shadow:none;cursor:default}' +
      S + ' .p-sp,#msp-bar .p-sp{flex:none;animation:msp-gira .8s linear infinite}' +
      '@keyframes msp-gira{to{transform:rotate(360deg)}}' +
      S + ' .p-err{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:#fdecee;color:#a3121c;font:600 13px ' + IN + '}' +
      S + ' .p-err a{color:inherit;text-decoration:underline;text-underline-offset:2px}' +
      // hoja
      '#msp-hoja{position:fixed;left:0;right:0;top:0;bottom:0;z-index:2147483000;font-family:' + IN + ';color:var(--ms-azul);opacity:0;transition:opacity .2s;pointer-events:none;font-variant-numeric:tabular-nums}' +
      '#msp-hoja.on{opacity:1;pointer-events:auto}' +
      '#msp-hoja .p-bg{position:absolute;left:0;right:0;top:0;bottom:0;background:rgba(11,11,12,.48)}' +
      '#msp-hoja .p-sh{position:absolute;left:0;right:0;bottom:0;max-height:92vh;overflow:auto;padding:12px 16px calc(16px + env(safe-area-inset-bottom,0px));background:var(--ms-fondo);border-radius:14px 14px 0 0;box-shadow:var(--ms-sf);transform:translateY(100%);transition:transform .25s cubic-bezier(.2,.7,.2,1)}' +
      '#msp-hoja.on .p-sh{transform:none}' +
      '#msp-hoja .p-gr{display:block;width:36px;height:4px;margin:0 auto 14px;border-radius:2px;background:var(--ms-linea2)}' +
      '#msp-hoja .p-hs{margin:0 40px 4px 0;font:600 14px ' + IN + ';color:var(--ms-a70)}' +
      '#msp-hoja .p-ht{margin:0 40px 14px 0;font:800 20px ' + JK + '}' +
      '#msp-hoja .p-x2{position:absolute;right:8px;top:14px;display:flex;align-items:center;justify-content:center;width:40px;height:40px;margin:0;padding:0;border:0;background:none;color:var(--ms-a70);cursor:pointer}' +
      '#msp-hoja .p-hl{margin:0}' +
      '#msp-hoja .p-su{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-width:84px;height:36px;margin:0;padding:0 12px;border:1px solid var(--ms-linea2);border-radius:10px;background:#fff;color:var(--ms-azul);font:600 13.5px ' + IN + ';cursor:pointer}' +
      '#msp-hoja .p-su[aria-pressed=true]{background:var(--ms-azul);border-color:var(--ms-azul);color:#fff}' +
      '#msp-hoja .p-add{margin:16px 0 0}' +
      '#msp-hoja .p-lk{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;margin:4px 0 0;color:var(--ms-a70);font:600 14px ' + IN + ';text-align:center}' +
      'html.msp-hoja{overflow:hidden}' +
      '@media(min-width:768px){#msp-hoja .p-sh{left:50%;right:auto;bottom:auto;top:50%;width:440px;max-width:92vw;border-radius:14px;box-shadow:var(--ms-s2);transform:translate(-50%,-46%);opacity:0;transition:transform .2s,opacity .2s}#msp-hoja.on .p-sh{transform:translate(-50%,-50%);opacity:1}#msp-hoja .p-gr{display:none}#msp-hoja .p-sh{padding-top:20px}#msp-hoja .p-x2{top:10px}}' +
      '@media(max-width:389px){' +
        S + ' .p-hd{column-gap:10px;padding:12px}' + S + ' .p-hd{grid-template-columns:20px 52px minmax(0,1fr) auto}' + S + ' .p-m b{font-size:15px}' +
        S + ' .p-pr strong{font-size:21px}' + S + ' .p-rib{padding:7px 12px}' +
      '}' +
      '@media(max-width:374px){' +
        S + ' .p-m b{font-size:14px}' + S + ' .p-pr strong{font-size:19px}' + S + ' .p-rib{font-size:9.5px;letter-spacing:.3px;padding:7px 10px}' +
        S + ' .p-seg button{font-size:14px;gap:6px}' + S + ' .p-u .p-seg{width:160px}' + S + ' .p-ar{column-gap:10px;padding:10px}' +
      '}' +
      // 320 px (Galaxy chicos, iPhone SE 1): el nombre y el precio se pisaban; el precio pasa abajo del nombre.
      '@media(max-width:345px){' +
        S + ' .p-hd{grid-template-columns:20px 40px minmax(0,1fr) auto;column-gap:8px;padding:10px}' + S + ' .p-im{width:40px;height:40px}' +
        S + ' .p-m b{font-size:13.5px}' + S + ' .p-pr strong{font-size:17px}' + S + ' .p-pr s{font-size:10.5px}' +
        S + ' .p-ar,' + S + ' .p-ar.h,#msp-hoja .p-ar,#msp-hoja .p-ar.h{grid-template-columns:40px minmax(0,1fr) auto;column-gap:10px}' +
        S + ' .p-ai,#msp-hoja .p-ai{grid-row:1 / 3;width:40px;height:40px}' +
        S + ' .p-ap,#msp-hoja .p-ap{grid-column:2;grid-row:2;text-align:left}' +
        S + ' .p-ar>:nth-child(4),#msp-hoja .p-ar>:nth-child(4){grid-column:3;grid-row:1 / 3}' +
      '}' +
      // barra fija (celular)
      '#msp-bar{display:none}' +
      '@media(max-width:767px){' +
        '#msp-bar{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:rgba(255,255,255,.86);-webkit-backdrop-filter:saturate(1.4) blur(14px);backdrop-filter:saturate(1.4) blur(14px);border-top:1px solid var(--ms-linea);box-shadow:var(--ms-sf);font-family:' + IN + ';color:var(--ms-azul);box-sizing:border-box;transform:translateY(120%);visibility:hidden;transition:transform .2s}' +
        '#msp-bar *{box-sizing:border-box}' +
        '#msp-bar.on{transform:none;visibility:visible}' +
        '#msp-bar .b-im{flex:none;display:block;width:44px;height:44px;border-radius:10px;background:var(--ms-hueso) center/contain no-repeat}' +
        '#msp-bar .b-tx{flex:1 1 0;min-width:0}' +
        '#msp-bar .b-tx b{display:block;font:700 14px/1.2 ' + JK + ';color:var(--ms-azul)}' +
        '#msp-bar .b-pr{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:6px;margin-top:2px;line-height:1.2}' +
        '#msp-bar .b-pr strong{font:800 18px/1.2 ' + JK + ';color:var(--ms-azul);white-space:nowrap}' +
        '#msp-bar .b-pr em{font:500 11.5px/1.2 ' + IN + ';font-style:normal;color:var(--ms-a70);white-space:nowrap}' +
        '#msp-bar button{flex:none;display:flex;align-items:center;justify-content:center;gap:8px;min-width:96px;height:46px;margin:0;padding:0 16px;border:0;border-radius:10px;background:var(--ms-azul);color:#fff;font:700 15px ' + JK + ';cursor:pointer;white-space:nowrap;box-shadow:var(--ms-sb);transition:transform var(--ms-ease),background-color var(--ms-ease)}' +
        '#msp-bar button:disabled{opacity:1;cursor:progress}' +
        'html.msp-bar-on .btn-whatsapp,html.msp-bar-on .js-btn-fixed-bottom{transform:translateY(calc(-1 * var(--msp-wa,0px)))}' +
        'html.msp-bar-pad body{padding-bottom:var(--msp-bh,76px)!important}' +
        'html.msp-sel:not(.msp-bar-on) .btn-whatsapp,html.msp-sel:not(.msp-bar-on) .js-btn-fixed-bottom{opacity:0;pointer-events:none}' +
      '}' +
      '@media(max-width:389px){#msp-bar{gap:10px;padding-left:12px;padding-right:12px}#msp-bar .b-pr strong{font-size:17px}#msp-bar button{min-width:88px;padding:0 12px;font-size:14px}#msp-bar .b-im{width:38px;height:38px}}' +
      '@media(prefers-reduced-motion:reduce){' + S + ' *,#msp-bar,#msp-bar *,#msp-hoja,#msp-hoja *{transition:none!important}' + S + ' .p-sp,#msp-bar .p-sp{animation:none}}';
    st = d.createElement('style'); st.id = 'msp-css'; st.textContent = css; (d.head || H).appendChild(st);

    // ---------- estructura ----------
    root = d.createElement('section');
    root.id = 'msp'; root.setAttribute('aria-label', 'Elegí tu pack');
    var h = '<h3 class="p-h">Elegí tu pack</h3>';
    h += '<div class="p-box" role="radiogroup" aria-label="Pack">';
    PACKS.forEach(function (x) {
      var kit = x.k === 'kit', n = unidades(x.k);
      h += '<div class="p-c' + (kit ? ' k' : '') + '" data-c="' + x.k + '">' + (RIB[x.k] ? '<div class="p-rib">' + RIB[x.k] + '</div>' : '') +
        '<div class="p-hd" role="radio" tabindex="-1" aria-checked="false" data-r="' + x.k + '">' +
        '<i class="p-rd"></i>' +
        (kit ? '' : '<span class="p-im" style="background-image:url(' + x.thumb + ')"></span>') +
        '<div class="p-m"><b>' + x.titulo + '</b>' + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</div>' +
        '<div class="p-pr"></div>' +
        (x.etiqueta || kit ? '<div class="p-fo">' +
          (kit ? '<div class="p-th"><i style="background-image:url(' + CFG.img.loc + ')"></i><b>+</b><i style="background-image:url(' + CFG.img.tarj + ')"></i><b>+</b><i style="background-color:#f9f8f3;background-image:url(' + CFG.img.key + ')"></i></div>' : '') +
          (x.etiqueta ? '<span class="p-ah">' + x.etiqueta + '</span>' : '') + '</div>' : '') +
        '</div><div class="p-pie"></div></div>';
    });
    h += '</div>';
    h += '<button type="button" class="p-add" id="msp-add"></button><div id="msp-err" role="alert"></div><div class="p-z p-u2" id="msp-u"></div>';
    root.innerHTML = h;
    form.parentNode.insertBefore(root, form);

    bar = d.createElement('div');
    bar.id = 'msp-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Pack elegido');
    bar.innerHTML = '<span class="b-im"></span><div class="b-tx"><b></b><div class="b-pr"><strong></strong><em>por transferencia</em></div></div><button type="button">Agregar</button>';
    d.body.appendChild(bar);

    var elAdd = root.querySelector('#msp-add'), elErr = root.querySelector('#msp-err'), elU = root.querySelector('#msp-u');
    var bIm = bar.querySelector('.b-im'), bSm = bar.querySelector('.b-tx b'), bPr = bar.querySelector('.b-pr strong'), bBtn = bar.querySelector('button');

    // ---------- vistas ----------
    function ponerHtml(el, html) {
      if (!el || el._h === html) return;
      var act = d.activeElement, f = act && el.contains(act) ? act.getAttribute('data-f') : null;
      el.innerHTML = html; el._h = html;
      if (f) { var n = el.querySelector('[data-f="' + f + '"]'); if (n && !n.disabled) n.focus(); }
    }
    function botonesOs(act, valor, i) {
      var n = nLoc(est.k), otros = null;
      if (act === 'mos') { otros = est.mix.filter(function (_, j) { return j !== i; }); }
      var c = otros ? cuenta(otros) : null, sel = OSV.indexOf(valor);
      return '<div class="p-seg' + (act === 'mos' ? ' s' : '') + '" data-sel="' + sel + '" role="group" aria-label="' + (act === 'mos' ? 'Localizador ' + (i + 1) : 'Celular') + '">' + CFG.os.map(function (x) {
        var o = x[0], nota = '', ok;
        if (otros) ok = cap(o) >= c[o] + 1; else ok = cap(o) >= n;
        if (!ok) nota = !SO[o].disp || cap(o) === 0 ? 'Sin stock' : 'Quedan ' + cap(o);
        var tx = x[1] + (nota ? '<small>' + nota + '</small>' : '');
        return '<button type="button" data-act="' + act + '" data-v="' + o + '" data-i="' + i + '" data-f="' + act + i + o + '" aria-pressed="' + (valor === o ? 'true' : 'false') + '"' + (ok ? '' : ' disabled') + '>' +
          (act === 'mos' ? '' : '<img src="' + CFG.img.app[o] + '" alt="">') + '<span>' + tx + '</span></button>';
      }).join('') + '</div>';
    }
    function htmlCelular() {
      var n = nLoc(est.k);
      if (!n) return '';
      if (est.mezcla && n === 3) {
        var s = '<p class="p-ql">¿Para qué celular es cada uno?</p>';
        for (var i = 0; i < 3; i++) s += '<div class="p-u"><span>Localizador ' + (i + 1) + '</span>' + botonesOs('mos', est.mix[i], i) + '</div>';
        return s + '<button type="button" class="p-lk l" data-act="unica" data-f="unica">' + IC.chevI + 'Mismo celular para todos</button>';
      }
      return '<p class="p-ql">¿Qué celular usás?</p>' + botonesOs('os', est.os, -1) +
        (n === 3 && hayTotal(3) && OSV.every(function (o) { return cap(o) > 0; }) ? '<button type="button" class="p-lk l" data-act="cada" data-f="cada">¿iPhone y Android en casa? Elegí uno por uno' + IC.chev + '</button>' : '');
    }
    function nomOpcion(c, x) { if (c.os) for (var i = 0; i < CFG.os.length; i++) if (CFG.os[i][0] === x) return CFG.os[i][1]; return x; }
    function htmlControlVar(c, i, nom, vals, v, modo) {
      var f = modo + 'var' + c.k + i, s = '';
      var colores = nom === 'Color' && vals.every(function (x) { return COLORES[x]; });
      if (c.os && vals.length === 2) {
        s = '<div class="p-vr"><span class="p-vl">Celular</span><div class="p-seg s" data-sel="' + vals.indexOf(v.o[i]) + '" role="group" aria-label="Celular">' + vals.map(function (x) {
          return '<button type="button" data-act="varb" data-k="' + c.k + '" data-i="' + i + '" data-v="' + esc(x) + '" data-f="' + f + esc(x) + '" aria-pressed="' + (v.o[i] === x ? 'true' : 'false') + '">' + esc(nomOpcion(c, x)) + '</button>';
        }).join('') + '</div></div>';
      } else if (colores) {
        s = '<div class="p-vr"><span class="p-vl">' + esc(nom) + '</span>' + vals.map(function (x) {
          return '<button type="button" class="p-sw" data-act="varb" data-k="' + c.k + '" data-i="' + i + '" data-v="' + esc(x) + '" data-f="' + f + esc(x) + '" aria-label="' + esc(x) + '" title="' + esc(x) + '" aria-pressed="' + (v.o[i] === x ? 'true' : 'false') + '" style="background:' + COLORES[x] + '"></button>';
        }).join('') + '<span class="p-vn">' + esc(v.o[i] || '') + '</span></div>';
      } else if (vals.length <= 4) {
        s = '<div class="p-vr"><span class="p-vl">' + esc(nom) + '</span>' + vals.map(function (x) {
          return '<button type="button" class="p-tl" data-act="varb" data-k="' + c.k + '" data-i="' + i + '" data-v="' + esc(x) + '" data-f="' + f + esc(x) + '" aria-pressed="' + (v.o[i] === x ? 'true' : 'false') + '">' + esc(nomOpcion(c, x)) + '</button>';
        }).join('') + '</div>';
      } else {
        s = '<label class="p-vr"><span class="p-vl">' + esc(nom) + '</span><select class="p-se" data-act="var" data-k="' + c.k + '" data-i="' + i + '" data-f="' + f + '">' + vals.map(function (x) {
          return '<option value="' + esc(x) + '"' + (v.o[i] === x ? ' selected' : '') + '>' + esc(nomOpcion(c, x)) + '</option>';
        }).join('') + '</select></label>';
      }
      return s;
    }
    function htmlFila(a, modo) {
      var c = a.cfg, v = a.v, on = !!(est.accs[c.k] && est.accs[c.k].on), im = a.A.img ? 'background-image:url(' + esc(a.A.img) + ')' : '';
      var pr = '<strong>' + plata(v.precio) + '</strong>';
      var sel = '';
      if (on) {
        c.props.forEach(function (nom, i) {
          var vals = accValores(c.k, i);
          if (vals.length < 2) return;
          sel += htmlControlVar(c, i, nom, vals, v, modo);
        });
        var q = accQ(c.k), f = modo + 'q' + c.k;
        sel += '<div class="p-vr p-qr"><span class="p-vl">Cantidad</span><span class="p-qt" role="group" aria-label="Cantidad de ' + esc(c.nombre) + '">' +
          '<button type="button" data-act="qm" data-k="' + c.k + '" data-f="' + f + 'm" aria-label="Una menos"' + (q <= 1 ? ' disabled' : '') + '>&minus;</button>' +
          '<output aria-live="polite">' + q + '</output>' +
          '<button type="button" data-act="qp" data-k="' + c.k + '" data-f="' + f + 'p" aria-label="Una más"' + (q >= accMax(c.k) ? ' disabled' : '') + '>+</button></span></div>';
      }
      var ctl = modo === 'hoja'
        ? '<button type="button" class="p-su" data-act="sumar" data-k="' + c.k + '" data-f="hs' + c.k + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + (on ? IC.ok + 'Sumado' : 'Sumar') + '</button>'
        : '<span class="p-tkw"><input type="checkbox" data-act="tilde" data-k="' + c.k + '" data-f="t' + c.k + '"' + (on ? ' checked' : '') + ' aria-label="Sumar ' + esc(c.nombre) + '"><i class="p-tk">' + IC.ok + '</i></span>';
      return '<div class="p-ar' + (on ? ' on' : '') + (modo === 'hoja' ? ' h' : '') + '">' +
        '<span class="p-ai" style="' + im + '"></span><span class="p-an"><b>' + esc(c.nombre) + '</b></span><span class="p-ap">' + pr + '</span>' + ctl +
        (sel ? '<div class="p-vs">' + sel + '</div>' : '') + '</div>';
    }
    // Renglones dentro de la tarjeta elegida: los 3 primeros y "Ver más accesorios ›".
    function htmlFilas() {
      var of = porOrden(accOfrecidos().filter(function (a) { return !a.cfg.soloHoja; })), s = '';
      var cargando = lista().some(function (c) { return !c.soloHoja && (!ACC[c.k] || ACC[c.k].estado === 'cargando'); });
      if (!of.length) {
        if (!cargando) return '';
        for (var q = 0; q < 3; q++) s += '<div class="p-ar p-ld"><span class="p-ai"></span><span class="p-an"><b>&nbsp;</b></span></div>';
        return '<div class="p-fs"><p class="p-h2">Sumale a tu pedido</p>' + s + '</div>';
      }
      var tope = 3;
      of.forEach(function (a, i) { if (i < tope || est.mas) s += htmlFila(a, 'fila'); });
      if (of.length > tope) s += '<button type="button" class="p-lk" data-act="mas" data-f="mas">' + (est.mas ? IC.chevI + 'Ver menos' : 'Ver más accesorios' + IC.chev) + '</button>';
      return '<div class="p-fs"><p class="p-h2">Sumale a tu pedido</p>' + s + '</div>';
    }
    function htmlPrecio(x) {
      if (sinStock(x.k)) return '<strong>Sin stock</strong>';
      return '<small>por transferencia</small><strong>' + plata(x.transf) + '</strong><s>' + plata(x.precio) + ' con tarjeta</s>';
    }

    // ---------- pintar ----------
    function nombreBarra() {
      var k = est.k;
      return k === 'kit' ? 'Kit Navidad' : esLoc ? (k === '1' ? '1 localizador' : '3 localizadores') : (k === '1' ? '1 tarjeta' : '3 tarjetas');
    }
    var ultimo = '', ultimoEl = '';
    function pintar() {
      acomodar();
      var libres = visibles().filter(function (x) { return !sinStock(x.k); });
      if (sinStock(est.k) && libres.length) est.k = libres[0].k;
      var sel = pk(), sinActual = sinStock(est.k);
      [].forEach.call(root.querySelectorAll('.p-c'), function (c) {
        var k = c.getAttribute('data-c'), x = null, on = k === est.k, g = sinStock(k);
        PACKS.forEach(function (p) { if (p.k === k) x = p; });
        c.classList.toggle('on', on); c.classList.toggle('g', g);
        var r = c.querySelector('.p-hd');
        r.setAttribute('aria-checked', on ? 'true' : 'false'); r.setAttribute('aria-disabled', g ? 'true' : 'false'); r.tabIndex = on ? 0 : -1;
        ponerHtml(c.querySelector('.p-pr'), htmlPrecio(x));
        var pie = c.querySelector('.p-pie');
        ponerHtml(pie, on && !g ? htmlCelular() : '');
      });
      root.classList.toggle('k', est.k === 'kit');
      var tot = total();
      elAdd.disabled = est.agregando || sinActual; elAdd.setAttribute('aria-busy', est.agregando ? 'true' : 'false');
      elAdd.classList.toggle('p-off', sinActual);
      elAdd.innerHTML = sinActual ? 'Sin stock' : est.agregando ? IC.spin + 'Agregando' : esc(etiqueta());
      var msg = est.error ? '<p class="p-err">' + (est.error === 'kit' ? 'No pudimos agregar todo el kit, revisá el carrito' : est.error === 'lento' ? 'Está tardando un poco más de lo normal, ya lo estamos agregando…' : est.error === 'tope' ? 'No pudimos agregarlo. Probá de nuevo o escribinos por <a href="https://wa.me/5493816155468" target="_blank" rel="noopener">WhatsApp</a>' : 'No pudimos agregarlo, probá de nuevo') + '</p>' : '';
      ponerHtml(elErr, msg);
      ponerHtml(elU, htmlFilas());
      var nom = nombreBarra() + textoAcc();
      var fb = est.k + nom + tot + est.agregando + sinActual;
      if (fb !== ultimo) {
        ultimo = fb;
        bar.className = (est.k === 'kit' ? 'k ' : '') + (bar.className.indexOf('on') > -1 ? 'on' : '');
        bSm.textContent = nom; bPr.textContent = plata(tot); bIm.style.backgroundImage = 'url(' + sel.thumb + ')';
        bBtn.disabled = est.agregando || sinActual; bBtn.classList.toggle('p-off', sinActual); bBtn.innerHTML = est.agregando ? IC.spin : sinActual ? 'Sin stock' : 'Agregar'; bBtn.setAttribute('aria-label', est.agregando ? 'Agregando' : sinActual ? 'Sin stock' : 'Agregar al carrito');
      }
      barraRaf();
      var e = JSON.stringify(elegidoBase());
      if (e !== ultimoEl) { var primera = !ultimoEl; ultimoEl = e; if (!primera) emitir('cambio', elegido()); }
    }

    // ---------- contrato ----------
    var oyentes = { cambio: [], agregado: [] };
    function emitir(ev, dato) { (oyentes[ev] || []).forEach(function (f) { try { f(dato); } catch (e) {} }); }
    function elegidoBase() {
      var a = accActivos(), u = a.filter(function (x) { return x.cfg.uso; })[0];
      return { producto: esLoc ? 'localizador' : 'tarjeta', pack: est.k, unidades: unidades(est.k), os: cuenta(osLista()),
        uso: u ? u.cfg.uso : null,
        accesorios: a.map(function (x) { return { id: x.cfg.id, variante: x.v.id, cantidad: accQ(x.clave) }; }), cargador: a.some(function (x) { return x.clave === 'cargador'; }),
        total: total(), totalTarjeta: totalTarjeta() };
    }
    function elegido() { var e = elegidoBase(); e.pasos = pasos(); return e; }

    // ---------- acciones ----------
    function elegir(k) {
      if (est.k === k || sinStock(k)) return;
      est.k = k; est.error = false;
      pintar();
    }
    function guardarUso() {
      var u = accActivos().filter(function (x) { return x.cfg.uso; })[0];
      try { if (u) localStorage.setItem('msuso', u.cfg.uso); else localStorage.removeItem('msuso'); } catch (e) {}
    }
    function conmutar(k, on) {
      est.accs[k] = est.accs[k] || { on: false, sel: {} };
      est.accs[k].on = on === undefined ? !est.accs[k].on : on;
      est.accs[k].q = 1;
      guardarUso();
    }
    function fijarVar(k, i2, valor) {
      var st2 = est.accs[k].sel, c2 = accCfg(k);
      st2[i2] = valor;
      c2.props.forEach(function (_, j) {
        if (j !== i2 && st2[j] !== undefined && !accDisponibles(ACC[k]).some(function (v) { return v.o[i2] === valor && v.o[j] === st2[j]; })) delete st2[j];
      });
    }
    root.addEventListener('click', seg(function (e) {
      var t = e.target, b = t.closest && t.closest('[data-act]');
      if (b && root.contains(b)) {
        var a = b.getAttribute('data-act'), v = b.getAttribute('data-v'), i = +b.getAttribute('data-i');
        if (b.disabled) return;
        if (a === 'os') { est.os = v; est.mezcla = false; }
        else if (a === 'mos') { est.mix[i] = v; }
        else if (a === 'cada') { est.mezcla = true; est.mix = repartir(3, est.os); }
        else if (a === 'unica') { est.mezcla = false; est.os = est.mix[0] || est.os; }
        else if (a === 'mas') { est.mas = !est.mas; }
        else if (a === 'varb') { fijarVar(b.getAttribute('data-k'), i, v); }
        else if (a === 'qm' || a === 'qp') { cambiarQ(b.getAttribute('data-k'), a === 'qp' ? 1 : -1); }
        else return;
        est.error = false; pintar(); return;
      }
      var ar = t.closest && t.closest('.p-ar');
      if (ar && !t.closest('select,input,.p-vs')) { var ck = ar.querySelector('[data-act="tilde"]'); if (ck) { conmutar(ck.getAttribute('data-k')); pintar(); } return; }
      var r = t.closest && t.closest('.p-c');
      if (r && !t.closest('.p-pie')) elegir(r.getAttribute('data-c'));
    }));
    root.addEventListener('change', seg(function (e) {
      var t = e.target;
      if (t.getAttribute('data-act') === 'tilde') { conmutar(t.getAttribute('data-k'), t.checked); pintar(); }
      else if (t.getAttribute('data-act') === 'var') { fijarVar(t.getAttribute('data-k'), +t.getAttribute('data-i'), t.value); pintar(); }
    }));
    root.addEventListener('keydown', seg(function (e) {
      var r = e.target.closest && e.target.closest('[role="radio"]');
      if (!r || e.target !== r) return;
      var k = r.getAttribute('data-r');
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(k); return; }
      var dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      var vs = visibles().filter(function (x) { return !sinStock(x.k); }), i = -1;
      vs.forEach(function (x, j) { if (x.k === k) i = j; });
      if (!vs.length) return;
      var nx = vs[(i + dir + vs.length) % vs.length];
      elegir(nx.k);
      root.querySelector('[data-r="' + nx.k + '"]').focus();
    }));

    function pasosLoc() {
      var c = cuenta(osLista());
      return OSV.filter(function (o) { return c[o] > 0; }).map(function (o) {
        return [['add_to_cart', CFG.loc], ['variation[0]', o], ['quantity', String(c[o])]];
      });
    }
    function pasos() {
      var p;
      if (est.k === 'kit') {
        p = pasosLoc().concat([[['add_to_cart', CFG.kit.tarjeta], ['quantity', '1']],
          [['add_to_cart', CFG.keytag.id], ['variation[0]', CFG.keytag.variante], ['quantity', String(CFG.keytag.cant)]]]);
      } else if (esLoc) {
        p = pasosLoc();
      } else if (est.k === '1') {
        p = [[['add_to_cart', CFG.tarj], ['quantity', '1']]];
      } else {
        p = [[['add_to_cart', CFG.pack3Tarj.id],
          ['kit_selections', JSON.stringify([{ kit_component_id: CFG.pack3Tarj.componente, variant_id: CFG.pack3Tarj.variante, quantity: 3 }])],
          ['quantity', '1']]];
      }
      accActivos().forEach(function (a) {
        var s = [['add_to_cart', a.cfg.id]];
        a.v.o.forEach(function (x, i) { if (x) s.push(['variation[' + i + ']', x]); });
        s.push(['quantity', String(accQ(a.clave))]);
        p.push(s);
      });
      return p;
    }
    function post(campos) {
      var f = new FormData();
      campos.forEach(function (c) { f.append(c[0], c[1]); });
      return fetch('/comprar/', { method: 'POST', body: f, credentials: 'same-origin' }).then(function (r) {
        if (!r.ok) throw new Error('http ' + r.status);
      });
    }
    // Carrito real del servidor: /comprar/ trae "LS.cart = {...}" (como autopack-tarjeta.js). null si no se pudo leer.
    function carritoServidor() {
      return fetch('/comprar/', { credentials: 'same-origin', cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (t) {
        var i = t.indexOf('LS.cart = '); if (i < 0) return null;
        var x = t.slice(i + 10), prof = 0, str = false, esc2 = false, fin = -1;
        for (var k = 0; k < x.length; k++) {
          var ch = x[k];
          if (str) { if (esc2) esc2 = false; else if (ch === '\\') esc2 = true; else if (ch === '"') str = false; continue; }
          if (ch === '"') str = true; else if (ch === '{') prof++; else if (ch === '}') { prof--; if (!prof) { fin = k + 1; break; } }
        }
        if (fin < 0) return null;
        var c = JSON.parse(x.slice(0, fin)), cuentaP = {};
        (c.items || []).forEach(function (it) { cuentaP[it.product_id] = (cuentaP[it.product_id] || 0) + (+it.quantity || 0); });
        return cuentaP;
      }).catch(function () { return null; });
    }
    function esperado(ps) {
      var e = {};
      ps.forEach(function (c) {
        var id, q = 1;
        c.forEach(function (f) { if (f[0] === 'add_to_cart') id = f[1]; if (f[0] === 'quantity') q = +f[1]; });
        e[id] = (e[id] || 0) + q;
      });
      return e;
    }
    function completo(antes, despues, ps) {
      if (!antes || !despues) return true;
      var e = esperado(ps), ok = true;
      Object.keys(e).forEach(function (id) {
        var dl = (despues[id] || 0) - (antes[id] || 0);
        // El pack de 3 tarjetas puede figurar como el kit o como 3 tarjetas dentro de él.
        if (id === CFG.pack3Tarj.id && (despues[CFG.tarj] || 0) - (antes[CFG.tarj] || 0) >= 3 * e[id]) return;
        if (dl < e[id]) ok = false;
      });
      return ok;
    }
    function pixel(ps, valor) {
      if (typeof window.fbq !== 'function') return;
      var ids = [];
      ps.forEach(function (c) { c.forEach(function (f) { if (f[0] === 'add_to_cart' && ids.indexOf(f[1]) < 0) ids.push(f[1]); }); });
      try { window.fbq('track', 'AddToCart', { value: valor, currency: 'ARS', content_ids: ids, content_type: 'product' }); } catch (e) {}
    }
    function agregar() {
      if (est.agregando || sinStock(est.k)) return;
      if (est.k === 'kit' && !kitVigente()) {
        var kc = root.querySelector('[data-c="kit"]'); if (kc) kc.remove();
        PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; }); est.k = '3'; pintar(); return;
      }
      var abrio = false;
      try { abrio = ofrecerHoja(); } catch (e) { abrio = false; cerrarHoja(true); }
      if (!abrio) agregarYa();
    }
    function agregarYa() {
      if (est.agregando || sinStock(est.k)) return;
      var ps = pasos(), kit = est.k === 'kit', antes = null, nativo = typeof window.msCarrito === 'function', ev = elegido(), val = totalTarjeta();
      est.agregando = true; est.error = false; pintar();
      // A los 10 s solo se avisa que tarda: el botón sigue frenado porque el pedido puede seguir agregando y un segundo
      // toque sumaría otro kit. Se libera recién a los 30 s, cuando ya no hay pedido vivo que esperar.
      var vivo = true, lento = setTimeout(function () {
        if (!vivo) return;
        est.error = 'lento'; try { pintar(); } catch (e) { caer(e); }
      }, 10000), tope = setTimeout(function () {
        if (!vivo) return;
        vivo = false; est.agregando = false; est.error = 'tope'; try { pintar(); } catch (e) { caer(e); }
      }, 30000);
      carritoServidor().then(function (a) {
        antes = a;
        if (nativo) return window.msCarrito(ps);
        var pr = Promise.resolve();
        ps.forEach(function (c) { pr = pr.then(function () { return post(c); }); });
        return pr;
      }).then(function () { return carritoServidor(); }).then(function (despues) {
        if (!vivo) return;
        clearTimeout(tope); clearTimeout(lento); est.error = false;
        if (!completo(antes, despues, ps)) throw new Error('faltan pasos');
        pixel(ps, val);
        est.agregando = false; pintar(); emitir('agregado', ev);
        if (!nativo) location.href = '/comprar/';
      }).catch(function () {
        if (!vivo) return;
        vivo = false; clearTimeout(tope); clearTimeout(lento); est.agregando = false; est.error = kit ? 'kit' : 'gen';
        try { pintar(); } catch (e) { caer(e); }
        if (kit && window.msAbrirCarrito) try { window.msAbrirCarrito(); } catch (e) { }
      });
    }

    // ---------- hoja "¿Le sumás algo?" (una vez por sesión, solo si no sumó ningún accesorio) ----------
    var hoja = null, hojaPrev = null;
    function hojaVista() {
      return porOrden(accOfrecidos().filter(function (a) { return a.cfg.hoja; })).slice(0, 3);
    }
    function pintarHoja() {
      if (!hoja) return;
      ponerHtml(hoja.querySelector('.p-hl'), hojaVista().map(function (a) { return htmlFila(a, 'hoja'); }).join(''));
    }
    function cerrarHoja(sinAgregar) {
      if (!hoja) return;
      var h = hoja; hoja = null;
      H.classList.remove('msp-hoja');
      h.classList.remove('on');
      setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 220);
      d.removeEventListener('keydown', teclaHoja, true);
      try { if (hojaPrev && hojaPrev.focus) hojaPrev.focus(); } catch (e) {}
    }
    function teclaHoja(e) { if (e.key === 'Escape') { e.preventDefault(); salirHoja(); } }
    function salirHoja() { // "No, gracias": agrega solo el pack
      try { Object.keys(est.accs).forEach(function (k) { est.accs[k].on = false; }); guardarUso(); } catch (e) {}
      cerrarHoja(); agregarYa();
    }
    function sumarHoja() { cerrarHoja(); agregarYa(); }
    function resumenHoja() {
      var k = est.k, x = k === 'kit' ? 'Kit' : esLoc ? (k === '1' ? '1 localizador' : '3 localizadores') : (k === '1' ? '1 tarjeta' : '3 tarjetas'), o = osTexto();
      return x + (o ? ' · ' + o : '');
    }
    function ofrecerHoja() {
      var ya = false;
      try { ya = !!sessionStorage.getItem('msp-hoja'); } catch (e) {}
      if (ya || hoja || accActivos().length) return false;
      var vs = hojaVista();
      if (!vs.length) return false;
      try { sessionStorage.setItem('msp-hoja', '1'); } catch (e) {}
      hojaPrev = d.activeElement;
      hoja = d.createElement('div');
      hoja.id = 'msp-hoja'; hoja.setAttribute('role', 'dialog'); hoja.setAttribute('aria-modal', 'true'); hoja.setAttribute('aria-label', '¿Le sumás algo?');
      hoja.innerHTML = '<div class="p-bg" data-hoja="no"></div><div class="p-sh"><button type="button" class="p-x2" data-hoja="no" aria-label="Cerrar">' + IC.cruz + '</button><span class="p-gr"></span>' +
        '<p class="p-hs">' + esc(resumenHoja()) + '</p><p class="p-ht">¿Le sumás algo?</p><div class="p-hl"></div>' +
        '<button type="button" class="p-add" data-hoja="si">Agregar al carrito</button><button type="button" class="p-lk p-no" data-hoja="no">No, gracias</button></div>';
      hoja.addEventListener('click', function (e) {
        var t = e.target, b = t.closest && t.closest('[data-hoja],[data-act]');
        if (!b) return;
        try {
          var h2 = b.getAttribute('data-hoja');
          if (h2 === 'si') { sumarHoja(); return; }
          if (h2 === 'no') { salirHoja(); return; }
          if (b.getAttribute('data-act') === 'sumar') { conmutar(b.getAttribute('data-k')); pintar(); pintarHoja(); }
          else if (b.getAttribute('data-act') === 'varb') { fijarVar(b.getAttribute('data-k'), +b.getAttribute('data-i'), b.getAttribute('data-v')); pintar(); pintarHoja(); }
          else if (b.getAttribute('data-act') === 'qm' || b.getAttribute('data-act') === 'qp') { cambiarQ(b.getAttribute('data-k'), b.getAttribute('data-act') === 'qp' ? 1 : -1); pintar(); pintarHoja(); }
        } catch (err) { if (hoja) sumarHoja(); }
      });
      hoja.addEventListener('change', function (e) {
        var t = e.target;
        try { if (t.getAttribute('data-act') === 'var') { fijarVar(t.getAttribute('data-k'), +t.getAttribute('data-i'), t.value); pintar(); pintarHoja(); } } catch (err) {}
      });
      d.body.appendChild(hoja);
      pintarHoja();
      H.classList.add('msp-hoja');
      d.addEventListener('keydown', teclaHoja, true);
      setTimeout(function () { if (hoja) { hoja.classList.add('on'); var pb = hoja.querySelector('[data-hoja="si"]'); if (pb) pb.focus(); } }, 10);
      return true;
    }
    elAdd.addEventListener('click', seg(agregar));
    bBtn.addEventListener('click', seg(agregar));

    // ---------- barra fija ----------
    function cookies() {
      var c = d.querySelector('.js-notification-cookie-banner');
      if (!c || c.offsetParent === null && getComputedStyle(c).position !== 'fixed') return 0;
      var cs = getComputedStyle(c);
      return cs.display === 'none' || cs.visibility === 'hidden' ? 0 : c.offsetHeight;
    }
    // En celular la barra está desde que carga; solo se esconde mientras el botón principal se ve entero (nunca falta un botón).
    var btnVisible = false;
    function barra() {
      if (!bar.parentNode) return;
      var movil = window.matchMedia('(max-width:767px)').matches;
      var mostrar = movil && !btnVisible, ck = movil ? cookies() : 0;
      bar.classList.toggle('on', mostrar);
      H.classList.toggle('msp-bar-on', mostrar);
      H.classList.toggle('msp-bar-pad', movil);
      if (movil) {
        var bh = bar.offsetHeight + ck;
        bar.style.bottom = ck + 'px';
        H.style.setProperty('--msp-bh', bh + 'px');
        // El WhatsApp flotante sube solo lo que falta para quedar por encima de la barra.
        var wa = d.querySelector('.btn-whatsapp');
        if (wa) {
          var dy = parseFloat(H.style.getPropertyValue('--msp-wa')) || 0, nat = wa.getBoundingClientRect().bottom + (H.classList.contains('msp-bar-on') ? dy : 0);
          H.style.setProperty('--msp-wa', mostrar ? Math.max(0, Math.round(nat - (window.innerHeight - bh - 8))) + 'px' : '0px');
        }
      }
    }
    var rafB = 0;
    function barraRaf() { if (!rafB) rafB = requestAnimationFrame(function () { rafB = 0; try { barra(); } catch (e) {} }); }
    window.addEventListener('scroll', barraRaf, { passive: true });
    [400, 1200, 2500].forEach(function (t) { setTimeout(function () { try { barra(); } catch (e) {} }, t); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var r = es[es.length - 1];
        btnVisible = r.isIntersecting && r.intersectionRatio >= 0.98;
        barra();
      }, { threshold: [0, 0.98, 1] }).observe(elAdd);
      new IntersectionObserver(function (es) { if (root.parentNode) H.classList.toggle('msp-sel', es[es.length - 1].isIntersecting); }).observe(root);
    }
    window.addEventListener('resize', barra);
    d.addEventListener('click', function () { setTimeout(barra, 80); }, true);

    // ---------- stock del Localizador ----------
    if (esLoc) {
      if (!cargarStockLoc(propias)) throw new Error('el Localizador no tiene variantes ' + OSV.join('/'));
    } else {
      var cl = leerCache('msp-loc');
      if (cl) cargarStockLoc(cl);
      else fetch(CFG.locUrl, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); }).then(function (t) {
        var vs = norm(parseVars(new DOMParser().parseFromString(t, 'text/html')));
        if (!vs.length || !cargarStockLoc(vs)) return;
        guardarCache('msp-loc', vs);
        seg(pintar)();
      }).catch(function () {});
    }

    pintar(); barra();
    lista().forEach(function (c) { cargarAcc(c.k); });
    pintar();
    window.msPacks = { el: root, elegido: elegido, on: function (ev, fn) { if (oyentes[ev] && typeof fn === 'function') oyentes[ev].push(fn); }, montadoMs: Math.round(t0) };
    H.classList.add('msp-on');
  }

  // Cualquier excepción posterior (clic, fetch, repintado) devuelve el formulario nativo.
  function seg(f) { return function () { try { return f.apply(this, arguments); } catch (e) { caer(e); } }; }

  function arrancar() {
    try { montar(); } catch (e) { caer(e); }
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', arrancar);
  else arrancar();
}();

} catch (e) { if (window.console) console.error('ms.js: ficha-packs.js', e); }

/* ---- ficha-bloques.js ---- */
try {
/* My Search · Bloques de contenido de las fichas (reemplazan a los de Wigy).
   Beneficios y envío gratis (Localizador y Tarjeta), preguntas frecuentes, garantía, cinta de promos, comparador,
   pasos, estadísticas y aviso del Cargador. Los textos están en CFG, por producto (id), con "global" por defecto.
   Corre solo con window.msNuevo. No depende de Wigy: se dibuja apenas está el DOM y, si Wigy todavía está,
   esconde sus bloques equivalentes. Anclas del tema: precio, acordeón "Medios de pago", descripción y migas. */
!function () {
  if (!window.msNuevo || window.__msBl || !/^\/productos\//.test(location.pathname)) return;
  window.__msBl = 1;
  var d = document, H = d.documentElement;
  var CFG = {
 "envio": 95000,
 "cargador": "$19.900",
 "img": "https://media.mysearchoficial.com/pasos/",
 "ben": {
  "loc": [
   [
    "p",
    "Encontrá tus cosas",
    "desde tu celular, en el mapa."
   ],
   [
    "k",
    "Sin abono mensual:",
    "lo pagás una sola vez."
   ],
   [
    "c",
    "iPhone o Android:",
    "elegís la versión de tu celular."
   ],
   [
    "b",
    "Pila de 10 a 12 meses:",
    "no hay que cargarlo."
   ]
  ],
  "tar": [
   [
    "t",
    "Encontrá tu billetera",
    "desde el celular, en el mapa."
   ],
   [
    "k",
    "Sin abono mensual:",
    "la pagás una sola vez."
   ],
   [
    "c",
    "Dual:",
    "la misma tarjeta sirve para iPhone y Android."
   ],
   [
    "z",
    "Recargable:",
    "de 3 a 6 meses por carga, sin pilas."
   ]
  ]
 },
 "faq": {
  "loc": [
   {
    "q": "¿Lo veo en tiempo real y en cualquier lugar?",
    "i": "info",
    "a": "<p>No es un GPS con chip que lo sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible. En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>📍 Siempre ves el último lugar donde lo detectaron y hace cuánto.</p>"
   },
   {
    "q": "¿Pago algo por mes?",
    "i": "check",
    "a": "<p>No. Lo pagás una sola vez. Funciona con la red de Apple (app Encontrar) o de Google (app Localizador), así que no necesita chip ni abono.</p>"
   },
   {
    "q": "¿Cómo funciona? ¿Usa Bluetooth?",
    "i": "info",
    "a": "<p>Sí. El localizador emite una señal Bluetooth de muy bajo consumo; por eso la pila dura de 10 a 12 meses.</p><p>Cerca tuyo, tu celular lo detecta y lo hacés sonar. Lejos, cualquier celular compatible que pase cerca capta esa señal y le informa la ubicación a Apple o a Google, de forma anónima y cifrada. Vos la ves en tu mapa. Nadie más sabe que pasó por ahí.</p>"
   },
   {
    "q": "¿Con cuántas personas lo puedo compartir?",
    "i": "heart",
    "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una lo ve desde su celular, siempre que use el mismo sistema que vos (iPhone con iPhone, Android con Android).</p><p>Ideal para las llaves del auto de la casa o la mascota de todos.</p>"
   },
   {
    "q": "En casa hay iPhone y Android, ¿cuál compro?",
    "i": "phone",
    "a": "<p>Cada localizador se vincula con un tipo de celular: iPhone (app Encontrar) o Android (app Localizador).</p><p>Si en casa hay de los dos, al comprar elegís uno por uno: por ejemplo, 2 para iPhone y 1 para Android en el pack de 3. El descuento aplica igual.</p>"
   },
   {
    "q": "¿Es difícil de configurar?",
    "i": "check",
    "a": "<p>Son 3 pasos: abrís la app, presionás dos veces el botón del localizador y lo acercás al celular. La caja trae el instructivo y, si te trabás, te ayudamos por WhatsApp todos los días de 8 a 20 h.</p>"
   },
   {
    "q": "¿Sirve si me roban el auto, la moto o la mochila?",
    "i": "lock",
    "a": "<p>Te ayuda a saber dónde quedó, sobre todo si lo escondés con la funda imantada. Pero no reemplaza a un GPS con chip: la ubicación depende de que pasen celulares cerca.</p><p>Si te roban algo, no vayas a buscarlo solo: pasale la ubicación a la policía.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "package",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal. A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5).</p>"
   }
  ],
  "tar": [
   {
    "q": "¿Con qué la cargo?",
    "i": "info",
    "a": "<p>Con cualquier cargador inalámbrico, como el del celular: la apoyás encima y carga sola, sin cables.</p><p>🔌 Si no tenés, el cargador MySearch lo sumás por %CARGADOR%.</p>"
   },
   {
    "q": "¿Cuánto dura la batería?",
    "i": "check",
    "a": "<p>Entre 3 y 6 meses por carga, según cuánto la uses.</p><p>🔋 No lleva pilas: cuando se descarga, la volvés a apoyar en el cargador.</p>"
   },
   {
    "q": "En casa hay iPhone y Android, ¿sirve para los dos?",
    "i": "phone",
    "a": "<p>Sí, es la misma tarjeta para los dos sistemas, pero funciona con uno por vez: la vinculás al celular de quien la va a usar.</p><p>🍎 Con iPhone la ves en la app Encontrar.<br>🤖 Con Android, en la app Localizador.</p>"
   },
   {
    "q": "¿Con cuántas personas la comparto?",
    "i": "heart",
    "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una la ve desde su celular.</p><p>👨‍👩‍👧 Eso sí: todos tienen que usar el mismo sistema con el que vinculaste la tarjeta.</p>"
   },
   {
    "q": "¿La veo en tiempo real y en cualquier lugar?",
    "i": "info",
    "a": "<p>No es un GPS con chip que la sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible.</p><p>En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>📍 Siempre ves el último lugar donde la detectaron, y si está cerca la hacés sonar.</p>"
   },
   {
    "q": "¿Entra en mi billetera?",
    "i": "package",
    "a": "<p>Sí: mide 82,6 × 51 mm, como una tarjeta de crédito, y tiene 1,8 mm de espesor.</p><p>💳 También va en el porta documentos, la valija o la mochila.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "fun": [
   {
    "q": "¿La funda imantada trae el localizador?",
    "i": "package",
    "a": "No. La funda se vende sola y el localizador se compra aparte.<div>🧲 Está hecha para el Localizador MySearch redondo: entra justo.</div>"
   },
   {
    "q": "¿Dónde se pega la funda imantada?",
    "i": "info",
    "a": "En cualquier parte de metal del auto, la moto o la camioneta: portón del baúl, debajo del capó o el chasis.<div>📌 En plástico u otras superficies, pegás una de las 2 chapitas adhesivas que trae y el imán se agarra ahí.</div><div>🚲 En bici, solo si el cuadro es de acero. En capó o techo, apoyala sin arrastrarla para no rayar la pintura.</div>"
   },
   {
    "q": "¿El metal del auto tapa la señal del localizador?",
    "i": "check",
    "a": "Algunos rincones muy encerrados en metal pueden taparla.<div>✅ Antes de dejarlo fijo, hacelo sonar desde la app y fijate que aparezca en el mapa. Si suena y lo ves, ese lugar sirve.</div>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "car": [
   {
    "q": "¿El cargador funciona con mi celular?",
    "i": "phone",
    "a": "Sí, si tu celular tiene carga inalámbrica (Qi): iPhone 8 en adelante, Samsung Galaxy S, Note y Z, Google Pixel y muchos más.<div>⚠️ Ojo: muchos Moto G y Samsung Galaxy A no la traen. Si no estás seguro, escribinos y te decimos.</div>"
   },
   {
    "q": "¿Puedo cargar la tarjeta y el celular a la vez?",
    "i": "info",
    "a": "No, el cargador carga un dispositivo por vez. Primero uno y después el otro."
   },
   {
    "q": "¿El cargador carga con la funda puesta?",
    "i": "check",
    "a": "Sí, si la funda es fina y no tiene partes de metal.<div>Si tiene anillo, placa de metal o tarjetero, sacala para cargar.</div>"
   },
   {
    "q": "¿Con qué enchufo el cargador?",
    "i": "info",
    "a": "Trae conector USB-C y USB-A: lo enchufás en un cabezal de pared o en la notebook.<div>⚡ Para cargar a 15 W usá un cabezal de carga rápida. Con la notebook también carga, más lento.</div>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "gen": [
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "kt": [
   {
    "q": "¿Trae el localizador?",
    "i": "info",
    "a": "<p>No, el localizador se compra aparte. El Key Tag es el estuche que lo protege y te deja llevarlo en tus llaves, la mochila o la valija.</p>"
   },
   {
    "q": "¿Dónde lo puedo usar?",
    "i": "info",
    "a": "<p>En tus llaves, la mochila, la cartera o la valija.</p><p>Si la valija no aparece en la cinta del aeropuerto, ves en el mapa el último lugar donde la detectaron.</p>"
   },
   {
    "q": "¿Cómo encuentro mis llaves?",
    "i": "info",
    "a": "<p>Si están cerca, las hacés sonar desde la app Encontrar (iPhone) o Localizador (Android).</p><p>Si quedaron lejos, ves en el mapa dónde están y hace cuánto se actualizó la ubicación.</p>"
   },
   {
    "q": "¿Con cuántas personas lo comparto?",
    "i": "info",
    "a": "<p>Hasta 6 personas pueden ver dónde está, cada una desde su celular, si usan el mismo sistema que vos. Ideal para las llaves del auto que usa toda la familia.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "cp": [
   {
    "q": "¿Trae el localizador?",
    "i": "info",
    "a": "<p>No: el localizador no viene incluido y se compra aparte, en versión iPhone o Android. El collar trae el soporte donde va.</p>"
   },
   {
    "q": "¿Qué talle elijo?",
    "i": "info",
    "a": "<p>Hay tres talles: S (30 a 37 cm), M (38 a 45 cm) y L (43 a 50 cm).</p><p>Medí la parte más ancha del cuello y sumale 1 a 2 cm.</p>"
   },
   {
    "q": "¿Se sale el localizador si corre o se revuelca?",
    "i": "info",
    "a": "<p>No: va en un soporte que se cierra con tornillo. Resiste la lluvia y las salpicaduras del día a día.</p>"
   },
   {
    "q": "¿Cómo lo encuentro si se escapa?",
    "i": "info",
    "a": "<p>Abrís la app Encontrar (iPhone) o Localizador (Android) y ves dónde está y hace cuánto se actualizó la ubicación. En el campo o en lugares con poca gente puede tardar más.</p><p>Hasta 6 personas pueden verlo, cada una desde su celular.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ],
  "cg": [
   {
    "q": "¿Trae el localizador?",
    "i": "info",
    "a": "<p>No: el localizador no viene incluido y se compra aparte, en versión iPhone o Android. El collar trae el soporte donde va.</p>"
   },
   {
    "q": "¿Le va a quedar a mi gato?",
    "i": "info",
    "a": "<p>Es un talle único ajustable: 32,5 cm de largo y 1 cm de ancho, de nylon. Casi no lo siente.</p><p>Si dudás, escribinos por WhatsApp.</p>"
   },
   {
    "q": "¿Qué trae el collar?",
    "i": "info",
    "a": "<p>Hebilla de seguridad, cascabel para escucharlo cuando anda cerca y franja reflectante para que lo vean de noche. Viene en negro o rosa.</p>"
   },
   {
    "q": "¿Cómo lo encuentro si no vuelve?",
    "i": "info",
    "a": "<p>Abrís la app Encontrar (iPhone) o Localizador (Android) y ves dónde está y hace cuánto se actualizó la ubicación. Si se mete en un techo, un baldío o un lugar donde no pasa gente, puede tardar más.</p><p>Hasta 6 personas pueden verlo, cada una desde su celular.</p>"
   },
   {
    "q": "¿Cuánto tarda en llegar?",
    "i": "return",
    "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Según tu zona, llega entre 2 y 4 días hábiles después de acreditado el pago.</p><p>🚚 Envío gratis desde $95.000.</p>"
   },
   {
    "q": "¿Tiene garantía?",
    "i": "info",
    "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
   }
  ]
 },
 "corta": {
  "tel": "5493816155468",
  "horario": "de 8 a 20 h",
  "despacho": "Sale el mismo día si comprás antes de las 13 h (lun. a vie.)",
  "garantiaSub": "Si tiene una falla de fábrica, escribinos y lo resolvemos",
  "falla": "Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.",
  "waProducto": {
   "loc": "Hola! Necesito ayuda para vincular mi localizador MySearch",
   "tar": "Hola! Necesito ayuda para vincular mi tarjeta localizadora MySearch"
  },
  "linea": {
   "loc": "Para llaves, auto, mochila o mascota. Sin abono, pila de 10 a 12 meses.",
   "tar": "Para la billetera o la valija. Finita como una tarjeta, sin abono, se carga sin cables."
  },
  "cuotas": {
   "n": 3,
   "desde": 145000
  },
  "transf": 10,
  "medios": "Pagás con Mercado Pago, tarjetas de crédito y débito, o transferencia.",
  "envios": [
   "Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal.",
   "A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5)."
  ],
  "gps": {
   "loc": [
    "No es un GPS con chip. Tu localizador emite una señal Bluetooth de muy bajo consumo. Cuando pasa cerca de un celular compatible (iPhone o Android, según tu versión), ese celular informa la ubicación de forma anónima y cifrada, y vos la ves en tu mapa. Por eso no lleva chip ni abono y la pila dura de 10 a 12 meses."
   ],
   "tar": [
    "No es un GPS con chip. La tarjeta usa la red de celulares que hay alrededor: cuando tu billetera pasa cerca de un iPhone (o de un Android, según cómo la vinculaste), ese celular informa la ubicación de forma anónima y vos la ves en tu mapa. En la ciudad se actualiza seguido; en el campo o en lugares con poca gente puede tardar más.",
    "Modo perdido: activalo desde la app y, si alguien la encuentra, ve desde su celular los datos de contacto que vos elijas y te la puede devolver."
   ]
  },
  "cmp": {
   "loc": {
    "marca": "MySearch",
    "otros": "GPS con chip",
    "items": [
     [
      "Sin abono mensual",
      true,
      false
     ],
     [
      "Pila de 10 a 12 meses, sin cargarlo",
      true,
      false
     ],
     [
      "Usás la app de tu celular (Encontrar o Localizador)",
      true,
      false
     ],
     [
      "Del tamaño de una tapita: entra en cualquier lado",
      true,
      false
     ],
     [
      "Ubicación en tiempo real, minuto a minuto",
      false,
      true
     ]
    ]
   },
   "tar": {
    "marca": "MySearch",
    "otros": "GPS con chip",
    "items": [
     [
      "Sin abono mensual",
      true,
      false
     ],
     [
      "Fina como una tarjeta: entra en la billetera",
      true,
      false
     ],
     [
      "Usás la app de tu celular (Encontrar o Localizador)",
      true,
      false
     ],
     [
      "Ubicación en tiempo real, minuto a minuto",
      false,
      true
     ]
    ]
   }
  },
  "tl": [
   [
    "Forma",
    "Fina como una tarjeta de crédito: 82,6 × 51 mm y 1,8 mm de espesor.",
    "Del tamaño de una tapita: 32 mm."
   ],
   [
    "Dónde va",
    "Billetera, porta documentos, valija, mochila o la carpeta de los papeles del auto.",
    "Llaves, auto, mochila o mascota."
   ],
   [
    "Energía",
    "Recargable sin cables: de 3 a 6 meses por carga.",
    "Pila reemplazable: de 10 a 12 meses."
   ],
   [
    "Celular",
    "Dual: la misma tarjeta sirve para iPhone y Android.",
    "Versión iPhone o Android: se vincula con un tipo de celular."
   ]
  ],
  "tec": {
   "loc": [
    [
     "Tamaño",
     "32 mm · 7,9 mm de espesor"
    ],
    [
     "Batería",
     "10 a 12 meses · pila reemplazable"
    ],
    [
     "Agua",
     "Resistente al agua"
    ],
    [
     "Sonido",
     "90 a 105 dB para encontrarlo cerca"
    ],
    [
     "Compatible con",
     "iPhone (app Encontrar) o Android (app Localizador), según la versión"
    ],
    [
     "Personas",
     "Hasta 6: vos y 5 más"
    ]
   ],
   "tar": [
    [
     "Tamaño",
     "82,6 × 51 mm · 1,8 mm de espesor"
    ],
    [
     "Batería",
     "3 a 6 meses · recargable, sin pilas"
    ],
    [
     "Agua",
     "Resistente al agua"
    ],
    [
     "Peso",
     "9,5 g"
    ],
    [
     "Compatible con",
     "iPhone y Android (la misma tarjeta sirve para los dos)"
    ],
    [
     "Personas",
     "Hasta 6: vos y 5 más"
    ]
   ]
  },
  "nota": "4,8",
  "cant": "467",
  "res": {
   "loc": [
    [
     "Probé el localizador que portaba mi perro que estaba acá desde muy lejos, Madrid, Roma y funcionaba muy bien.",
     "WhatsApp",
     "nov 2026",
     "Aníbal D."
    ],
    [
     "Lo tengo en mi camioneta y súper funciona",
     "Instagram",
     "oct 2026"
    ],
    [
     "Lo estoy probando espectacular, anda muy bien",
     "WhatsApp",
     "oct 2026"
    ]
   ],
   "tar": [
    [
     "Lo estoy probando espectacular, anda muy bien",
     "WhatsApp",
     "oct 2026"
    ],
    [
     "Me llegaron los dispositivos. Están muy buenos, muchas gracias!",
     "WhatsApp",
     "sep 2026"
    ],
    [
     "Ya funciona todo perfecto",
     "WhatsApp",
     "sep 2026"
    ]
   ]
  },
  "pasosTitulo": {
   "loc": "Se vincula en 3 pasos",
   "tar": "Cómo se usa, en 3 pasos"
  },
  "faq": {
   "loc": [
    {
     "q": "¿Funciona con iPhone y Android?",
     "i": "info",
     "a": "<p>Sí. El localizador viene en dos versiones: iPhone (app Encontrar) y Android (app Localizador). Elegís la de tu celular al comprar.</p><p>Si en casa hay de los dos, elegís uno por uno: por ejemplo, 2 para iPhone y 1 para Android en el pack de 3. El descuento aplica igual.</p>"
    },
    {
     "q": "¿Tiene abono o costo mensual?",
     "i": "info",
     "a": "<p>No. Lo pagás una sola vez. Funciona con la red de Apple (app Encontrar) o de Google (app Localizador), así que no necesita chip ni abono.</p>"
    },
    {
     "q": "¿Lo veo en tiempo real y en cualquier lugar?",
     "i": "info",
     "a": "<p>No es un GPS con chip que lo sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible. En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>Siempre ves el último lugar donde lo detectaron y hace cuánto.</p>"
    },
    {
     "q": "¿Cuánto dura la batería?",
     "i": "info",
     "a": "<p>De 10 a 12 meses. Después le cambiás la pila.</p>"
    },
    {
     "q": "¿Se puede mojar?",
     "i": "info",
     "a": "<p>Sí, es resistente al agua.</p>"
    },
    {
     "q": "¿Lo puedo compartir con mi familia?",
     "i": "info",
     "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una lo ve desde su celular, siempre que use el mismo sistema que vos (iPhone con iPhone, Android con Android).</p><p>Ideal para las llaves del auto de la casa o la mascota de todos.</p>"
    },
    {
     "q": "¿Cuándo me llega y cuánto cuesta el envío?",
     "i": "info",
     "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal.</p><p>A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5).</p><p>Envío gratis desde %ENVIO%.</p>"
    },
    {
     "q": "¿Tiene garantía?",
     "i": "info",
     "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
    },
    {
     "q": "¿Cómo pago?",
     "i": "info",
     "a": "<p>Con Mercado Pago, tarjeta de crédito o débito, o transferencia con 10% de descuento.</p><p>3 cuotas sin interés en compras desde $145.000.</p>"
    },
    {
     "q": "¿Sirve si me roban el auto, la moto o la mochila?",
     "i": "info",
     "a": "<p>Te ayuda a saber dónde quedó, sobre todo si lo escondés con la funda imantada. Pero no reemplaza a un GPS con chip: la ubicación depende de que pasen celulares cerca.</p><p>Si te roban algo, no vayas a buscarlo solo: pasale la ubicación a la policía.</p>"
    },
    {
     "q": "¿Localizador o GPS?",
     "i": "info",
     "a": "<p>Depende de qué necesitás.</p>",
     "x": "cmp"
    },
    {
     "q": "Ficha técnica",
     "i": "info",
     "a": "",
     "x": "tec"
    }
   ],
   "tar": [
    {
     "q": "¿Funciona con iPhone y Android?",
     "i": "info",
     "a": "<p>Sí, es la misma tarjeta para los dos sistemas, pero funciona con uno por vez: la vinculás al celular de quien la va a usar.</p><p>Con iPhone la ves en la app Encontrar.<br>Con Android, en la app Localizador.</p>"
    },
    {
     "q": "¿Tiene abono o costo mensual?",
     "i": "info",
     "a": "<p>No. Lo pagás una vez y listo. Funciona con las apps gratis que ya vienen en tu celular.</p>"
    },
    {
     "q": "¿La veo en tiempo real y en cualquier lugar?",
     "i": "info",
     "a": "<p>No es un GPS con chip que la sigue minuto a minuto. Su ubicación se actualiza cada vez que pasa cerca un celular compatible.</p><p>En la ciudad eso pasa todo el tiempo; en el campo o en una ruta vacía, menos.</p><p>Siempre ves el último lugar donde la detectaron, y si está cerca la hacés sonar.</p>"
    },
    {
     "q": "¿Cuánto dura la batería y con qué la cargo?",
     "i": "info",
     "a": "<p>De 3 a 6 meses por carga, sin pilas.</p><p>Con cualquier cargador inalámbrico, como el del celular: la apoyás encima y carga sola, sin cables.</p><p>Si no tenés, el cargador MySearch lo sumás por %CARGADOR%.</p>"
    },
    {
     "q": "¿Se puede mojar?",
     "i": "info",
     "a": "<p>Sí, es resistente al agua.</p>"
    },
    {
     "q": "¿La puedo compartir con mi familia?",
     "i": "info",
     "a": "<p>Hasta 6 personas en total: vos y 5 más. Cada una la ve desde su celular.</p><p>Eso sí: todos tienen que usar el mismo sistema con el que vinculaste la tarjeta.</p>"
    },
    {
     "q": "¿Cuándo me llega y cuánto cuesta el envío?",
     "i": "info",
     "a": "<p>Despachamos de lunes a viernes: si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente, por Andreani a tu casa o a sucursal.</p><p>A CABA y GBA llega en 2 días hábiles; al resto del país, en 2 o 3 (Patagonia, de 3 a 5).</p><p>Envío gratis desde %ENVIO%.</p>"
    },
    {
     "q": "¿Tiene garantía?",
     "i": "info",
     "a": "<p>Sí, 30 días. Si tiene una falla de fábrica, escribinos por WhatsApp y lo resolvemos.</p>"
    },
    {
     "q": "¿Cómo pago?",
     "i": "info",
     "a": "<p>Con Mercado Pago, tarjeta de crédito o débito, o transferencia con 10% de descuento.</p><p>3 cuotas sin interés en compras desde $145.000.</p>"
    },
    {
     "q": "¿Entra en mi billetera?",
     "i": "info",
     "a": "<p>Sí: mide 82,6 × 51 mm, como una tarjeta de crédito, y tiene 1,8 mm de espesor.</p><p>También va en el porta documentos, la valija o la mochila.</p>"
    },
    {
     "q": "¿Qué es el modo perdido?",
     "i": "info",
     "a": "<p>Activalo desde la app: si alguien la encuentra, ve desde su celular los datos de contacto que vos elijas y te la puede devolver.</p>"
    },
    {
     "q": "¿Tarjeta o localizador?",
     "i": "info",
     "a": "",
     "x": "tl"
    },
    {
     "q": "¿Localizador o GPS?",
     "i": "info",
     "a": "",
     "x": "cmp"
    },
    {
     "q": "Ficha técnica",
     "i": "info",
     "a": "",
     "x": "tec"
    }
   ]
  },
  "duenos": "Armamos cada pedido en Tucumán. Si te trabás al vincularlo, lo hacemos juntos por WhatsApp.",
  "foto": "https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-matias-franco.jpg",
  "como": {
   "loc": {
    "img43": "https://media.mysearchoficial.com/explica/como-funciona-loc-43.webp?v=2",
    "img11": "https://media.mysearchoficial.com/explica/como-funciona-loc-11.webp?v=2",
    "alt": "El localizador emite una señal Bluetooth, cualquier celular que pasa cerca avisa dónde está, de forma anónima, y vos lo ves en tu mapa",
    "t": "¿Cómo sabe dónde está?",
    "x": [
     "Lo encuentran los celulares que pasan cerca, de forma anónima. Cerca tuyo, lo hacés sonar desde la app."
    ]
   },
   "tar": {
    "img43": "https://media.mysearchoficial.com/explica/como-funciona-tarj-43.webp?v=2",
    "img11": "https://media.mysearchoficial.com/explica/como-funciona-tarj-11.webp?v=2",
    "alt": "La tarjeta emite una señal Bluetooth, cualquier celular que pasa cerca avisa dónde está, de forma anónima, y vos la ves en tu mapa",
    "t": "¿Cómo sabe dónde está?",
    "x": [
     "La encuentran los celulares que pasan cerca, de forma anónima. Cerca tuyo, la hacés sonar desde la app."
    ]
   }
  }
 },
 "comp": {
  "loc": {
   "t": "¿Localizador o GPS?",
   "s": "Depende de qué necesitás.",
   "marca": "MySearch",
   "otros": "GPS con chip",
   "items": [
    [
     "Sin abono mensual",
     true,
     false
    ],
    [
     "Pila de 10 a 12 meses, sin cargarlo",
     true,
     false
    ],
    [
     "Usás la app de tu celular (Encontrar o Localizador)",
     true,
     false
    ],
    [
     "Del tamaño de una tapita: entra en cualquier lado",
     true,
     false
    ],
    [
     "Ubicación en tiempo real, minuto a minuto",
     false,
     true
    ]
   ]
  }
 },
 "pasos": {
  "loc": {
   "t": "Se conecta en 3 pasos",
   "s": "Sin cables ni chip. Así se ve en tu celular.",
   "p": [
    {
     "e": "Paso 1",
     "t": "Abrí la app",
     "x": "Encontrar en iPhone o Localizador en Android.",
     "img": "https://media.mysearchoficial.com/explica/paso-loc-1.webp?v=2"
    },
    {
     "e": "Paso 2",
     "t": "Encendelo y acercalo",
     "x": "Presioná dos veces el botón. Aparece en la pantalla: tocá \"Agregar\".",
     "img": "https://media.mysearchoficial.com/explica/paso-loc-2.webp?v=2"
    },
    {
     "e": "Paso 3",
     "t": "Ponele un nombre y listo",
     "x": "Ya lo ves en el mapa. Si te trabás, te ayudamos por WhatsApp.",
     "img": "https://media.mysearchoficial.com/explica/paso-loc-3.webp?v=2"
    }
   ],
   "ti": 1
  },
  "tar": {
   "t": "¿Cómo se usa?",
   "s": "Lista en 3 pasos, desde tu celular.",
   "p": [
    {
     "e": "Paso 1",
     "t": "La vinculás",
     "x": "Mantenés apretado el botón unos segundos, abrís Encontrar (iPhone) o Localizador (Android), tocás \"Agregar\" y la acercás al celular.",
     "img": "https://media.mysearchoficial.com/explica/paso-tarj-1.webp?v=2"
    },
    {
     "e": "Paso 2",
     "t": "La guardás",
     "x": "En la billetera, el porta documentos o la valija. Entra donde entra una tarjeta.",
     "img": "https://media.mysearchoficial.com/explica/paso-tarj-2.webp?v=2"
    },
    {
     "e": "Paso 3",
     "t": "La encontrás",
     "x": "Si está cerca la hacés sonar; si quedó lejos, la ves en el mapa.",
     "img": "https://media.mysearchoficial.com/explica/paso-tarj-3.webp?v=2"
    }
   ],
   "ti": 1
  },
  "fun": {
   "t": "¿Cómo se usa?",
   "s": "Listo en 3 pasos, sin herramientas ni cables.",
   "p": [
    {
     "e": "Paso 1",
     "t": "Metés tu localizador",
     "x": "Entra justo en la funda de silicona.",
     "img": "fun-1.webp"
    },
    {
     "e": "Paso 2",
     "t": "Queda protegido",
     "x": "La silicona lo cubre de golpes y rayones, y no anda rodando ni haciendo ruido.",
     "img": "fun-2.webp"
    },
    {
     "e": "Paso 3",
     "t": "Lo apoyás y listo",
     "x": "En metal se pega solo. En plástico, pegás primero una de las chapitas adhesivas.",
     "img": "fun-3.webp"
    }
   ]
  },
  "car": {
   "t": "¿Cómo se usa?",
   "s": "Listo en 3 pasos, sin vueltas.",
   "p": [
    {
     "e": "Paso 1",
     "t": "Enchufalo",
     "x": "Usá el conector USB-C o USB-A: va en un cabezal de pared o en la notebook.",
     "img": "car-1.webp"
    },
    {
     "e": "Paso 2",
     "t": "Apoyá la tarjeta",
     "x": "O tu celular, en el centro del cargador. No hay que conectarle nada.",
     "img": "car-2.webp"
    },
    {
     "e": "Paso 3",
     "t": "Carga sola",
     "x": "Se prende la luz de la tarjeta y queda cargando. Una carga te dura de 3 a 6 meses.",
     "img": "car-3.webp"
    }
   ]
  }
 },
 "stats": {
  "loc": {
   "t": "Números que lo demuestran",
   "s": [
    {
     "i": "package",
     "n": "+450",
     "l": "Pedidos enviados",
     "t": "Desde que comenzamos"
    },
    {
     "i": "star",
     "n": "4,8",
     "l": "Puntaje promedio",
     "t": "Establecido por nuestras reseñas"
    },
    {
     "i": "truck",
     "n": "24hs",
     "l": "Despacho",
     "t": "Mismo día si comprás antes de las 13 h"
    }
   ]
  },
  "car": {
   "t": "Lo que tenés que saber",
   "s": [
    {
     "i": "zap",
     "n": "15 W",
     "l": "Potencia máxima",
     "t": "Carga rápida"
    },
    {
     "i": "check",
     "n": "2",
     "l": "Conectores",
     "t": "USB-C y USB-A"
    },
    {
     "i": "phone",
     "n": "Qi",
     "l": "Carga inalámbrica",
     "t": "Para celulares compatibles"
    },
    {
     "i": "card",
     "n": "1",
     "l": "Dispositivo por vez",
     "t": "Tarjeta o celular"
    }
   ]
  }
 },
 "garantia": {
  "t": "30 días de garantía",
  "s": "Si tiene una falla de fábrica, escribinos y lo resolvemos"
 },
 "cinta": {
  "loc": [
   "LLEVÁ 3, PAGÁS 2",
   "ENVÍO GRATIS DESDE %ENVIO%",
   "10% OFF POR TRANSFERENCIA"
  ],
  "otros": [
   "ENVÍO GRATIS DESDE %ENVIO%",
   "10% OFF POR TRANSFERENCIA"
  ]
 },
 "alerta": {
  "car": {
   "t": "Funciona con celulares con carga inalámbrica",
   "s": "Muchos Moto G y Galaxy A no la traen. ¿Dudás? Escribinos."
  }
 },
 "productos": {
  "334471967": {
   "nombre": "Localizador",
   "fuera": true,
   "rvAntes": true,
   "envio": true,
   "corta": "loc",
   "ben": "loc",
   "a": [
    "faq:loc",
    "comp:loc",
    "pasos:loc"
   ],
   "c": [
    "stats:loc"
   ]
  },
  "375874883": {
   "nombre": "Tarjeta",
   "fuera": true,
   "envio": true,
   "corta": "tar",
   "ben": "tar",
   "a": [
    "faq:tar",
    "garantia",
    "pasos:tar"
   ]
  },
  "375889757": {
   "acc": "fun",
   "nombre": "Funda",
   "a": [
    "faq:fun",
    "garantia"
   ],
   "c": [
    "pasos:fun"
   ]
  },
  "375890360": {
   "acc": "car",
   "nombre": "Cargador",
   "alerta": "car",
   "a": [
    "faq:car",
    "garantia"
   ],
   "c": [
    "pasos:car",
    "stats:car"
   ]
  },
  "334472124": {
   "acc": "kt",
   "nombre": "Key Tag",
   "a": [
    "faq:kt",
    "garantia"
   ]
  },
  "334472039": {
   "acc": "cp",
   "nombre": "Collar Perro",
   "a": [
    "faq:cp",
    "garantia"
   ]
  },
  "334472089": {
   "acc": "cg",
   "nombre": "Collar Gato",
   "a": [
    "faq:cg",
    "garantia"
   ]
  },
  "global": {
   "nombre": "Otros productos",
   "a": [
    "faq:gen",
    "garantia"
   ]
  }
 }
};
  H.classList.add('msnuevo');
  var W = window.msW || function (s) { return s; };

  var info = d.querySelector('[data-store^="product-info-"]');
  var id = info ? info.getAttribute('data-store').replace('product-info-', '') : '';
  var P = CFG.productos[id] || CFG.productos.global;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plata(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function sub(s) { return String(s).replace(/%ENVIO%/g, plata(CFG.envio)).replace(/%CARGADOR%/g, CFG.cargador); }

  var IC = {
    pin: '<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
    k: '<circle cx="12" cy="12" r="8"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    c: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    b: '<rect x="3" y="8" width="15" height="8" rx="2"/><path d="M21 11v2M6.5 11v2M9.5 11v2"/>',
    t: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M3 11h18"/>',
    z: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    p: '<path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
    truck: '<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    package: '<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    check: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10.5h18"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    return: '<path d="M4 8v5h5"/><path d="M5 13a8 8 0 1 0 2-6"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    ok: '<path d="m6 12.5 4 4 8-9"/>',
    chev: '<path d="m9 6 6 6-6 6"/>'
  };
  function svg(k, s, w) {
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (w || 1.8) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || IC.info) + '</svg>';
  }

  var css =
    ':root{--ms-azul:#13294b;--ms-azul-hondo:#0c1c36;--ms-azul-70:#5a6880;--ms-azul-45:#8d97a8;--ms-linea:rgba(19,41,75,.09);--ms-linea-2:rgba(19,41,75,.16);--ms-fondo:#f7f5ef;--ms-hueso:#efece3;--ms-lima:#d6f367;--ms-rojo:#E3262F;--ms-ok:#1f8a4c;--ms-r-card:14px;--ms-r-ctl:10px;--ms-r-tag:4px;--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s2:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22);--ms-ease:cubic-bezier(.2,.7,.2,1);interpolate-size:allow-keywords}' +
    '.msb,.msb *{box-sizing:border-box}' +
    '.msb{font-family:Inter,sans-serif;color:#13294b;text-align:left;max-width:100%;margin:0 0 24px}' +
    '.msb svg{flex:none}' +
    '.msb-h{font:800 22px/1.2 "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:-.02em;margin:0 0 16px!important;color:#13294b!important;text-transform:none!important}' +
    '@media(min-width:768px){.msb-h{font-size:26px!important;line-height:1.2!important;margin-bottom:24px!important}}' +
    '.msb-h.c{text-align:center}' +
    '#msb-a,#msb-b{margin-top:20px}' +
    '#msb-p{margin:0 0 4px}' +
    /* envío gratis */
    '.msb-env{display:inline-flex;align-items:center;gap:8px;background:#13294b;color:#fff;border-radius:999px;padding:9px 16px;font:600 14px/1.2 Inter,sans-serif;margin:0 0 16px}' +
    '.msb-env svg{width:18px;height:18px}' +
    /* beneficios */
    '.msb-ben{display:grid;margin:0 0 22px}' +
    '.msb-ben>div{display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid #e9e6de}' +
    '.msb-ben>div:last-child{border-bottom:0}' +
    '.msb-ben i{flex:none;width:30px;height:30px;border-radius:50%;background:#13294b;color:#faf8f3;display:flex;align-items:center;justify-content:center}' +
    '.msb-ben i svg{width:16px;height:16px}' +
    '.msb-ben p{margin:0;font-size:15px;line-height:1.35}' +
    /* garantía */
    '.msb-gar{display:flex;gap:14px;align-items:flex-start;background:#fff9f3;border:1px solid #e7ded6;border-radius:12px;padding:18px}' +
    '.msb-gar svg{width:28px;height:28px;color:#13294b;margin-top:1px}' +
    '.msb-gar b{display:block;font:700 17px/1.3 Inter,sans-serif;margin:0 0 4px}' +
    '.msb-gar p{margin:0;font-size:14.5px;line-height:1.5;color:#333}' +
    /* comparador */
    '.msb-cmp{background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:18px 14px}' +
    '.msb-cmp .hd{margin:0 0 14px}.msb-cmp .hd p{margin:0;font-size:14.5px;color:#5d6472}' +
    '.msb-cmp .tb{display:grid;grid-template-columns:minmax(0,1fr) 76px 76px;align-items:stretch}' +
    '.msb-cmp .tb>div{display:flex;align-items:center;padding:10px 6px;border-top:1px solid #eef0f4;font-size:14px;line-height:1.3}' +
    '.msb-cmp .tb>.th{border-top:0;font:700 13px/1.2 Inter,sans-serif;justify-content:center;text-align:center;color:#8a90a0}' +
    '.msb-cmp .tb>.m{justify-content:center;background:#13294b;color:#fff;border-top-color:#2a3f63}' +
    '.msb-cmp .tb>.th.m{border-radius:12px 12px 0 0;color:#fff;font-size:14px}' +
    '.msb-cmp .tb>.m:last-of-type{border-radius:0 0 12px 12px}' +
    '.msb-cmp .tb>.o{justify-content:center;color:#8a90a0}' +
    '.msb-cmp .tb svg{width:20px;height:20px}' +
    '.msb-cmp .no{opacity:.55}' +
    /* pasos */
    '.msb-pas .sub{text-align:center;margin:-4px 0 18px;font-size:15px;color:#5d6472}' +
    '.msb-pas ol{list-style:none;margin:0;padding:0;display:grid;gap:16px}' +
    '.msb-pas li{background:#fff;border:1px solid #e6e8ee;border-radius:14px;padding:14px;margin:0}' +
    '.msb-pas .e{display:inline-block;background:#13294b;color:#fff;border-radius:999px;padding:4px 12px;font:700 12.5px/1.3 Inter,sans-serif;margin:0 0 8px}' +
    '.msb-pas h4{font:700 17px/1.25 Inter,sans-serif!important;margin:0 0 4px!important;color:#13294b;text-transform:none!important}' +
    '.msb-pas li p{margin:0 0 12px;font-size:14.5px;line-height:1.45;color:#4a5160}' +
    '.msb-pas img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#eceae4}' +
    /* estadísticas */
    '.msb-sta .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 12px;background:#fff;border:1px solid #13294b;border-radius:14px;padding:20px 10px}' +
    '.msb-sta .g.n4{grid-template-columns:repeat(2,minmax(0,1fr))}' +
    '.msb-sta .s{text-align:center;padding:0 4px}' +
    '.msb-sta .s svg{width:26px;height:26px}' +
    '.msb-sta .n{display:block;font:800 24px/1.15 Inter,sans-serif;margin-top:4px}' +
    '.msb-sta .l{display:block;font:700 13.5px/1.25 Inter,sans-serif;margin-top:2px}' +
    '.msb-sta .t{display:block;font-size:12.5px;line-height:1.3;color:#5d6472;margin-top:2px}' +
    /* aviso */
    '.msb-ale{background:#fff4d6;border:1px solid #efd58a;border-radius:12px;padding:12px 14px;margin:0 0 14px}' +
    '.msb-ale b{display:block;font:700 15px/1.3 Inter,sans-serif}.msb-ale span{display:block;font-size:13.5px;color:#5a4a1a;margin-top:2px}' +
    '@media(min-width:768px){' +
    '.msb-sta .g.n4{grid-template-columns:repeat(4,minmax(0,1fr))}' +
    '.msb-pas ol{grid-template-columns:repeat(3,minmax(0,1fr))}' +
    '.msb-cmp{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:24px;align-items:center;padding:24px}' +
    '.msb-cmp .hd{margin:0}.msb-cmp .tb{grid-template-columns:minmax(0,1fr) 96px 96px}' +
    '.msb-sta .n{font-size:28px}' +
    '}' +
    /* esconde lo de Wigy y del sello que ahora hace esto */
    'html.msbh-env ' + W('.wigy-envio-gratis-tracker') + ',html.msbh-ben ' + W('.wigy-beneficios-click-tracker') + ',html.msbh-ben #msl-ben,.msb-x{display:none!important}';
  var st = d.createElement('style'); st.id = 'msb-css'; st.textContent = css; d.head.appendChild(st);
  if (P.envio) H.classList.add('msbh-env');
  if (P.ben) H.classList.add('msbh-ben');

  function envio() { return '<div class="msb msb-env">' + svg('truck', 18, 2) + 'Envío gratis a partir de ' + plata(CFG.envio) + '</div>'; }
  function ben(k) {
    return '<div class="msb msb-ben">' + CFG.ben[k].map(function (b) {
      return '<div><i>' + svg(b[0], 16, 1.8) + '</i><p><b>' + esc(b[1]) + '</b> ' + esc(b[2]) + '</p></div>';
    }).join('') + '</div>';
  }
  function faq(k) {
    return '<section class="msb msb-faq"><h3 class="msb-h">Preguntas frecuentes</h3><div class="ac">' + CFG.faq[k].map(function (x) {
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="a">' + sub(x.a) + '</div></details>';
    }).join('') + '</div></section>';
  }
  function garantia() { return '<section class="msb msb-gar">' + svg('shield', 28, 1.7) + '<div><b>' + esc(CFG.garantia.t) + '</b><p>' + esc(CFG.garantia.s) + '</p></div></section>'; }
  function cinta() { return ''; }
  function comp(k) {
    var c = CFG.comp[k];
    return '<section class="msb msb-cmp"><div class="hd"><h3 class="msb-h" style="margin-bottom:4px!important">' + esc(c.t) + '</h3><p>' + esc(c.s) + '</p></div><div class="tb">' +
      '<div class="th"></div><div class="th m">' + esc(c.marca) + '</div><div class="th o">' + esc(c.otros) + '</div>' +
      c.items.map(function (r) {
        return '<div>' + esc(r[0]) + '</div><div class="m">' + (r[1] ? svg('ok', 20, 2.4) : '<span class="no">' + svg('x', 20, 2.2) + '</span>') + '</div><div class="o">' + (r[2] ? svg('ok', 20, 2.4) : svg('x', 20, 2.2)) + '</div>';
      }).join('') + '</div></section>';
  }
  function pasos(k) {
    var p = CFG.pasos[k];
    return '<section class="msb msb-pas"><h3 class="msb-h c">' + esc(p.t) + '</h3><p class="sub">' + esc(p.s) + '</p><ol>' + p.p.map(function (s) {
      return '<li><span class="e">' + esc(s.e) + '</span><h4>' + esc(s.t) + '</h4><p>' + s.x + '</p><img loading="lazy" decoding="async" width="720" height="540" alt="' + esc(s.t) + '" src="' + (/^(https?:|\/)/.test(s.img) ? s.img : CFG.img + s.img) + '"></li>';
    }).join('') + '</ol></section>';
  }
  function stats(k) {
    var s = CFG.stats[k];
    return '<section class="msb msb-sta"><h3 class="msb-h c">' + esc(s.t) + '</h3><div class="g' + (s.s.length > 3 ? ' n4' : '') + '">' + s.s.map(function (x) {
      return '<div class="s">' + svg(x.i, 26, 1.7) + '<span class="n">' + esc(x.n) + '</span><span class="l">' + esc(x.l) + '</span><span class="t">' + esc(x.t) + '</span></div>';
    }).join('') + '</div></section>';
  }
  var R = { faq: faq, garantia: garantia, cinta: cinta, comp: comp, pasos: pasos, stats: stats };
  function lista(l) { return (l || []).map(function (e) { var p = e.split(':'); return R[p[0]](p[1]); }).join(''); }

  // Ficha corta (Localizador y Tarjeta): una línea bajo el título, tres líneas de confianza bajo la caja de compra y, abajo,
  // acordeones, videos, reseñas, pasos, preguntas y dueños. Todo se esconde/dibuja solo si termina bien (html.msb-corta);
  // si algo tira excepción se limpia y queda lo de siempre (formulario nativo + bloques de la versión anterior).
  var K = CFG.corta, kFallo = false;
  function kWa(t) { return 'https://wa.me/' + K.tel + '?text=' + encodeURIComponent(t); }
  function kLinea() { return '<p class="msb-lin">' + esc(K.linea[P.corta]) + '</p>'; }
  function kConfianza() {
    function li(ic, t, sb, cls) { return '<li' + (cls ? ' class="' + cls + '"' : '') + '>' + svg(ic, 20, 1.75) + '<span><span class="t">' + t + '</span><span class="s">' + sb + '</span></span></li>'; }
    return '<ul class="msb-tr">' +
      li('truck', esc(K.despacho), 'Envío gratis desde ' + plata(CFG.envio)) +
      li('shield', '30 días de garantía', esc(K.garantiaSub)) +
      '<li class="wa"><a href="' + kWa(K.waProducto[P.corta]) + '" target="_blank" rel="noopener">' + svg('chat', 20, 1.75) + '<span><span class="t">Te ayudamos a vincularlo por WhatsApp</span><span class="s">' + esc(K.horario.charAt(0).toUpperCase() + K.horario.slice(1)) + '</span></span>' + svg('chev', 14, 2) + '</a></li></ul>';
  }
  function kAcc(t, body, ic) { return '<details><summary>' + (ic ? svg(ic, 18, 1.75) : '') + '<span>' + esc(t) + '</span></summary><div class="b">' + body + '</div></details>'; }
  function kP(l) { return l.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join(''); }
  function kTabla(c) {
    return '<div class="msb-cmp"><div class="tb"><div class="th"></div><div class="th m">' + esc(c.marca) + '</div><div class="th o">' + esc(c.otros) + '</div>' +
      c.items.map(function (r) {
        return '<div>' + esc(r[0]) + '</div><div class="m">' + (r[1] ? svg('ok', 20, 2.4) : '<span class="no">' + svg('x', 20, 2.2) + '</span>') + '</div><div class="o">' + (r[2] ? svg('ok', 20, 2.4) : svg('x', 20, 2.2)) + '</div>';
      }).join('') + '</div></div>';
  }
  function kTL() {
    return '<dl class="msb-tl">' + K.tl.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd><span>Tarjeta</span>' + esc(r[1]) + '</dd><dd><span>Localizador</span>' + esc(r[2]) + '</dd></div>';
    }).join('') + '</dl>';
  }
  function kTec() {
    return '<dl class="msb-tec">' + K.tec[P.corta].map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  // "Cómo funciona": dibujo 4:3 en PC y 1:1 en celular (las imágenes ya traen los rótulos), un título y una línea. Si la imagen no carga, el bloque se saca.
  function kComo() {
    var c = K.como && K.como[P.corta];
    if (!c) return '';
    return '<section class="msb msb-como"><h3 class="msb-h">' + esc(c.t) + '</h3><div class="im"><picture><source media="(min-width:768px)" srcset="' + esc(c.img43) + '"><img loading="lazy" decoding="async" width="1600" height="1600" alt="' + esc(c.alt) + '" src="' + esc(c.img11) + '" onerror="var s=this.closest(&quot;section&quot;);if(s)s.classList.add(&quot;msb-x&quot;)"></picture></div>' + kP(c.x) + '</section>';
  }
  function kEstrellas(n, t) { var h = ''; for (var i = 0; i < n; i++) h += '<svg viewBox="0 0 24 24" width="' + t + '" height="' + t + '" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.6l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z"/></svg>'; return h; }
  function kResenas(k) {
    k = k || P.corta;
    var logo = { WhatsApp: RV.i.wa, Instagram: RV.i.ig };
    return '<section class="msb msb-rvc" data-msb-rv="c"><div class="rvh"><h3 class="msb-h">Lo que dicen</h3><p class="top"><b>' + esc(K.nota) + '</b><span class="st" role="img" aria-label="5 estrellas">' + kEstrellas(5, 14) + '</span><span>' + esc(K.cant) + ' reseñas</span></p></div><div class="rv">' +
      K.res[k].map(function (r) {
        var nom = r[3], lg = logo[r[1]] || '';
        return '<figure><span class="st" aria-hidden="true">' + kEstrellas(5, 12) + '</span><blockquote>“' + esc(r[0]) + '”</blockquote><figcaption>' +
          (nom ? '<span class="av">' + esc(nom.charAt(0)) + '</span><span class="pie"><b>' + esc(nom) + '</b><span class="or">' + lg + esc(r[1]) + ' · ' + esc(r[2]) + '</span></span>'
               : '<span class="av lg">' + lg + '</span><span class="pie"><b>' + esc(r[1]) + '</b><span class="or">' + esc(r[2]) + '</span></span>') + '</figcaption></figure>';
      }).join('') + '</div><button class="msb-ln" type="button" data-msb-all>Ver las ' + esc(K.cant) + ' reseñas' + svg('chev', 14, 2) + '</button></section>';
  }
  // Pasos: una imagen cuadrada por paso. Con p.ti la imagen ya trae el número y el título: debajo va solo la frase.
  function kPasos(k) {
    k = k || P.corta;
    var p = CFG.pasos[k];
    return '<section class="msb msb-st' + (p.ti ? ' ti' : '') + '"><h3 class="msb-h">' + esc(K.pasosTitulo[k] || 'Cómo se usa, en 3 pasos') + '</h3><ol class="msb-st-carousel">' + p.p.map(function (s, i) {
      var src = /^(https?:|\/)/.test(s.img) ? s.img : CFG.img + s.img;
      return '<li><span class="im"><img loading="lazy" decoding="async" width="720" height="720" alt="' + esc((p.ti ? (i + 1) + '. ' : '') + s.t) + '" src="' + src + '" onerror="this.parentNode.className=&quot;im x&quot;"></span><div class="tx">' +
        (p.ti ? '' : '<i>' + (i + 1) + '</i><b>' + esc(s.t) + '</b>') + '<span>' + s.x + '</span></div></li>';
    }).join('') + '</ol></section>';
  }
  // Una sola lista de preguntas: lo técnico (tablas, ficha técnica) va adentro como una pregunta más
  function kFaq() {
    return '<section class="msb msb-faq msb-faqk"><h3 class="msb-h">Preguntas frecuentes</h3><div class="ac">' + K.faq[P.corta].map(function (x) {
      var t = x.x == 'cmp' ? kTabla(K.cmp[P.corta]) : x.x == 'tl' ? kTL() : x.x == 'tec' ? kTec() : '';
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="' + (t ? 'b' : 'a') + '">' + sub(x.a) + t + '</div></details>';
    }).join('') + '</div></section>';
  }
  function kDuenos() {
    return '<section class="msb msb-due"><img src="' + K.foto + '" alt="Matías y Franco, de MySearch" width="64" height="64" loading="lazy" decoding="async"><div><h3>Somos Matías y Franco</h3><p>' + esc(K.duenos) + '</p>' +
      '<a class="msb-wa" href="' + kWa('Hola Matías y Franco! Tengo una consulta sobre ' + CFG.productos[id].nombre + ' MySearch') + '" target="_blank" rel="noopener">' + RV.i.wa + 'WhatsApp</a></div></section>';
  }
  // Accesorios (Funda, Key Tag, Collares, Cargador): la zona de compra la dibuja accesorios.js; acá va lo de abajo, una sola vez y sin repetir
  function kAccFaq() {
    var re = /[\uD83C-\uD83E][\uDC00-\uDFFF]|[\u2600-\u27BF\uFE0F\u200D]/g;
    return '<section class="msb msb-faq msb-faqk"><h3 class="msb-h">Preguntas frecuentes</h3><div class="ac">' + CFG.faq[P.acc].map(function (x) {
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="a">' + sub(x.a).replace(re, '').replace(/(<p>)\s+/g, '$1') + '</div></details>';
    }).join('') + '</div></section>';
  }
  // "Otros accesorios": la tira (tira-acc.js, la misma de la home) reemplaza a "Productos similares" y "Para comprar con este producto" del tema.
  // Accesorios: sin el propio ni el Localizador; Localizador y Tarjeta: los accesorios y el otro formato en lugar de sí mismos.
  function otPoner() {
    var s = d.getElementById('msb-ot'), T = window.msTira;
    if (!s || s.getAttribute('data-ot')) return;
    s.setAttribute('data-ot', '1');
    function falla() { if (s.parentNode) s.parentNode.removeChild(s); H.classList.add('msb-otfail'); }
    if (!T) return falla();
    T.datos(function (D) {
      try {
        var sin = [id].concat(P.corta ? [] : ['334471967']);
        var l = T.lista(D, sin);
        if (!s.parentNode) return;
        if (l.length < 3) throw 0;
        T.css();
        s.innerHTML = '<h3 class="msb-h">Otros accesorios</h3>' + T.html(l);
        T.atar(s);
        s.removeAttribute('hidden');
      } catch (e) { falla(); }
    });
  }
  function izIzq(izq, html, fila) { var a = d.createElement('div'); a.id = 'msb-iz'; a.className = 'msb-izq' + (fila ? ' msb-izh' : ''); a.innerHTML = html; izq.appendChild(a); }
  function ponerAcc() {
    var fm = d.getElementById('product_form'), mg = d.querySelector('.breadcrumbs');
    if (!fm) return;
    if (P.alerta && mg) { var al = CFG.alerta[P.alerta]; caja('msb-al', 'msb msb-ale', mg, '<b>' + esc(al.t) + '</b><span>' + esc(al.s) + '</span>'); }
    if (!d.getElementById('msb-a') && !d.getElementById('msb-w')) {
      var sec = innerWidth >= 1024 ? d.querySelector('.section-single-product') : null;
      var izq = sec && sec.querySelector(':scope>.col-md-8');
      var rs = '<div id="msb-r">' + kResenas('loc') + '</div>';
      var abajo = (CFG.pasos[P.acc] ? kPasos(P.acc) : '') + (izq ? '' : rs) + '<section id="msb-ot" class="msb msb-ot" hidden></section>' + kAccFaq() + kDuenos();
      if (sec) {
        // PC: debajo de la galería, las reseñas (al lado de la compra); el resto de la información, a lo ancho debajo de las dos columnas
        if (izq) izIzq(izq, rs, true); // en fila: la compra de un accesorio es corta
        var w = d.createElement('div'); w.id = 'msb-w'; w.innerHTML = abajo; sec.appendChild(w);
      } else caja('msb-a', '', fm, abajo);
    }
    var inf = d.querySelector('[data-store^="product-info-"]');
    if (inf && d.getElementById('msac-z')) [].forEach.call(inf.querySelectorAll('.js-nubesdk-slot'), function (e) {
      if (e.closest('form') || e.classList.contains('msb-xk')) return;
      if (e.offsetHeight > 60 && (!(e.textContent || '').trim() || e.querySelector('#nube-sdk-slot-after_product_detail_price'))) e.classList.add('msb-x', 'msb-xk');
    });
    var cp = d.getElementById('complementary-products'), pv = cp && cp.previousElementSibling;
    if (pv && pv.classList.contains('js-nubesdk-slot') && !(pv.textContent || '').trim()) pv.classList.add('msb-x', 'msb-xk');
    if (d.getElementById('msb-a') || d.getElementById('msb-w')) { H.classList.add('msb-acc'); otPoner(); }
  }
  function kLimpiar() {
    H.classList.remove('msb-corta', 'msb-acc', 'msb-otfail');
    [].forEach.call(d.querySelectorAll('.msb-xk'), function (e) { e.classList.remove('msb-x', 'msb-xk'); });
    ['msb-l', 'msb-t', 'msb-a', 'msb-iz', 'msb-w', 'msb-r'].forEach(function (i) { var e = d.getElementById(i); if (e && e.parentNode) e.parentNode.removeChild(e); });
  }
  var kCss = d.createElement('style'); kCss.id = 'msb-kcss'; kCss.textContent = "#msb-l,#msb-t{margin:0}.msb-lin{margin:0 0 8px;font:500 15px/1.4 Inter,sans-serif;color:#4a5160}#msb-t{margin:0}.msb-tr{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:16px}.msb-tr li{display:flex;gap:10px;align-items:flex-start;margin:0;font:500 14px/1.4 Inter,sans-serif;color:var(--ms-azul)}.msb-tr li>svg,.msb-tr a>svg:first-child{color:var(--ms-azul);margin-top:1px}.msb-tr .t{display:block}.msb-tr .s{display:block;font:400 13px/1.4 Inter,sans-serif;color:var(--ms-azul-70)}.msb-tr .wa a{display:flex;gap:10px;align-items:flex-start;width:100%;min-height:44px;margin:-6px 0;padding:6px 0;color:inherit;text-decoration:none}.msb-tr .wa a>span{flex:1;min-width:0}.msb-tr .wa a>svg:last-child{align-self:center;color:var(--ms-azul-70);transition:transform .16s var(--ms-ease)}@media(hover:hover){.msb-tr .wa a:hover>svg:last-child{transform:translateX(2px)}}/* acordeón único: filetes, sin tarjeta */.msb-acc{margin:0 0 20px}.ac{border-top:1px solid var(--ms-linea);max-width:760px}.ac details{margin:0;border-bottom:1px solid var(--ms-linea)}.ac summary{display:flex;align-items:center;gap:12px;min-height:56px;padding:16px 0;cursor:pointer;list-style:none;font:600 15.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul);-webkit-tap-highlight-color:transparent}.ac summary::-webkit-details-marker{display:none}.ac summary>svg{flex:none;width:18px;height:18px}.ac summary>span{flex:1;min-width:0}.ac summary:after{content:\"\";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s var(--ms-ease)}.ac details[open] summary:after{transform:rotate(45deg)}.ac summary:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}.ac summary:focus:not(:focus-visible){outline:none}.ac .b,.ac .a{padding:0 32px 0 0;font:400 15px/1.6 Inter,sans-serif;color:var(--ms-azul-70)}.ac .b>:last-child,.ac .a>:last-child{margin-bottom:18px!important}.ac .b p,.ac .a p{margin:0 0 8px}.ac .a div{margin-top:8px}@supports selector(::details-content){.ac details::details-content{block-size:0;overflow:clip;transition:block-size .24s var(--ms-ease),content-visibility .24s allow-discrete}.ac details[open]::details-content{block-size:auto}}@media(prefers-reduced-motion:reduce){.ac details::details-content,.ac summary:after{transition:none}}@media(min-width:768px){.ac summary{font-size:16.5px}}.ac .msb-cmp{display:block;border:0;border-radius:0;background:none;padding:0;margin:12px 0 0}.msb-tec div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-top:1px solid #eef0f4;font-size:14.5px}.msb-tec div:first-child{border-top:0}.msb-tec,.msb-tl{margin:0}.msb-tec dt{font-weight:600;color:#13294b;flex:none}.msb-tec dd{margin:0;text-align:right}.msb-tl>div{padding:10px 0;border-top:1px solid #eef0f4}.msb-tl>div:first-child{border-top:0;padding-top:0}.msb-tl dt{font:700 12.5px/1.2 Inter,sans-serif;text-transform:uppercase;letter-spacing:.04em;color:#8a90a0}.msb-tl dd{margin:5px 0 0;font-size:14.5px;line-height:1.4}.msb-tl dd span{display:block;font:700 12.5px/1.2 Inter,sans-serif;color:#13294b;margin-bottom:1px}/* reseñas */.msb-rvc .rvh{margin:0 0 16px}.msb-rvc .rvh .msb-h{margin:0 0 8px!important}.msb-rvc .top{display:flex;align-items:center;gap:8px;margin:0;font:400 13px/1 Inter,sans-serif;color:var(--ms-azul-70)}.msb-rvc .top b{font:800 28px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul);letter-spacing:-.02em}.msb-rvc .st{display:inline-flex;gap:2px;color:#f5a524}.msb-rvc .rv{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 2px 10px;margin:0 -2px}.msb-rvc .rv::-webkit-scrollbar{display:none}.msb-rvc figure{flex:0 0 280px;max-width:86%;scroll-snap-align:start;margin:0;display:flex;flex-direction:column;gap:12px;min-height:168px;padding:16px;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1)}.msb-rvc blockquote{margin:0;padding:0;border:0;quotes:none;font:400 15px/1.5 Inter,sans-serif;font-style:normal;color:var(--ms-azul);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}.msb-rvc figcaption{display:flex;align-items:center;gap:10px;margin-top:auto}.msb-rvc .av{flex:none;width:28px;height:28px;border-radius:50%;background:var(--ms-hueso);display:flex;align-items:center;justify-content:center;font:700 12px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}.msb-rvc .av svg{width:16px;height:16px}.msb-rvc .pie{display:flex;flex-direction:column;gap:2px;min-width:0}.msb-rvc .pie b{font:600 13px/1.2 Inter,sans-serif;color:var(--ms-azul)}.msb-rvc .or{display:flex;flex-wrap:wrap;align-items:center;gap:2px 5px;font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-45)}.msb-rvc .or svg{width:12px;height:12px;flex:none}.msb-ln{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:0;padding:0;border:0;background:none;color:var(--ms-azul);font:600 14px/1 Inter,sans-serif;cursor:pointer}.msb-ln svg{transition:transform .16s var(--ms-ease)}@media(hover:hover){.msb-ln:hover{text-decoration:underline;text-underline-offset:4px}.msb-ln:hover svg{transform:translateX(2px)}}.msb-ln:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}@media(min-width:768px){.msb-rvc .rvh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px}.msb-rvc .rvh .msb-h{margin:0!important}}.msb-st ol{list-style:none;margin:0 -16px;padding:2px 16px 10px;scroll-padding:0 16px;display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.msb-st ol::-webkit-scrollbar{display:none}.msb-st li{flex:0 0 78%;max-width:300px;scroll-snap-align:start;display:flex;flex-direction:column;margin:0;padding:0;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1);overflow:hidden}.msb-st .im{display:block;aspect-ratio:1/1;background:var(--ms-hueso)}.msb-st .im.x{display:none}.msb-st .im img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 35%}.msb-st .tx{padding:16px}.msb-st i{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin:0 0 8px;border-radius:50%;background:var(--ms-azul);color:#fff;font:700 13px/1 \"Plus Jakarta Sans\",Inter,sans-serif;font-style:normal}.msb-st b{display:block;font:700 16px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}.msb-st .tx>span{display:block;margin-top:4px;font:400 15px/1.5 Inter,sans-serif;color:var(--ms-azul-70)}/* Cómo funciona */.msb-como .im{position:relative;overflow:hidden;aspect-ratio:1/1;border-radius:var(--ms-r-card);background:#faf8f4;border:1px solid var(--ms-linea);margin:0 0 16px}.msb-como .im img{display:block;width:100%;height:100%;object-fit:cover}.msb-como p{margin:0;font:400 15px/1.55 Inter,sans-serif;color:var(--ms-azul-70);max-width:62ch}@media(min-width:768px){.msb-como .im{aspect-ratio:4/3}}@media(min-width:1024px){#msb-w .msb-como{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);grid-template-rows:1fr auto auto 1fr;column-gap:56px;margin-bottom:72px}#msb-w .msb-como .im{grid-column:1;grid-row:1/5;margin:0}#msb-w .msb-como .msb-h{grid-column:2;grid-row:2;margin:0 0 12px!important}#msb-w .msb-como p{grid-column:2;grid-row:3;font-size:17px}}.msb-st.ti .tx{padding:12px 16px 16px}.msb-st.ti .tx>span{margin-top:0}/* Matías y Franco: sobre el fondo, sin caja */.msb-due{display:flex;gap:14px;align-items:center;background:none;border:0;padding:0}.msb-due img{flex:none;width:64px;height:64px;border-radius:50%;object-fit:cover}.msb-due h3{margin:0 0 4px!important;font:700 18px/1.25 \"Plus Jakarta Sans\",Inter,sans-serif!important;letter-spacing:-.02em;color:var(--ms-azul)!important;text-transform:none!important}@media(min-width:768px){.msb-due h3{font-size:19px!important}}.msb-due p{margin:0 0 10px;font:400 14px/1.45 Inter,sans-serif;color:var(--ms-azul-70)}.msb-wa{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1.5px solid var(--ms-linea-2);border-radius:var(--ms-r-ctl);background:#fff;font:700 14.5px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)!important;text-decoration:none!important;transition:border-color .16s var(--ms-ease),background-color .16s var(--ms-ease)}.msb-wa svg{width:18px;height:18px;flex:none}@media(hover:hover){.msb-wa:hover{border-color:var(--ms-azul)}}.msb-wa:active{background:#f1f4f9}#msb-vid:empty{display:none}#msb-vid .msv{margin:0 0 20px;min-height:0}@media(max-width:767px){#msb-vid .msv-c{flex-basis:140px}#msb-vid .msv{min-height:330px}}@media(min-width:768px){#msb-w{max-width:none;margin:0;width:100%;box-sizing:border-box;padding:0}@media(min-width:1024px){#msb-w{padding:56px 15px 0 0}#msb-w>#msb-a{margin:0 0 72px}}#msb-w>.msb:last-child{margin-bottom:0}.msb-izq{margin-top:20px}.msb-st ol{scroll-padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin:0;padding:2px 2px 4px;overflow:visible}.msb-st li{flex:none;max-width:none}.msb-st .tx{padding:20px}.msb-rvc .rv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;overflow:visible;padding:2px;margin:0 -2px 4px}.msb-rvc figure{flex:none;max-width:none;padding:20px}}html.msp-on.msb-corta [data-store^=\"product-price-\"],html.msp-on.msb-corta [data-store^=\"product-info-\"]>.labels,html.msp-on.msb-corta #mspx .b,html.msp-on.msb-corta #nube-sdk-slot-after_product_detail_add_to_cart,html.msb-corta #product-description,html.msb-corta #msl-after,html.msb-corta #msfx-trust,html.msb-corta .msfi,html.msb-corta .msft,html.msb-corta #msl-pasos,html.msb-corta .mspk-nt{display:none!important}@media(max-width:767px){html.msb-corta .page-header .breadcrumbs{display:none!important}}#msb-a .msb,#msb-w .msb{margin-bottom:48px}#msb-a .msb-izq .msb,#msb-a.msb-izq .msb{margin-bottom:0}@media(min-width:768px){#msb-w .msb{margin-bottom:72px}}@media(max-width:767px){html.msp-on.msb-corta #mspx{padding:6px 12px!important;margin-bottom:8px!important}html.msp-on.msb-corta #mspx .t>div{display:flex;align-items:center;flex-wrap:wrap;gap:0 8px}html.msp-on.msb-corta #mspx .t small{font-size:12.5px}html.msp-on.msb-corta #mspx .go{font-size:13px}}html.msb-corta .section-single-product,html.msb-acc .section-single-product{margin-bottom:0!important}html.msb-corta #complementary-products,html.msb-acc #complementary-products{padding-top:48px!important}#msb-a>.msb:last-child{margin-bottom:0}@media(min-width:1024px){html.msb-corta #complementary-products,html.msb-acc #complementary-products{padding-top:72px!important}}html.msb-acc #product-description,html.msb-acc #msl-after,html.msb-acc #msfx-trust,html.msb-acc .msfi,html.msb-acc .msft,html.msb-acc #msl-pasos,html.msb-acc .mspk-nt{display:none!important}@media(max-width:767px){html.msb-acc .page-header .breadcrumbs{display:none!important}}html.msb-acc #nube-sdk-slot-after_product_detail_shipping_options{display:none!important}html.msb-acc #nube-sdk-slot-before_product_detail_related_products{display:none!important}/* B1: \"Para comprar con este producto\" y \"Productos similares\" repiten lo que ya ofrece la ficha; en los accesorios los reemplaza \"Otros accesorios\" */html.msb-corta:not(.msb-otfail) .section-products-related,html.msb-acc:not(.msb-otfail) .section-products-related{display:none!important}.msb-ot .msb-h{margin-bottom:16px!important}@media(min-width:768px){.msb-ot .msb-h{margin-bottom:24px!important}}/* B13 (PC): en la columna de las fotos van también la confianza y los dueños (ficha corta) o las reseñas (accesorios) */.msb-izq #msb-t{margin-top:0}.msb-izq .msb-como{margin-top:32px}#msb-a.msb-izq{margin-bottom:24px}.msb-izq .msb-rvc .rv{display:flex;flex-direction:column;gap:12px;overflow:visible;padding:2px;margin:0 -2px 4px}.msb-izq .msb-rvc figure{flex:none;max-width:none;min-height:0;padding:18px 20px}#msb-iz{margin-top:32px}#msb-iz .msb{margin-bottom:0}.msb-izh .msb-rvc .rv{flex-direction:row;overflow-x:auto;gap:16px;padding:2px 2px 10px;-webkit-mask-image:linear-gradient(to right,#000 90%,transparent);mask-image:linear-gradient(to right,#000 90%,transparent)}.msb-izh .msb-rvc figure{flex:0 0 260px}.msb-izq .msb-rvc .rvh{display:block}.msb-izq .msb-rvc .rvh .msb-h{margin:0 0 8px!important}/* C7: migas fuera también en PC en los accesorios (el Localizador y la Tarjeta no las tienen) */html.msb-acc .page-header .breadcrumbs,html.msb-acc .breadcrumbs{display:none!important}/* C5: \"Medios de pago\" con el mismo estilo que los acordeones de la ficha */html.msb-acc .section-single-product .js-accordion-container.accordion{padding:0!important;margin:0!important;border-top:1px solid var(--ms-linea);border-bottom:1px solid var(--ms-linea)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle{min-height:56px;padding:16px 0!important;margin:0;align-items:center;color:var(--ms-azul)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle .h5{font:600 15.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--ms-azul)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle svg{width:18px;height:18px;color:var(--ms-azul);fill:currentColor}@media(min-width:768px){html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle .h5{font-size:16.5px!important}}@media(min-width:768px){.msb-tr{gap:24px}}"; d.head.appendChild(kCss);
  function ponerCorta() {
    var fm = d.getElementById('product_form'), pr = d.querySelector('[data-store^="product-price-"]') || d.querySelector('h1.js-product-name');
    var ref = d.getElementById('msp') || fm;
    if (!fm && !ref) return;
    if (pr) caja('msb-l', 'msb', pr, kLinea());
    if (fm && !d.getElementById('msb-a')) {
      var sec = innerWidth >= 1024 ? d.querySelector('.section-single-product') : null;
      var izq = sec && sec.querySelector(':scope>.col-md-8');
      var rsC = '<div id="msb-r">' + kResenas() + '</div>';
      var abajo = kPasos() + (izq ? '' : rsC) + '<section id="msb-ot" class="msb msb-ot" hidden></section>' + kFaq() + kDuenos();
      if (sec) {
        // PC: debajo de la galería, las reseñas (al lado de la compra); la confianza va debajo del botón, como en el celular,
        // y "Cómo funciona" abre la información a lo ancho, debajo de las dos columnas
        if (izq) izIzq(izq, rsC);
        // "Así lo usan" (videos reales) primero y después cómo funciona
        var w = d.createElement('div'); w.id = 'msb-w'; w.innerHTML = '<div id="msb-vid"></div><div id="msb-a">' + kComo() + '</div>' + abajo; sec.appendChild(w);
      } else caja('msb-a', '', fm, '<div id="msb-vid"></div>' + kComo() + abajo);
    }
    var ia = d.getElementById('msb-a');
    if (ref && !(ia && ia.classList.contains('msb-izq'))) {
      caja('msb-t', 'msb', ref, kConfianza());
      var t = d.getElementById('msb-t');
      if (t && t.previousElementSibling !== ref) ref.parentNode.insertBefore(t, ref.nextSibling);
    }
    // huecos que el tema reserva para los slots de apps (min-height ~291 px debajo del precio, 80 px antes de los relacionados):
    // se esconden los slots altos y vacíos, o el que Wigy usó para su cápsula; con o sin Wigy
    var inf = d.querySelector('[data-store^="product-info-"]');
    if (inf && d.getElementById('msp')) [].forEach.call(inf.querySelectorAll('.js-nubesdk-slot'), function (e) {
      if (e.closest('form') || e.classList.contains('msb-xk')) return;
      if (e.offsetHeight > 60 && (!(e.textContent || '').trim() || e.querySelector('#nube-sdk-slot-after_product_detail_price'))) e.classList.add('msb-x', 'msb-xk');
    });
    var cp = d.getElementById('complementary-products'), pv = cp && cp.previousElementSibling;
    if (pv && pv.classList.contains('js-nubesdk-slot') && !(pv.textContent || '').trim()) pv.classList.add('msb-x', 'msb-xk');
    if (d.getElementById('msb-a')) { H.classList.add('msb-corta'); otPoner(); }
  }

  function caja(id, cls, antes, html, despues) {
    if (d.getElementById(id)) return;
    var e = d.createElement('div'); e.id = id; e.className = cls; e.innerHTML = html;
    if (antes) antes.parentNode.insertBefore(e, antes.nextSibling);
    else if (despues) despues.parentNode.insertBefore(e, despues);
  }
  function poner() {
    if (P.corta && !kFallo) {
      try { ponerCorta(); return; } catch (e) { kFallo = true; kLimpiar(); }
    }
    if (P.acc && !kFallo) {
      try { ponerAcc(); return; } catch (e) { kFallo = true; kLimpiar(); }
    }
    var pr = d.querySelector('[data-store^="product-price-"]');
    var fm = d.getElementById('product_form');
    var ac = d.querySelector('#product_form .js-accordion-container');
    var ds = d.getElementById('product-description');
    var mg = d.querySelector('.breadcrumbs');
    if ((P.envio || P.ben) && pr) caja('msb-p', '', pr, (P.envio ? envio() : '') + (P.ben ? ben(P.ben) : ''));
    if (P.alerta && mg) {
      var al = CFG.alerta[P.alerta];
      caja('msb-al', 'msb msb-ale', mg, '<b>' + esc(al.t) + '</b><span>' + esc(al.s) + '</span>');
    }
    if (P.a) {
      // Localizador y Tarjeta: el selector de packs oculta el formulario entero (el acordeón va adentro), así que se ancla afuera.
      if (P.fuera && fm) caja('msb-a', '', fm, lista(P.a));
      else if (ac || ds) caja('msb-a', 'w-100 px-3', ac, lista(P.a), ac ? null : ds);
    }
    if (P.c && ds) caja('msb-b', 'w-100 px-3', ds, lista(P.c));
  }

  // Esconde los bloques de Wigy que ya dibujamos nosotros (se reconocen por el título; Wigy no les pone clase propia).
  var OCULTAR = [/^(🛡️\s*)?Garantía de 30 días/, /^Preguntas frecuentes/, /^(LLEVÁ 3, PAGÁS 2|ENVIOS GRATIS)/, /^¿Localizador o GPS\?/,
    /^(Se conecta en 3 pasos|¿Cómo se usa\?)/, /^Números que lo demuestran/, /^Lo que tenés que saber/, /^(\uD83D\uDCF1\s*)?Funciona con celulares con carga inalámbrica/];
  var OCULTAR_C = [/^Completá tu/, /^¡Aprovechá las promociones/, /^Lo que más nos preguntan/];
  function ocultar() {
    var slots = d.querySelectorAll('.js-nubesdk-slot');
    for (var i = 0; i < slots.length; i++) {
      if (P.acc && !kFallo && !slots[i].querySelector('.nube-column') && /^(\uD83D\uDCF1\s*)?Funciona con celulares/.test((slots[i].textContent || '').trim())) slots[i].classList.add('msb-x');
      var top = slots[i].querySelector('.nube-column');
      if (!top) continue;
      for (var k = 0; k < top.children.length; k++) {
        var c = top.children[k];
        if (c.classList.contains('msb-x')) continue;
        var t = (c.textContent || '').trim();
        if ((P.corta || P.acc) && !kFallo) for (var q = 0; q < OCULTAR_C.length; q++) if (OCULTAR_C[q].test(t)) c.classList.add('msb-x');
        if (P.acc && !kFallo && /^Mirala en acción/.test(t)) { c.classList.add('msb-x'); continue; }
        for (var j = 0; j < OCULTAR.length; j++) if (OCULTAR[j].test(t)) {
          c.classList.add('msb-x');
          if (j === 5 && c.nextElementSibling) c.nextElementSibling.classList.add('msb-x');
          break;
        }
      }
    }
  }
  // Reseñas "Lo que nos escriben" (port del script del sello "MS Reseñas v2", solo la ficha). Usa las clases .msrv* para
  // el estilo (el CSS va en RVCSS) y atributos data-msb-* propios para el comportamiento, así no choca con el del sello.
  var RV = (function () {
    var e=[[["s-015","ig","nov 2026",377,186]],[["s-016","ig","oct 2026",351,58]],[["s-022","ig","oct 2026",406,196]],[["s-017","ig","oct 2026",345,58],["s-021","ig","oct 2026",351,58]],[["s-002","wa","oct 2026",399,48],["s-004","wa","sep 2026",399,32],["s-005","wa","oct 2026",399,32]],[["s-020","ig","oct 2026",426,56],["s-018","ig","oct 2026",489,54]],[["s-019","ig","oct 2026",396,54],["s-003","wa","sep 2026",528,50]]],t=[{t:"img",k:"s-015",s:"ig",d:"nov 2026"},{t:"pair",it:[["s-016","ig","oct 2026",100],["c-004","wa","sep 2026",85]]},{t:"img",k:"s-019",s:"ig",d:"oct 2026"},{t:"pair",it:[["s-021","ig","oct 2026",100],["c-002","wa","oct 2026",90.2]]},{t:"img",k:"s-020",s:"ig",d:"oct 2026"},{t:"pair",it:[["s-017","ig","oct 2026",98.3],["c-005","wa","oct 2026",100]]},{t:"img",k:"s-018",s:"ig",d:"oct 2026"},{t:"img",k:"s-022",s:"ig",d:"oct 2026"},{t:"img",k:"s-003",s:"wa",d:"sep 2026"}],s=[["s-015","ig","nov 2026"],["s-003","wa","sep 2026"],["s-016","ig","oct 2026"],["s-017","ig","oct 2026"],["s-018","ig","oct 2026"],["s-019","ig","oct 2026"],["s-020","ig","oct 2026"],["s-021","ig","oct 2026"],["s-022","ig","oct 2026"],["s-002","wa","oct 2026"],["s-004","wa","sep 2026"],["s-005","wa","oct 2026"]];
    var ic={ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="msrvg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".3" stop-color="#fa7e1e"/><stop offset=".55" stop-color="#d62976"/><stop offset=".8" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#msrvg)"/><rect x="5.2" y="5.2" width="13.6" height="13.6" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.1" cy="7.9" r="1" fill="#fff"/></svg>',wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path d="M12 4.6a7.4 7.4 0 0 0-6.3 11.2L4.6 19.6l3.9-1a7.4 7.4 0 1 0 3.5-14z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.3 8.6c.3-.4.7-.3.9 0l.7 1.1c.2.3.1.6-.1.8l-.4.5c.5 1 1.3 1.8 2.4 2.4l.5-.4c.2-.2.6-.3.8-.1l1.1.7c.3.2.4.6.1.9-.7.9-1.7 1.1-2.7.7-2.2-.8-3.6-2.3-4.3-4.3-.2-.8.2-1.5 1-2.3z" fill="#fff"/></svg>'};
    // se saca la conversación de WhatsApp con nombre y apellido del cliente (s-000 y s-001)
    var X = { 's-000': 1, 's-001': 1 };
    e = e.map(function (col) { return col.filter(function (x) { return !X[x[0]]; }); }).filter(function (col) { return col.length; });
    t = t.filter(function (x) { return !X[x.k]; });
    s = s.filter(function (x) { return !X[x[0]]; });
    return { e: e, t: t, s: s, i: ic };
  })();
  var RVCSS = ".msrv{padding:36px 0 30px;clear:both;width:100%;max-width:100vw;contain:inline-size}.msrv-in{max-width:min(1166px,100vw);margin:0 auto;padding:0 15px}.msrv-head{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-bottom:16px}.msrv-cta{display:flex;gap:10px;flex-wrap:wrap}.msrv-strip{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 0}.msrv-col{flex:0 0 auto;max-width:100%;display:flex;flex-direction:column;gap:10px;justify-content:center;align-items:center;scroll-snap-align:start;background:#fff;border-radius:12px;padding:14px}.msrv-src{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:#444;padding-top:5px;line-height:1.2}.msrv.n .msrv-strip{gap:10px;scroll-snap-type:x mandatory}.msrv.n .msrv-card{flex:0 0 100%;scroll-snap-align:start;background:#fff;border-radius:10px;padding:12px;display:flex;flex-direction:column;justify-content:center;gap:10px}.msrv-nav{display:flex;justify-content:center;align-items:center;gap:14px;margin:10px 0 2px}.msrv-wb{background:#1f2c34;color:#e9edef;border-radius:8px;padding:7px 9px 15px;font-size:var(--msrv-fs,11px);line-height:1.38;position:relative;font-family:\"Segoe UI\",Helvetica,Arial,sans-serif;word-wrap:break-word}.msrv-ig{display:flex;gap:7px;padding:4px 2px;font-size:var(--msrv-fs,11px);line-height:1.38;color:#262626;font-family:-apple-system,\"Segoe UI\",Helvetica,Arial,sans-serif}.msrv-m{position:fixed;inset:0;background:rgba(20,23,31,.6);z-index:100000;display:none;align-items:flex-start;justify-content:center;overflow-y:auto;padding:24px 12px}html.msl .msrv h2{text-align:left!important;font-size:24px!important;color:#13294b!important}html.msl .msrv h2+p{text-align:left!important}.msrv *{box-sizing:border-box}.msrv-head h2{margin:0 0 4px}.msrv-head p{margin:0;color:#444;font-size:15px}.msrv-b{font:inherit;font-weight:600;font-size:14px;border-radius:99px;padding:11px 22px;cursor:pointer;border:2px solid #13294a;text-decoration:none!important;display:inline-flex;align-items:center;justify-content:center;line-height:1.2}.msrv-b.f{background:#13294a;color:#fff!important}.msrv-b.o{background:transparent;color:#13294a!important}.msrv-hs{position:relative;padding:0 50px}.msrv-arr{position:absolute;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;border:0;background:#13294a;color:#fff;font-size:20px;line-height:1;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25);padding:0;display:flex;align-items:center;justify-content:center}.msrv-arr.l{left:0}.msrv-arr.r{right:0}.msrv-c{max-width:100%}.msrv-c img{display:block;width:100%;height:auto;border-radius:6px}.msrv-src svg{width:14px;height:14px;flex:0 0 auto}.msrv-src b{font-weight:600;color:#14171f}.msrv-dt{color:#777}.msrv-dt:before{content:\"·\";margin-right:5px}.msrv.c .msrv-head{flex-direction:column;align-items:center;text-align:center}.msrv.c .msrv-head p{margin-bottom:4px}.msrv-note{text-align:center;font-size:13px;color:#444;margin:12px 0 0}.msrv.n{padding:20px 0 18px}.msrv.n .msrv-head{display:block;text-align:center;margin-bottom:12px}.msrv.n .msrv-head p{font-size:13.5px;color:#555}.msrv.n .msrv-hs{padding:0}.msrv.n .msrv-src{font-size:10.5px}.msrv.n .msrv-src svg{width:13px;height:13px}.msrv-nav .msrv-arr{position:static;transform:none;width:32px;height:32px;font-size:17px}.msrv-nav span{font-size:12px;color:#666}.msrv.n .msrv-cta{justify-content:center;margin-top:12px}.msrv.n .msrv-b{padding:9px 16px;font-size:13px}.msrv-wb .tm{position:absolute;right:7px;bottom:3px;font-size:.78em;color:#8696a0}.msrv-ig+.msrv-ig{margin-top:6px}.msrv-ig .av{flex:0 0 2em;height:2em;border-radius:50%;background:#c7c7c7}.msrv-ig b{font-weight:600}.msrv-ig .mt{color:#8e8e8e;font-size:.85em}.msrv-tr{font-size:10.5px;color:#777;margin-top:2px}.msrv-lk{font:inherit;font-size:inherit;color:#13294a;background:none;border:0;padding:0;text-decoration:underline;cursor:pointer}.msrv-shot{display:none;width:100%;border-radius:6px;margin-top:4px}.msrv-card.open .msrv-shot{display:block}.msrv-m.on{display:flex}.msrv-mb{background:#ebebe9;border-radius:16px;max-width:600px;width:100%;padding:20px;position:relative}.msrv-mb h3{margin:0 0 12px;color:#13294a}.msrv-mb .it{background:#fff;border-radius:10px;padding:10px;margin-bottom:10px}.msrv-mb .it img{display:block;width:100%;border-radius:6px}.msrv-x{position:absolute;right:12px;top:10px;width:34px;height:34px;border-radius:50%;border:0;background:#fff;font-size:20px;cursor:pointer;line-height:1}";
  var RVWA = 'https://wa.me/5493816155468?text=' + encodeURIComponent('Hola! Quiero contarles cómo me fue con mi localizador MySearch 🙂');
  function rvU(k) { return 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-resena-' + k + '.webp'; }
  function rvB(s) { return esc(s).replace(/\n/g, '<br>'); }
  function rvS(a, t) { return '<span class="msrv-src">' + RV.i[a] + '<b>' + (a == 'ig' ? 'Instagram' : 'WhatsApp') + '</b><span class="msrv-dt">' + t + '</span></span>'; }
  function rvHtml(m) {
    var h = '<h2 style="font-family:\'Plus Jakarta Sans\',Inter,sans-serif;font-size:24px;color:#13294b;font-weight:800;text-transform:none;letter-spacing:-.02em">Lo que nos escriben</h2><p>' +
      (m == 'n' ? 'Mensajes y comentarios reales.' : 'Mensajes de WhatsApp y comentarios de Instagram, tal cual llegaron. Deslizá para ver más →') + '</p>';
    var cta = '<div class="msrv-cta"><button class="msrv-b o" type="button" data-msb-all>Ver todas</button><a class="msrv-b f" href="' + RVWA + '" target="_blank" rel="noopener">Escribí tu reseña</a></div>';
    if (m == 'w') {
      return '<div class="msrv-in"><div class="msrv-head"><div>' + h + '</div>' + cta + '</div><div class="msrv-hs"><button class="msrv-arr l" type="button" data-msb-sc="-1" aria-label="Anterior">‹</button><div class="msrv-strip">' +
        RV.e.map(function (col) {
          return '<div class="msrv-col">' + col.map(function (x) {
            return '<div class="msrv-c" style="width:' + x[3] + 'px"><img src="' + rvU(x[0]) + '" alt="Mensaje de un cliente por ' + (x[1] == 'ig' ? 'Instagram' : 'WhatsApp') + '" width="' + x[3] + '" height="' + x[4] + '" loading="lazy">' + rvS(x[1], x[2]) + '</div>';
          }).join('') + '</div>';
        }).join('') + '</div><button class="msrv-arr r" type="button" data-msb-sc="1" aria-label="Siguiente">›</button></div><p class="msrv-note">Los publicamos todos, también los críticos.</p></div>';
    }
    return '<div class="msrv-in"><div class="msrv-head">' + h + '</div><div class="msrv-hs"><div class="msrv-strip">' + RV.t.map(function (x) {
      if (x.t == 'img') return '<div class="msrv-card"><div><img src="' + rvU(x.k) + '" alt="Mensaje de un cliente" style="width:100%;display:block;border-radius:6px" loading="lazy"><div>' + rvS(x.s, x.d) + '</div></div></div>';
      if (x.t == 'pair') return '<div class="msrv-card">' + x.it.map(function (y) { return '<div><img src="' + rvU(y[0]) + '" alt="" style="width:' + y[3] + '%;display:block;border-radius:6px" loading="lazy"><div>' + rvS(y[1], y[2]) + '</div></div>'; }).join('') + '</div>';
      return '<div class="msrv-card"><div>' + (x.t == 'wa' ? '<div class="msrv-wb">' + rvB(x.tx) + '<span class="tm">' + x.time + '</span></div>' :
        x.cs.map(function (c) { return '<div class="msrv-ig"><span class="av"></span><div><b>' + rvB(c[0]) + '</b> <span class="mt">' + c[1] + '</span><div>' + rvB(c[2]) + '</div><div class="mt">Responder</div></div></div>'; }).join('')) +
        '<div>' + rvS(x.t == 'wa' ? 'wa' : 'ig', x.d) + '</div><div class="msrv-tr">Texto copiado tal cual del mensaje original · <button class="msrv-lk" type="button" data-msb-shot>ver captura</button></div><img class="msrv-shot" src="' + rvU(x.k) + '" alt="Captura original" loading="lazy"></div></div>';
    }).join('') + '</div><div class="msrv-nav"><button class="msrv-arr" type="button" data-msb-sc="-1" aria-label="Anterior">‹</button><span>Deslizá</span><button class="msrv-arr" type="button" data-msb-sc="1" aria-label="Siguiente">›</button></div></div>' + cta + '</div>';
  }
  function rvModal() {
    var e = d.getElementById('msb-rm');
    if (!e) {
      e = d.createElement('div'); e.id = 'msb-rm'; e.className = 'msrv-m';
      e.innerHTML = '<div class="msrv-mb"><button class="msrv-x" type="button" aria-label="Cerrar" data-msb-close>×</button><h3>Lo que nos escriben</h3>' + RV.s.map(function (x) {
        return '<div class="it"><img src="' + rvU(x[0]) + '" alt="" loading="lazy">' + rvS(x[1], x[2]) + '</div>';
      }).join('') + '<p class="msrv-note">Los publicamos todos, también los críticos.</p></div>';
      d.body.appendChild(e);
    }
    return e;
  }
  function rvFs(s) {
    if (!s.classList.contains('n')) return;
    var st = s.querySelector('.msrv-strip'), w = st ? st.clientWidth - 24 : 0;
    if (w > 0) s.style.setProperty('--msrv-fs', Math.max(10, Math.min(15, w / 458 * 15)).toFixed(2) + 'px');
  }
  var rvSt = d.createElement('style'); rvSt.id = 'msb-rcss'; rvSt.textContent = RVCSS + 'html.msnuevo section.msrv[data-msrv-at="ficha"]{display:none!important}'; d.head.appendChild(rvSt);
  d.addEventListener('click', function (ev) {
    var t = ev.target; if (!t || !t.closest) return;
    var sc = t.closest('[data-msb-sc]');
    if (sc) { var st = sc.closest('.msrv-hs').querySelector('.msrv-strip'); st.scrollBy({ left: +sc.getAttribute('data-msb-sc') * st.clientWidth * .85, behavior: 'smooth' }); return; }
    var sh = t.closest('[data-msb-shot]');
    if (sh) { var c = sh.closest('.msrv-card'); c.classList.toggle('open'); sh.textContent = c.classList.contains('open') ? 'ocultar captura' : 'ver captura'; return; }
    if (t.closest('[data-msb-all]')) { rvModal().classList.add('on'); return; }
    if (t.closest('[data-msb-close]') || t.id === 'msb-rm') { var m = d.getElementById('msb-rm'); if (m) m.classList.remove('on'); return; }
    // "Ver qué dicen" de "MS prueba social": lleva a esta sección
    if (t.closest('#mspx .go')) {
      var s = d.querySelector('[data-msb-rv]');
      if (s) { ev.preventDefault(); ev.stopImmediatePropagation(); s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    }
  }, true);
  function resenas() {
    if ((P.corta || P.acc) && !kFallo) { var g = d.querySelector('#mspx .go[data-msrv-all]'); if (g) g.removeAttribute('data-msrv-all'); return; }
    var A = d.getElementById('msb-a'), ds = d.getElementById('product-description');
    var w = d.getElementById('msb-r');
    if (!w && !A && !ds) return;
    if (!w) {
      w = d.createElement('div'); w.id = 'msb-r'; w.className = P.fuera ? '' : 'w-100 px-3';
      // Localizador: antes de las preguntas (los videos van antes que esto); resto: después de ellas, antes de la descripción.
      if (A && P.rvAntes) A.parentNode.insertBefore(w, A);
      else if (A) A.parentNode.insertBefore(w, A.nextSibling);
      else ds.parentNode.insertBefore(w, ds);
    }
    var m = w.clientWidth >= 700 ? 'w' : 'n';
    if (w.clientWidth && w.getAttribute('data-m') !== m) {
      w.setAttribute('data-m', m);
      w.innerHTML = '<section class="msrv' + (m == 'n' ? ' n' : '') + ' c" data-msrv="' + m + '" data-msb-rv="' + m + '" style="background:transparent">' + rvHtml(m) + '</section>';
    }
    var s = w.firstChild; if (s && s.nodeType === 1) rvFs(s);
    var go = d.querySelector('#mspx .go[data-msrv-all]'); if (go) go.removeAttribute('data-msrv-all');
  }
  addEventListener('resize', function () { try { resenas(); } catch (e) {} });

  function todo() { try { poner(); resenas(); ocultar(); } catch (e) {} }
  todo();
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', todo);
  var t;
  new MutationObserver(function (m) {
    var fuera = false;
    for (var i = 0; i < m.length; i++) if (!(m[i].target.closest && m[i].target.closest('#msb-a,#msb-b,#msb-p,#msb-al,#msb-r,#msb-rm,#msb-l,#msb-t,#msb-w,#msb-iz'))) { fuera = true; break; }
    if (!fuera) return;
    clearTimeout(t); t = setTimeout(todo, 120);
  }).observe(d.body || H, { childList: true, subtree: true });
}();

} catch (e) { if (window.console) console.error('ms.js: ficha-bloques.js', e); }

/* ---- ficha-videos.js ---- */
try {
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

} catch (e) { if (window.console) console.error('ms.js: ficha-videos.js', e); }

/* ---- carrito-nuevo.js ---- */
try {
/* My Search · Carrito nuevo (carrito lateral y /comprar/), sin Wigy. Corre solo con window.msNuevo.
   Dibuja su propia lista a partir de los renglones del tema (que quedan ocultos): el kit es UN renglón con su precio
   real (lista − 3x2 de sus localizadores − descuento del kit) y lo que se suma aparte va en renglones propios con su
   precio, así los números suman a la vista hasta el total. Las cantidades se cambian con las funciones del tema
   (LS.changeQuantity) y lo que se borra va en un solo pedido. Barra con los dos hitos (envío gratis y 3 cuotas), total por
   transferencia, "Agregando…" mientras carrito-lateral.js agrega, y hasta dos sugerencias que no repiten lo que ya está.
   Falla abierta: si algo tira excepción o los números no cuadran con el subtotal del tema, se saca lo propio y se ve el
   carrito del tema. */
!function () {
  if (!window.msNuevo) return;
  var d = document, de = d.documentElement;

  var CFG = {
    envio: 95000, cuotas: 145000, transf: 0.10, kitNombre: 'Kit Navidad',
    ids: { L: 334471967, T: 375874883, P3: 383780051, KT: 383743858, K: 334472124, F: 375889757, C: 375890360, P: 334472039, G: 334472089 },
    slugs: { L: 'localizador-mysearch', T: 'tarjeta-localizadora-mysearch-1pxep', K: 'key-tag', F: 'funda-imantada-para-localizador-mysearch-1rekf',
      C: 'cargador-inalambrico-mysearch-83pei', P: 'collar-perro', G: 'collar-gato' },
    nombres: { L: 'Localizador MySearch', T: 'Tarjeta localizadora', KT: 'Tarjeta localizadora', K: 'Key Tag', F: 'Funda imantada', C: 'Cargador inalámbrico', P: 'Collar para perro', G: 'Collar para gato' },
    razones: {
      F: 'Para el auto: se pega al metal.',
      K: 'Para colgarlo en tus llaves.',
      P: 'Collar con lugar para el localizador.',
      G: 'Collar con lugar para el localizador.',
      C: 'Para cargar la tarjeta sin cables.',
      T: 'Entra en cualquier billetera.',
      L: 'Los accesorios se usan con un localizador.'
    },
    colores: { negro: '#111114', azul: '#1d4a9c', rosa: '#f2a7c3', rojo: '#d62d36', blanco: '#ffffff', gris: '#9aa0a8', verde: '#2e8b57', celeste: '#8ec9ee', amarillo: '#f2c94c', violeta: '#7a4fb5', marron: '#7a5230', naranja: '#ef8a2a' },
    porUso: { auto: 'F', llaves: 'K', 'mascota-perro': 'P', 'mascota-gato': 'G', billetera: 'T' },
    preferida: { K: 'Negro' },
    vaciosVer: [['Ver el localizador', '/productos/localizador-mysearch/'], ['Ver la tarjeta', '/productos/tarjeta-localizadora-mysearch-1pxep/']]
  };
  var PORTA = ['K', 'F', 'P', 'G'];

  var P = 'html.msn-on .msn-c ', Q = 'html.msn-on .msn-l ';
  var css = ':root{--ms-azul:#13294b;--ms-azul-hondo:#0c1c36;--ms-azul-70:#5a6880;--ms-azul-45:#8d97a8;--ms-linea:rgba(19,41,75,.09);--ms-linea-2:rgba(19,41,75,.16);--ms-fondo:#f7f5ef;--ms-hueso:#efece3;--ms-lima:#d6f367;--ms-rojo:#E3262F;--ms-ok:#1f8a4c;--ms-s1:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);--ms-s-btn:inset 0 1px 0 rgba(255,255,255,.10),0 8px 20px -8px rgba(19,41,75,.55);--ms-ease:cubic-bezier(.2,.7,.2,1)}' +
    'html.msn-on .ms-meta,html.msn-on .ms-transf,html.msn-on .js-payment-discount-price-cart-container,html.msn-on .js-ship-free-rest,html.msn-on .mscx,html.msn-on .js-empty-ajax-cart .alert,.msn-h{display:none!important}' +
    Q + '.js-ajax-cart-list>.js-cart-item,' + Q + '.js-ajax-cart-list>.js-nubesdk-slot,' + Q + '.cart-subtotal,' + Q + '.cart-discounts-container{display:none!important}' +
    '.msn-meta,.msn-lista,.msn-cargando,.msn-res,.msn-transf,.msn-tnota,.msn-sugs,.msn-vacio{box-sizing:border-box;max-width:100%;font-family:Inter,sans-serif;color:var(--ms-azul);overflow-wrap:anywhere}' +
    /* meta: pista con los dos hitos (envío gratis y 3 cuotas) y un punto donde está el carrito */
    '.msn-meta{margin:12px 0 4px;padding:13px 14px 12px;background:#fff;border:1px solid var(--ms-linea);border-radius:12px}#modal-cart .msn-meta{margin:12px 16px 4px}' +
    '.msn-meta .m1{margin:0 0 16px;font:500 13.5px/1.35 Inter,sans-serif}.msn-meta b{font-weight:700}' +
    '.msn-meta .pista{position:relative;height:6px;margin:0 15px 30px 4px;border-radius:3px;background:var(--ms-hueso)}' +
    '.msn-meta .pista>i{position:absolute;left:0;top:0;bottom:0;width:0;border-radius:3px;background:var(--ms-azul);transition:width .6s var(--ms-ease)}' +
    '.msn-meta .pista>i:after{content:"";position:absolute;right:-7px;top:50%;width:14px;height:14px;margin-top:-7px;box-sizing:border-box;border:3px solid var(--ms-azul);border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(19,41,75,.25)}' +
    '.msn-meta.ok .pista>i{background:var(--ms-ok)}.msn-meta.ok .pista>i:after{display:none}' +
    '.msn-meta .hito{position:absolute;top:50%;z-index:1;display:grid;place-items:center;width:32px;height:32px;margin:-16px 0 0 -16px;box-sizing:border-box;border:1.5px solid var(--ms-linea-2);border-radius:50%;background:#fff;color:var(--ms-azul-45);transition:background-color .3s,border-color .3s,color .3s}' +
    '.msn-meta .hito svg{width:17px;height:17px}' +
    '.msn-meta .hito small{position:absolute;top:36px;left:50%;transform:translateX(-50%);white-space:nowrap;font:600 11px/1.2 Inter,sans-serif;color:var(--ms-azul-70)}.msn-meta .hito.h2 small{left:auto;right:-4px;transform:none}' +
    '.msn-meta .hito.ok{border-color:var(--ms-ok);background:var(--ms-ok);color:#fff;animation:msn-pop .45s var(--ms-ease)}.msn-meta .hito.ok small{color:var(--ms-ok)}' +
    '@keyframes msn-pop{0%{transform:scale(.6)}60%{transform:scale(1.15)}100%{transform:scale(1)}}' +
    /* encabezado del lateral */
    'html.msn-on #modal-cart .modal-header{display:flex;align-items:center;min-height:56px;padding:0 8px 0 16px;background:var(--ms-fondo);border-bottom:1px solid var(--ms-linea)}' +
    'html.msn-on #modal-cart .modal-header>.row{flex:1;flex-wrap:nowrap;align-items:center;margin:0}' +
    'html.msn-on #modal-cart .modal-header .col-2{flex:none;max-width:none;width:auto;padding:0}' +
    'html.msn-on #modal-cart .modal-header a.js-modal-close{display:flex;align-items:center;justify-content:center;width:40px;height:40px;color:var(--ms-azul)}' +
    'html.msn-on #modal-cart .modal-header a.js-modal-close svg{width:20px;height:20px}' +
    '.msn-hd{font:700 18px/1.2 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;color:var(--ms-azul)}.msn-hd span{font:500 16px/1 Inter,sans-serif;color:var(--ms-azul-70);margin-left:4px}' +
    '@media(min-width:768px){html.msn-on #modal-cart.modal-right{width:420px;max-width:100vw;box-shadow:-16px 0 48px -12px rgba(19,41,75,.25)}}' +
    /* agregando */
    '@keyframes msn-gira{to{transform:rotate(360deg)}}' +
    '.msn-cargando{display:flex;align-items:center;gap:10px;margin:8px 0 0;padding:12px 14px;border-radius:12px;background:var(--ms-hueso);font:600 14px/1.3 Inter,sans-serif}#modal-cart .msn-cargando{margin:8px 16px 0}' +
    '.msn-cargando i{flex:none;width:18px;height:18px;box-sizing:border-box;border:2px solid var(--ms-linea-2);border-top-color:var(--ms-azul);border-radius:50%;animation:msn-gira .8s linear infinite}' +
    /* lista propia */
    '.msn-lista{display:flex;flex-direction:column;transition:opacity .15s}#modal-cart .msn-lista{padding:0 16px}.msn-lista.ocupado{opacity:.5;pointer-events:none}' +
    '.msn-r.sale{opacity:0;transform:translateX(24px);transition:opacity .2s,transform .2s}.msn-r.sale.fuera{display:none}' +
    '.msn-agr .msn-lista,.msn-agr .msn-sug button.sum,.msn-act .msn-sug button.sum,.msn-agr .js-ajax-cart-submit,.msn-act .js-ajax-cart-submit{pointer-events:none;opacity:.5}' +
    '.msn-res,.cart-total,.msn-transf{transition:opacity .15s}.msn-act .msn-res,.msn-act .cart-total,.msn-act .msn-transf,.msn-act .msn-meta{opacity:.45}' +
    '.msn-r{display:flex;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid var(--ms-linea)}' +
    '.msn-r .im{flex:none;display:block;width:60px;height:60px;box-sizing:border-box;border:1px solid var(--ms-linea);border-radius:10px;background:#fff;overflow:hidden}' +
    '.msn-r .im img{display:block;width:100%;height:100%;box-sizing:border-box;padding:4px;object-fit:contain}' +
    '.msn-r .tx{flex:1 1 auto;min-width:0}' +
    '.msn-r .nm{display:block;font:700 14.5px/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul);text-decoration:none}' +
    '.msn-r .vr{display:block;margin-top:2px;font:400 12.5px/1.35 Inter,sans-serif;color:var(--ms-azul-70)}' +
    '.msn-r .pz{display:flex;align-items:baseline;flex-wrap:wrap;gap:0 6px;margin-top:6px}.msn-r .pz b{font:700 15px/1.2 "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums}' +
    '.msn-r .pz s{font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-45)}' +
    '.msn-r .ah{display:block;margin-top:3px;font:600 12.5px/1.3 Inter,sans-serif;color:var(--ms-ok)}' +
    '.msn-r .ch{display:inline-block;max-width:100%;margin:0 0 4px;padding:2px 6px;border-radius:4px;background:var(--ms-lima);font:700 10px/14px Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase}' +
    '.msn-r .msn-ac{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}' +
    '.msn-st{display:inline-flex;align-items:center;height:34px;box-sizing:border-box;border:1.5px solid var(--ms-linea-2);border-radius:10px;background:#fff}' +
    '.msn-st button{display:grid;place-items:center;width:32px;height:31px;padding:0;border:0;background:none;color:var(--ms-azul);cursor:pointer}.msn-st button svg{width:14px;height:14px}.msn-st button[disabled]{opacity:.3;cursor:default}' +
    '.msn-st span{min-width:20px;text-align:center;font:600 14px/1 Inter,sans-serif;font-variant-numeric:tabular-nums}' +
    '.msn-r .qt{padding:3px 2px;border:0;background:none;font:500 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-45);text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    '@media(hover:hover){.msn-r .qt:hover{color:var(--ms-azul)}.msn-st button:not([disabled]):hover{background:#f1f4f9}}' +
    '.msn-r.kit{margin:12px 0 4px;padding:12px;border:1.5px solid var(--ms-azul);border-radius:14px;background:#fff}' +
    '.msn-r .kim{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:2px;padding:3px}.msn-r .kim img{padding:1px}.msn-r .kim img:first-child{grid-row:span 2}' +
    '.msn-r .kb{display:inline-block;margin:0 0 4px;height:20px;padding:0 7px;border-radius:4px;background:var(--ms-rojo);color:#fff;font:700 10.5px/20px Inter,sans-serif;letter-spacing:.05em;text-transform:uppercase}' +
    /* compactación de los renglones del tema, por si se ve el del tema */
    P + '.js-cart-item{border:0!important;border-bottom:1px solid var(--ms-linea)!important;border-radius:0!important;margin:0!important;background:none!important}' +
    P + '.form-quantity{border:1.5px solid var(--ms-linea-2)!important;border-radius:10px!important;width:auto!important}' + P + '.form-quantity>.row{flex-wrap:nowrap!important}' +
    /* sugerencias */
    '.msn-sugs{margin:16px 0 8px}#modal-cart .msn-sugs{margin:16px 16px 8px}' +
    '.msn-sugs .s-l{margin:0 0 8px;font:700 14px/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)}' +
    '.msn-sug{display:flex;align-items:center;gap:10px;min-width:0;margin:0 0 8px;padding:10px 12px 10px 10px;background:#fff;border:1px solid var(--ms-linea);border-radius:14px}' +
    '.msn-sug img{flex:none;width:52px;height:52px;padding:4px;box-sizing:border-box;border-radius:10px;object-fit:contain;background:#faf8f4}' +
    '.msn-sug .s-t{flex:1 1 auto;min-width:0}.msn-sug .s-t b{display:block;font:700 14.5px/1.25 "Plus Jakarta Sans",Inter,sans-serif}' +
    '.msn-sug .s-t span.h{display:block;margin-top:2px;font:400 12.5px/1.35 Inter,sans-serif;color:var(--ms-azul-70)}' +
    '.msn-sug .s-p{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}.msn-sug .s-p em{font:700 14.5px/1 "Plus Jakarta Sans",Inter,sans-serif;font-style:normal;font-variant-numeric:tabular-nums}.msn-sug .s-p em.gr{color:var(--ms-ok)}' +
    '.msn-sug .sw{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:6px}.msn-sug .sw small{font:500 12.5px/1 Inter,sans-serif;color:var(--ms-azul)}' +
    '.msn-sug .sw button{flex:none;width:24px;height:24px;padding:0;border:1px solid var(--ms-linea-2);border-radius:50%;cursor:pointer;transition:box-shadow .16s var(--ms-ease)}' +
    '.msn-sug .sw button[aria-checked=true]{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--ms-azul)}' +
    '.msn-sug select{appearance:none;-webkit-appearance:none;max-width:100%;height:36px;margin-top:6px;padding:0 32px 0 10px;border:1.5px solid var(--ms-linea-2);border-radius:10px;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%2313294b%27 stroke-width=%271.75%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E") no-repeat right 10px center/14px;color:var(--ms-azul);font:500 13.5px/1 Inter,sans-serif}' +
    '.msn-sug button.sum{flex:none;min-height:40px;padding:0 14px;border:1.5px solid var(--ms-azul);border-radius:10px;background:#fff;color:var(--ms-azul);font:700 14px/1 "Plus Jakarta Sans",Inter,sans-serif;cursor:pointer;white-space:nowrap;transition:background-color .16s var(--ms-ease),color .16s var(--ms-ease)}' +
    '@media(hover:hover){.msn-sug button.sum:hover{background:var(--ms-azul);color:#fff}}.msn-sug button.sum:active{transform:scale(.98)}' +
    '.msn-sug button.sum[disabled]{background:var(--ms-azul);color:#fff;cursor:progress}' +
    '.msn-sug button:focus-visible,.msn-lista button:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}' +
    /* totales */
    'html.msn-on #modal-cart .cart-totals-container{padding:0 16px}html.msn-on #modal-cart .cart-totals-container .cart-totals-container{padding:0}' +
    '.msn-res div{display:flex;justify-content:space-between;gap:12px;padding:3px 0;font:400 14px/1.4 Inter,sans-serif;color:var(--ms-azul-70)}.msn-res div span:last-child{flex:none;font-weight:500;color:var(--ms-azul);font-variant-numeric:tabular-nums}' +
    '.msn-res div.dto,.msn-res div.dto span:last-child{color:var(--ms-ok)}' +
    P + '.cart-shipping-costs-container{font:400 14px/1.4 Inter,sans-serif!important;color:var(--ms-azul-70)}' +
    P + '.cart-shipping-costs-price{font:500 14px/1.4 Inter,sans-serif!important;font-variant-numeric:tabular-nums;color:var(--ms-azul);opacity:1!important}' +
    P + '.cart-total{display:flex;align-items:baseline;justify-content:space-between;margin:10px 0 8px!important;padding-top:12px;border-top:1px solid var(--ms-linea)}' +
    P + '.cart-total-label{font:700 17px/1.2 "Plus Jakarta Sans",Inter,sans-serif!important;color:var(--ms-azul)}' +
    P + '.cart-total-price{font:800 22px/1.1 "Plus Jakarta Sans",Inter,sans-serif!important;font-variant-numeric:tabular-nums;letter-spacing:-.01em;color:var(--ms-azul);width:auto;flex:none;padding:0 2px}' +
    '.msn-transf{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 4px;padding:10px 12px;border-radius:10px;background:rgba(31,138,76,.08);font:600 14px/1.3 Inter,sans-serif}' +
    '.msn-transf b{flex:none;font:800 19px/1.1 "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums;color:var(--ms-ok)}' +
    '.msn-tnota{margin:0 0 12px;font:400 12.5px/1.35 Inter,sans-serif;color:var(--ms-azul-70)}' +
    'html.msn-on #modal-cart .js-ajax-cart-submit{margin-left:0;margin-right:0}' +
    'html.msn-on #modal-cart .js-ajax-cart-submit .btn-primary{box-sizing:border-box;height:56px;border:0;border-radius:10px;background:var(--ms-azul);color:#fff;font:700 17px/1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;box-shadow:var(--ms-s-btn);transition:background-color .16s var(--ms-ease),transform .16s var(--ms-ease)}' +
    '@media(hover:hover){html.msn-on #modal-cart .js-ajax-cart-submit .btn-primary:hover{background:var(--ms-azul-hondo)}}html.msn-on #modal-cart .js-ajax-cart-submit .btn-primary:active{transform:scale(.98)}' +
    'html.msn-on #modal-cart a.btn-link.js-modal-close{display:inline-flex;align-items:center;min-height:44px;font:600 14px/1 Inter,sans-serif;color:var(--ms-azul);text-decoration:none}' +
    '@media(hover:hover){html.msn-on #modal-cart a.btn-link.js-modal-close:hover{text-decoration:underline;text-underline-offset:4px}}' +
    '@keyframes msn-lima{from{background-color:var(--ms-lima)}to{background-color:transparent}}.msn-blink{animation:msn-lima .3s ease-out;border-radius:4px}' +
    '@media(prefers-reduced-motion:reduce){.msn-blink,.msn-meta .pista>i,.msn-meta .hito,.msn-cargando i,.msn-r.sale{animation:none;transition:none}}' +
    /* vacío */
    '.msn-vacio{display:flex;flex-direction:column;align-items:center;text-align:center;padding:40px 16px}.msn-vacio svg{width:32px;height:32px;color:var(--ms-azul-45);margin-bottom:12px}' +
    '.msn-vacio p{margin:0 0 8px;font:700 17px/1.3 "Plus Jakarta Sans",Inter,sans-serif;color:var(--ms-azul)}' +
    '.msn-vacio a{display:inline-flex;align-items:center;min-height:44px;font:600 14px/1 Inter,sans-serif;color:var(--ms-azul);text-decoration:none}' +
    '@media(hover:hover){.msn-vacio a:hover{text-decoration:underline;text-underline-offset:4px}}' +
    '@media(max-width:340px){.msn-sug{flex-wrap:wrap}.msn-sug .s-p{flex-direction:row;align-items:center;width:100%;justify-content:space-between}}';
  var st = d.createElement('style'); st.textContent = css; (d.head || de).appendChild(st);

  function num(t) {
    var m = (t || '').replace(/\s/g, '').match(/\$([\d.]+)(,(\d{1,2}))?/);
    return m ? +m[1].replace(/\./g, '') + (m[3] ? +('0.' + m[3]) : 0) : 0;
  }
  function txt(el) { return el ? (el.textContent || '').trim() : ''; }
  function plata(n) { return '$' + Math.round(n).toLocaleString('es-AR'); }
  function visible(el) { return !!(el && el.getClientRects().length); }
  function uso() { try { return localStorage.getItem('msuso') || ''; } catch (e) { return ''; } }
  function cel(v) { return v === 'iOS' ? 'iPhone' : v; }
  function poner(el, h) { if (el._h !== h) { el.innerHTML = h; el._h = h; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function svg(p, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 1.75) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var CAMION = svg('<path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17.5" cy="17.5" r="1.7"/>');
  var TARJ = svg('<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>');
  var MAS = svg('<path d="M12 5v14M5 12h14"/>', 2), MENOS = svg('<path d="M5 12h14"/>', 2);
  var BOLSA = svg('<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>');

  /* Lectura del carrito del tema */
  function claveDe(pid) {
    for (var k in CFG.ids) if (CFG.ids[k] === pid) return k;
    return null;
  }
  function leer(ctx) {
    return [].map.call(ctx.querySelectorAll('.js-cart-item'), function (el) {
      var m = (el.getAttribute('data-store') || '').match(/cart-item-(\d+)/), pid = m ? +m[1] : 0, k = claveDe(pid);
      var qi = el.querySelector('.js-cart-quantity-input'), q = parseInt(qi && qi.value, 10);
      if (!(q >= 1)) throw new Error('cantidad ilegible');
      var a = el.querySelector('[data-component="line-item.name"] a'), sv = el.querySelector('[data-component="name.short-variant-name"]');
      var vt = txt(sv).replace(/^\(|\)$/g, '');
      var v = /\b(ios|iphone)\b/i.test(vt) ? 'iOS' : /\bandroid\b/i.test(vt) ? 'Android' : '';
      var sub = num(txt(el.querySelector('.js-cart-item-subtotal')));
      var ce = el.querySelector('.js-cart-item-subtotal-compare-price'), cc = ce && ce.parentNode;
      var cmp = ce && !(cc && cc.style.display === 'none') ? num(txt(ce)) : 0;
      var img = el.querySelector('img'), mb = el.querySelector('[data-component="quantity.minus"]');
      return {
        id: el.getAttribute('data-item-id'), pid: pid, k: k, q: q, v: v, vt: vt, nom: (k && CFG.nombres[k]) || txt(a), href: a ? a.href : '',
        img: img ? (img.currentSrc || img.src) : '', unit: sub / q, cmpU: cmp > sub ? cmp / q : 0,
        lab: (function (e) { return e && e.style.display !== 'none' && !(e.parentNode && e.parentNode.style && e.parentNode.style.display === 'none') ? txt(e) : ''; })(el.querySelector('.js-cart-item-promotion-label')), modal: !mb || /true/.test(mb.getAttribute('onclick') || '')
      };
    });
  }
  function estado(ls) {
    var S = { L: 0, T: 0, P3: 0, KT: 0, K: 0, F: 0, C: 0, P: 0, G: 0, v: { iOS: 0, Android: 0, '': 0 }, ult: '' };
    ls.forEach(function (l) {
      if (!l.k) return;
      S[l.k] += l.q;
      if (l.k === 'L') { S.v[l.v] += l.q; S.ult = l.v; }
    });
    S.kit = S.L >= 3 && S.KT >= 1 && S.K >= 2;
    S.tarjeta = S.T + S.P3 + S.KT > 0;
    S.porta = S.K + S.F + S.P + S.G;
    return S;
  }
  function promos(ctx) {
    var R = { d3: 0, dk: 0, otros: [], todo: 0 };
    [].forEach.call(ctx.querySelectorAll('.js-total-promotions-detail-row'), function (r) {
      // Al agregar por JS el tema usa .cart-promotion-detail/-number; al cargar la página, .cart-promotion-label/-price.
      var t = txt(r.querySelector('.cart-promotion-detail,.cart-promotion-label')).replace(/\s*:\s*$/, ''),
        m = num(txt(r.querySelector('.cart-promotion-number,.cart-promotion-price')));
      if (!m) return;
      R.todo += m;
      if (/3\s*[x×]\s*2/i.test(t)) R.d3 += m;
      else if (/^descuento\s*\$/i.test(t)) R.dk += m;
      else R.otros.push([t, m]);
    });
    return R;
  }

  /* Kit y extras: cuántos kits hay, qué unidades de cada renglón son del kit y cuánto vale cada parte */
  function armar(ls, S, R) {
    var n = S.kit ? Math.min(Math.floor(S.L / 3), S.KT, Math.floor(S.K / 2)) : 0;
    var falta = { L: 3 * n, KT: n, K: 2 * n }, kit = [], lista = 0, pL = 0;
    // El tema lista del renglón más nuevo al más viejo: el kit se arma con los más viejos, que son los que entraron
    // con él. Con el kit en negro y Key Tag azules sumados después, los azules son el extra.
    ls.slice().reverse().forEach(function (l) {
      var t = Math.min(l.q, falta[l.k] || 0);
      if (t) falta[l.k] -= t;
      l.kq = t; l.ex = l.q - t;
      if (t) { kit.push(l); lista += t * l.unit; if (l.k === 'L' && !pL) pL = l.unit; }
    });
    var d3k = Math.min(R.d3, n * pL), dk = n ? R.dk : 0;
    var A = { n: n, kit: kit, lista: lista, precio: lista - d3k - dk, d3: R.d3 - d3k, d3f: 0, otros: R.otros.slice() };
    if (!n && R.dk) A.otros.unshift(['Descuento', R.dk]);
    // El 3x2 que no se llevó el kit va en los renglones de localizadores: los de regalo caen en el más nuevo, que es el
    // que completó los 3. Si no cierra en unidades enteras, lo que sobra queda como renglón del resumen.
    ls.forEach(function (l) {
      l.dto = 0;
      if (l.k !== 'L' || l.ex <= 0 || l.unit <= 0 || A.d3 < l.unit - 2) return;
      var f = Math.min(l.ex, Math.floor((A.d3 + 2) / l.unit));
      l.dto = f * l.unit; A.d3 = Math.max(0, A.d3 - l.dto); A.d3f += l.dto;
    });
    A.filas = (n ? A.precio : 0) + ls.reduce(function (s, l) { return s + l.ex * l.unit - (l.dto || 0); }, 0);
    return A;
  }
  function composicion(A) {
    var L = A.kit.filter(function (l) { return l.k === 'L'; }), K = A.kit.filter(function (l) { return l.k === 'K'; });
    var nL = L.reduce(function (s, l) { return s + l.kq; }, 0), nK = K.reduce(function (s, l) { return s + l.kq; }, 0);
    var lt = L.length === 1 ? nL + ' localizadores' + (L[0].v ? ' para ' + cel(L[0].v) : '')
      : L.map(function (l, i) { return l.kq + (i ? '' : (l.kq > 1 ? ' localizadores' : ' localizador')) + ' para ' + cel(l.v || '?'); }).join(' y ');
    var cols = K.map(function (l) { return l.vt; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
    return lt + ', ' + (A.n > 1 ? A.n + ' tarjetas' : 'tarjeta') + ' y ' + nK + ' Key Tag' + (cols.length ? ' (' + cols.join(', ') + ')' : '');
  }
  function filaKit(A) {
    var por = function (k) { return A.kit.filter(function (l) { return l.k === k; })[0]; };
    var imgs = ['L', 'KT', 'K'].map(por).filter(Boolean).map(function (l) { return '<img alt="" src="' + esc(l.img) + '">'; }).join('');
    var ah = A.lista - A.precio, pct = A.lista ? Math.round(ah / A.lista * 100) : 0;
    var quitar = A.kit.map(function (l) { return [l.id, l.q - l.kq, l.modal ? 1 : 0]; });
    return '<div class="msn-r kit" data-kit="' + esc(JSON.stringify(quitar)) + '"><div class="im kim">' + imgs + '</div><div class="tx">' +
      (pct >= 5 ? '<span class="kb">' + pct + '% off</span>' : '') +
      '<span class="nm">' + esc(CFG.kitNombre) + (A.n > 1 ? ' ×' + A.n : '') + '</span><span class="vr">' + esc(composicion(A)) + '</span>' +
      '<span class="pz"><b>' + plata(A.precio) + '</b>' + (ah > 0 ? '<s>' + plata(A.lista) + '</s>' : '') + '</span>' +
      (ah > 0 ? '<span class="ah">Ahorrás ' + plata(ah) + '</span>' : '') +
      '</div><div class="msn-ac"><button type="button" class="qt" data-a="quitarkit">Quitar</button></div></div>';
  }
  function filaLinea(l, conKit) {
    var q = l.ex, dto = l.dto || 0, pr = q * l.unit - dto, cmp = dto ? q * l.unit : l.cmpU ? q * l.cmpU : 0;
    var vr = l.k === 'L' ? (l.v ? 'Para ' + cel(l.v) : '') : l.k === 'KT' ? '' : l.vt;
    if (conKit && l.kq) vr = (vr ? vr + ' · ' : '') + 'además del kit';
    var chip = l.k === 'L' && l.lab && !(conKit && l.kq) ? '<span class="ch">' + esc(l.lab) + '</span>' : '';
    return '<div class="msn-r" data-id="' + esc(l.id) + '" data-q="' + l.q + '" data-ex="' + q + '" data-m="' + (l.modal ? 1 : 0) + '">' +
      '<a class="im" href="' + esc(l.href) + '"><img alt="" src="' + esc(l.img) + '"></a><div class="tx">' + chip +
      '<a class="nm" href="' + esc(l.href) + '">' + esc(l.nom) + '</a>' + (vr ? '<span class="vr">' + esc(vr) + '</span>' : '') +
      '<span class="pz"><b>' + (dto && pr <= 0 ? 'Gratis' : plata(pr)) + '</b>' + (cmp > pr + 1 ? '<s>' + plata(cmp) + '</s>' : '') + '</span>' +
      (dto ? '<span class="ah">' + (pr <= 0 ? 'De regalo con el 3x2' : 'Ahorrás ' + plata(dto)) + '</span>' : '') + '</div>' +
      '<div class="msn-ac"><div class="msn-st"><button type="button" data-a="menos" aria-label="Uno menos"' + (q <= 1 && !l.kq ? ' disabled' : '') + '>' + MENOS + '</button>' +
      '<span>' + q + '</span><button type="button" data-a="mas" aria-label="Uno más">' + MAS + '</button></div>' +
      '<button type="button" class="qt" data-a="quitar">Quitar</button></div></div>';
  }
  // Lo que dibujamos tiene que dar el subtotal menos las promociones y también el total del tema sin el envío: si el
  // tema cambia cómo muestra una promoción y no la leemos, se ve su lista y no una con otros precios.
  function cuadra(ctx, A, R, prod) {
    var sub = num(txt(ctx.querySelector('.js-cart-subtotal')));
    var nuestro = A.filas - A.d3 - A.otros.reduce(function (s, o) { return s + o[1]; }, 0);
    return sub > 0 && Math.abs(nuestro - (sub - R.todo)) <= 2 && Math.abs(nuestro - prod) <= 2;
  }
  function pintarLista(ctx, ls, A) {
    var lista = ctx.querySelector('.js-ajax-cart-list');
    if (!lista) return false;
    var ml = ctx.querySelector('.msn-lista');
    if (!ml || ml.parentNode !== lista.parentNode) { if (ml) ml.remove(); ml = d.createElement('div'); ml.className = 'msn-lista'; lista.parentNode.insertBefore(ml, lista); }
    poner(ml, (A.n ? filaKit(A) : '') + ls.filter(function (l) { return l.ex > 0; }).map(function (l) { return filaLinea(l, A.n > 0); }).join(''));
    ml.classList.toggle('ocupado', ocupado > 0);
    ctx.classList.add('msn-l');
    return true;
  }
  function quitarLista(ctx) { sacar(ctx, '.msn-lista,.msn-res'); ctx.classList.remove('msn-l'); }
  function resumen(ctx, A) {
    var cont = ctx.querySelector('.cart-subtotals-container');
    if (!cont) return;
    var r = cont.querySelector('.msn-res');
    if (!r) { r = d.createElement('div'); r.className = 'msn-res'; cont.insertBefore(r, cont.firstChild); }
    var dkit = A.n ? A.lista - A.precio : 0;
    var h = '<div><span>Subtotal</span><span>' + plata(A.filas + dkit + A.d3f) + '</span></div>';
    if (dkit > 0) h += '<div class="dto"><span>Descuento ' + esc(CFG.kitNombre) + '</span><span>−' + plata(dkit) + '</span></div>';
    if (A.d3 + A.d3f > 0) h += '<div class="dto"><span>3x2 en localizadores</span><span>−' + plata(A.d3 + A.d3f) + '</span></div>';
    A.otros.forEach(function (o) { h += '<div class="dto"><span>' + esc(o[0]) + '</span><span>−' + plata(o[1]) + '</span></div>'; });
    poner(r, h);
  }

  /* Cambiar cantidades con el tema, de a una y esperando a que el tema la tome */
  var cola = Promise.resolve(), ocupado = 0, activos = 0;
  function ocupar(x) { ocupado = Math.max(0, ocupado + x); [].forEach.call(d.querySelectorAll('.msn-lista'), function (m) { m.classList.toggle('ocupado', ocupado > 0); }); }
  function actuar(x) { activos = Math.max(0, activos + x); [].forEach.call(d.querySelectorAll('.msn-c'), function (c) { c.classList.toggle('msn-act', activos > 0); }); }
  function encolar(job, fin) { cola = cola.then(job).then(fin, fin); }
  // El tema ignora un cambio mientras procesa el anterior: se espera a que tome cada uno y, si en 6 s no lo tomó, se le
  // pide de nuevo una vez. Mientras tanto la lista no se redibuja (queda el número nuevo) y el que sigue en la cola
  // espera medio segundo más, que es lo que tarda el tema en soltarse. Los toques seguidos en + o − del mismo renglón
  // se juntan: se pide la última cantidad (pend) y, si cambió mientras el tema trabajaba, se vuelve a pedir.
  var congelado = 0, congeladoT = 0, pend = {}, enCola = {};
  function esperarQ(id, nq, max) {
    return new Promise(function (ok) {
      var t0 = Date.now();
      (function mirar() {
        var i = d.querySelector('input[name="quantity[' + id + ']"]');
        if ((!i && nq === 0) || (i && +i.value === nq)) return ok(true);
        if (Date.now() - t0 > max) return ok(false);
        setTimeout(mirar, 120);
      })();
    });
  }
  function respiro(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  function cambiarQ(id, nq, modal) {
    pend[id] = Math.max(0, nq);
    if (enCola[id]) return;
    enCola[id] = true;
    congelado++; congeladoT = Date.now(); actuar(1);
    encolar(function paso() {
      if (!window.LS) return;
      var q = pend[id];
      function pedir() { congeladoT = Date.now(); try { if (q === 0) window.LS.removeItem(+id, modal); else window.LS.changeQuantity(+id, q, modal); } catch (e) { } }
      pedir();
      return esperarQ(id, q, 6000).then(function (ok) {
        if (ok) return;
        pedir();
        return esperarQ(id, q, 8000);
      }).then(function () { if (pend[id] !== q) return respiro(500).then(paso); });
    }, function () {
      delete enCola[id];
      congelado--; actuar(-1); programar();
      return respiro(500);
    });
  }
  // Borrar: un solo pedido al servidor con todas las líneas en 0 (~0,5 s en vez de ~1,9 s por línea). El renglón se
  // va al toque y la respuesta se le pasa al tema para que acomode sus totales. Si falla, se borra de a una con el tema.
  function borrarJuntos(ids, modal, filas) {
    filas.forEach(function (f) { f.classList.add('sale'); setTimeout(function () { f.classList.add('fuera'); }, 200); });
    congelado++; congeladoT = Date.now(); ocupar(1); actuar(1);
    encolar(function () {
      if (!window.LS || !ids.length) return false;
      // Igual que el tema: los kits nativos (el pack de tarjetas) van como kit_quantities.
      var gr = (window.LS.cart && window.LS.cart.grouped_items) || [];
      var body = ids.map(function (i) {
        var kit = gr.some(function (g) { return g.is_kit && g.item_id == i; });
        return (kit ? 'kit_quantities[' : 'quantity[') + i + ']=0';
      }).join('&') + '&cart_page=' + (d.querySelector('#shoppingCartPage') ? 1 : 0);
      var ab = window.AbortController ? new AbortController() : null, tope = setTimeout(function () { if (ab) ab.abort(); }, 12000);
      return fetch('/cart/update/', { method: 'POST', credentials: 'same-origin', body: body, signal: ab ? ab.signal : undefined,
        headers: { 'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/x-www-form-urlencoded' } })
        .then(function (r) { clearTimeout(tope); return r; }, function (e) { clearTimeout(tope); throw e; })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j || !j.success || !j.cart) return false;
          // El tema acomoda totales, envío y carrito vacío con la respuesta: una vez alcanza; los renglones se sacan acá.
          try { window.LS.onItemDeleteSuccess(j, 0, +ids[ids.length - 1], modal); } catch (e) { }
          ids.forEach(function (i) {
            [].forEach.call(d.querySelectorAll('.js-cart-item[data-item-id="' + i + '"]'), function (x) { x.remove(); });
          });
          return true;
        }, function () { return false; });
    }, function (ok) {
      congelado--; ocupar(-1); actuar(-1);
      if (ok !== true) { filas.forEach(function (f) { f.classList.remove('sale', 'fuera'); }); ids.forEach(function (i) { cambiarQ(i, 0, modal); }); }
      programar();
    });
  }

  /* Meta: una sola pista hasta las cuotas, con el envío gratis en el medio */
  function metas(ctx, prod) {
    var meta = ctx.querySelector('.msn-meta'), ancla = ctx.querySelector('.msn-lista') || ctx.querySelector('.js-ajax-cart-list');
    var E = CFG.envio, C = CFG.cuotas;
    if (!meta) {
      meta = d.createElement('div'); meta.className = 'msn-meta';
      meta.innerHTML = '<p class="m1"></p><div class="pista"><i></i>' +
        '<span class="hito h1" style="left:' + (E / C * 100).toFixed(1) + '%">' + CAMION + '<small>Envío gratis</small></span>' +
        '<span class="hito h2" style="left:100%">' + TARJ + '<small>3 cuotas</small></span></div>';
      if (ancla) ancla.parentNode.insertBefore(meta, ancla); else ctx.insertBefore(meta, ctx.firstChild);
    }
    var t;
    if (prod < E) t = 'Te faltan <b>' + plata(E - prod) + '</b> para el <b>envío gratis</b>';
    else if (prod < C) t = '¡Ya tenés envío gratis! Con <b>' + plata(C - prod) + '</b> más, pagás en <b>3 cuotas sin interés</b>';
    else t = '¡Tenés <b>envío gratis</b> y <b>3 cuotas sin interés</b>!';
    poner(meta.querySelector('.m1'), t);
    meta.querySelector('.pista>i').style.width = (Math.max(.02, Math.min(1, prod / C)) * 100).toFixed(1) + '%';
    meta.querySelector('.h1').classList.toggle('ok', prod >= E);
    meta.querySelector('.h2').classList.toggle('ok', prod >= C);
    meta.classList.toggle('ok', prod >= C);
  }

  function totales(ctx, tot, prod, envio) {
    if (/,00\s*$/.test(tot.textContent)) tot.textContent = tot.textContent.trim().replace(/,00$/, '');
    var fila = tot.closest('.cart-total') || tot.parentNode;
    cambiar(ctx.querySelector('.cart-total-label'), 'Total');
    var tr = despues(fila, 'msn-transf');
    poner(tr, '<span>Con transferencia</span><b>' + plata(prod * (1 - CFG.transf) + envio) + '</b>');
    poner(despues(tr, 'msn-tnota', 'p'), 'Pagás 10% menos. Lo elegís en el próximo paso.');
  }

  /* Agregando: lo avisa carrito-lateral.js */
  var agregando = 0;
  d.addEventListener('ms:agregando', function () { agregando = Date.now(); programar(); setTimeout(programar, 60); });
  d.addEventListener('ms:agregado', function () { agregando = 0; programar(); });
  function pintarCargando(ctx) {
    var c = ctx.querySelector('.msn-cargando');
    if (!(agregando && Date.now() - agregando < 15000)) { if (c) c.remove(); return false; }
    if (!c) {
      c = d.createElement('div'); c.className = 'msn-cargando'; c.setAttribute('role', 'status'); c.innerHTML = '<i></i>Agregando al carrito…';
      var ancla = ctx.querySelector('.msn-lista') || ctx.querySelector('.js-ajax-cart-list');
      if (ancla) ancla.parentNode.insertBefore(c, ancla); else ctx.insertBefore(c, ctx.firstChild);
    }
    return true;
  }

  /* Datos de la ficha (precio y stock), guardados 20 minutos en la sesión */
  var fichas = {};
  function ficha(k) {
    if (fichas[k]) return fichas[k];
    try {
      var g = JSON.parse(sessionStorage.getItem('msn-ficha-' + k) || 'null');
      if (g && Date.now() - g.t < 20 * 60000) return (fichas[k] = Promise.resolve(g.vs));
    } catch (e) { }
    fichas[k] = fetch('/productos/' + CFG.slugs[k] + '/', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var a = new DOMParser().parseFromString(h, 'text/html').querySelector('[data-variants]');
      var vs = JSON.parse(a.getAttribute('data-variants')).map(function (v) {
        return { option0: v.option0, option1: v.option1, option2: v.option2, available: v.available, stock: v.stock, price_number_raw: v.price_number_raw, image_url: v.image_url };
      });
      try { sessionStorage.setItem('msn-ficha-' + k, JSON.stringify({ t: Date.now(), vs: vs })); } catch (e) { }
      return vs;
    }).catch(function () { setTimeout(function () { delete fichas[k]; }, 60000); return []; });
    return fichas[k];
  }
  function disponibles(vs) { return vs.filter(function (v) { return v.available; }); }
  function precio(v) { return (v.price_number_raw || 0) / 100; }

  /* Qué sugerir: nunca algo que ya está, salvo un accesorio más cuando hay localizadores sin accesorio */
  function candidatos(S, u) {
    var c = [];
    function acce(k) {
      if (!k || !CFG.slugs[k] || c.some(function (x) { return x.k === k; })) return;
      if (k === 'T' && S.tarjeta) return;
      if (k === 'L' && S.L) return;
      var otro = false;
      if (PORTA.indexOf(k) >= 0) {
        if (S[k]) { if (S.porta >= S.L) return; otro = true; }
      } else if (S[k]) return;
      c.push({ t: 'acc', k: k, otro: otro });
    }
    if (S.L > 0 && S.L < 3 && !S.kit) {
      var v = S.v.iOS > S.v.Android ? 'iOS' : S.v.Android > S.v.iOS ? 'Android' : (S.ult || 'Android');
      c.push({ t: 'x2', v: v, falta: 3 - S.L, k: 'L' });
      c.push({ t: 'x2', v: v === 'iOS' ? 'Android' : 'iOS', falta: 3 - S.L, k: 'L' });
    }
    if (S.L > 0) {
      acce(CFG.porUso[u]);
      acce('K'); acce('F');
      if (S.tarjeta) acce('C');
      acce('T');
    } else if (S.tarjeta) {
      acce('C'); acce('L');
    } else acce('L');
    return c;
  }
  function resolver(c, n) {
    var prim = c.slice(0, 4);
    prim.forEach(function (x) { ficha(x.k); });
    var i = 0, out = [], x2 = false;
    function sig() {
      var x = c[i++];
      if (!x || out.length >= n) return Promise.resolve(out);
      if (x.t === 'x2' && x2) return sig();
      return ficha(x.k).then(function (vs) {
        var ok = disponibles(vs);
        if (x.t === 'x2') {
          var v = ok.filter(function (z) { return z.option0 === x.v; })[0];
          if (v && (v.stock == null || v.stock >= x.falta)) { out.push({ t: 'x2', v: v, falta: x.falta, total: precio(v) * 2, unit: precio(v) }); x2 = true; }
        } else if (ok.length) out.push({ t: 'acc', k: x.k, vs: ok, otro: x.otro });
        return sig();
      });
    }
    return sig();
  }

  /* Dibujo general */
  function sacar(ctx, sel) { [].forEach.call(ctx.querySelectorAll(sel), function (e) { e.remove(); }); }
  function boton(ctx) {
    return [].slice.call(ctx.querySelectorAll('input[type=submit],button')).filter(function (b) {
      return /iniciar compra|finalizar compra|ir a pagar/i.test(b.value || b.textContent);
    })[0];
  }
  function texto(b, t) { if (b.tagName === 'INPUT') { if (b.value !== t) b.value = t; } else if (b.textContent.trim() !== t) b.textContent = t; }
  function cambiar(el, t) { if (!el) return; if (!el.hasAttribute('data-msn-orig')) el.setAttribute('data-msn-orig', el.value || el.textContent); texto(el, t); }
  function despues(ref, cls, tag) {
    var n = [].filter.call(ref.parentNode.children, function (x) { return x.classList.contains(cls); })[0];
    if (n) return n;
    n = d.createElement(tag || 'div'); n.className = cls; ref.parentNode.insertBefore(n, ref.nextSibling);
    return n;
  }

  function pintarLlena(ctx, ls, S) {
    var tot = ctx.querySelector('.js-cart-total');
    var total = num(tot.textContent);
    var envio = typeof window.msEnvioCarrito === 'function' ? window.msEnvioCarrito(tot) : 0;
    var prod = total - envio;
    var R = promos(ctx), A = armar(ls, S, R);
    ctx.classList.toggle('msn-agr', pintarCargando(ctx));
    // Si los números no cuadran se ve el carrito del tema, sin la barra ni la transferencia nuestras.
    if (cuadra(ctx, A, R, prod) && pintarLista(ctx, ls, A)) {
      resumen(ctx, A);
      metas(ctx, prod);
      totales(ctx, tot, prod, envio);
    } else { quitarLista(ctx); sacar(ctx, '.msn-meta,.msn-transf,.msn-tnota'); }
    var seg = [].filter.call(ctx.querySelectorAll('a.js-modal-close.btn-link'), function (x) { return !x.classList.contains('msn-h'); })[0];
    cambiar(seg, 'Seguir comprando');
    encabezado(ctx, ls.reduce(function (n, l) { return n + l.q; }, 0));
    parpadeo(ctx, total);
    var b = boton(ctx);
    cambiar(b, 'Ir a pagar');
    return b;
  }

  function encabezado(ctx, n) {
    var h = ctx.querySelector('.modal-header .col');
    if (!h) return;
    var t = ctx.querySelector('.msn-hd');
    if (!t) { t = d.createElement('div'); t.className = 'col msn-hd'; h.parentNode.insertBefore(t, h); h.classList.add('msn-h'); }
    poner(t, 'Tu carrito' + (n ? '<span>(' + n + ')</span>' : ''));
  }
  var ultimoTotal = null;
  function parpadeo(ctx, total) {
    var tp = ctx.querySelector('.js-cart-total');
    if (ultimoTotal !== null && ultimoTotal !== total && tp) { tp.classList.remove('msn-blink'); void tp.offsetWidth; tp.classList.add('msn-blink'); }
    ultimoTotal = total;
  }

  function tarjeta(r) {
    var el = d.createElement('div'), nom, ayuda, precioTxt = '', img = '', sel = '', gr = false;
    el.className = 'msn-sug';
    if (r.t === 'x2') {
      nom = 'Sumá ' + r.falta + (r.falta > 1 ? ' localizadores ' : ' localizador ') + cel(r.v.option0);
      ayuda = 'Llevá 3 y pagás 2: los 3 por ' + plata(r.total) + (r.total >= CFG.envio ? ' y envío gratis.' : '.');
      if (r.falta === 1) { precioTxt = 'Gratis'; gr = true; } else precioTxt = '+' + plata(r.unit);
      img = r.v.image_url;
      el.setAttribute('data-post', JSON.stringify([['add_to_cart', CFG.ids.L], ['variation[0]', r.v.option0], ['quantity', r.falta]]));
    } else {
      var vs = r.vs, pref = CFG.preferida[r.k], v0 = vs.filter(function (z) { return z.option0 === pref; })[0] || vs[0];
      nom = CFG.nombres[r.k];
      ayuda = r.otro ? 'Para el localizador que te queda sin accesorio.' : CFG.razones[r.k];
      precioTxt = plata(precio(v0)); img = v0.image_url;
      var col = vs.every(function (z) { return z.option0 && !z.option1 && CFG.colores[String(z.option0).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')]; });
      if (vs.length > 1 && col) {
        sel = '<div class="sw" role="radiogroup" aria-label="Color">' + vs.map(function (z, i) {
          return '<button type="button" role="radio" aria-checked="' + (z === v0) + '" aria-label="' + esc(z.option0) + '" data-i="' + i + '" style="background:' + CFG.colores[String(z.option0).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')] + '"></button>';
        }).join('') + '<small>' + esc(v0.option0) + '</small></div>';
        el.setAttribute('data-sel', String(vs.indexOf(v0)));
      } else if (vs.length > 1) sel = '<select aria-label="Opción">' + vs.map(function (z, i) {
        var t = (z.option0 ? cel(z.option0) : '') + (z.option1 ? ' / ' + z.option1 : '');
        return '<option value="' + i + '"' + (z === v0 ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('') + '</select>';
      el._vs = vs;
      el.setAttribute('data-k', r.k);
    }
    if (img) img = '<img alt="" src="' + esc(String(img).replace(/^\/\//, 'https://')) + '">';
    el.innerHTML = img + '<div class="s-t"><b>' + esc(nom) + '</b><span class="h">' + esc(ayuda) + '</span>' + sel +
      '</div><div class="s-p"><em' + (gr ? ' class="gr"' : '') + '>' + precioTxt + '</em><button type="button" class="sum">Agregar</button></div>';
    return el;
  }

  var pidiendo = {};
  function pintarSug(ctx, S, b) {
    var c = candidatos(S, uso()), key = JSON.stringify(c) + '|' + S.L;
    var hay = ctx.querySelector('.msn-sugs');
    var id = ctx.id || 'form';
    if (hay && hay.getAttribute('data-key') === key) return;
    if (!c.length || typeof window.msCarrito !== 'function') { if (hay) hay.remove(); return; }
    if (pidiendo[id] === key) return;
    pidiendo[id] = key;
    resolver(c, 2).then(function (rs) {
      if (pidiendo[id] !== key) return;
      pidiendo[id] = '';
      sacar(ctx, '.msn-sugs');
      if (!rs.length) return;
      var w = d.createElement('div');
      w.className = 'msn-sugs'; w.setAttribute('data-key', key);
      w.innerHTML = '<p class="s-l">Sumale a tu pedido</p>';
      rs.forEach(function (r) { w.appendChild(tarjeta(r)); });
      var ancla = ctx.querySelector('.msn-lista') || ctx.querySelector('.js-ajax-cart-list');
      if (ancla) ancla.parentNode.insertBefore(w, ancla.nextSibling);
      else if (b && b.parentNode && b.parentNode.parentNode) b.parentNode.parentNode.insertBefore(w, b.parentNode);
      else ctx.appendChild(w);
    });
  }

  d.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var ac = t.closest('.msn-lista [data-a]');
    if (ac) {
      var r = ac.closest('.msn-r'), a = ac.getAttribute('data-a');
      if (a === 'quitarkit') {
        var xs = JSON.parse(r.getAttribute('data-kit')), ceros = xs.filter(function (x) { return x[1] <= 0; });
        if (ceros.length) borrarJuntos(ceros.map(function (x) { return x[0]; }), !!ceros[0][2], [r]);
        xs.forEach(function (x) { if (x[1] > 0) cambiarQ(x[0], x[1], !!x[2]); });
      } else {
        var id = r.getAttribute('data-id'), q = +r.getAttribute('data-q'), ex = +r.getAttribute('data-ex'), m = r.getAttribute('data-m') === '1';
        var kq = q - ex, base = pend[id] != null ? pend[id] : q;
        var nq = a === 'mas' ? base + 1 : a === 'menos' ? base - 1 : kq;
        if (a === 'menos' && nq < Math.max(kq, 1)) return;
        if (nq <= 0 && !enCola[id]) borrarJuntos([id], m, [r]);
        else {
          if (nq - kq <= 0) { r.classList.add('sale'); setTimeout(function () { r.classList.add('fuera'); }, 200); }
          var n = r.querySelector('.msn-st span'), mn = r.querySelector('[data-a="menos"]');
          if (n) n.textContent = nq - kq;
          if (mn) mn.disabled = !kq && nq <= 1;
          cambiarQ(id, nq, m);
        }
      }
      return;
    }
    var sw = t.closest('.msn-sug .sw button');
    if (sw) {
      var box = sw.closest('.msn-sug');
      [].forEach.call(box.querySelectorAll('.sw button'), function (x) { x.setAttribute('aria-checked', x === sw ? 'true' : 'false'); });
      box.setAttribute('data-sel', sw.getAttribute('data-i'));
      box.querySelector('.sw small').textContent = sw.getAttribute('aria-label');
      return;
    }
    var bt = t.closest('.msn-sug button.sum');
    if (!bt || bt.disabled) return;
    var el = bt.closest('.msn-sug'), pasos;
    if (el.getAttribute('data-post')) pasos = JSON.parse(el.getAttribute('data-post'));
    else {
      var s = el.querySelector('select'), vs = el._vs, ds = el.getAttribute('data-sel');
      var v = vs[s ? +s.value : ds != null ? +ds : Math.max(0, vs.indexOf(vs.filter(function (z) { return z.option0 === CFG.preferida[el.getAttribute('data-k')]; })[0]))];
      pasos = [['add_to_cart', CFG.ids[el.getAttribute('data-k')]]];
      [0, 1, 2].forEach(function (i) { if (v['option' + i]) pasos.push(['variation[' + i + ']', v['option' + i]]); });
      pasos.push(['quantity', 1]);
    }
    bt.disabled = true; bt.textContent = 'Agregando…';
    window.msCarrito([pasos.map(function (p) { return [p[0], String(p[1])]; })]);
  });

  function pintarVacio(ctx) {
    var v = ctx.querySelector('.js-empty-ajax-cart');
    if (!v || !visible(v)) return;
    if (v.querySelector('.msn-vacio')) return;
    var el = d.createElement('div'); el.className = 'msn-vacio';
    el.innerHTML = BOLSA + '<p>Tu carrito está vacío</p>' + CFG.vaciosVer.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; }).join('');
    v.appendChild(el);
  }

  // /comprar/ vacío: el tema pone solo un aviso, sin contenedor propio.
  function pintarVaciaPagina() {
    var a = [].filter.call(d.querySelectorAll('.alert'), function (x) {
      return !x.closest('#modal-cart') && visible(x) && /carrito.*vac[ií]o/i.test(x.textContent);
    })[0];
    if (!a) return false;
    if (!a.parentNode.querySelector('.msn-vacio')) {
      var el = d.createElement('div'); el.className = 'msn-vacio';
      el.innerHTML = BOLSA + '<p>Tu carrito está vacío</p>' + CFG.vaciosVer.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; }).join('');
      a.parentNode.insertBefore(el, a.nextSibling);
    }
    a.classList.add('msn-h');
    return true;
  }

  var PROPIOS = '.msn-meta,.msn-lista,.msn-res,.msn-transf,.msn-tnota,.msn-sugs';
  function limpiar() {
    [].forEach.call(d.querySelectorAll(PROPIOS + ',.msn-cargando,.msn-vacio,.msn-hd'), function (e) { e.remove(); });
    [].forEach.call(d.querySelectorAll('.msn-h'), function (e) { e.classList.remove('msn-h'); });
    [].forEach.call(d.querySelectorAll('[data-msn-orig]'), function (b) { texto(b, b.getAttribute('data-msn-orig')); b.removeAttribute('data-msn-orig'); });
    [].forEach.call(d.querySelectorAll('.msn-blink,.msn-c,.msn-l,.msn-agr,.msn-act'), function (e) { e.classList.remove('msn-blink', 'msn-c', 'msn-l', 'msn-agr', 'msn-act'); });
    pidiendo = {};
    de.classList.remove('msn-on');
  }

  var fallas = 0;
  var apagado = false;
  function tick() {
    if (apagado || (congelado && Date.now() - congeladoT < 15000)) return;
    pend = {};
    try {
      var ctxs = [].slice.call(d.querySelectorAll('form[data-store="cart-form"]'));
      var m = d.getElementById('modal-cart');
      if (m && !ctxs.some(function (c) { return m.contains(c); })) ctxs.push(m);
      var algo = false;
      ctxs.forEach(function (ctx) {
        if (!visible(ctx)) return;
        ctx.classList.add('msn-c');
        var ls = leer(ctx), tot = ctx.querySelector('.js-cart-total');
        if (ls.length && tot && visible(tot) && num(tot.textContent)) {
          var S = estado(ls);
          var b = pintarLlena(ctx, ls, S);
          pintarSug(ctx, S, b);
          algo = true;
        } else {
          sacar(ctx, PROPIOS);
          ctx.classList.remove('msn-l');
          encabezado(ctx, 0);
          if (pintarCargando(ctx)) { sacar(ctx, '.msn-vacio'); algo = true; return; }
          pintarVacio(ctx);
          if (ctx.querySelector('.msn-vacio')) algo = true;
        }
      });
      if (pintarVaciaPagina()) algo = true;
      if (algo) de.classList.add('msn-on'); else de.classList.remove('msn-on');
      fallas = 0;
    } catch (e) {
      limpiar();
      if (++fallas >= 3) { apagado = true; clearInterval(iv); limpiar(); if (window.console) console.error('carrito-nuevo', e); }
    }
  }
  var tProg = 0;
  function programar() { clearTimeout(tProg); tProg = setTimeout(tick, 30); }
  var iv = setInterval(tick, 700);
  function observar() {
    var m = d.getElementById('modal-cart'), f = d.querySelector('form[data-store="cart-form"]');
    [m, f].forEach(function (x) { if (x && window.MutationObserver) new MutationObserver(programar).observe(x, { childList: true, subtree: true, characterData: true }); });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { tick(); observar(); }); else { tick(); observar(); }
}();

} catch (e) { if (window.console) console.error('ms.js: carrito-nuevo.js', e); }
