/* My Search · encabezado compacto, barra de aviso y ficha en dos columnas (versión nueva, sin Wigy).
   Corre solo con window.msNuevo (html.msnuevo). Solo CSS sobre el tema Lima y una barra propia; no mueve #msp ni los bloques.
   - Celular y tablet (hasta 1023 px): barra de 32 px + encabezado de 56 px (menú, logo de 28 px, carrito con cantidad).
   - Escritorio (desde 1024 px): barra de 32 px + una sola fila de 64 px (logo de 32 px, menú en línea, carrito).
   - Barra de aviso de una línea, sin contador. Reemplaza a #msbt de bf-timer.js (que queda oculto por CSS).
   - Ficha desde 1024 px: galería 58 % y columna de compra 42 % (queda fija mientras dura la galería).
   - Aviso de cookies en una línea.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msenc-css')) return;

  var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F';
  var LOC = '/productos/localizador-mysearch/';
  var DESDE = Date.parse('2027-01-01T00:00:00-03:00');
  var ahora = +window.msAhora || Date.now();

  var HD = 'header.js-head-main';
  var ROW = HD + '>.container-fluid>.row';
  var css =
    /* barra de aviso */
    'html.msenc-bar #msbt{display:none!important}' +
    'html.msnuevo [data-nubesdk-slot="before_main_content"]{display:none!important}' +
    '#msnb{display:flex;align-items:center;justify-content:center;height:32px;padding:0 12px;box-sizing:border-box;background:#0b0b0c;border-bottom:2px solid ' + R + ';color:#fff;font:600 12.5px/1 Inter,sans-serif;text-decoration:none;white-space:nowrap;overflow:hidden;position:relative;z-index:1041}' +
    '#msnb b{font-weight:800;letter-spacing:.02em}' +
    '#msnb u{text-decoration:none;margin-left:6px;color:' + LIMA + ';font-weight:700}' +
    '#msnb span{overflow:hidden;text-overflow:ellipsis}' +
    /* carrito: cantidad visible en todos los anchos, sin paréntesis */
    'html.msnuevo #ajax-cart .btn>span.d-md-inline-block:not(.js-cart-widget-amount){display:none!important}' +
    'html.msnuevo #ajax-cart .js-cart-widget-amount{display:inline-flex!important;position:absolute;top:-2px;right:-4px;min-width:17px;height:17px;margin:0;padding:0 4px;box-sizing:border-box;border-radius:9px;background:' + LIMA + ';color:' + AZ + ';font:800 10.5px/17px Inter,sans-serif;align-items:center;justify-content:center}' +
    'html.msnuevo #ajax-cart .btn-utility{position:relative;padding:8px!important;display:inline-flex!important;align-items:center}' +
    /* cookies: una línea */
    'html.msnuevo .js-notification-cookie-banner{padding:6px 12px}' +
    'html.msnuevo .js-notification-cookie-banner .row{flex-wrap:nowrap;margin:0}' +
    'html.msnuevo .js-notification-cookie-banner .col{padding-right:8px;font-size:12px;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    'html.msnuevo .js-notification-cookie-banner .btn{white-space:nowrap;padding:5px 12px;font-size:12px;letter-spacing:0}' +

    /* celular y tablet: 56 px */
    '@media(max-width:1023px){' +
      'html.msnuevo ' + HD + '{display:block}' +
      'html.msnuevo body.template-product ' + HD + '{position:static}' +
      'html.msnuevo ' + HD + '>.container-fluid{padding:0}' +
      'html.msnuevo ' + ROW + '{margin:0;height:56px;flex-wrap:nowrap;align-items:center}' +
      '}@media(max-width:767px){html.msnuevo ' + ROW + '{height:55px}}@media(max-width:1023px){' +
      'html.msnuevo ' + ROW + '>.col-utility.d-md-none{display:flex!important;flex:0 0 56px;max-width:56px;padding:0 0 0 6px!important;align-items:center}' +
      'html.msnuevo ' + ROW + '>.col-utility.order-1{display:none!important}' +
      'html.msnuevo ' + ROW + '>.col.text-center{flex:1 1 auto;min-width:0;margin:0;padding:0;max-width:none;text-align:center}' +
      'html.msnuevo ' + ROW + '>.col-utility-cart{flex:0 0 56px;max-width:56px;width:56px;padding:0 8px 0 0!important;text-align:right}' +
      'html.msnuevo ' + ROW + '>.col-utility-cart .utilities-container{display:block}' +
      'html.msnuevo #logo{display:block;height:auto;width:100%;max-width:none}' +
      'html.msnuevo #logo img.logo-img{height:28px!important;width:auto!important;max-width:none!important;max-height:28px!important;margin:0!important;padding:0!important}' +
      'html.msnuevo ' + HD + ' .js-menu-and-banners-row{display:none!important}' +
    '}' +

    /* escritorio: una fila de 64 px */
    '@media(min-width:1024px){' +
      'html.msnuevo ' + HD + '>.container-fluid{display:flex;flex-wrap:nowrap;align-items:center;height:64px;padding:0 24px;max-width:1400px;margin:0 auto}' +
      'html.msnuevo ' + ROW + '{display:contents}' +
      'html.msnuevo ' + ROW + '>.col-utility.order-1{display:none!important}' +
      'html.msnuevo ' + ROW + '>.col.text-center{order:1;flex:0 0 auto;width:auto;max-width:none;margin:0 28px 0 0;padding:0;text-align:left}' +
      'html.msnuevo #logo{display:block;height:auto;width:auto;max-width:none}' +
      'html.msnuevo #logo img.logo-img{height:32px!important;width:auto!important;max-width:none!important;max-height:32px!important;margin:0!important;display:block}' +
      'html.msnuevo ' + ROW + '>.col-utility-cart{order:3;flex:0 0 auto;width:auto;max-width:none;padding:0;margin-left:auto}' +
      'html.msnuevo ' + HD + ' .js-menu-and-banners-row{order:2;flex:1 1 auto;min-width:0;margin:0;border:0;height:64px;align-items:stretch}' +
      'html.msnuevo ' + HD + ' .js-desktop-nav-col{padding:0;text-align:left;flex:1 1 auto;max-width:none}' +
      'html.msnuevo ' + HD + ' .nav-desktop{height:64px}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list{display:flex;align-items:stretch;height:64px;padding:0;margin:0!important;overflow:visible}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list-arrow{display:none!important}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item{display:flex;align-items:center;height:64px;padding:0 13px;position:relative}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list .nav-item-container{display:flex;align-items:center;height:64px}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item>a,html.msnuevo ' + HD + ' .nav-desktop-list .nav-item-container>a{display:flex;align-items:center;height:64px;padding:0;font-size:14px;line-height:1;white-space:nowrap}' +
      'html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item:hover>a,html.msnuevo ' + HD + ' .nav-desktop-list>.nav-main-item:hover .nav-item-container>a{color:' + LIMA + '!important}' +
      'html.msnuevo ' + HD + ' .nav-dropdown .desktop-dropdown{top:100%;left:0;width:max-content;min-width:230px;max-width:320px;padding:8px;background:' + AZ + ';border-radius:0 0 12px 12px;box-shadow:0 14px 30px rgba(11,22,43,.35)}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems{margin:0;padding:0;list-style:none;column-count:1!important;border:0}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-item{display:block;float:none!important;width:auto!important;padding:0;margin:0}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link{display:block;padding:10px 12px;border-radius:8px;white-space:nowrap;font-size:14px}' +
      'html.msnuevo ' + HD + ' .desktop-list-subitems .nav-list-link:hover{background:rgba(255,255,255,.08)}' +

      /* con muchos ítems (el menú de hoy tiene 8) se aprieta hasta 1199 px */
      '}@media(min-width:1024px) and (max-width:1199px){' +
      'html.msenc-m ' + HD + '>.container-fluid{padding:0 16px}' +
      'html.msenc-m ' + ROW + '>.col.text-center{margin-right:18px}' +
      'html.msenc-m ' + HD + ' .nav-desktop-list>.nav-main-item{padding:0 8px}' +
      'html.msenc-m ' + HD + ' .nav-desktop-list>.nav-main-item>a,html.msenc-m ' + HD + ' .nav-desktop-list .nav-item-container>a{font-size:13px}' +
      '}@media(min-width:1200px){' +
      'html.msnuevo ' + HD + '>.container-fluid{max-width:1140px;padding:0 15px}' +
      '}@media(min-width:1400px){' +
      'html.msnuevo ' + HD + '>.container-fluid{max-width:1300px}' +
      '}@media(min-width:1024px){' +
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
      /* sin los scripts viejos no está html.msl: la galería se fija igual mientras baja la columna de compra */
      'html.msnuevo:not(.msenc-colfija) .section-single-product>.col-md-8>[data-store^="product-image"]{position:sticky;top:112px;z-index:1}' +
      /* con la caja de compra propia (html.msp-on) se saca de arriba lo que ella ya dice */
      'html.msnuevo.msp-on .section-single-product>.col>.labels{display:none}' +
      'html.msnuevo.msp-on .section-single-product [data-store^="product-price-"],html.msnuevo.msp-on .section-single-product [data-nubesdk-slot="after_product_detail_price"]{display:none}' +
      'html.msnuevo.msp-on #mspx .b{display:none}' +
      'html.msnuevo.msp-on #mspx{margin:0 0 4px;padding:0;border:0;box-shadow:none;background:none;max-width:none}' +
      'html.msnuevo.msp-on #mspx .t{justify-content:flex-start;gap:14px}' +
      'html.msnuevo.msp-on #mspx .t>div{display:flex;align-items:center;gap:8px}' +
      'html.msnuevo.msp-on #mspx small{margin:0}' +
      'html.msnuevo #single-product{padding-top:16px!important}' +
      'html.msnuevo.msp-on .section-single-product .breadcrumbs{display:none}' +
      'html.msnuevo .section-single-product h1.js-product-name{font-size:22px;line-height:1.15;margin:0 0 4px}' +
    '}';

  var st = d.createElement('style'); st.id = 'msenc-css'; st.textContent = css; (d.head || H).appendChild(st);

  /* Barra de aviso */
  var path = location.pathname;
  var soloEnvio = /\/productos\/(funda|cargador)/.test(path);
  function texto() {
    if (ahora < DESDE) return { href: LOC, html: '<span><b>Kit Black Friday</b> hasta el 31/12 · <u>Ver el kit →</u></span>' };
    if (soloEnvio) return { href: '', html: '<span>Envío gratis desde $95.000</span>' };
    return { href: LOC, html: '<span><b>3x2 en localizadores</b> · Envío gratis desde $95.000</span>' };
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
  }

  function poner() {
    var hd = d.querySelector(HD);
    if (bar && hd && hd.parentNode && !d.getElementById('msnb')) { hd.parentNode.insertBefore(bar, hd); H.classList.add('msenc-bar'); }
    if (d.querySelectorAll(HD + ' .js-nav-desktop-list>.nav-main-item').length > 6) H.classList.add('msenc-m');
    var ck = d.querySelector('.js-notification-cookie-banner .col');
    if (ck && !ck.getAttribute('data-ms')) { ck.setAttribute('data-ms', '1'); ck.textContent = 'Usamos cookies para que la tienda funcione.'; }
  }
  function fijar() {
    var c = d.querySelector('.section-single-product>.col'), g = d.querySelector('.section-single-product>.col-md-8 .row');
    if (!c || !g) return;
    H.classList.toggle('msenc-colfija', innerWidth >= 1024 && c.offsetHeight + 40 < g.offsetHeight);
  }
  function arrancar() {
    poner();
    fijar();
    setTimeout(fijar, 1500); setTimeout(fijar, 4000);
    addEventListener('resize', fijar);
  }
  if (d.body) arrancar(); else d.addEventListener('DOMContentLoaded', arrancar);
}();
