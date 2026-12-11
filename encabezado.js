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
    return { href: LOC, html: '<span><b>Pack Navidad</b>&nbsp;·&nbsp;36% menos&nbsp;·&nbsp;<u>Regalalo</u><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></span>' };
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
