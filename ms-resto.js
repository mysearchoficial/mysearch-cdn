/* My Search · ms-resto.js — generado por build.sh, no editar a mano. */
if (window.msPrimero) window.msPrimero();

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

} catch (e) { if (window.console) console.error('ms-resto.js: faq-plegable.js', e); }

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

} catch (e) { if (window.console) console.error('ms-resto.js: paginas.js', e); }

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

} catch (e) { if (window.console) console.error('ms-resto.js: contacto.js', e); }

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
      if (!ult) throw new Error('sin pasos');
      // En /comprar/ no hay carrito lateral: se agrega igual y el catch recarga la página.
      if (!J || !L || typeof L.addToCartEnhanced !== 'function' || !d.getElementById('modal-cart')) {
        return fetch('/comprar/', { method: 'POST', body: fd(ult), credentials: 'same-origin', redirect: 'manual' })
          .then(function () { throw new Error('sin carrito lateral'); });
      }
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

} catch (e) { if (window.console) console.error('ms-resto.js: carrito-lateral.js', e); }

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

} catch (e) { if (window.console) console.error('ms-resto.js: autopack-tarjeta.js', e); }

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

} catch (e) { if (window.console) console.error('ms-resto.js: transf-carrito.js', e); }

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
    '#msac-z .a-ap{text-align:right;white-space:nowrap;line-height:1.15}#msac-z .a-ap small{display:block;margin-top:2px;font:500 11.5px Inter,sans-serif;color:#5a6880}#msac-z .a-ap strong{display:block;font:800 15px "Plus Jakarta Sans",Inter,sans-serif}' +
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
    var c = C.con, k = 'msac-p-' + c.id + (N ? 'n3' : ''), z = d.getElementById('msac-z');
    function poner(t) { var e = z && z.querySelector(N ? '.a-ap' : '.msac-co .cp'); if (e && t) e.innerHTML = t; }
    try { var g = sessionStorage.getItem(k); if (g) return poner(g); } catch (e) {}
    fetch(c.url, { credentials: 'same-origin', priority: 'low' }).then(function (r) { return r.text(); }).then(function (h) {
      var doc = new DOMParser().parseFromString(h, 'text/html'), v = variantes(doc)[0];
      if (!v) return;
      var s = v.compare_at_price_number > v.price_number ? '<s>' + plata(v.compare_at_price_number) + '</s>' : '';
      var t = N ? '<strong>' + plata(transf(v)) + '</strong><small>' + plata(v.price_number) + ' con tarjeta</small>' : plata(v.price_number) + s;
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

} catch (e) { if (window.console) console.error('ms-resto.js: accesorios.js', e); }

/* ---- galeria.js ---- */
try {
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

} catch (e) { if (window.console) console.error('ms-resto.js: galeria.js', e); }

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
    // Packs: productos propios (no listados) con el precio exacto; la variante dice para qué celulares es cada uno.
    packs: {
      loc: { 2: { id: '387590954', precio: 89900 }, 3: { id: '387590963', precio: 111900 } },
      tarj: { 2: { id: '387590970', precio: 109900 }, 3: { id: '387590975', precio: 139900 } }
    },
    kit: { hasta: '2026-12-31T23:59:59-03:00', id: '387590981', precio: 149800, locs: 2, tarjs: 2 },
    envio: 95000, cuotas: 145000,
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
      loc2: 'https://media.mysearchoficial.com/packs/loc-2.webp',
      loc3: 'https://media.mysearchoficial.com/packs/loc-3.webp',
      tarj: 'https://media.mysearchoficial.com/packs/tarj-1.webp',
      tarj2: 'https://media.mysearchoficial.com/packs/tarj-2.webp',
      tarj3: 'https://media.mysearchoficial.com/packs/tarj-3.webp',
      kit: 'https://media.mysearchoficial.com/explica/navidad-v3-kit.webp',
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
    // base: lo que costarían las unidades sueltas. «Ahorrás» y el precio tachado se comparan contra eso, por transferencia.
    function pack(k, titulo, n, base, precio, thumb) {
      var t = tr(precio), bt = tr(base), x = { k: k, titulo: titulo, n: n, precio: precio, transf: t, base: bt, ahorro: bt - t, pct: bt > 0 ? Math.round((bt - t) / bt * 100) : 0, thumb: thumb };
      x.etiqueta = x.ahorro > 0 ? 'Ahorrás ' + plata(x.ahorro) + ' · ' + x.pct + '%' : '';
      x.sub = k === 'kit' ? '' : n > 1 ? plata(Math.round(t / n)) + ' c/u' : '';
      return x;
    }
    var KITB = CFG.kit.locs * L.precio + CFG.kit.tarjs * T.precio + CFG.keytag.cant * CFG.keytag.precio;
    var PP = CFG.packs[esLoc ? 'loc' : 'tarj'], U = esLoc ? L : T;
    function nombre(n) { return esLoc ? (n === 1 ? '1 localizador' : n + ' localizadores') : (n === 1 ? '1 tarjeta' : n + ' tarjetas'); }
    var PACKS = [
      pack('1', nombre(1), 1, U.precio, U.precio, CFG.img[esLoc ? 'loc' : 'tarj']),
      pack('2', nombre(2), 2, 2 * U.precio, PP[2].precio, CFG.img[esLoc ? 'loc2' : 'tarj2']),
      pack('3', nombre(3), 3, 3 * U.precio, PP[3].precio, CFG.img[esLoc ? 'loc3' : 'tarj3']),
      pack('kit', esLoc ? '2 localizadores<br>+ 2 tarjetas<br>+ 2 Key Tag' : '2 tarjetas<br>+ 2 localizadores<br>+ 2 Key Tag', 0, KITB, CFG.kit.precio, CFG.img.kit)
    ];
    function cinta(x) {
      var env = x.precio >= CFG.envio, cu = x.precio >= CFG.cuotas;
      var izq = x.k === 'kit' ? 'PACK NAVIDAD' : x.k === '3' ? 'MÁS ELEGIDO' : '';
      var der = env ? IC.camion + 'ENVÍO GRATIS' + (cu ? ' · 3 CUOTAS' : '') : '';
      return izq || der ? '<span>' + izq + '</span><span class="p-env">' + der + '</span>' : '';
    }
    if (!kitVigente()) PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; });

    // ---------- estado ----------
    function detectarOs() {
      var ua = navigator.userAgent || '';
      if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'iOS';
      return 'Android';
    }
    // Desde una compu no se sabe qué celular tiene: lo elige antes de agregar (est.os queda solo para el stock).
    function esCelu() {
      return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    }
    var est = { k: kitVigente() ? 'kit' : '3', os: detectarOs(), osOk: esCelu(), mezcla: false, mix: [], accs: {}, mas: false, agregando: false, error: false };
    var ACC = {};

    function pk() { for (var i = 0; i < PACKS.length; i++) if (PACKS[i].k === est.k) return PACKS[i]; return PACKS[0]; }
    function visibles() { return PACKS.filter(function (x) { return x.k !== 'kit' || kitVigente(); }); }
    function nLoc(k) { return k === 'kit' ? CFG.kit.locs : esLoc ? +k : 0; }
    function unidades(k) { return k === 'kit' ? CFG.kit.locs : +k; }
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
      if (est.mezcla && n > 1) {
        var c = cuenta(est.mix.slice(0, n)), mal = est.mix.length < n;
        OSV.forEach(function (o) { if (c[o] > cap(o)) mal = true; });
        if (mal) est.mix = repartir(n, est.os);
        return;
      }
      if (cap(est.os) >= n) return;
      // Le queda stock de su sistema pero no alcanza para todos: se muestra el reparto en vez de cambiarle el celular.
      if (n > 1 && cap(est.os) > 0 && hayTotal(n)) { est.mezcla = true; est.mix = repartir(n, est.os); return; }
      var otro = OSV.filter(function (o) { return o !== est.os && cap(o) >= n; })[0];
      if (otro) { est.os = otro; return; }
      if (n > 1 && hayTotal(n)) { est.mezcla = true; est.mix = repartir(n, est.os); }
    }
    function osLista() {
      var n = nLoc(est.k);
      if (!n) return [];
      if (est.mezcla && n > 1) return est.mix.slice(0, n);
      var o = []; for (var i = 0; i < n; i++) o.push(est.os);
      return o;
    }
    function osTexto() {
      var l = osLista(); if (!l.length || !est.osOk) return '';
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
      fetch(c.url, { credentials: 'same-origin', priority: 'low' }).then(function (r) {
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
      var k = est.k, x = k === 'kit' ? 'el pack' : nombre(+k);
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
      S + ' .p-c.k .p-m small{margin-top:6px}' +
      S + ' .p-c.k .p-m small{color:rgba(255,255,255,.65)}' +
      S + ' .p-pr{text-align:right;line-height:1.15;white-space:nowrap}' +
      S + ' .p-pr small{display:block;font:500 11px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-pr strong{display:block;font:800 23px ' + JK + ';color:var(--ms-azul);letter-spacing:0}' +
      S + ' .p-pr s{display:block;text-decoration:none;margin-top:3px;font:500 11.5px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-pr del{display:block;margin:1px 0 -1px;font:600 13px ' + IN + ';color:var(--ms-a70);text-decoration:line-through;text-decoration-thickness:1.5px}' +
      S + ' .p-c.k .p-pr del{color:rgba(255,255,255,.75)}' +
      S + ' .p-c.k .p-pr small,' + S + ' .p-c.k .p-pr s{color:rgba(255,255,255,.65)}' +
      S + ' .p-c.k .p-pr strong{color:#fff}' +
      S + ' .p-c.g .p-pr strong{font:700 14px ' + IN + ';color:var(--ms-a45)}' +
      S + ' .p-fo{grid-column:2 / -1;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
      S + ' .p-ah{display:inline-block;max-width:100%;margin-left:auto;background:var(--ms-lima);color:var(--ms-azul);font:800 12.5px ' + IN + ';border-radius:6px;padding:5px 10px;white-space:nowrap}' +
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
      S + ' .p-seg button small,#msp-hoja .p-seg button small{display:block;margin-top:1px;font:500 10.5px ' + IN + ';color:var(--ms-a70)}' +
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
      S + ' .p-ap s,#msp-hoja .p-ap s{display:block;font:500 11.5px ' + IN + ';color:var(--ms-a70)}' +
      S + ' .p-ap strong,#msp-hoja .p-ap strong{display:block;font:800 15px ' + JK + '}' +
      S + ' .p-ap small,#msp-hoja .p-ap small{display:block;margin-top:2px;font:500 11.5px ' + IN + ';color:var(--ms-a70,#5a6880)}' +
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
      // En la hoja el botón Sumar es ancho: el precio va abajo del nombre para que no se pisen.
      '#msp-hoja .p-ar.h{grid-template-columns:48px minmax(0,1fr) auto}#msp-hoja .p-ar.h .p-ai{grid-row:1 / 3}#msp-hoja .p-ar.h .p-ap{grid-column:2;grid-row:2;text-align:left}#msp-hoja .p-ar.h>:nth-child(4){grid-column:3;grid-row:1 / 3}' +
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
      '#msp-hoja .p-herr{margin:0 0 10px;color:#a3121c;font:600 13px ' + IN + '}#msp-hoja .p-herr:empty{display:none}' +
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
      var rib = cinta(x);
      h += '<div class="p-c' + (kit ? ' k' : '') + '" data-c="' + x.k + '">' + (rib ? '<div class="p-rib">' + rib + '</div>' : '') +
        '<div class="p-hd" role="radio" tabindex="-1" aria-checked="false" data-r="' + x.k + '">' +
        '<i class="p-rd"></i>' +
        (kit ? '' : '<span class="p-im" style="background-image:url(' + x.thumb + ')"></span>') +
        '<div class="p-m"><b>' + x.titulo + '</b>' + (x.sub ? '<small>' + x.sub + '</small>' : '') +
          (kit && x.precio >= CFG.cuotas ? '<small>3 cuotas sin interés de ' + plata(Math.floor(x.precio / 3)) + '</small>' : '') + '</div>' +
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
      if (est.mezcla && n > 1) {
        var s = '<p class="p-ql">¿Para qué celular es cada uno?</p>';
        for (var i = 0; i < n; i++) s += '<div class="p-u"><span>Localizador ' + (i + 1) + '</span>' + botonesOs('mos', est.mix[i], i) + '</div>';
        return s + '<button type="button" class="p-lk l" data-act="unica" data-f="unica">' + IC.chevI + 'Mismo celular para todos</button>';
      }
      return '<p class="p-ql">¿Qué celular usás?</p>' + botonesOs('os', est.osOk ? est.os : '', -1) +
        (n > 1 && hayTotal(n) && OSV.every(function (o) { return cap(o) > 0; }) ? '<button type="button" class="p-lk l" data-act="cada" data-f="cada">¿iPhone y Android en casa? Elegí uno por uno' + IC.chev + '</button>' : '');
    }
    function nomOpcion(c, x) { if (c.os) for (var i = 0; i < CFG.os.length; i++) if (CFG.os[i][0] === x) return CFG.os[i][1]; return x; }
    function htmlControlVar(c, i, nom, vals, v, modo) {
      var f = modo + 'var' + c.k + i, s = '';
      // El talle no se da por elegido: hasta que lo toque no aparece marcado y no deja agregar.
      var vi = nom === 'Talle' && accSel(c.k)[i] === undefined ? null : v.o[i];
      var colores = nom === 'Color' && vals.every(function (x) { return COLORES[x]; });
      if (c.os && vals.length === 2) {
        s = '<div class="p-vr"><span class="p-vl">Celular</span><div class="p-seg s" data-sel="' + vals.indexOf(vi) + '" role="group" aria-label="Celular">' + vals.map(function (x) {
          return '<button type="button" data-act="varb" data-k="' + c.k + '" data-i="' + i + '" data-v="' + esc(x) + '" data-f="' + f + esc(x) + '" aria-pressed="' + (vi === x ? 'true' : 'false') + '">' + esc(nomOpcion(c, x)) + '</button>';
        }).join('') + '</div></div>';
      } else if (colores) {
        s = '<div class="p-vr"><span class="p-vl">' + esc(nom) + '</span>' + vals.map(function (x) {
          return '<button type="button" class="p-sw" data-act="varb" data-k="' + c.k + '" data-i="' + i + '" data-v="' + esc(x) + '" data-f="' + f + esc(x) + '" aria-label="' + esc(x) + '" title="' + esc(x) + '" aria-pressed="' + (vi === x ? 'true' : 'false') + '" style="background:' + COLORES[x] + '"></button>';
        }).join('') + '<span class="p-vn">' + esc(vi || '') + '</span></div>';
      } else if (vals.length <= 4) {
        s = '<div class="p-vr"><span class="p-vl">' + esc(nom) + '</span>' + vals.map(function (x) {
          return '<button type="button" class="p-tl" data-act="varb" data-k="' + c.k + '" data-i="' + i + '" data-v="' + esc(x) + '" data-f="' + f + esc(x) + '" aria-pressed="' + (vi === x ? 'true' : 'false') + '">' + esc(nomOpcion(c, x)) + '</button>';
        }).join('') + '</div>';
      } else {
        s = '<label class="p-vr"><span class="p-vl">' + esc(nom) + '</span><select class="p-se" data-act="var" data-k="' + c.k + '" data-i="' + i + '" data-f="' + f + '">' + (vi === null ? '<option value="" selected disabled>Elegí</option>' : '') + vals.map(function (x) {
          return '<option value="' + esc(x) + '"' + (vi === x ? ' selected' : '') + '>' + esc(nomOpcion(c, x)) + '</option>';
        }).join('') + '</select></label>';
      }
      return s;
    }
    function htmlFila(a, modo) {
      var c = a.cfg, v = a.v, on = !!(est.accs[c.k] && est.accs[c.k].on), im = a.A.img ? 'background-image:url(' + esc(a.A.img) + ')' : '';
      var pr = '<strong>' + plata(v.transf) + '</strong><small>' + plata(v.precio) + ' con tarjeta</small>';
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
      return '<small>por transferencia</small>' + (x.ahorro > 0 ? '<del>' + plata(x.base) + '</del>' : '') + '<strong>' + plata(x.transf) + '</strong><s>' + plata(x.precio) + ' con tarjeta</s>';
    }

    // ---------- pintar ----------
    function nombreBarra() {
      var k = est.k;
      return k === 'kit' ? 'Pack Navidad' : nombre(+k);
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
      var msg = est.error ? '<p class="p-err">' + (est.error === 'os' ? 'Elegí si es para iPhone o Android' : est.error === 'talle' ? 'Elegí el talle del collar' : est.error === 'kit' ? 'No pudimos agregar todo el kit, revisá el carrito' : est.error === 'lento' ? 'Está tardando un poco más de lo normal, ya lo estamos agregando…' : est.error === 'tope' ? 'No pudimos agregarlo. Probá de nuevo o escribinos por <a href="https://wa.me/5493816155468" target="_blank" rel="noopener">WhatsApp</a>' : 'No pudimos agregarlo, probá de nuevo') + '</p>' : '';
      ponerHtml(elErr, msg);
      ponerHtml(elU, htmlFilas());
      var nom = nombreBarra() + textoAcc();
      var fb = est.k + nom + tot + est.agregando + sinActual;
      if (fb !== ultimo) {
        ultimo = fb;
        bar.className = (est.k === 'kit' ? 'k ' : '') + (bar.className.indexOf('on') > -1 ? 'on' : '');
        bSm.textContent = nom; bPr.textContent = plata(tot); bIm.style.backgroundImage = 'url(' + (est.k === 'kit' ? CFG.img.kit : sel.thumb) + ')';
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
        if (a === 'os' || a === 'mos' || a === 'cada' || a === 'unica') est.osOk = true;
        if (a === 'os') { est.os = v; est.mezcla = false; }
        else if (a === 'mos') { est.mix[i] = v; }
        else if (a === 'cada') { est.mezcla = true; est.mix = repartir(Math.max(2, nLoc(est.k)), est.os); }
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
    // Variante de los packs con localizadores: "2 iPhone", "1 iPhone y 1 Android", "3 Android"...
    function varCelulares() {
      var c = cuenta(osLista()), i = c.iOS || 0, a = c.Android || 0;
      return !a ? i + ' iPhone' : !i ? a + ' Android' : i + ' iPhone y ' + a + ' Android';
    }
    function pasos() {
      var p;
      if (est.k === 'kit') {
        p = [[['add_to_cart', CFG.kit.id], ['variation[0]', varCelulares()], ['quantity', '1']]];
      } else if (est.k === '1') {
        p = esLoc ? pasosLoc() : [[['add_to_cart', CFG.tarj], ['quantity', '1']]];
      } else {
        var c = [['add_to_cart', PP[est.k].id]];
        if (esLoc) c.push(['variation[0]', varCelulares()]);
        c.push(['quantity', '1']);
        p = [c];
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
      if (falta()) return;
      var abrio = false;
      try { abrio = ofrecerHoja(); } catch (e) { abrio = false; cerrarHoja(true); }
      if (!abrio) agregarYa();
    }
    function faltaTalle() {
      return accActivos().some(function (a) {
        return a.cfg.props.some(function (nom, i) { return nom === 'Talle' && accSel(a.clave)[i] === undefined && accValores(a.clave, i).length > 1; });
      });
    }
    // Lo que falta elegir antes de agregar: se avisa al lado del botón y se lleva la vista al selector.
    function falta() {
      var e = nLoc(est.k) && !est.osOk ? 'os' : faltaTalle() ? 'talle' : '';
      if (!e) return false;
      est.error = e; pintar();
      var n = root.querySelector(e === 'os' ? '.p-c.on .p-seg' : '.p-ar.on .p-vs');
      if (n && n.scrollIntoView) try { n.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) { }
      return true;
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
      // El Pack Navidad ya trae Key Tag: no se ofrece de nuevo.
      return porOrden(accOfrecidos().filter(function (a) { return a.cfg.hoja && !(est.k === 'kit' && a.cfg.k === 'keytag'); })).slice(0, 3);
    }
    function pintarHoja() {
      if (!hoja) return;
      ponerHtml(hoja.querySelector('.p-hl'), hojaVista().map(function (a) { return htmlFila(a, 'hoja'); }).join(''));
      var m = hoja.querySelector('.p-herr'); if (m && m.textContent && !faltaTalle()) m.textContent = '';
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
    function sumarHoja() {
      if (faltaTalle()) {
        var m = hoja && hoja.querySelector('.p-herr');
        if (m) m.textContent = 'Elegí el talle del collar';
        return;
      }
      cerrarHoja(); agregarYa();
    }
    function resumenHoja() {
      var k = est.k, x = k === 'kit' ? 'Pack Navidad' : nombre(+k), o = osTexto();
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
        '<p class="p-hs">' + esc(resumenHoja()) + '</p><p class="p-ht">¿Le sumás algo?</p><div class="p-hl"></div><p class="p-herr" role="alert"></p>' +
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

} catch (e) { if (window.console) console.error('ms-resto.js: ficha-packs.js', e); }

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
 "cargador": "$17.910 por transferencia ($19.900 con tarjeta)",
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
    ],
    [
     "Funciona excelente, la verdad estoy muy conforme. Gracias",
     "Instagram",
     "oct 2026"
    ],
    [
     "Excelente! Ya la usamos en el arnés de la gatita de mi hija!",
     "Instagram",
     "oct 2026"
    ],
    [
     "Tremendo producto!",
     "Instagram",
     "oct 2026"
    ],
    [
     "Súper prácticos",
     "Instagram",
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
    ],
    [
     "Funciona excelente, la verdad estoy muy conforme. Gracias",
     "Instagram",
     "oct 2026"
    ],
    [
     "Tremendo producto!",
     "Instagram",
     "oct 2026"
    ],
    [
     "Súper prácticos",
     "Instagram",
     "oct 2026"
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
    ],
    "d": [["phone", "Red de Apple y de Google", "Avisa cualquier iPhone o Android que pase cerca."], ["shield", "Solo lo ves vos", "Es anónimo: quien pasa cerca no se entera."], ["bell", "Suena cuando está cerca", "Lo hacés sonar desde la app."]]
   },
   "tar": {
    "img43": "https://media.mysearchoficial.com/explica/como-funciona-tarj-43.webp?v=2",
    "img11": "https://media.mysearchoficial.com/explica/como-funciona-tarj-11.webp?v=2",
    "alt": "La tarjeta emite una señal Bluetooth, cualquier celular que pasa cerca avisa dónde está, de forma anónima, y vos la ves en tu mapa",
    "t": "¿Cómo sabe dónde está?",
    "x": [
     "La encuentran los celulares que pasan cerca, de forma anónima. Cerca tuyo, la hacés sonar desde la app."
    ],
    "d": [["phone", "Red de Apple y de Google", "Avisa cualquier iPhone o Android que pase cerca."], ["shield", "Solo la ves vos", "Es anónimo: quien pasa cerca no se entera."], ["bell", "Suena cuando está cerca", "La hacés sonar desde la app."]]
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
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4"/>',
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
    return '<section class="msb msb-como"><h3 class="msb-h">' + esc(c.t) + '</h3><div class="im"><picture><source media="(min-width:768px)" srcset="' + esc(c.img43) + '"><img loading="lazy" decoding="async" width="1600" height="1600" alt="' + esc(c.alt) + '" src="' + esc(c.img11) + '" onerror="var s=this.closest(&quot;section&quot;);if(s)s.classList.add(&quot;msb-x&quot;)"></picture></div>' + kP(c.x) + '<ul class="cmd">' + c.d.map(function (x) { return '<li>' + svg(x[0], 20, 1.75) + '<span><b>' + esc(x[1]) + '</b>' + esc(x[2]) + '</span></li>'; }).join('') + '</ul></section>';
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
    return '<section class="msb msb-faq msb-faqk"><div class="fqh"><h3 class="msb-h">Preguntas frecuentes</h3><p class="fqs">Lo que más nos preguntan antes de comprar.</p></div><div class="ac">' + K.faq[P.corta].map(function (x) {
      var t = x.x == 'cmp' ? kTabla(K.cmp[P.corta]) : x.x == 'tl' ? kTL() : x.x == 'tec' ? kTec() : '';
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="' + (t ? 'b' : 'a') + '">' + sub(x.a) + t + '</div></details>';
    }).join('') + '</div>' + kDuenos() + '</section>';
  }
  function kDuenos() {
    return '<div class="msb-due"><img src="' + K.foto + '" alt="Matías y Franco, de MySearch" width="64" height="64" loading="lazy" decoding="async"><div><h3>Somos Matías y Franco</h3><p>' + esc(K.duenos) + '</p>' +
      '<a class="msb-wa" href="' + kWa('Hola Matías y Franco! Tengo una consulta sobre ' + CFG.productos[id].nombre + ' MySearch') + '" target="_blank" rel="noopener">' + RV.i.wa + 'WhatsApp</a></div></div>';
  }
  // Accesorios (Funda, Key Tag, Collares, Cargador): la zona de compra la dibuja accesorios.js; acá va lo de abajo, una sola vez y sin repetir
  function kAccFaq() {
    var re = /[\uD83C-\uD83E][\uDC00-\uDFFF]|[\u2600-\u27BF\uFE0F\u200D]/g;
    return '<section class="msb msb-faq msb-faqk"><div class="fqh"><h3 class="msb-h">Preguntas frecuentes</h3><p class="fqs">Lo que más nos preguntan antes de comprar.</p></div><div class="ac">' + CFG.faq[P.acc].map(function (x) {
      return '<details><summary><span>' + esc(x.q) + '</span></summary><div class="a">' + sub(x.a).replace(re, '').replace(/(<p>)\s+/g, '$1') + '</div></details>';
    }).join('') + '</div>' + kDuenos() + '</section>';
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
      var abajo = (CFG.pasos[P.acc] ? kPasos(P.acc) : '') + (izq ? '' : rs) + '<section id="msb-ot" class="msb msb-ot" hidden></section>' + kAccFaq();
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
  var kCss = d.createElement('style'); kCss.id = 'msb-kcss'; kCss.textContent = "#msb-l,#msb-t{margin:0}.msb-lin{margin:0 0 8px;font:500 15px/1.4 Inter,sans-serif;color:#4a5160}#msb-t{margin:0}.msb-tr{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:16px}.msb-tr li{display:flex;gap:10px;align-items:flex-start;margin:0;font:500 14px/1.4 Inter,sans-serif;color:var(--ms-azul)}.msb-tr li>svg,.msb-tr a>svg:first-child{color:var(--ms-azul);margin-top:1px}.msb-tr .t{display:block}.msb-tr .s{display:block;font:400 13px/1.4 Inter,sans-serif;color:var(--ms-azul-70)}.msb-tr .wa a{display:flex;gap:10px;align-items:flex-start;width:100%;min-height:44px;margin:-6px 0;padding:6px 0;color:inherit;text-decoration:none}.msb-tr .wa a>span{flex:1;min-width:0}.msb-tr .wa a>svg:last-child{align-self:center;color:var(--ms-azul-70);transition:transform .16s var(--ms-ease)}@media(hover:hover){.msb-tr .wa a:hover>svg:last-child{transform:translateX(2px)}}/* acordeón único: filetes, sin tarjeta */.msb-acc{margin:0 0 20px}.ac{border-top:1px solid var(--ms-linea);max-width:760px}.ac details{margin:0;border-bottom:1px solid var(--ms-linea)}.ac summary{display:flex;align-items:center;gap:12px;min-height:56px;padding:16px 0;cursor:pointer;list-style:none;font:600 15.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul);-webkit-tap-highlight-color:transparent}.ac summary::-webkit-details-marker{display:none}.ac summary>svg{flex:none;width:18px;height:18px}.ac summary>span{flex:1;min-width:0}.ac summary:after{content:\"\";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s var(--ms-ease)}.ac details[open] summary:after{transform:rotate(45deg)}.ac summary:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}.ac summary:focus:not(:focus-visible){outline:none}.ac .b,.ac .a{padding:0 32px 0 0;font:400 15px/1.6 Inter,sans-serif;color:var(--ms-azul-70)}.ac .b>:last-child,.ac .a>:last-child{margin-bottom:18px!important}.ac .b p,.ac .a p{margin:0 0 8px}.ac .a div{margin-top:8px}@supports selector(::details-content){.ac details::details-content{block-size:0;overflow:clip;transition:block-size .24s var(--ms-ease),content-visibility .24s allow-discrete}.ac details[open]::details-content{block-size:auto}}@media(prefers-reduced-motion:reduce){.ac details::details-content,.ac summary:after{transition:none}}@media(min-width:768px){.ac summary{font-size:16.5px}}.ac .msb-cmp{display:block;border:0;border-radius:0;background:none;padding:0;margin:12px 0 0}.msb-tec div{display:flex;justify-content:space-between;gap:16px;padding:9px 0;border-top:1px solid #eef0f4;font-size:14.5px}.msb-tec div:first-child{border-top:0}.msb-tec,.msb-tl{margin:0}.msb-tec dt{font-weight:600;color:#13294b;flex:none}.msb-tec dd{margin:0;text-align:right}.msb-tl>div{padding:10px 0;border-top:1px solid #eef0f4}.msb-tl>div:first-child{border-top:0;padding-top:0}.msb-tl dt{font:700 12.5px/1.2 Inter,sans-serif;text-transform:uppercase;letter-spacing:.04em;color:#8a90a0}.msb-tl dd{margin:5px 0 0;font-size:14.5px;line-height:1.4}.msb-tl dd span{display:block;font:700 12.5px/1.2 Inter,sans-serif;color:#13294b;margin-bottom:1px}/* reseñas */.msb-rvc .rvh{margin:0 0 16px}.msb-rvc .rvh .msb-h{margin:0 0 8px!important}.msb-rvc .top{display:flex;align-items:center;gap:8px;margin:0;font:400 13px/1 Inter,sans-serif;color:var(--ms-azul-70)}.msb-rvc .top b{font:800 28px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul);letter-spacing:-.02em}.msb-rvc .st{display:inline-flex;gap:2px;color:#f5a524}.msb-rvc .rv{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:2px 2px 10px;margin:0 -2px}.msb-rvc .rv::-webkit-scrollbar{display:none}.msb-rvc figure{flex:0 0 280px;max-width:86%;scroll-snap-align:start;margin:0;display:flex;flex-direction:column;gap:12px;min-height:168px;padding:16px;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1)}.msb-rvc blockquote{margin:0;padding:0;border:0;quotes:none;font:400 15px/1.5 Inter,sans-serif;font-style:normal;color:var(--ms-azul);display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:5;overflow:hidden}.msb-rvc figcaption{display:flex;align-items:center;gap:10px;margin-top:auto}.msb-rvc .av{flex:none;width:28px;height:28px;border-radius:50%;background:var(--ms-hueso);display:flex;align-items:center;justify-content:center;font:700 12px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}.msb-rvc .av svg{width:16px;height:16px}.msb-rvc .pie{display:flex;flex-direction:column;gap:2px;min-width:0}.msb-rvc .pie b{font:600 13px/1.2 Inter,sans-serif;color:var(--ms-azul)}.msb-rvc .or{display:flex;flex-wrap:wrap;align-items:center;gap:2px 5px;font:400 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-70)}.msb-rvc .or svg{width:12px;height:12px;flex:none}.msb-ln{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:0;padding:0;border:0;background:none;color:var(--ms-azul);font:600 14px/1 Inter,sans-serif;cursor:pointer}.msb-ln svg{transition:transform .16s var(--ms-ease)}@media(hover:hover){.msb-ln:hover{text-decoration:underline;text-underline-offset:4px}.msb-ln:hover svg{transform:translateX(2px)}}.msb-ln:focus-visible{outline:2px solid var(--ms-azul);outline-offset:2px}@media(min-width:768px){.msb-rvc .rvh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:24px}.msb-rvc .rvh .msb-h{margin:0!important}}.msb-st ol{list-style:none;margin:0 -16px;padding:2px 16px 10px;scroll-padding:0 16px;display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch}.msb-st ol::-webkit-scrollbar{display:none}.msb-st li{flex:0 0 78%;max-width:300px;scroll-snap-align:start;display:flex;flex-direction:column;margin:0;padding:0;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1);overflow:hidden}.msb-st .im{display:block;aspect-ratio:1/1;background:var(--ms-hueso)}.msb-st .im.x{display:none}.msb-st .im img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 35%}.msb-st .tx{padding:16px}.msb-st i{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin:0 0 8px;border-radius:50%;background:var(--ms-azul);color:#fff;font:700 13px/1 \"Plus Jakarta Sans\",Inter,sans-serif;font-style:normal}.msb-st b{display:block;font:700 16px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}.msb-st .tx>span{display:block;margin-top:4px;font:400 15px/1.5 Inter,sans-serif;color:var(--ms-azul-70)}/* Cómo funciona */.msb-como .im{position:relative;overflow:hidden;aspect-ratio:1/1;border-radius:var(--ms-r-card);background:#faf8f4;border:1px solid var(--ms-linea);margin:0 0 16px}.msb-como .im img{display:block;width:100%;height:100%;object-fit:cover}.msb-como p{margin:0;font:400 15px/1.55 Inter,sans-serif;color:var(--ms-azul-70);max-width:62ch}@media(min-width:768px){.msb-como .im{aspect-ratio:4/3}}@media(min-width:1024px){#msb-w .msb-como{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);grid-template-rows:1fr auto auto 1fr;column-gap:56px;margin-bottom:72px}#msb-w .msb-como .im{grid-column:1;grid-row:1/5;margin:0}#msb-w .msb-como .msb-h{grid-column:2;grid-row:2;margin:0 0 12px!important}#msb-w .msb-como p{grid-column:2;grid-row:3;font-size:17px}}.msb-st.ti .tx{padding:12px 16px 16px}.msb-st.ti .tx>span{margin-top:0}/* Matías y Franco: sobre el fondo, sin caja */.msb-due{display:flex;gap:14px;align-items:center;background:none;border:0;padding:0}.msb-due img{flex:none;width:64px;height:64px;border-radius:50%;object-fit:cover}.msb-due h3{margin:0 0 4px!important;font:700 18px/1.25 \"Plus Jakarta Sans\",Inter,sans-serif!important;letter-spacing:-.02em;color:var(--ms-azul)!important;text-transform:none!important}@media(min-width:768px){.msb-due h3{font-size:19px!important}}.msb-due p{margin:0 0 10px;font:400 14px/1.45 Inter,sans-serif;color:var(--ms-azul-70)}.msb-wa{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1.5px solid var(--ms-linea-2);border-radius:var(--ms-r-ctl);background:#fff;font:700 14.5px/1 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)!important;text-decoration:none!important;transition:border-color .16s var(--ms-ease),background-color .16s var(--ms-ease)}.msb-wa svg{width:18px;height:18px;flex:none}@media(hover:hover){.msb-wa:hover{border-color:var(--ms-azul)}}.msb-wa:active{background:#f1f4f9}#msb-vid:empty{display:none}#msb-vid .msv{margin:0 0 20px;min-height:0}@media(max-width:767px){#msb-vid .msv-c{flex-basis:140px}#msb-vid .msv{min-height:330px}}@media(min-width:768px){#msb-w{max-width:none;margin:0;width:100%;box-sizing:border-box;padding:0}@media(min-width:1024px){#msb-w{padding:56px 15px 0 0}#msb-w>#msb-a{margin:0 0 72px}}#msb-w>.msb:last-child{margin-bottom:0}.msb-izq{margin-top:20px}.msb-st ol{scroll-padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin:0;padding:2px 2px 4px;overflow:visible}.msb-st li{flex:none;max-width:none}.msb-st .tx{padding:20px}.msb-rvc .rv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;overflow:visible;padding:2px;margin:0 -2px 4px}.msb-rvc figure{flex:none;max-width:none;padding:20px}}html.msp-on.msb-corta [data-store^=\"product-price-\"],html.msp-on.msb-corta [data-store^=\"product-info-\"]>.labels,html.msp-on.msb-corta #mspx .b,html.msp-on.msb-corta #nube-sdk-slot-after_product_detail_add_to_cart,html.msb-corta #product-description,html.msb-corta #msl-after,html.msb-corta #msfx-trust,html.msb-corta .msfi,html.msb-corta .msft,html.msb-corta #msl-pasos,html.msb-corta .mspk-nt{display:none!important}@media(max-width:767px){html.msb-corta .page-header .breadcrumbs{display:none!important}}#msb-a .msb,#msb-w .msb{margin-bottom:48px}#msb-a .msb-izq .msb,#msb-a.msb-izq .msb{margin-bottom:0}@media(min-width:768px){#msb-w .msb{margin-bottom:72px}}@media(max-width:767px){html.msp-on.msb-corta #mspx{padding:6px 12px!important;margin-bottom:8px!important}html.msp-on.msb-corta #mspx .t>div{display:flex;align-items:center;flex-wrap:wrap;gap:0 8px}html.msp-on.msb-corta #mspx .t small{font-size:12.5px}html.msp-on.msb-corta #mspx .go{font-size:13px}}html.msb-corta .section-single-product,html.msb-acc .section-single-product{margin-bottom:0!important}html.msb-corta #complementary-products,html.msb-acc #complementary-products{padding-top:48px!important}#msb-a>.msb:last-child{margin-bottom:0}@media(min-width:1024px){html.msb-corta #complementary-products,html.msb-acc #complementary-products{padding-top:72px!important}}html.msb-acc #product-description,html.msb-acc #msl-after,html.msb-acc #msfx-trust,html.msb-acc .msfi,html.msb-acc .msft,html.msb-acc #msl-pasos,html.msb-acc .mspk-nt{display:none!important}@media(max-width:767px){html.msb-acc .page-header .breadcrumbs{display:none!important}}html.msb-acc #nube-sdk-slot-after_product_detail_shipping_options{display:none!important}html.msb-acc #nube-sdk-slot-before_product_detail_related_products{display:none!important}/* B1: \"Para comprar con este producto\" y \"Productos similares\" repiten lo que ya ofrece la ficha; en los accesorios los reemplaza \"Otros accesorios\" */html.msb-corta:not(.msb-otfail) .section-products-related,html.msb-acc:not(.msb-otfail) .section-products-related{display:none!important}.msb-ot .msb-h{margin-bottom:16px!important}@media(min-width:768px){.msb-ot .msb-h{margin-bottom:24px!important}}/* B13 (PC): en la columna de las fotos van también la confianza y los dueños (ficha corta) o las reseñas (accesorios) */.msb-izq #msb-t{margin-top:0}.msb-izq .msb-como{margin-top:32px}#msb-a.msb-izq{margin-bottom:24px}.msb-izq .msb-rvc .rv{display:flex;flex-direction:column;gap:12px;overflow:visible;padding:2px;margin:0 -2px 4px}.msb-izq .msb-rvc figure{flex:none;max-width:none;min-height:0;padding:18px 20px}#msb-iz{margin-top:32px}#msb-iz .msb{margin-bottom:0}.msb-izh .msb-rvc .rv{flex-direction:row;overflow-x:auto;gap:16px;padding:2px 2px 10px;-webkit-mask-image:linear-gradient(to right,#000 90%,transparent);mask-image:linear-gradient(to right,#000 90%,transparent)}.msb-izh .msb-rvc figure{flex:0 0 260px}.msb-izq .msb-rvc .rvh{display:block}.msb-izq .msb-rvc .rvh .msb-h{margin:0 0 8px!important}/* C7: migas fuera también en PC en los accesorios (el Localizador y la Tarjeta no las tienen) */html.msb-acc .page-header .breadcrumbs,html.msb-acc .breadcrumbs{display:none!important}/* C5: \"Medios de pago\" con el mismo estilo que los acordeones de la ficha */html.msb-acc .section-single-product .js-accordion-container.accordion{padding:0!important;margin:0!important;border-top:1px solid var(--ms-linea);border-bottom:1px solid var(--ms-linea)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle{min-height:56px;padding:16px 0!important;margin:0;align-items:center;color:var(--ms-azul)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle .h5{font:600 15.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--ms-azul)}html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle svg{width:18px;height:18px;color:var(--ms-azul);fill:currentColor}@media(min-width:768px){html.msb-acc .section-single-product .js-accordion-container.accordion .js-accordion-toggle .h5{font-size:16.5px!important}}@media(min-width:768px){.msb-tr{gap:24px}}/* preguntas y cómo funciona, a todo el ancho */.msb-faqk .ac{max-width:none}.msb-faqk .ac .a,.msb-faqk .ac .b{max-width:720px}.msb-faqk .fqs{margin:-8px 0 16px;font:400 14px/1.45 Inter,sans-serif;color:var(--ms-azul-70)}.msb-faqk .msb-due{margin-top:28px;padding:16px;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);background:#fff;box-shadow:var(--ms-s1);align-items:flex-start}.msb-faqk .msb-due p{font-size:14px}.msb-como .cmd{display:none}@media(min-width:768px){.msb-faqk .fqs{font-size:16px}}@media(min-width:1024px){.msb-faqk{display:grid;grid-template-columns:300px minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:64px}.msb-faqk .fqh{grid-column:1;grid-row:1}.msb-faqk .ac{grid-column:2;grid-row:1/3}.msb-faqk .msb-due{grid-column:1;grid-row:2;align-self:start;position:sticky;top:96px;margin-top:8px;flex-direction:column}#msb-w .msb-como{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:1fr auto auto auto 1fr;column-gap:0;background:#fff;border:1px solid var(--ms-linea);border-radius:var(--ms-r-card);box-shadow:var(--ms-s1);overflow:hidden}#msb-w .msb-como .im{grid-row:1/6;border:0;border-radius:0}#msb-w .msb-como .msb-h,#msb-w .msb-como p,#msb-w .msb-como .cmd{margin-left:56px!important;margin-right:56px!important}#msb-w .msb-como p{display:none}.msb-como .cmd{display:grid;gap:22px;grid-column:2;grid-row:4;list-style:none;margin:12px 0 0;padding:0}.msb-como .cmd li{display:flex;gap:14px;align-items:flex-start;margin:0;font:400 15px/1.5 Inter,sans-serif;color:var(--ms-azul-70)}.msb-como .cmd svg{flex:none;box-sizing:content-box;padding:11px;border-radius:12px;background:var(--ms-hueso);color:var(--ms-azul)}.msb-como .cmd b{display:block;font:700 16.5px/1.3 \"Plus Jakarta Sans\",Inter,sans-serif;color:var(--ms-azul)}}"; d.head.appendChild(kCss);
  function ponerCorta() {
    var fm = d.getElementById('product_form'), pr = d.querySelector('[data-store^="product-price-"]') || d.querySelector('h1.js-product-name');
    var ref = d.getElementById('msp') || fm;
    if (!fm && !ref) return;
    if (pr) caja('msb-l', 'msb', pr, kLinea());
    if (fm && !d.getElementById('msb-a')) {
      var sec = innerWidth >= 1024 ? d.querySelector('.section-single-product') : null;
      var izq = sec && sec.querySelector(':scope>.col-md-8');
      var rsC = '<div id="msb-r">' + kResenas() + '</div>';
      var abajo = kPasos() + (izq ? '' : rsC) + '<section id="msb-ot" class="msb msb-ot" hidden></section>' + kFaq();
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

} catch (e) { if (window.console) console.error('ms-resto.js: ficha-bloques.js', e); }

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

} catch (e) { if (window.console) console.error('ms-resto.js: ficha-videos.js', e); }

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
    ids: { L: 334471967, T: 375874883, P3: 383780051, KT: 383743858, K: 334472124, F: 375889757, C: 375890360, P: 334472039, G: 334472089,
      L2: 387590954, L3: 387590963, T2: 387590970, T3: 387590975, PN: 387590981 },
    // Qué trae cada pack (productos propios con su precio): cuenta como esas unidades para las sugerencias.
    packs: { L2: { L: 2 }, L3: { L: 3 }, T2: { T: 2 }, T3: { T: 3 }, PN: { L: 2, T: 2, K: 2 } },
    slugs: { L: 'localizador-mysearch', T: 'tarjeta-localizadora-mysearch-1pxep', K: 'key-tag', F: 'funda-imantada-para-localizador-mysearch-1rekf',
      C: 'cargador-inalambrico-mysearch-83pei', P: 'collar-perro', G: 'collar-gato' },
    nombres: { L: 'Localizador MySearch', T: 'Tarjeta localizadora', KT: 'Tarjeta localizadora', K: 'Key Tag', F: 'Funda imantada', C: 'Cargador inalámbrico', P: 'Collar para perro', G: 'Collar para gato',
      L2: 'Pack 2 localizadores', L3: 'Pack 3 localizadores', T2: 'Pack 2 tarjetas', T3: 'Pack 3 tarjetas', PN: 'Pack Navidad' },
    razones: {
      F: 'Para el auto: se pega al metal.',
      K: 'Para colgarlo en tus llaves.',
      P: 'Collar con lugar para el localizador.',
      G: 'Collar con lugar para el localizador.',
      C: 'Para cargar la tarjeta sin cables.',
      T: 'Entra en cualquier billetera.',
      L: 'Los accesorios se usan con un localizador.',
      LT: 'Para las llaves, la mochila o el auto.'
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
    '.msn-r .pz small{font:500 12px/1.2 Inter,sans-serif;color:var(--ms-azul-70)}.msn-r .pt{display:block;margin-top:2px;font:400 12.5px/1.3 Inter,sans-serif;color:var(--ms-azul-70);font-variant-numeric:tabular-nums}' +
    '.msn-r .ah{display:block;margin-top:3px;font:600 12.5px/1.3 Inter,sans-serif;color:var(--ms-ok)}' +
    '.msn-r .ch{display:inline-block;max-width:100%;margin:0 0 4px;padding:2px 6px;border-radius:4px;background:var(--ms-lima);font:700 10px/14px Inter,sans-serif;letter-spacing:.04em;text-transform:uppercase}' +
    '.msn-r .msn-ac{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:6px}' +
    '.msn-st{display:inline-flex;align-items:center;height:38px;box-sizing:border-box;border:1.5px solid var(--ms-linea-2);border-radius:10px;background:#fff}' +
    '.msn-st button{display:grid;place-items:center;width:36px;height:35px;padding:0;border:0;background:none;color:var(--ms-azul);cursor:pointer}.msn-st button svg{width:14px;height:14px}.msn-st button[disabled]{opacity:.3;cursor:default}' +
    '.msn-st span{min-width:20px;text-align:center;font:600 14px/1 Inter,sans-serif;font-variant-numeric:tabular-nums}' +
    '.msn-r .qt{min-height:32px;padding:6px 4px;border:0;background:none;font:500 12.5px/1.2 Inter,sans-serif;color:var(--ms-azul-70);text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    '@media(hover:hover){.msn-r .qt:hover{color:var(--ms-azul)}.msn-st button:not([disabled]):hover{background:#f1f4f9}}' +
    '.msn-os{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px;font:600 12.5px/1.3 Inter,sans-serif;color:var(--ms-azul)}.msn-os button{min-height:34px;padding:0 12px;border:1.5px solid var(--ms-azul);border-radius:8px;background:#fff;color:var(--ms-azul);font:700 13px/1 Inter,sans-serif;cursor:pointer}' +
    'html.msn-on .msn-gratis{opacity:1!important;color:var(--ms-ok)!important;font-weight:700!important}' +
    '.msn-aviso{margin:12px 0 0;padding:10px 12px;border-radius:10px;background:var(--ms-lima);font:600 13.5px/1.35 Inter,sans-serif;color:var(--ms-azul)}.msn-aviso b{font-weight:800;font-variant-numeric:tabular-nums}' +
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
    '.msn-sug .s-p em{text-align:right}.msn-sug .s-p em small{display:block;margin-top:4px;font:400 11.5px/1 Inter,sans-serif;letter-spacing:0;color:var(--ms-azul-70)}' +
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
    P + '.cart-total-label{font:500 14px/1.4 Inter,sans-serif!important;color:var(--ms-azul-70)}' +
    P + '.cart-total-price{font:600 15px/1.3 Inter,sans-serif!important;font-variant-numeric:tabular-nums;color:var(--ms-azul);width:auto;flex:none;padding:0 2px}' +
    '.msn-transf{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 0 6px;padding:14px 12px;border-radius:10px;background:rgba(31,138,76,.08);font:700 15.5px/1.25 "Plus Jakarta Sans",Inter,sans-serif}' +
    '.msn-transf b{flex:none;font:800 24px/1.1 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;font-variant-numeric:tabular-nums;color:var(--ms-ok)}' +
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
      var pk = CFG.packs[l.k];
      if (pk) {
        for (var u in pk) S[u] += pk[u] * l.q;
        l.vt.replace(/(\d+)\s*(iphone|android)/gi, function (x, n, o) { o = /iphone/i.test(o) ? 'iOS' : 'Android'; S.v[o] += n * l.q; S.ult = o; });
        return;
      }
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

  /* Packs automáticos: los localizadores (y las tarjetas) del carrito quedan siempre en la combinación más barata,
     respetando cuántos son para iPhone y cuántos para Android: 4 = pack 3 + 1 suelto; 5 = pack 3 + pack 2.
     El + y el − de un pack suman o sacan de a una unidad. Solo con los precios conocidos: si un renglón cuesta otra
     cosa, no se toca. */
  var PRE = { L: 49900, L2: 89900, L3: 111900, T: 59900, T2: 109900, T3: 139900 };
  var OS_EQUIPO = /iPhone|iPad|iPod/i.test(navigator.userAgent || '') ? 'iOS' : 'Android';
  function nomCel(i, a) { return !a ? i + ' iPhone' : !i ? a + ' Android' : i + ' iPhone y ' + a + ' Android'; }
  function famDe(k) { return /^[LT][23]?$/.test(k || '') ? k.charAt(0) : ''; }
  function tamDe(k) { return k.length > 1 ? +k.charAt(1) : 1; }
  function clavePack(l) { return l.k + '|' + (l.k === 'L' ? l.v : famDe(l.k) === 'L' ? l.vt : ''); }
  // Unidades de un renglón: ['iOS', 'iOS', 'Android']; las tarjetas, ''. null si no se puede leer.
  function unidadesDe(l) {
    var t = tamDe(l.k), us = [], j;
    if (famDe(l.k) === 'T') { for (j = 0; j < t; j++) us.push(''); return us; }
    if (t === 1) return l.v ? [l.v] : null;
    l.vt.replace(/(\d+)\s*(iphone|android)/gi, function (x, c, o) { for (j = 0; j < +c; j++) us.push(/iphone/i.test(o) ? 'iOS' : 'Android'); });
    return us.length === t ? us : null;
  }
  // delta {os, n}: suma (n = 1) o saca (n = -1) una unidad antes de armar.
  function planPacks(ls, fam, delta) {
    var mias = ls.filter(function (l) { return famDe(l.k) === fam; }), us = [], hoy = 0, ok = true;
    mias.forEach(function (l) {
      var u = unidadesDe(l);
      if (!u || Math.abs(l.unit - PRE[l.k]) > 1) { ok = false; return; }
      hoy += PRE[l.k] * l.q;
      for (var j = 0; j < l.q; j++) us = us.concat(u);
    });
    if (!ok || !mias.length) return null;
    if (delta && delta.n > 0) us.push(delta.os);
    if (delta && delta.n < 0) { var i = us.lastIndexOf(delta.os); if (i < 0) return null; us.splice(i, 1); }
    us.sort(function (x, y) { return (x === 'iOS' ? 0 : 1) - (y === 'iOS' ? 0 : 1); });
    var tam = [], r = us.length;
    for (; r >= 3; r -= 3) tam.push(3);
    if (r) tam.push(r);
    var meta = {}, nuevo = 0, p = 0;
    tam.forEach(function (t) {
      var tr = us.slice(p, p + t), k = t === 1 ? fam : fam + t, v = '';
      p += t;
      if (fam === 'L') { var ni = tr.filter(function (x) { return x === 'iOS'; }).length; v = t === 1 ? tr[0] : nomCel(ni, t - ni); }
      meta[k + '|' + v] = (meta[k + '|' + v] || 0) + 1;
      nuevo += PRE[k];
    });
    return { mias: mias, meta: meta, ah: hoy - nuevo };
  }
  function cambios(planes) {
    var upd = {}, adds = [];
    planes.forEach(function (P) {
      var meta = {}, c;
      for (c in P.meta) meta[c] = P.meta[c];
      P.mias.forEach(function (l) {
        var q = meta[clavePack(l)] || 0;
        delete meta[clavePack(l)];
        if (q !== l.q) upd[l.id] = q;
      });
      for (c in meta) adds.push([c, meta[c]]);
    });
    return { upd: upd, adds: adds };
  }
  // Ahorro de los packs del carrito contra comprar las mismas unidades sueltas.
  function ahorroPacks(ls) {
    return ls.reduce(function (s, l) { var f = famDe(l.k); return f && l.k !== f ? s + l.q * (tamDe(l.k) * PRE[f] - PRE[l.k]) : s; }, 0);
  }
  function firmaDe(ls) { return ls.map(function (l) { return l.id + ':' + l.q; }).join(','); }
  function avisoLeer() { try { return JSON.parse(sessionStorage.getItem('msn-pack-aviso') || 'null'); } catch (e) { return null; } }
  function avisoPoner(a) { try { if (a) sessionStorage.setItem('msn-pack-aviso', JSON.stringify(a)); else sessionStorage.removeItem('msn-pack-aviso'); } catch (e) { } }
  var armando = false, firmaVista = '', firmaDesde = 0;
  function ejecutar(ls, C, modal, avisar) {
    var ids = Object.keys(C.upd);
    if (!C.adds.length) {
      if (!ids.length) return;
      if (ids.every(function (i) { return C.upd[i] === 0; })) {
        borrarJuntos(ids, modal, [].filter.call(d.querySelectorAll('.msn-r[data-id]'), function (f) { return ids.indexOf(f.getAttribute('data-id')) >= 0; }));
        return;
      }
      if (ids.length === 1) { cambiarQ(ids[0], C.upd[ids[0]], modal); return; }
      // El último paso tiene que ser un agregado: es el que redibuja el carrito lateral con todo.
      var l0 = ls.filter(function (l) { return C.upd[l.id] > 0; })[0];
      C.adds.push([clavePack(l0), C.upd[l0.id]]);
      C.upd[l0.id] = 0;
    }
    var pasos = C.adds.map(function (a) {
      var k = a[0].split('|')[0], v = a[0].split('|')[1], p = [['add_to_cart', String(CFG.ids[k])]];
      if (v) p.push(['variation[0]', v]);
      p.push(['quantity', String(a[1])]);
      return p;
    });
    var fd = function (c) { var f = new FormData(); c.forEach(function (x) { f.append(x[0], x[1]); }); return f; };
    armando = true;
    agregando = Date.now(); programar();
    var cad = Promise.resolve();
    pasos.slice(0, -1).forEach(function (c) {
      cad = cad.then(function () { return fetch('/comprar/', { method: 'POST', body: fd(c), credentials: 'same-origin', redirect: 'manual' }); });
    });
    cad.then(function () {
      if (!ids.length) return { success: true };
      var gr = (window.LS && window.LS.cart && window.LS.cart.grouped_items) || [];
      var body = ids.map(function (i) {
        var kit = gr.some(function (g) { return g.is_kit && g.item_id == i; });
        return (kit ? 'kit_quantities[' : 'quantity[') + i + ']=' + C.upd[i];
      }).join('&') + '&cart_page=' + (d.querySelector('#shoppingCartPage') ? 1 : 0);
      return fetch('/cart/update/', { method: 'POST', credentials: 'same-origin', body: body,
        headers: { 'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/x-www-form-urlencoded' } }).then(function (r) { return r.json(); });
    }).then(function (j) {
      if (!j || !j.success) throw new Error('no se actualizó');
      avisoPoner(avisar ? { pend: Date.now(), antes: firmaDe(ls) } : null);
      return window.msCarrito([pasos[pasos.length - 1]]);
    }).catch(function () { location.href = '/comprar/'; })
      .then(function () { armando = false; agregando = 0; programar(); });
  }
  // + y − de los renglones de localizadores y tarjetas: se rearma todo con una unidad más o menos.
  function rearmar(ls, l, n, os, modal) {
    var P = planPacks(ls, famDe(l.k), { os: os, n: n });
    if (!P) return false;
    ejecutar(ls, cambios([P]), modal, n > 0);
    return true;
  }
  // Cuando lo agregado desde la ficha sale menos en packs, se arma solo (una vez por estado del carrito).
  function vigilarPacks(ls) {
    var firma = firmaDe(ls);
    if (firma !== firmaVista) { firmaVista = firma; firmaDesde = Date.now(); return; }
    if (armando || agregando || activos || ocupado || Date.now() - firmaDesde < 400 || typeof window.msCarrito !== 'function') return;
    var av = avisoLeer();
    if (av && av.pend) { if (firma !== av.antes) avisoPoner(Date.now() - av.pend < 30000 ? { firma: firma } : null); }
    else if (av && av.firma !== firma) avisoPoner(null);
    var planes = [planPacks(ls, 'L'), planPacks(ls, 'T')].filter(function (P) { return P && P.ah > 0; });
    if (!planes.length) return;
    var hechos = {};
    try { hechos = JSON.parse(sessionStorage.getItem('msn-pack-hechos') || '{}'); } catch (e) { }
    if (hechos[firma]) return;
    hechos[firma] = 1;
    try { sessionStorage.setItem('msn-pack-hechos', JSON.stringify(hechos)); } catch (e) { }
    ejecutar(ls, cambios(planes), ls[0].modal, true);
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
  // El precio que se promociona es el de transferencia; el de tarjeta va chico al lado (pedido de Carlos, 10/12/2026).
  function conTransf(n) { return n * (1 - CFG.transf); }
  function precioFila(n) {
    return '<span class="pz" data-lista="' + Math.round(n) + '"><b>' + plata(conTransf(n)) + '</b><small>por transferencia</small></span><span class="pt">' + plata(n) + ' con tarjeta</span>';
  }
  function filaKit(A) {
    var por = function (k) { return A.kit.filter(function (l) { return l.k === k; })[0]; };
    var imgs = ['L', 'KT', 'K'].map(por).filter(Boolean).map(function (l) { return '<img alt="" src="' + esc(l.img) + '">'; }).join('');
    var ah = A.lista - A.precio, pct = A.lista ? Math.round(ah / A.lista * 100) : 0;
    var quitar = A.kit.map(function (l) { return [l.id, l.q - l.kq, l.modal ? 1 : 0]; });
    return '<div class="msn-r kit" data-kit="' + esc(JSON.stringify(quitar)) + '"><div class="im kim">' + imgs + '</div><div class="tx">' +
      (pct >= 5 ? '<span class="kb">' + pct + '% off</span>' : '') +
      '<span class="nm">' + esc(CFG.kitNombre) + (A.n > 1 ? ' ×' + A.n : '') + '</span><span class="vr">' + esc(composicion(A)) + '</span>' +
      precioFila(A.precio) + (ah > 0 ? '<span class="ah">Ahorrás ' + plata(conTransf(ah)) + '</span>' : '') +
      '</div><div class="msn-ac"><button type="button" class="qt" data-a="quitarkit">Quitar</button></div></div>';
  }
  function filaLinea(l, conKit) {
    var q = l.ex, dto = l.dto || 0, pr = q * l.unit - dto;
    var pk = CFG.packs[l.k];
    var vr = l.k === 'L' ? (l.v ? 'Para ' + cel(l.v) : '') : l.k === 'KT' ? '' : pk && pk.L ? (l.k === 'PN' ? '2 localizadores, 2 tarjetas y 2 Key Tag' + (l.vt ? ' · para ' + l.vt : '') : l.vt ? 'Para ' + l.vt : '') : l.vt;
    if (pk && !dto && l.cmpU > l.unit) dto = (l.cmpU - l.unit) * q, pr = q * l.unit;
    if (conKit && l.kq) vr = (vr ? vr + ' · ' : '') + 'además del kit';
    var chip = l.k === 'L' && l.lab && !(conKit && l.kq) ? '<span class="ch">' + esc(l.lab) + '</span>' : '';
    return '<div class="msn-r" data-id="' + esc(l.id) + '" data-q="' + l.q + '" data-ex="' + q + '" data-m="' + (l.modal ? 1 : 0) + '">' +
      '<a class="im" href="' + esc(l.href) + '"><img alt="" src="' + esc(l.img) + '"></a><div class="tx">' + chip +
      '<a class="nm" href="' + esc(l.href) + '">' + esc(l.nom) + '</a>' + (vr ? '<span class="vr">' + esc(vr) + '</span>' : '') +
      (dto && pr <= 0 ? '<span class="pz" data-lista="0"><b>Gratis</b></span>' : precioFila(pr)) +
      (dto ? '<span class="ah">' + (pr <= 0 ? 'De regalo con el 3x2' : 'Ahorrás ' + plata(conTransf(dto))) + '</span>' : '') + '</div>' +
      '<div class="msn-ac"><div class="msn-st"><button type="button" data-a="menos" aria-label="Uno menos"' + (q <= 1 && !l.kq && !(famDe(l.k) && l.k.length > 1) ? ' disabled' : '') + '>' + MENOS + '</button>' +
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
    var avs = avisoLeer(), av = avs && avs.firma === firmaDe(ls) ? ahorroPacks(ls) : 0;
    poner(ml, (av ? '<div class="msn-aviso" role="status">Lo armamos como pack: ahorrás <b>' + plata(conTransf(av)) + '</b></div>' : '') + (A.n ? filaKit(A) : '') +ls.filter(function (l) { return l.ex > 0; }).map(function (l) { return filaLinea(l, A.n > 0); }).join(''));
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
    cambiar(ctx.querySelector('.cart-total-label'), 'Total con tarjeta');
    var tr = despues(fila, 'msn-transf');
    poner(tr, '<span>Total por transferencia</span><b>' + plata(conTransf(prod) + envio) + '</b>');
    poner(despues(tr, 'msn-tnota', 'p'), 'Es 10% menos. Elegís cómo pagar en el próximo paso.');
    // Con envío gratis, el "Calculalo para verlo" del tema confunde: dice Gratis (si el tema pone un precio, queda el suyo).
    [].forEach.call(ctx.querySelectorAll('.cart-shipping-costs-price,.js-shipping-cost-empty'), function (e) {
      var cur = e.textContent.trim();
      if (prod >= CFG.envio && /calcul/i.test(cur)) { cambiar(e, 'Gratis'); e.classList.add('msn-gratis'); }
      else if (prod < CFG.envio && cur === 'Gratis' && e.hasAttribute('data-msn-orig')) { texto(e, e.getAttribute('data-msn-orig')); e.removeAttribute('data-msn-orig'); e.classList.remove('msn-gratis'); }
    });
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
        if (S[k]) return;
      } else if (S[k]) return;
      c.push({ t: 'acc', k: k, otro: otro });
    }
    if (S.L > 0) {
      acce(CFG.porUso[u]);
      acce('K'); acce('F');
      if (S.tarjeta) acce('C');
      acce('T');
    } else if (S.tarjeta) {
      acce('C'); acce('L');
      if (c.length && c[c.length - 1].k === 'L' && !S.porta) c[c.length - 1].r = 'LT';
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
        } else if (ok.length) out.push({ t: 'acc', k: x.k, vs: ok, otro: x.otro, r: x.r });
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

  // "Medios de envío" arranca abierto: se ve el campo del CP sin tocar el "+". Una sola vez por bloque: si lo cierra, queda cerrado.
  function envioAbierto(ctx) {
    var ac = ctx.querySelector('.js-toggle-shipping');
    if (!ac || ac.hasAttribute('data-msn-ab')) return;
    ac.setAttribute('data-msn-ab', '');
    var c = ac.querySelector('.js-accordion-content'), on = ac.querySelector('.js-accordion-toggle-active'), off = ac.querySelector('.js-accordion-toggle-inactive');
    if (!c || c.style.display !== 'none') return;
    c.style.display = 'block';
    if (on) on.style.display = '';
    if (off) off.style.display = 'none';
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
    envioAbierto(ctx);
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
      ayuda = 'Llevá 3 y pagás 2: los 3 por ' + plata(conTransf(r.total)) + ' con transferencia' + (r.total >= CFG.envio ? ' y envío gratis.' : '.');
      if (r.falta === 1) { precioTxt = 'Gratis'; gr = true; } else precioTxt = '+' + plata(conTransf(r.unit)) + '<small>' + plata(r.unit) + ' con tarjeta</small>';
      img = r.v.image_url;
      el.setAttribute('data-post', JSON.stringify([['add_to_cart', CFG.ids.L], ['variation[0]', r.v.option0], ['quantity', r.falta]]));
    } else {
      var vs = r.vs, pref = CFG.preferida[r.k], v0 = vs.filter(function (z) { return z.option0 === pref; })[0] || vs[0];
      nom = CFG.nombres[r.k];
      ayuda = r.otro ? 'Para el localizador que te queda sin accesorio.' : CFG.razones[r.r || r.k];
      precioTxt = plata(conTransf(precio(v0))) + '<small>' + plata(precio(v0)) + ' con tarjeta</small>'; img = v0.image_url;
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
        if (a !== 'quitar' && !armando && !enCola[id]) {
          var lsR = [], lr;
          try { lsR = leer(r.closest('.msn-c') || d); } catch (er) { }
          lr = lsR.filter(function (x) { return x.id === id; })[0];
          if (lr && famDe(lr.k) && q === ex) {
            var us = unidadesDe(lr) || [], tipos = us.filter(function (x, i) { return us.indexOf(x) === i; });
            var os = a === 'sacar' ? ac.getAttribute('data-os') : tipos.length === 1 ? tipos[0] : a === 'mas' ? OS_EQUIPO : null;
            if (os === null) {
              var tx = r.querySelector('.tx');
              if (tx && !tx.querySelector('.msn-os')) tx.insertAdjacentHTML('beforeend', '<div class="msn-os">¿Cuál sacamos?<button type="button" data-a="sacar" data-os="iOS">iPhone</button><button type="button" data-a="sacar" data-os="Android">Android</button></div>');
              return;
            }
            if (rearmar(lsR, lr, a === 'mas' ? 1 : -1, os, m)) return;
          }
          if (a === 'sacar') return;
        }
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
          vigilarPacks(ls);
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

} catch (e) { if (window.console) console.error('ms-resto.js: carrito-nuevo.js', e); }

/* ---- pulido.js ---- */
try {
/* My Search · terminación de toda la tienda (versión nueva).
   - Un solo margen: encabezado, home, categorías, fichas y pie arrancan y terminan en la misma línea.
   - Pie azul, más corto.
   - Categorías: sin barra de filtros (son 7 productos), sin lugares vacíos en la grilla (el que sobra lo ocupa el kit, o la ayuda
     por WhatsApp cuando el kit no corre), franja de confianza y preguntas frecuentes.
   - Carrito vacío, ingreso, contacto y Quiénes somos con el mismo aire que el resto.
   - En la ficha, en PC, la columna de las fotos se completa con tantas reseñas como entren al lado de la compra.
   Falla abierta: el CSS vive bajo html.msnuevo y lo que se agrega va en try/catch. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement, B = d.body;
  if (!B || d.getElementById('mspu-css')) return;
  var KIT = { precio: 149800, transf: .9, hasta: '2026-12-31T23:59:59-03:00', url: '/productos/localizador-mysearch/', img: 'https://media.mysearchoficial.com/explica/navidad-v3-kit.webp' };
  var WA = 'https://wa.me/5493816155468?text=';
  var JK = '"Plus Jakarta Sans",Inter,sans-serif', N = 'html.msnuevo ', T = N + '.template-category ';
  var PIN = 'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2744%27 height=%2744%27 viewBox=%270 0 44 44%27 fill=%27none%27 stroke=%27%23fff%27 stroke-opacity=%27.11%27 stroke-width=%271.4%27%3E%3Cpath d=%27M11 5a5 5 0 0 1 5 5c0 4-5 8-5 8s-5-4-5-8a5 5 0 0 1 5-5zM33 27a5 5 0 0 1 5 5c0 4-5 8-5 8s-5-4-5-8a5 5 0 0 1 5-5z%27/%3E%3C/svg%3E")';
  var WAI = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#25D366"/><path d="M12 5.2a6.800 6.800 0 0 0-5.800 10.300L5.200 19l3.600-1A6.800 6.800 0 1 0 12 5.200z" fill="none" stroke="#fff" stroke-width="1.500"/><path d="M9.700 8.700c.3 2.700 2.900 5.300 5.600 5.600l.7-1.500-1.700-.9-.8.8c-.8-.4-1.700-1.300-2.100-2.100l.8-.8-.9-1.700z" fill="#fff"/></svg>';
  function svg(p, n) { return '<svg viewBox="0 0 24 24" width="' + n + '" height="' + n + '" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var CHEV = svg('<path d="m9 6 6 6-6 6"/>', 16);
  function plata(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* ancho útil del tema: 1110 desde 1200 px y 1270 desde 1400 px */
  function ancho(w) {
    return N + '.mshn .w{max-width:' + w + 'px}html.msnuevo.mshn-on #msfaq .w{max-width:' + (w + 48) + 'px}' +
      N + '.mshn-k{max-width:' + w + 'px}' +
      N + '#msnd-hero .hx-in{max-width:' + (w + 60) + 'px}' +
      N + '[data-store="home-image-text-module"] .container{max-width:' + (w + 30) + 'px}' +
      T + '.category-banner .container{max-width:' + w + 'px}' + T + '.category-body>.container{max-width:' + (w + 30) + 'px}' +
      N + '.mspu-w{max-width:' + w + 'px}' +
      N + 'body.template-contact .contact-page>.container,' + N + 'body.template-contact .page-header .container{max-width:' + (w + 30) + 'px}' +
      'html.msnuevo.mspu-quien body.template-page .page-header>.container,html.msnuevo.mspu-quien body.template-page .user-content>.container{max-width:' + (w + 30) + 'px}';
  }
  var css =
    '@media(min-width:1200px){' + ancho(1110) + '}@media(min-width:1400px){' + ancho(1270) + '}' +
    '@media(min-width:1200px){' +
      N + '.section-single-product>.col-md-8{padding-left:15px!important}' + N + '#msb-w{padding-left:15px}' +
    '}' +

    /* ---- pie ---- */
    'html.msnuevo{background:#0c1c36}' +
    N + 'footer.js-footer{margin-top:0;padding-top:48px;border:0;background:#13294b;color:rgba(255,255,255,.72)}' +
    N + 'footer .h4,' + N + 'footer .js-accordion-toggle-mobile .h4{color:#fff!important;font:700 15px/1.3 ' + JK + '!important;margin:0 0 14px!important;padding:0!important}' +
    N + 'footer a,' + N + 'footer .footer-menu-link,' + N + 'footer .contact-link{color:rgba(255,255,255,.72)!important;transition:color .16s}' +
    /* en celu, links y desplegables del tamaño de un dedo */
    '@media(max-width:767px){' + N + 'footer .footer-menu-link,' + N + 'footer .contact-link{display:inline-flex;align-items:center;min-height:32px}' + N + 'footer .js-accordion-toggle-mobile{min-height:44px}}' +
    N + 'footer .footer-menu-item{margin:0 0 10px;font:400 14px/1.45 Inter,sans-serif;color:rgba(255,255,255,.72)}' +
    N + 'footer .list,' + N + 'footer .contact-info{margin:0;padding:0}' +
    '@media(hover:hover){' + N + 'footer a:hover{color:#fff!important}}' +
    N + 'footer .social-icon-rounded{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border:1px solid rgba(255,255,255,.22);border-radius:50%;background:rgba(255,255,255,.06)}' +
    N + 'footer .social-icon-rounded svg{fill:#fff;color:#fff}' +
    N + 'footer .newsletter input[type=email]{height:44px;border:1px solid rgba(255,255,255,.22)!important;background:rgba(255,255,255,.07)!important;color:#fff!important}' +
    N + 'footer .newsletter input[type=email]::placeholder{color:rgba(255,255,255,.55)}' +
    N + 'footer .newsletter .btn{height:44px;background:#fff!important;border-color:#fff!important;color:#13294b!important;font:700 14.5px/1 ' + JK + '!important}' +
    N + 'footer .container>.row.mb-4{margin-bottom:12px!important}' +
    N + 'footer .container>.row.justify-content-center{margin-bottom:0!important;position:relative}' + N + 'footer .container>.row.justify-content-center.align-items-center{padding:20px 0}' + N + 'footer .container>.row.justify-content-center:not(.align-items-center):not(:has(img,a,iframe)){display:none}' +
    N + 'footer .container>.row.justify-content-center.align-items-center:before{content:"";position:absolute;left:15px;right:15px;top:0;border-top:1px solid rgba(255,255,255,.12)}' +
    N + 'footer .footer-payments-shipping-logos .icon-logo{width:34px;height:auto;margin:3px 4px 3px 0;border:0;border-radius:4px;background:#fff}' +
    N + 'footer .footer-legal{background:#0c1c36!important;color:rgba(255,255,255,.6)}' +
    N + 'footer .footer-legal *{color:rgba(255,255,255,.6)}' + N + 'footer .footer-legal svg{fill:rgba(255,255,255,.6)}' + N + 'footer .footer-legal img{filter:brightness(0) invert(1);opacity:.6}' +
    '@media(min-width:768px){' + N + 'footer .footer-payments-shipping-logos{text-align:left!important}' + N + 'footer .mb-4,' + N + 'footer .mb-md-4{margin-bottom:8px!important}' + N + 'footer .footer-payments-shipping-logos{margin:0!important}}' +
    'html.msnuevo.msp-bar-pad body{padding-bottom:0!important}html.msnuevo.msp-bar-pad footer.js-footer{padding-bottom:var(--msp-bh,76px)}' +

    /* ---- categorías ---- */
    'html.msnuevo.msc-todo .category-body .row>.col-md-2,html.msnuevo.msc-todo .js-category-controls,html.msnuevo.msc-todo .js-category-controls-prev{display:none!important}' +
    'html.msnuevo.msc-todo .category-body .row>.col{flex:0 0 100%;max-width:100%}' +
    'html.msnuevo.msc-todo .js-product-table{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:0;align-items:stretch}' +
    'html.msnuevo.msc-todo .js-product-table>.js-item-product{width:auto;max-width:none;flex:none;padding:0;margin:0}' +
    '@media(min-width:768px){html.msnuevo.msc-todo .js-product-table{grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}}' +
    T + '.category-body{margin-top:24px!important;margin-bottom:0}' +
    'html.msnuevo:is(.msc-pocos,.msc-todo) .js-product-table .js-item-info-container{margin-bottom:0!important;height:100%}' +
    '@media(min-width:768px){' + T + '.category-body{margin-top:36px!important}' +
      'html.msnuevo.msc-pocos .js-product-table .msx-tag{left:12px;top:12px}' +
      'html.msnuevo.msc-pocos .js-product-table .item-description{padding:24px 28px;justify-content:center}' +
      'html.msnuevo.msc-pocos .js-product-table .item-link{flex:none}' +
      'html.msnuevo.msc-pocos .js-product-table .js-item-name{min-height:0;font-size:20px;margin:0 0 10px!important}' +
      'html.msnuevo.msc-pocos .js-product-table .item-price{font-size:26px}' +
      'html.msnuevo.msc-pocos .js-product-table .item-price-container{min-height:0}' +
      'html.msnuevo.msc-pocos .js-product-table .item-description:after{content:"Ver producto";align-self:flex-start;display:flex;align-items:center;height:44px;margin-top:18px;padding:0 18px;border-radius:10px;border:1.5px solid rgba(19,41,75,.16);font:700 14.5px/1 ' + JK + ';color:#13294b;pointer-events:none;transition:background-color .16s,color .16s,border-color .16s}' +
      'html.msnuevo.msc-pocos .js-product-table .item-link:after{content:"";position:absolute;inset:0;z-index:1}' +
      'html.msnuevo.msc-pocos .js-product-table .js-item-info-container:hover .item-description:after{background:#13294b;border-color:#13294b;color:#fff}' +
    '}' +
    /* tarjetas de producto: primero y grande el precio por transferencia; el de tarjeta, chico */
    N + '.mspu-tr .payment-discount-price-product-container{order:1;margin:0!important;color:#13294b!important;font:500 12.5px/1.3 Inter,sans-serif}' +
    N + '.mspu-tr .payment-discount-price-product-container>span:not(:first-child){color:#5a6880}' +
    N + '.mspu-tr .js-payment-discount-price-product{display:block;margin-bottom:2px;font:800 18px/1.15 ' + JK + '!important;font-variant-numeric:tabular-nums;color:#13294b}' +
    N + '.mspu-tr .item-price-container{order:2;display:flex;flex-direction:column;min-height:0!important;margin:3px 0 0!important}' +
    N + '.mspu-tr .item-price{margin:0!important;font:500 12.5px/1.35 Inter,sans-serif!important;color:#5a6880}' + N + '.mspu-tr .item-price:after{content:" con tarjeta"}' +
    N + '.mspu-tr .price-compare{display:none!important}' + N + '.mspu-tr .msx-pack{order:-1;margin:0 0 3px!important;font:600 12.5px/1.35 Inter,sans-serif;color:#13294b}' +
    '@media(min-width:768px){html.msnuevo.msc-pocos .mspu-tr .js-payment-discount-price-product{font-size:26px!important;margin-bottom:4px}}' +
    '@media(hover:hover){' + N + '.js-item-product .js-item-info-container{transition:box-shadow .2s,transform .2s}' + N + '.js-item-product .js-item-info-container:hover{transform:translateY(-3px);box-shadow:0 2px 4px rgba(19,41,75,.06),0 18px 36px -12px rgba(19,41,75,.26)}}' +
    /* la portada de Localizadores trae un texto dibujado que chocaba con el título */
    '@media(min-width:768px){html.msnuevo.mspu-locs .category-banner:after{background:linear-gradient(90deg,#13294b 50%,rgba(19,41,75,.9) 56%,rgba(19,41,75,0) 74%)!important}}' +
    /* accesos a las otras categorías, en lugar de la lista lateral */
    N + '.mspu-ch{display:flex;gap:8px;overflow-x:auto;margin:0 0 20px;padding:2px 0;scrollbar-width:none}' + N + '.mspu-ch::-webkit-scrollbar{display:none}' +
    N + '.mspu-ch a{flex:none;display:flex;align-items:center;height:44px;padding:0 16px;border:1px solid rgba(19,41,75,.14);border-radius:10px;background:#fff;font:600 14px/1 Inter,sans-serif;color:#13294b;text-decoration:none}' +
    '@media(hover:hover){' + N + '.mspu-ch a:hover{border-color:#13294b}}' +
    /* el lugar que sobra en la grilla */
    N + '.mspu-kit{position:relative;display:flex;flex-direction:column;overflow:hidden;border-radius:14px;background:' + PIN + ',#b3182a;color:#fff;text-decoration:none!important;box-shadow:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.2);transition:box-shadow .2s,transform .2s}' +
    N + '.mspu-kit .im{display:block;margin:10px 10px 0;border-radius:8px;aspect-ratio:1/1;background:#f3ede1 center/82% no-repeat}' +
    N + '.mspu-kit .tx{display:flex;flex-direction:column;flex:1;padding:12px 14px 14px;color:#fff}' +
    N + '.mspu-kit .et{font:700 11px/1.2 Inter,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#f7e9d2}' +
    N + '.mspu-kit .t{margin:6px 0 8px;font:700 14.5px/1.25 ' + JK + '}' +
    N + '.mspu-kit .p{font:800 17px/1.1 ' + JK + ';font-variant-numeric:tabular-nums}' +
    N + '.mspu-kit .s{margin-top:3px;font:400 12.5px/1.35 Inter,sans-serif;color:rgba(255,255,255,.86)}' +
    N + '.mspu-kit .b{display:none}' +
    '@media(hover:hover){' + N + '.mspu-kit:hover{transform:translateY(-3px);box-shadow:0 18px 36px -12px rgba(120,12,28,.5)}}' + N + '.mspu-kit:focus-visible{outline:3px solid #13294b;outline-offset:2px}' +
    N + '.mspu-kit.ay{background:#13294b}' + N + '.mspu-kit.ay .im{display:none}' + N + '.mspu-kit.ay .tx{justify-content:center;padding:20px}' + N + '.mspu-kit.ay .t{font-size:17px}' +
    '@media(min-width:768px){html.msnuevo.msc-pocos .mspu-kit{flex-direction:row}html.msnuevo.msc-pocos .mspu-kit .im{flex:0 0 calc(44% - 14px);margin:14px 0 14px 14px;aspect-ratio:auto;background-size:auto 78%}' +
      'html.msnuevo.msc-pocos .mspu-kit .tx{justify-content:center;padding:24px 28px}html.msnuevo.msc-pocos .mspu-kit .t{font-size:20px;margin:8px 0 10px}html.msnuevo.msc-pocos .mspu-kit .p{font-size:26px}' +
      'html.msnuevo.msc-pocos .mspu-kit .b,html.msnuevo .mspu-kit.ay .b{align-self:flex-start;display:flex;align-items:center;height:44px;margin-top:18px;padding:0 18px;border-radius:10px;background:#f7f0e2;color:#13294b;font:700 14.5px/1 ' + JK + '}}' +

    /* confianza y preguntas debajo de las categorías */
    N + '.mspu-w{margin:0 auto;box-sizing:border-box}' + '@media(max-width:1199px){' + N + '.mspu-w{padding:0 16px}}' +
    N + '.mspu-cf{display:grid;grid-template-columns:1fr 1fr;margin:40px 0 0;border-top:1px solid rgba(19,41,75,.09);border-bottom:1px solid rgba(19,41,75,.09);color:#13294b;text-align:center}' +
    N + '.mspu-cf div{display:flex;flex-direction:column;align-items:center;gap:2px;padding:16px 8px}' + N + '.mspu-cf svg{margin-bottom:4px}' +
    N + '.mspu-cf b{font:600 13.5px/1.3 Inter,sans-serif}' + N + '.mspu-cf span{font:400 12.5px/1.3 Inter,sans-serif;color:#5a6880}' +
    '@media(min-width:768px){' + N + '.mspu-cf{grid-template-columns:repeat(4,1fr);margin-top:56px}' + N + '.mspu-cf div{padding:22px 8px}' + N + '.mspu-cf div+div{border-left:1px solid rgba(19,41,75,.09)}}' +
    N + '.mspu-fq{padding:40px 0 48px;color:#13294b}' +
    N + '.mspu-fq h2{margin:0 0 4px;font:700 22px/1.2 ' + JK + ';letter-spacing:-.02em;color:#13294b}' + N + '.mspu-fq .sb{margin:0 0 16px;font:400 14px/1.45 Inter,sans-serif;color:#5a6880}' +
    N + '.mspu-fq details{border-top:1px solid rgba(19,41,75,.09)}' + N + '.mspu-fq details:last-of-type{border-bottom:1px solid rgba(19,41,75,.09)}' +
    N + '.mspu-fq summary{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px;padding:16px 0;box-sizing:border-box;cursor:pointer;list-style:none;font:600 15.5px/1.3 ' + JK + '}' + N + '.mspu-fq summary::-webkit-details-marker{display:none}' +
    N + '.mspu-fq summary:after{content:"";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s}' + N + '.mspu-fq details[open] summary:after{transform:rotate(45deg)}' +
    N + '.mspu-fq summary:focus-visible{outline:2px solid #13294b;outline-offset:2px}' +
    N + '.mspu-fq details p{max-width:680px;margin:0;padding:0 32px 18px 0;font:400 15px/1.6 Inter,sans-serif;color:#5a6880}' +
    N + '.mspu-wa{display:inline-flex;align-items:center;gap:8px;height:44px;margin-top:20px;padding:0 16px;border:1.5px solid rgba(19,41,75,.16);border-radius:10px;background:#fff;font:700 14.5px/1 ' + JK + ';color:#13294b!important;text-decoration:none!important}' +
    '@media(min-width:768px){' + N + '.mspu-fq{padding:64px 0 72px}' + N + '.mspu-fq h2{font-size:26px}' + N + '.mspu-fq .sb{font-size:16px}' + N + '.mspu-fq summary{font-size:16.5px}}' +
    '@media(min-width:1024px){' + N + '.mspu-fq{display:grid;grid-template-columns:300px minmax(0,1fr);column-gap:64px}}' +

    /* ---- ficha ---- */
    '@media(min-width:768px){' + N + '#msv.msv .msv-tr:not(:has(>:nth-child(7))){gap:16px;overflow:visible}' + N + '#msv.msv .msv-tr:not(:has(>:nth-child(7)))>.msv-c{flex:1 1 0;min-width:0}}' +
    N + 'body:has(#msb-a) footer.js-footer{margin-top:48px}@media(min-width:768px){' + N + 'body:has(#msb-a,#msb-w) footer.js-footer{margin-top:80px}}' +
    N + '#msp .p-tt,' + N + '#msp>h3{margin-top:16px}' +
    '@media(min-width:768px){html.msnuevo.msac-on #mspx{max-width:none;box-sizing:border-box}}' +

    /* ---- carrito vacío, ingreso, contacto, Quiénes somos ---- */
    N + '.msn-vacio{display:block!important;max-width:420px;margin:24px auto 64px!important;text-align:center}' +
    N + '.msn-vacio a{display:flex!important;align-items:center;justify-content:center;width:100%;box-sizing:border-box;height:52px;margin:12px 0 0!important;border-radius:10px;font:700 15.5px/1 ' + JK + '!important;text-decoration:none!important;background:#fff;border:1.5px solid rgba(19,41,75,.16);color:#13294b!important}' +
    N + '.msn-vacio p+a{background:#13294b;border-color:#13294b;color:#fff!important}' +
    N + 'body:is(.template-account-login,.template-account-register,.template-account-reset) form .btn-primary{border-radius:10px;height:52px}' +
    N + '.mspu-auth{max-width:480px;margin:32px auto 72px;padding:28px 24px;background:#fff;border:1px solid rgba(19,41,75,.09);border-radius:14px;box-shadow:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10)}' +
    N + '#mscontacto h2.mscl-h{margin-top:32px!important;margin-bottom:8px!important}' + N + '#mscontacto .mscl{max-width:none;min-height:52px;font-size:15px}' + N + '.contact-page ul.contact-info li:has(a[href^="mailto"]){display:none}' +
    N + '.mspu-msj h2{margin:0 0 4px;font:700 22px/1.2 ' + JK + ';letter-spacing:-.02em;color:#13294b}' + N + '.mspu-msj p{margin:0 0 20px!important}' +
    N + 'body.template-contact #contact-form{max-width:none;margin:0!important}' +
    N + 'body.template-contact .mspu-form{margin-bottom:40px;padding:24px 20px;background:#fff;border:1px solid rgba(19,41,75,.09);border-radius:14px;box-shadow:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10)}' +
    '@media(max-width:767px){' + N + 'body.template-contact .mspu-form{flex:0 0 calc(100% - 32px);width:calc(100% - 32px);max-width:none;margin:24px 16px 40px}' +
      /* carruseles de borde a borde, sin corte antes del canto */
      N + '.rv,' + N + '.mstr-g{margin:0 -16px!important;padding-left:16px!important;padding-right:16px!important;scroll-padding-left:16px!important}' +
      N + '.mspu-ch{margin-left:-15px!important;margin-right:-15px!important;padding-left:15px!important;padding-right:15px!important;scroll-padding-left:15px}' +
      N + '.msb-st-carousel{margin-left:-15px!important;margin-right:-15px!important;padding-left:15px!important;padding-right:15px!important}' +
      N + '#msb-w .rv,' + N + '#msb-w .mstr-g,' + N + '#msb-a .rv,' + N + '#msb-a .mstr-g{margin:0 -15px!important;padding-left:15px!important;padding-right:15px!important;scroll-padding-left:15px!important}' +
      'html.msnuevo.msac body.template-product{padding-bottom:0!important}html.msnuevo.msb-acc{margin:0!important}' +
      N + '.mspu-auth{width:calc(100% - 30px)!important;margin:16px auto 48px}' +
      N + '.mshn-c .mshn-btn{white-space:nowrap;padding-left:8px;padding-right:8px;font-size:15px}' + N + '.mshn-c .msnv-s{padding:0 7px 0 6px;font-size:11.5px;gap:5px}' +
      N + '.js-btn-fixed-bottom{transition:opacity .2s,bottom .2s cubic-bezier(.2,.7,.2,1)!important}html.msnuevo.mspu-tapa .js-btn-fixed-bottom{opacity:0;pointer-events:none}' +
      N + '#msv.msv{margin-top:40px}' +
      '@media(max-width:420px){' + N + '.mshn-c .mshn-btn:after{display:none}}' +
    '}' +
    '@media(min-width:768px){' + N + 'body.template-contact .contact-page>.container>.row{gap:64px!important;padding-bottom:72px}' + N + 'body.template-contact .contact-page>.container>.row>.mspu-form{padding:36px!important;margin:0}}' +
    /* Quiénes somos en PC: la foto a un lado y la historia al otro */
    '@media(min-width:1024px){html.msnuevo.mspu-quien .user-content .col-md-8>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:64px;align-content:start}' +
      'html.msnuevo.mspu-quien .user-content .col-md-8>div>*{grid-column:2}' +
      'html.msnuevo.mspu-quien .user-content .col-md-8>div>img{grid-column:1;grid-row:1/12;width:100%;max-width:none;height:100%!important;min-height:480px;aspect-ratio:auto!important;object-position:50% 40%}}' +
    'html.msnuevo.mspu-quien .user-content img{width:100%;border-radius:14px}' +
    'html.msnuevo.mspu-quien .user-content ul[style*="background"]{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:0!important;background:none!important}' +
    'html.msnuevo.mspu-quien .user-content ul[style*="background"] li{display:flex;align-items:center;justify-content:center;margin:0!important;padding:16px 10px;text-align:center;background:#fff;border:1px solid rgba(19,41,75,.09);border-radius:14px;font:600 13.5px/1.35 Inter,sans-serif}' +
    '@media(max-width:374px){' + N + 'footer .contact-info,' + N + 'footer .contact-info a{font-size:13px;letter-spacing:-.02em}}' +
    /* tablet: aire a los costados, galería a todo el ancho y textos que no se aplastan */
    '@media(min-width:768px) and (max-width:1199px){' + T + '.category-banner .category-banner-info .container{padding-left:16px!important;padding-right:16px!important}' + T + '.category-banner p.row{margin-left:0;max-width:44%}}' +
    '@media(min-width:768px) and (max-width:1023px){' + N + '.section-single-product>.col-md-8{flex:0 0 100%;max-width:100%;padding-right:15px!important}' +
      N + 'body.template-home .textbanner-text{display:block!important;text-align:left;padding:8px 24px!important}' + N + 'body.template-home .textbanner-text .btn{margin:16px 0 0!important}' +
      'html.msnuevo.msc-pocos .mspu-kit .im{background-size:88% auto}html.msnuevo.msc-pocos .mspu-kit .tx{padding:20px 16px}html.msnuevo.msc-pocos .mspu-kit .t{font-size:16px}html.msnuevo.msc-pocos .mspu-kit .p{font-size:22px}' +
      N + '.msb-rvc .rv>figure:nth-of-type(n+7){display:none}' + N + '.mshn-c .im{background-size:94% auto}' + N + '.mshn-c .mshn-btn{white-space:nowrap;padding:0 8px;font-size:15px}}' +
    /* página del carrito: el resumen como tarjeta del sistema y sin los títulos de la tabla del tema, que nuestra lista no usa */
    N + '.msn-l .col-8.d-none.d-md-block,' + N + '.msn-l>.row>.col-8.d-none{display:none!important}' +
    N + '#go-to-checkout{height:56px;border:0;border-radius:10px;background:#13294b;color:#fff;font:700 17px/1 ' + JK + ';letter-spacing:-.01em;box-shadow:inset 0 1px 0 rgba(255,255,255,.10),0 8px 20px -8px rgba(19,41,75,.55)}' +
    N + '#cart-sticky-summary{background:#fff;border:1px solid rgba(19,41,75,.09);border-radius:14px;box-shadow:0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10)}' +
    '@media(min-width:768px){' + N + '.msn-l #cart-sticky-summary .cart-totals-container.my-4{margin-top:0!important}' + N + '#shoppingCartPage .row>.col-md-5:has(#cart-shipping-container){flex:0 0 100%;max-width:100%}' + N + 'body.template-cart #shoppingCartPage{padding-bottom:56px}}' +
    /* home: el producto más grande en "Elegí el tuyo" */
    '@media(min-width:1024px){' + N + '.mshn-c .im{flex-basis:48%;background-size:auto 82%}}';
  var st = d.createElement('style'); st.id = 'mspu-css'; st.textContent = css; d.head.appendChild(st);

  if (location.pathname === '/quienes-somos/') H.classList.add('mspu-quien');

  /* ---- categorías ---- */
  var PREG = [
    ['¿Tengo que pagar un abono?', 'No. Pagás una vez y listo: funciona con la red de Encontrar (iPhone) o de Localizador (Android), sin suscripción.'],
    ['¿Funciona con Android?', 'Sí. Elegís la versión para tu celular: iPhone o Android. Se vincula con la app que ya tenés.'],
    ['¿Cuánto dura la batería?', 'Localizador: 10 a 12 meses, con pila reemplazable. Tarjeta: 3 a 6 meses por carga, recargable sin pilas.'],
    ['¿Cuándo me llega?', 'Despachamos de lunes a viernes. Si comprás antes de las 13 h, sale ese mismo día; si no, el día hábil siguiente. Enviamos por Andreani. CABA y GBA: 2 días hábiles; resto del país: 2 a 3; Patagonia: 3 a 5. Envío gratis desde $95.000.'],
    ['¿Lo puedo compartir con mi familia?', 'Sí, lo podés compartir con hasta 5 personas desde la app.'],
    ['¿Y si no me sirve?', 'Tenés 30 días de garantía en toda la tienda. Y si te trabás al vincularlo, escribinos y lo hacemos juntos.']
  ];
  function kitVivo() { return !(window.msBF === 0 || window.msBF === false) && (+window.msAhora || Date.now()) <= Date.parse(KIT.hasta); }
  function categoria() {
    var g = d.querySelector('.js-product-table'), sec = d.querySelector('.category-body');
    if (!g || !sec || d.querySelector('.mspu-fq')) return;
    if (location.pathname === '/localizadores/') H.classList.add('mspu-locs');
    var n = g.querySelectorAll('.js-item-product').length;
    if (!n) return;
    if (n > 6 && n < 12) H.classList.add('msc-todo');
    if (n < 12 && n % 2) {
      var a = d.createElement('a');
      if (kitVivo()) {
        a.className = 'mspu-kit'; a.href = KIT.url;
        a.innerHTML = '<span class="im" style="background-image:url(' + KIT.img + ')"></span><span class="tx"><span class="et">Pack Navidad · 36% menos</span><span class="t">2 localizadores, 2 tarjetas y 2 Key Tag</span><span class="p">' + plata(KIT.precio * KIT.transf) + '</span><span class="s">por transferencia<br>' + plata(KIT.precio) + ' con tarjeta</span><span class="b">Ver el pack</span></span>';
      } else {
        a.className = 'mspu-kit ay'; a.href = WA + encodeURIComponent('Hola Matías y Franco! No sé cuál elegir'); a.target = '_blank'; a.rel = 'noopener';
        a.innerHTML = '<span class="tx"><span class="t">¿No sabés cuál te conviene?</span><span class="s">Contanos qué querés cuidar y te decimos.</span><span class="b">Escribinos por WhatsApp</span></span>';
      }
      g.appendChild(a);
    }
    var ls = [].slice.call(sec.querySelectorAll('.col-md-2 ul.list-unstyled a'));
    if (n > 6 && ls.length > 1) {
      var ch = d.createElement('nav'); ch.className = 'mspu-ch'; ch.setAttribute('aria-label', 'Categorías');
      ls.forEach(function (l) {
        var x = d.createElement('a'); x.href = l.getAttribute('href'); x.textContent = /localizar mi/i.test(l.textContent) ? '¿Qué querés cuidar?' : l.textContent.trim(); ch.appendChild(x);
      });
      g.parentNode.insertBefore(ch, g);
    }
    var w = d.createElement('div'); w.className = 'mspu-w';
    w.innerHTML = '<div class="mspu-cf">' +
      '<div>' + svg('<path d="m12 3 2.700 5.600 6.100.8-4.500 4.200 1.100 6.100L12 16.800l-5.400 2.900 1.100-6.100L3.200 9.400l6.100-.8z"/>', 20) + '<b>4,8 · 467 reseñas</b><span>de clientes</span></div>' +
      '<div>' + svg('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>', 20) + '<b>Sin abono</b><span>Pagás una vez</span></div>' +
      '<div>' + svg('<rect x="7" y="2.500" width="10" height="19" rx="2.500"/><path d="M11 18.500h2"/>', 20) + '<b>iPhone y Android</b><span>Con tu app de siempre</span></div>' +
      '<div>' + svg('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7.500" cy="18" r="1.800"/><circle cx="17.500" cy="18" r="1.800"/>', 20) + '<b>Envío gratis</b><span>Desde $95.000</span></div></div>' +
      '<section class="mspu-fq"><div><h2>Preguntas frecuentes</h2><p class="sb">Lo que más nos preguntan antes de comprar.</p></div><div>' +
      PREG.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
      '<a class="mspu-wa" href="' + WA + encodeURIComponent('Hola Matías y Franco! Tengo una consulta') + '" target="_blank" rel="noopener">' + WAI + 'Escribinos por WhatsApp</a></div></section>';
    sec.parentNode.insertBefore(w, sec.nextSibling);
  }

  /* ---- ficha en PC: reseñas hasta completar la columna de las fotos ---- */
  function resenas() {
    var iz = d.getElementById('msb-iz'), sec = iz && iz.closest('.section-single-product');
    if (!iz || iz.classList.contains('msb-izh') || innerWidth < 1024) return;
    var der = [].slice.call(sec.children).filter(function (e) { return !e.contains(iz) && e.id !== 'msb-w' && e.offsetHeight > 200; })[0];
    var fs = [].slice.call(iz.querySelectorAll('figure'));
    if (!der || fs.length < 4) return;
    function medir() {
      var fin = 0; [].forEach.call(der.children, function (c) { if (c.offsetHeight) fin = Math.max(fin, c.getBoundingClientRect().bottom); });
      fs.forEach(function (f, i) { f.style.display = i < 3 ? '' : 'none'; });
      for (var i = 3; i < fs.length; i++) {
        fs[i].style.display = '';
        if (iz.getBoundingClientRect().bottom > fin + 24) { fs[i].style.display = 'none'; break; }
      }
    }
    medir();
    var t; if (window.ResizeObserver) new ResizeObserver(function () { clearTimeout(t); t = setTimeout(medir, 120); }).observe(d.getElementById('msp') || der);
  }

  // Falla abierta: si a un producto le falta el precio por transferencia, su tarjeta queda como la arma el tema.
  function precios() {
    [].forEach.call(d.querySelectorAll('.js-item-product .item-link'), function (a) {
      var t = a.querySelector('.js-payment-discount-price-product'), p = a.querySelector('.js-price-display'), k = a.querySelector('.msx-pack');
      if (!t || !p || !/\d/.test(t.textContent) || !/\d/.test(p.textContent)) return;
      var m = k && k.textContent.match(/^\s*3 por \$\s*([\d.]+)/);
      // la etiqueta del 3x2 puede llegar después: se convierte una sola vez
      if (m && !k.hasAttribute('data-tr')) { k.setAttribute('data-tr', ''); k.textContent = '3 por ' + plata(+m[1].replace(/\./g, '') * KIT.transf); }
      a.classList.add('mspu-tr');
    });
  }

  function ingreso() {
    var f = d.querySelector('#login-form,#register-form,form[action*="/account/"]');
    if (!f || !/^\/account\/(login|register|reset)/.test(location.pathname)) return;
    var c = f.closest('[class*="col-"]') || f;
    c.classList.add('mspu-auth'); c.style.flex = '0 0 auto'; c.style.width = '100%';
  }

  function contacto() {
    if (!/template-contact/.test(B.className) || d.querySelector('.mspu-msj')) return;
    var f = d.getElementById('contact-form'), hs = d.querySelectorAll('#mscontacto h2.mscl-h'), h = hs[hs.length - 1], p = h && h.nextElementSibling;
    if (!f || hs.length < 2 || !p) return;
    var c = d.createElement('div'); c.className = 'mspu-msj'; h.removeAttribute('style'); h.className = '';
    c.appendChild(h); c.appendChild(p); f.parentNode.insertBefore(c, f); f.parentNode.classList.add('mspu-form');
  }

  // Celular: el WhatsApp flotante se corre mientras está encima de los precios o del botón de compra.
  function tapa() {
    var z = d.querySelector('#msp,#msac-z,#cart-sticky-summary'), raf = 0;
    if (!z || H.mspuTapa) return;
    H.mspuTapa = 1;
    function ver() {
      raf = 0;
      var w = d.querySelector('.js-btn-fixed-bottom'), b = z.querySelector('.p-add,.a-add,#go-to-checkout') || z;
      if (!w) return;
      var r = w.getBoundingClientRect();
      H.classList.toggle('mspu-tapa', innerWidth < 768 && z.getBoundingClientRect().top < r.bottom && b.getBoundingClientRect().bottom > r.top);
    }
    function pide() { if (!raf) raf = requestAnimationFrame(ver); }
    addEventListener('scroll', pide, { passive: true }); addEventListener('resize', pide); pide();
  }

  function listo() {
    [/template-category|template-search/.test(B.className) && categoria, precios, resenas, ingreso, contacto, tapa].forEach(function (f) { try { f && f(); } catch (e) { if (window.console) console.error('pulido.js', e); } });
  }
  listo();
  if (d.readyState !== 'complete') addEventListener('load', listo);
  setTimeout(resenas, 1500); setTimeout(tapa, 1500); setTimeout(precios, 1500); setTimeout(precios, 4000);
}();

} catch (e) { if (window.console) console.error('ms-resto.js: pulido.js', e); }

/* ---- navidad.js ---- */
try {
/* My Search · Navidad: sello "Ideal para regalar" y aviso de fecha límite (version nueva).
   Corre solo con window.msNuevo (html.msnuevo). Se apaga solo desde el 01/01/2027 00:00 (hora argentina).
   - Sello: en las 7 fichas (debajo del titulo) y en las tarjetas "Elegí el tuyo" de la portada. En los accesorios de la portada no va.
   - Aviso: debajo del boton de compra y en el carrito (lateral y /comprar/), hasta las 23:59 del dia "antes".
     Sin fecha que se pueda asegurar, va el texto fijo de AVISO. Con window.msNavidad = { antes: 'AAAA-MM-DD' } en el sello
     y sin "texto", dice "Pedí antes del jueves 18/12 y llega antes de Navidad".
   - Falla abierta: el CSS solo aplica con html.msnv-on, que se pone cuando ya se inserto algo. Si algo falla, se saca lo insertado.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msnv-css')) return;
  var AZ = '#13294b', R = '#E3262F', HUESO = '#efece3';
  var DESDE = Date.parse('2027-01-01T00:00:00-03:00');
  function ahora() { return +window.msAhora || Date.now(); }
  if (ahora() >= DESDE) return;

  var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var REGALO = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/>' +
    '<path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8"/><path d="M16.5 8a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8"/></svg>';
  function sello(t) { return '<span class="msnv-s">' + REGALO + '<span>' + t + '</span></span>'; }
  var SELLO = sello('Ideal para regalar');

  var css =
    'html.msnv-on .msnv-s{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px 0 8px;box-sizing:border-box;border-radius:6px;background:' + HUESO + ';color:' + AZ + ';font:600 12.5px/1 Inter,sans-serif;white-space:nowrap}' +
    'html.msnv-on .msnv-s svg{flex:none;width:16px;height:16px;color:' + R + '}' +
    'html.msnv-on .msnv-sw{display:block;margin:8px 0 0}' +
    'html.msnv-on .mshn-c .msnv-sw{margin:10px 0 0}' +
    'html.msnv-on .msnv-av{display:block;margin:10px 0 0;text-align:center;color:' + AZ + ';font:600 13px/1.35 Inter,sans-serif}' +
    'html.msnv-on .msnv-av.c{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:' + HUESO + ';text-align:left}' +
    'html.msnv-on #modal-cart .msnv-av.c{margin:10px 17px 0}';
  var st = d.createElement('style');
  st.id = 'msnv-css';
  st.textContent = css;

  // Texto del aviso, o '' si esta apagado, mal escrito o la fecha ya paso (en hora argentina)
  var AVISO = { antes: '2026-12-20', texto: 'Comprá hoy para que llegue antes de Navidad' };
  function aviso() {
    var c = window.msNavidad || AVISO;
    if (!c || typeof c.antes !== 'string') return '';
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(c.antes);
    if (!m) return '';
    var y = +m[1], mes = +m[2], dia = +m[3];
    var f = new Date(Date.UTC(y, mes - 1, dia));
    if (f.getUTCFullYear() !== y || f.getUTCMonth() !== mes - 1 || f.getUTCDate() !== dia) return '';
    var hoy = new Date(ahora() - 3 * 3600000).toISOString().slice(0, 10);
    if (hoy > c.antes) return '';
    if (typeof c.texto === 'string') return c.texto;
    return 'Pedí antes del ' + DIAS[f.getUTCDay()] + ' ' + (dia < 10 ? '0' + dia : dia) + '/' + (mes < 10 ? '0' + mes : mes) + ' y llega antes de Navidad';
  }

  var puestos = [];
  function poner(ref, donde, html, cls) {
    var e = d.createElement(cls === 'sw' ? 'div' : 'p');
    e.className = cls === 'sw' ? 'msnv-sw' : 'msnv-av' + (cls === 'c' ? ' c' : '');
    e.innerHTML = html;
    ref.insertAdjacentElement(donde, e);
    puestos.push(e);
    H.classList.add('msnv-on');
    return e;
  }
  function quitar() {
    puestos.forEach(function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
    puestos = [];
    H.classList.remove('msnv-on');
    if (st.parentNode) st.parentNode.removeChild(st);
  }

  // Aviso de fecha: pone, actualiza o saca segun el texto de hoy
  function linea(ref, donde, cls, marca) {
    var t = aviso();
    var ya = ref.parentNode && ref.parentNode.querySelector('.msnv-av[data-nv="' + marca + '"]');
    if (!t) { if (ya && ya.parentNode) ya.parentNode.removeChild(ya); return; }
    if (ya) { if (ya.textContent !== t) ya.textContent = t; return; }
    poner(ref, donde, t, cls).setAttribute('data-nv', marca);
  }

  function ficha() {
    var h1 = d.querySelector('h1.js-product-name');
    if (!h1) return;
    var btn = null;
    if (H.classList.contains('msp-on')) btn = d.getElementById('msp-add');
    else if (H.classList.contains('msac-on')) btn = d.querySelector('button.a-add.msac-btn');
    if (!btn) return;
    var sig = h1.nextElementSibling;
    if (!sig || !sig.classList.contains('msnv-sw')) poner(h1, 'afterend', SELLO, 'sw');
    var ref = d.getElementById('msp-err') || btn;
    linea(ref, 'afterend', 'f', 'ficha');
  }

  function portada() {
    [].slice.call(d.querySelectorAll('#mshn-elegi .mshn-c .bd')).forEach(function (bd) {
      if (bd.querySelector('.msnv-sw')) return;
      var ref = bd.querySelector('dl');
      if (ref) poner(ref, 'beforebegin', SELLO, 'sw');
    });
  }

  function carrito() {
    var vistos = [];
    [['#modal-cart', 'lateral'], ['form[data-store="cart-form"]', 'comprar']].forEach(function (p) {
      var z = d.querySelector(p[0]);
      if (!z || vistos.some(function (v) { return v.contains(z) || z.contains(v); })) return;
      vistos.push(z);
      var meta = z.querySelector('.msn-meta'), lleno = z.querySelector('.msn-lista .msn-r');
      var ya = z.querySelector('.msnv-av[data-nv="' + p[1] + '"]');
      if (!meta || !lleno) { if (ya && ya.parentNode) ya.parentNode.removeChild(ya); return; }
      linea(meta, 'afterend', 'c', p[1]);
    });
  }

  function tick() {
    if (ahora() >= DESDE) { quitar(); clearInterval(iv); return; }
    try {
      if (!st.parentNode) d.head.appendChild(st);
      ficha(); portada(); carrito();
    } catch (e) { quitar(); clearInterval(iv); }
  }
  var iv = setInterval(tick, 700);
  tick();
}();

} catch (e) { if (window.console) console.error('ms-resto.js: navidad.js', e); }

/* ---- navidad-deco.js ---- */
try {
/* My Search · Navidad: la tienda con su propio papel de regalo.
   Corre solo con window.msNuevo, del 01/12 al 31/12/2026 (hora argentina); el 01/01 se apaga solo.
   - Regla: lo que es el kit va envuelto (papel rojo con el pin de la marca, cinta crema y moño); lo que no, queda limpio.
   - Gorrito en el logo, moño en la barra de aviso y guirnalda que cuelga del encabezado (home y fichas) y se guarda al bajar.
   - Kit en la home y en la ficha: muestra las 6 piezas que trae. En la ficha se asoma el reno, que saluda al elegir el kit.
   - Al tocar un botón de compra se ata un moño; si no se pudo agregar, se cae.
   - Falla abierta: el CSS vive bajo html.msn3; si algo falla se saca lo insertado y la página queda como sin este archivo.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msn3-css')) return;
  var HASTA = Date.parse('2027-01-01T00:00:00-03:00');
  function ahora() { return +window.msAhora || Date.now(); }
  if (ahora() < Date.parse('2026-12-01T00:00:00-03:00') || ahora() >= HASTA) return;
  var IMG = 'https://media.mysearchoficial.com/explica/navidad-v3-', D = IMG + 'disco.webp';
  var home = location.pathname === '/' || location.pathname === '', ficha = location.pathname.indexOf('/productos/') === 0 && location.pathname.length > 12;
  var quieto = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var puestos = [], deshacer = [], fin = 0;

  /* ---------- dibujos ---------- */
  function rad(id, cx, cy, r, st) { return '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '">' + st.map(function (x) { return '<stop offset="' + x[0] + '" stop-color="' + x[1] + '"/>'; }).join('') + '</radialGradient>'; }
  var GR = '<defs>' + rad('gPiel', '.36', '.26', '.85', [[0, '#D9A672'], [.45, '#BB8452'], [1, '#85532F']]) + rad('gHoc', '.4', '.3', '.8', [[0, '#FBE6CB'], [.6, '#E9C59D'], [1, '#C4946A']]) +
    rad('gOre', '.4', '.3', '.9', [[0, '#C08A58'], [1, '#85532F']]) + rad('gAst', '.3', '.2', '1', [[0, '#A0714A'], [1, '#5F3D26']]) + rad('gRojo', '.34', '.2', '.95', [[0, '#EE4455'], [.5, '#CB1F31'], [1, '#86101F']]) +
    rad('gBla', '.38', '.25', '.9', [[0, '#FFFFFF'], [.6, '#F7F1E8'], [1, '#D3C6B3']]) + rad('gCara', '.4', '.3', '.85', [[0, '#FCDCC2'], [.6, '#F0BE9C'], [1, '#CF8C6A']]) + rad('gAzul', '.35', '.25', '.9', [[0, '#3A5C93'], [.55, '#1F3D6C'], [1, '#0E1F3A']]) +
    rad('gNar', '.36', '.28', '.85', [[0, '#FFC9AE'], [.6, '#E99A7B'], [1, '#C06C50']]) + '</defs>';
  function svg(h) { return '<svg viewBox="0 0 160 140" aria-hidden="true">' + GR + h + '</svg>'; }
  var AS = '#7C5436', C1 = '#B98555', C2 = '#A06F44', HO = '#EBCBA6', OJ = '#1B1A1E';
  function ojo(x, y, r) { return '<g class="oj"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + OJ + '"/><circle cx="' + (x + r * .34) + '" cy="' + (y - r * .36) + '" r="' + r * .3 + '" fill="#fff"/></g>'; }

  var asta = '<path d="M60 44C52 36 46 26 47 8M50.500 28C42 27 35 21 33 12M47 17C51 14 54 10 55 5" fill="none" stroke="url(#gAst)" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/>';
  var oreja = '<path d="M52 60C42 46 26 43 14 49 20 63 36 72 52 68Z" fill="url(#gOre)"/><path d="M47 61C39 52 29 50 21 52 27 61 37 66 47 65Z" fill="#E7B9A0"/>';
  var CARA = 'M80 34C107 34 119 50 118 73 117 102 106 132 80 132 54 132 43 102 42 73 41 50 53 34 80 34Z';
  var reno = [svg('<defs><clipPath id="pjr"><path d="' + CARA + '"/></clipPath></defs><g class="cu"><g class="cab">' +
    asta + '<g transform="matrix(-1 0 0 1 160 0)">' + asta + oreja + '</g>' + oreja +
    '<path d="M33 13V19" stroke="#A8162A" stroke-width="1.600"/><circle cx="33" cy="24" r="5.500" fill="#E3262F"/><circle cx="31.300" cy="22.200" r="1.500" fill="#fff" opacity=".8"/>' +
    '<path d="' + CARA + '" fill="url(#gPiel)"/><g clip-path="url(#pjr)"><path d="M66 30C70 46 75 54 80 58 85 54 90 46 94 30Z" fill="#7C4E2C" opacity=".42"/>' +
    '<ellipse cx="80" cy="104" rx="31" ry="27" fill="url(#gHoc)"/></g>' +
    '<ellipse cx="54" cy="84" rx="7" ry="4.500" fill="#E08A6C" opacity=".45"/><ellipse cx="106" cy="84" rx="7" ry="4.500" fill="#E08A6C" opacity=".5"/>' +
    '<path d="M55 60Q60 56 66 58M94 58Q100 56 105 60" fill="none" stroke="' + AS + '" stroke-width="2.600" stroke-linecap="round"/>' +
    ojo(62, 71, 5.4) + ojo(98, 71, 5.4) +
    '<g class="senal" fill="none" stroke="#E3262F" stroke-width="2"><circle cx="80" cy="87" r="16"/><circle cx="80" cy="87" r="16"/></g>' +
    '<ellipse cx="81.500" cy="94" rx="15" ry="11" fill="#7A4A2A" opacity=".3"/><image href="' + D + '" x="65" y="72" width="30" height="30"/><path d="M71 106Q80 112.500 89 106" fill="none" stroke="' + AS + '" stroke-width="2.600" stroke-linecap="round"/>' +
    '</g></g>'),
  svg('<g class="pat">' + [[30, 0], [108, 2]].map(function (p) { return '<g transform="translate(' + p + ')"><path d="M0 110C0 102 5 98 11 98 17 98 22 102 22 110V117H0Z" fill="url(#gPiel)"/><path d="M0 115H22V118C22 124 17 127 11 127 5 127 0 124 0 118Z" fill="#4A3122"/><path d="M11 117V127" stroke="#2F1E14" stroke-width="1.600"/></g>'; }).join('') + '</g>')];

  function guirnaldaSvg (W, pc) {
    var ow0 = pc ? 168 : 98, n = Math.max(3, Math.round(W / ow0)), ow = W / n, c = pc ? 21 : 14, y0 = pc ? 3 : 2, lar = pc ? 9.5 : 7, v = 11, P = ['', '', ''], i, k, h = '';
    function az() { v = (v * 16807) % 2147483647; return v / 2147483647; }
    function y(u) { return y0 + 4 * c * u * (1 - u); }
    for (var x = 0; x <= ow; x += pc ? 1.9 : 1.7) {
      var u = x / ow, tg = Math.atan2(4 * c * (1 - 2 * u), ow);
      for (k = 0; k < 6; k++) { var lado = k % 2 ? 1 : -1, an = tg + lado * (.5 + az() * .75), l = lar * (.6 + az() * .6); P[k % 3] += 'M' + x.toFixed(1) + ' ' + y(u).toFixed(1) + 'l' + (Math.cos(an) * l).toFixed(1) + ' ' + (Math.sin(an) * l).toFixed(1); }
    }
    var onda = '<g id="gx-onda" fill="none" stroke-linecap="round" stroke-width="' + (pc ? 1.5 : 1.25) + '"><path d="' + P[0] + '" stroke="#12352A"/><path d="' + P[1] + '" stroke="#23523F"/><path d="' + P[2] + '" stroke="#477A5F"/></g>';
    for (i = 0; i < n; i++) h += '<use href="#gx-onda" x="' + (i * ow).toFixed(1) + '"/>';
    function bola(x, yy, r) { return '<circle cx="' + x + '" cy="' + yy + '" r="' + r + '" fill="url(#gx-b)"/><circle cx="' + (x - r * .35) + '" cy="' + (yy - r * .4) + '" r="' + r * .2 + '" fill="#fff" opacity=".9"/>'; }
    var r = pc ? 7.5 : 5.6, L = 0;
    for (i = 0; i < n; i++) {
      [.2, .8].forEach(function (u) {
        var x = +(i * ow + u * ow).toFixed(1), yy = +(y(u) + (pc ? 5 : 3.6)).toFixed(1), q = pc ? 3.6 : 2.8;
        h += '<circle cx="' + x + '" cy="' + yy + '" r="' + q + '" fill="#C9A75E"/><g class="lit" style="--i:' + (L++) + '"><circle cx="' + x + '" cy="' + yy + '" r="' + q * 3 + '" fill="#FFD98A" opacity=".26"/><circle cx="' + x + '" cy="' + yy + '" r="' + q * 1.8 + '" fill="#FFD98A" opacity=".4"/><circle cx="' + x + '" cy="' + yy + '" r="' + q + '" fill="#FFE9B8"/><circle cx="' + x + '" cy="' + yy + '" r="' + q * .45 + '" fill="#fff"/></g>';
      });
      var mx = +((i + .5) * ow).toFixed(1), my = +(y(.5) + r + (pc ? 5 : 3)).toFixed(1);
      h += '<path d="M' + mx + ' ' + (y(.5)) + 'V' + (my - r) + '" stroke="#C9A75E" stroke-width="1.4"/>';
      if (i % 2) { var t = r * 2.3; h += '<image href="' + D + '" x="' + (mx - t / 2) + '" y="' + (my - t / 2) + '" width="' + t + '" height="' + t + '"/>'; } else h += bola(mx, my, r);
      if (i) h += bola(+(i * ow - 4).toFixed(1), y0 + 5, r * .5) + bola(+(i * ow + 3.5).toFixed(1), y0 + 6.5, r * .5);
    }
    var Hh = pc ? 50 : 36, mh = pc ? 34 : 26, mw = mh * 120 / 92;
    return '<svg class="nueva" viewBox="0 0 ' + W + ' ' + Hh + '" style="--paso:' + Math.round(1100 / L) + 'ms"><defs>' + rad('gx-b', '.35', '.28', '.85', [[0, '#F4606E'], [.45, '#CF2032'], [1, '#6E0C19']]) + onda + '</defs>' + h + '</svg>';
  }
  var GORRO = '<svg viewBox="0 0 120 92" aria-hidden="true"><defs><linearGradient id="n3ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0444C"/><stop offset=".55" stop-color="#D71F2A"/><stop offset="1" stop-color="#9C1220"/></linearGradient><linearGradient id="n3gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCD2C0"/></linearGradient><radialGradient id="n3gc" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#D2C6B0"/></radialGradient></defs>' +
    '<path d="M17 68C18 38 36 11 66 9 88 8 104 26 108 52L100 56C95 45 90 40 84 38 90 48 94 58 95 68Z" fill="url(#n3ga)"/><path d="M84 38C78 34 72 32 64 32 74 38 82 50 84 68H95C94 58 90 48 84 38Z" fill="#8E1423" opacity=".55"/>' +
    '<path d="M16 62C40 55 72 55 97 62 104 64 105 82 97 84 72 90 40 90 15 84 7 82 8 64 16 62Z" fill="url(#n3gb)"/><circle cx="105" cy="58" r="11.500" fill="url(#n3gc)"/></svg>';
  var MONO = '<svg class="n3-mono" viewBox="-60 -46 120 92" aria-hidden="true">' +
    '<path d="M-5 4C-16 16-24 28-31 42l11-2 7 7C-8 32-2 18 3 6Z" fill="var(--k2)"/><path d="M5 4C14 14 24 24 35 36l-11 1-4 9C10 34 2 20-2 7Z" fill="var(--k)"/>' +
    '<path d="M-3-1C-18-30-44-40-54-29-63-18-48 6-4 5Z" fill="var(--k)"/><path d="M-6 0C-19-17-36-25-43-18-49-11-34 1-6 3Z" fill="var(--k2)"/><path d="M-4 1C-20-3-38-3-50-12-47 0-28 8-4 5Z" fill="var(--k)"/>' +
    '<path d="M3-1C15-31 39-42 49-32 58-22 46 4 4 5Z" fill="var(--k)"/><path d="M6 0C17-18 32-28 39-21 45-14 32 0 6 3Z" fill="var(--k2)"/><path d="M4 1C18-4 35-5 46-14 44-2 27 7 4 5Z" fill="var(--k)"/>' +
    '<path d="M-9-5C-5-9 6-9 9-5 11 0 10 6 8 9 3 12-5 12-9 9-11 5-11-1-9-5Z" fill="var(--k)"/><path d="M-4-6C-5 0-5 5-3 11M3-7C4-1 4 5 3 11" fill="none" stroke="var(--k2)" stroke-width="1.3"/></svg>';

  var css =
    'html.msn3{--papel:#B3182B;--papel-luz:#C8263A;--papel-som:#860F20;--cinta:#F4EEE2;--cinta-som:#D6CAB3;--crema:#F4EEE2;--crema-som:#E6DDCB;--papel-dib:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%3E%3Cg fill=\'none\' stroke=\'%23F4EEE2\' stroke-width=\'1\' opacity=\'.13\'%3E%3Cpath d=\'M8 4a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S12 11 12 8a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'8\' cy=\'8\' r=\'1.3\'/%3E%3Cpath d=\'M5.5 16.5h5\'/%3E%3Cpath d=\'M24 20a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S28 27 28 24a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'24\' cy=\'24\' r=\'1.3\'/%3E%3C/g%3E%3C/svg%3E");--sobre-cinta:#13294b;--btn-kit:#F4EEE2;--btn-kit-fg:#13294b;--sel:#13294b;--ahorro-fg:#B3182B;--rd:#F4EEE2;--mono-sombra:rgba(70,8,20,.38);}' +
    'html.msn3 .n3-mono{--k:var(--cinta);--k2:var(--cinta-som);overflow:visible}' +
    'html.msn3 .n3-gor{position:absolute;z-index:3;width:23px;height:18px;pointer-events:none;transform:rotate(-16deg) scaleX(-1);transform-origin:60% 90%}' +
    'html.msn3 .n3-gor svg{display:block;width:100%;height:100%}' +
    '@media(min-width:768px){html.msn3 .n3-gor{width:29px;height:22px}}' +
    'html.msn3 #msnb:before,html.msn3 #msnb:after{content:"";position:absolute;left:0;right:0;height:1px;background:rgba(255,255,255,.32)}' +
    'html.msn3 #msnb:before{top:3px}html.msn3 #msnb:after{bottom:3px}' +
    'html.msn3 #msnb .n3-mono{--k:#F4EEE2;--k2:#D6CAB3;flex:none;width:20px;height:15px;margin:0 8px 0 0;stroke:none}' +
    'html.msn3 #n3-gir{position:absolute;left:0;right:0;top:100%;height:60px;z-index:-1;overflow:hidden;pointer-events:none}' +
    'html.msn3 #n3-gir>div{height:36px;transition:transform .22s cubic-bezier(.4,0,.2,1);filter:drop-shadow(0 5px 5px rgba(5,14,30,.28))}' +
    'html.msn3 #n3-gir.sube>div{transform:translateY(-130%)}' +
    'html.msn3 #n3-gir svg{display:block;width:100%;height:100%;overflow:visible}' +
    'html.msn3 #n3-gir .lit{animation:n3-enc .26s linear both;animation-delay:calc(var(--i)*var(--paso,60ms) + .4s)}' +
    '@media(min-width:768px){html.msn3 #n3-gir{height:78px}html.msn3 #n3-gir>div{height:50px}}' +
    '@keyframes n3-enc{from{opacity:0}to{opacity:1}}' +
    'html.msn3 .n3-tr{display:grid;grid-template-columns:1.85fr auto 1.4fr auto 1.1fr;align-items:center;gap:0 7px;box-sizing:border-box;width:100%;height:84px;margin:0;padding:8px 12px;border-radius:8px;background:var(--crema);box-shadow:inset 0 2px 6px rgba(90,60,30,.16)}' +
    'html.msn3 .n3-tr i{display:block;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:transparent center/contain no-repeat}' +
    'html.msn3 .n3-tr b{font:700 15px/1 "Plus Jakarta Sans",Inter,sans-serif;color:rgba(19,41,75,.55)}' +
    'html.msn3 #msp .p-c.k{background-color:var(--papel);background-image:var(--papel-dib);background-size:32px;color:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);z-index:1}' +
    'html.msn3 #msp .p-c.k.on{border-color:#13294b;box-shadow:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22)}' +
    'html.msn3 #msp .p-c.k .p-rib{justify-content:flex-start;gap:16px;padding:9px 14px;color:#13294b;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 2px/100% 1px no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 calc(100% - 3px)/100% 1px no-repeat,var(--cinta)}' +
    'html.msn3 #msp .p-c.k .p-rib .p-env{color:#13294b}' +
    'html.msn3 #msp .p-c.k .p-rd{border-color:rgba(255,255,255,.75);background:transparent}' +
    'html.msn3 #msp .p-c.k.on .p-rd{border-color:#F4EEE2}html.msn3 #msp .p-c.k.on .p-rd:after{background:#F4EEE2}' +
    'html.msn3 #msp .p-c:not(.k):not(.on):not(.g) .p-rd{border-color:#8D98AB}' +
    'html.msn3 #msp .p-c.k .p-ah{background:#fff;color:#B3182B}' +
    'html.msn3 #msp .p-c.k .p-pie{background:transparent;border-top-color:rgba(255,255,255,.16)}' +
    'html.msn3 #msp .p-c.k .p-seg{background:rgba(0,0,0,.24)}' +
    'html.msn3 #msp .p-c.k .p-m small,html.msn3 #msp .p-c.k .p-pr small,html.msn3 #msp .p-c.k .p-pr s,html.msn3 #msp .p-c.k .p-ql,html.msn3 #msp .p-c.k .p-lk.l{color:rgba(255,255,255,.88)}' +
    'html.msn3 #msp .p-c.k .n3-tr{flex:0 0 100%}' +
    'html.msn3 .n3-pw{--pw:132px;position:relative;z-index:0;height:96px;margin:0;pointer-events:none}' +
    'html.msn3 .n3-pf{--pw:132px;position:relative;z-index:2;height:0;margin:0;pointer-events:none}' +
    'html.msn3 .n3-tx{position:absolute;left:2px;bottom:12px;margin:0;font:500 14px/1.35 Inter,sans-serif;color:#5a6880}' +
    'html.msn3 .n3-tx b{display:block;font:700 18px/1.25 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;color:#13294b}' +
    'html.msn3 .n3-pj{position:absolute;right:10px;width:var(--pw);height:calc(var(--pw)*.875);bottom:calc(var(--pw)*-.175)}' +
    'html.msn3 .n3-pw.no,html.msn3 .n3-pw.no+.n3-pf{display:none}' +
    'html.msn3 .n3-pj svg{display:block;width:100%;height:100%;overflow:visible}' +
    'html.msn3 .n3-pw .n3-pj svg{filter:drop-shadow(0 5px 7px rgba(60,30,15,.22))}html.msn3 .n3-pf .n3-pj svg{filter:drop-shadow(0 3px 3px rgba(50,20,12,.35))}' +
    '@media(min-width:768px){html.msn3 .n3-pw,html.msn3 .n3-pf{--pw:148px}html.msn3 .n3-pw{height:106px}html.msn3 .n3-pj{right:16px}html.msn3 .n3-tx b{font-size:20px}}' +
    'html.msn3 .n3-pj .oj{transform-box:fill-box;transform-origin:center}' +
    'html.msn3 .n3-pj .cab{transform-box:view-box;transform-origin:80px 125px}' +
    'html.msn3 .n3-pw.pre .cu{transform:translateY(130px)}html.msn3 .n3-pw.pre+.n3-pf .pat{opacity:0}' +
    'html.msn3 .n3-pw.entra .cu{animation:n3-sube .52s cubic-bezier(.2,.7,.2,1) both}' +
    'html.msn3 .n3-pw.entra+.n3-pf .pat{animation:n3-apoya .36s cubic-bezier(.2,.7,.2,1) .16s both}' +
    'html.msn3 .n3-pw.entra .oj{animation:n3-parp 3.4s linear .9s 1 both}' +
    'html.msn3 .n3-pw.hola .cab{animation:n3-cab .7s cubic-bezier(.65,0,.35,1)}' +
    'html.msn3 .n3-pw .senal circle{opacity:0;transform-box:fill-box;transform-origin:center}' +
    'html.msn3 .n3-pw.hola .senal circle{animation:n3-sen 1.3s ease-out .1s 2}html.msn3 .n3-pw.entra .senal circle{animation:n3-sen 1.3s ease-out .7s 2}' +
    'html.msn3 .n3-pw.hola .senal circle+circle{animation-delay:.45s}html.msn3 .n3-pw.entra .senal circle+circle{animation-delay:1.05s}' +
    '@keyframes n3-sube{0%{transform:translateY(130px)}70%{transform:translateY(-5px)}100%{transform:none}}' +
    '@keyframes n3-apoya{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}' +
    '@keyframes n3-parp{0%,4%,32%,36%,100%{transform:scaleY(1)}6%,10%,34%,35%{transform:scaleY(.12)}}' +
    '@keyframes n3-cab{0%,100%{transform:rotate(0)}40%{transform:rotate(4deg)}}' +
    '@keyframes n3-sen{0%{opacity:.9;transform:scale(.8)}100%{opacity:0;transform:scale(2.5)}}' +
    'html.msn3 #mshn-kit{padding-top:26px}' +
    'html.msn3 .mshn-k.n3{position:relative;overflow:visible;background-color:var(--papel);background-image:var(--papel-dib);background-size:32px}' +
    'html.msn3 .mshn-k.n3 .bn{position:relative;z-index:1;justify-content:flex-start;gap:18px;padding:0 70px 0 16px;border-radius:14px 14px 0 0;font-weight:800;color:#13294b;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 2px/100% 1px no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 calc(100% - 3px)/100% 1px no-repeat,var(--cinta)}' +
    'html.msn3 .n3-v{position:absolute;z-index:2;top:0;bottom:0;right:28px;width:18px;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 2px 0/1px 100% no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) calc(100% - 3px) 0/1px 100% no-repeat,var(--cinta)}' +
    'html.msn3 .mshn-k.n3>.n3-mono{position:absolute;z-index:3;top:-18px;right:-4px;width:82px;height:63px;filter:drop-shadow(0 2px 0 var(--mono-sombra))}' +
    'html.msn3 .mshn-k.n3 .bd{position:relative;z-index:1;display:flex;flex-direction:column;align-items:stretch;gap:16px;padding:16px 58px 18px 16px}' +
    'html.msn3 .n3-ma{display:flex;flex-direction:column;gap:16px;min-width:0}' +
    'html.msn3 .mshn-k.n3 .t b{font-size:18px;line-height:1.22;letter-spacing:-.01em;text-wrap:balance}' +
    'html.msn3 .mshn-k.n3 .t .pr{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px;margin:8px 0 0;color:rgba(255,255,255,.88)}' +
    'html.msn3 .mshn-k.n3 .t .pr strong{font-size:26px;letter-spacing:-.01em;font-variant-numeric:tabular-nums}' +
    'html.msn3 .mshn-k.n3 .t .pr del{flex-basis:100%;font:600 14px Inter,sans-serif;color:rgba(255,255,255,.6);font-variant-numeric:tabular-nums}' +
    'html.msn3 .mshn-k.n3 .t small{display:block;margin-top:6px;font:500 13px/1.35 Inter,sans-serif;color:rgba(255,255,255,.88);font-variant-numeric:tabular-nums}' +
    'html.msn3 .mshn-k.n3 .t em{font-style:normal;font-weight:700;color:#fff}' +
    'html.msn3 .mshn-k.n3 a{align-self:flex-start;min-width:176px;height:50px;background:#F4EEE2;color:#13294b;box-shadow:0 8px 20px -10px rgba(0,0,0,.5)}' +
    '@media(hover:hover){html.msn3 .mshn-k.n3 a:hover{background:#fff}}' +
    '.mshn-k.n3 a:after{content:"";flex:none;width:16px;height:16px;margin-left:8px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12h14M13 6l6 6-6 6%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12h14M13 6l6 6-6 6%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    'html.msn3 .mshn-k.n3 a:focus-visible{outline-color:#fff}' +
    'html.msn3 .n3-ba{display:none}' +
    '@media(max-width:359px){html.msn3 .n3-tr{gap:0 4px;padding:8px}}' +
    '@media(min-width:768px){html.msn3 .n3-v{width:26px;right:38px}html.msn3 .mshn-k.n3>.n3-mono{width:118px;height:90px;top:-30px;right:-8px}html.msn3 .mshn-k.n3 .bn{padding:0 130px 0 20px}html.msn3 .mshn-k.n3 .bd{flex-direction:row;align-items:center;gap:28px;padding:24px 118px 24px 24px}html.msn3 .n3-ma{flex:0 0 300px}html.msn3 .n3-ma .n3-tr{display:none}html.msn3 .mshn-k.n3 .t b{font-size:22px}' +
    'html.msn3 .n3-ba{display:grid;flex:1 1 auto;grid-template-columns:repeat(3,1fr);gap:10px;align-items:center;padding:14px;border-radius:8px;background:var(--crema);box-shadow:inset 0 2px 8px rgba(90,60,30,.18)}html.msn3 .n3-ba i{display:block;height:72px;background:center/contain no-repeat}}' +
    '@media(min-width:1000px){html.msn3 .n3-ma{flex-basis:400px}html.msn3 .n3-ba{grid-template-columns:1fr 1fr 1.5fr 1.5fr .62fr .62fr;gap:6px 14px;min-height:170px;padding:22px 26px;align-content:center}html.msn3 .n3-ba i{height:112px}}' +
    '.n3-at{position:absolute;z-index:5;pointer-events:none;--k:var(--at);--k2:var(--ats)}' +
    '.n3-at>div{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;overflow:hidden}' +
    '.n3-at i{position:absolute;top:0;bottom:0;right:var(--r,40px);width:8px;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 1px 0/1px 100% no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) calc(100% - 2px) 0/1px 100% no-repeat,var(--at);transform:scaleY(0);transform-origin:50% 0;transition:transform .16s cubic-bezier(.65,0,.35,1)}' +
    '.n3-at svg{position:absolute;top:-7px;right:calc(var(--r,40px) - 6px);width:20px;height:15px;overflow:visible;opacity:0;transform:scale(.2) rotate(-12deg);transform-origin:50% 60%;transition:transform .14s cubic-bezier(.34,1.56,.64,1),opacity .1s}' +
    '.n3-at.on i{transform:scaleY(1)}.n3-at.on svg{opacity:1;transform:none}' +
    '.n3-at.off i{transform:scaleY(0);transform-origin:50% 100%;transition-duration:.2s}.n3-at.off svg{opacity:0;transition-duration:.2s}' +
    '.n3-at.cae i{transform:translateY(4px) scaleY(1);opacity:0;transition:transform .22s,opacity .22s}.n3-at.cae svg{transform:translateY(4px);opacity:0;transition:transform .22s,opacity .22s}' +
    '@media(prefers-reduced-motion:reduce){html.msn3 .n3-pj *,html.msn3 #n3-gir .lit{animation:none!important}html.msn3 #n3-gir>div{transition:none}}' +
    '';
  var st = d.createElement('style'); st.id = 'msn3-css'; st.textContent = css; (d.head || H).appendChild(st);

  function $(s, r) { return (r || d).querySelector(s); }
  function crear(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function poner(padre, el, antes) { padre.insertBefore(el, antes || null); puestos.push(el); return el; }
  function money(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function im(n) { return '<i style="background-image:url(' + IMG + n + '.webp)"></i>'; }
  function fallar(e) {
    if (e && window.console) console.error('navidad-deco.js', e);
    fin = 1;
    deshacer.forEach(function (f) { try { f(); } catch (x) { } });
    puestos.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    H.classList.remove('msn3');
    if (st.parentNode) st.parentNode.removeChild(st);
  }

  /* gorrito en el logo */
  function gorrito() {
    var logo = $('header #logo img') || $('#logo .logo-img');
    if (!logo || !logo.parentNode) return;
    var caja = logo.closest('#logo') || logo.parentNode, g = $('.n3-gor', caja);
    if (!g) {
      if (getComputedStyle(caja).position === 'static') caja.style.position = 'relative';
      g = poner(caja, crear('span', 'n3-gor', GORRO)); g.setAttribute('aria-hidden', 'true');
    }
    var r = logo.getBoundingClientRect(), c = caja.getBoundingClientRect(), pc = innerWidth >= 768;
    if (!r.width) return;
    g.style.left = (r.left - c.left - (pc ? 10 : 8)) + 'px';
    g.style.top = (r.top - c.top - (pc ? 13 : 10)) + 'px';
  }

  /* moño en la barra de aviso */
  function barra() {
    var b = d.getElementById('msnb');
    if (b && !$('.n3-mono', b)) poner(b, crear('span', '', MONO).firstChild, b.firstChild);
  }

  /* guirnalda */
  var gw = 0;
  function guirnalda() {
    if (!home && !ficha) return;
    var hd = $('header.js-head-main');
    if (!hd) return;
    var g = d.getElementById('n3-gir');
    if (!g) {
      g = crear('div', '', '<div></div>'); g.id = 'n3-gir'; g.setAttribute('aria-hidden', 'true');
      poner(hd, g);
      var pend = 0, ver = function () { pend = 0; g.classList.toggle('sube', (window.pageYOffset || 0) > 120); };
      var alScroll = function () { if (!pend) { pend = 1; requestAnimationFrame(ver); } };
      addEventListener('scroll', alScroll, { passive: true });
      deshacer.push(function () { removeEventListener('scroll', alScroll); });
      ver();
    }
    var w = Math.round(hd.clientWidth);
    if (w && w !== gw) { gw = w; g.firstChild.innerHTML = guirnaldaSvg(w, w >= 768); }
  }

  /* kit en la home */
  var TRAE = ' role="img" aria-label="2 localizadores, 2 tarjetas y 2 Key Tag"';
  function kitHome() {
    var k = $('#mshn-kit .mshn-k');
    if (!k || k.classList.contains('n3') || !k.getAttribute('data-tr')) return;
    var bd = $('.bd', k), a = $('a', bd);
    if (!bd || !a) return;
    var antes = [].slice.call(bd.childNodes), p = +k.getAttribute('data-precio'), tr = +k.getAttribute('data-tr'), ah = +k.getAttribute('data-ahorro'), pct = +k.getAttribute('data-pct');
    var ma = crear('div', 'n3-ma', '<div class="t"><b>2 localizadores, 2 tarjetas y 2 Key Tag</b><div class="pr">' + (ah > 0 ? '<del>' + money(tr + ah) + '</del>' : '') + '<strong>' + money(tr) + '</strong>por transferencia</div>' +
      '<small>' + money(p) + ' con tarjeta' + (ah > 0 ? '<br><em>Ahorrás ' + money(ah) + ' · ' + pct + '%</em>' : '') + '</small></div>' +
      '<div class="n3-tr"' + TRAE + '>' + im('loc-x2') + '<b>+</b>' + im('tarj-x2') + '<b>+</b>' + im('key-x2') + '</div>');
    var ba = crear('div', 'n3-ba', im('disco') + im('disco') + im('tarjeta') + im('tarjeta') + im('keytag') + im('keytag'));
    ba.setAttribute('role', 'img'); ba.setAttribute('aria-label', '2 localizadores, 2 tarjetas y 2 Key Tag');
    var tx = a.textContent;
    bd.textContent = ''; bd.appendChild(ma); ma.appendChild(a); bd.appendChild(ba);
    a.textContent = 'Regalar el pack'; a.setAttribute('data-n3ata', '');
    k.classList.add('n3');
    var v = poner(k, crear('div', 'n3-v')), m = poner(k, crear('span', '', MONO).firstChild);
    v.setAttribute('aria-hidden', 'true'); m.setAttribute('aria-hidden', 'true');
    deshacer.push(function () { a.textContent = tx; bd.textContent = ''; antes.forEach(function (n) { bd.appendChild(n); }); k.classList.remove('n3'); });
  }

  /* kit en la ficha, con el reno */
  function kitFicha() {
    var k = $('#msp .p-c.k');
    if (!k || k.__n3) return;
    var th = $('.p-th', k), tit = $('.p-m b', k);
    if (!th || !tit) return;
    k.__n3 = 1;
    var tarj = /^\s*2 tarjetas/i.test(tit.textContent), ant = th.innerHTML, cls = th.className;
    th.className = 'n3-tr'; th.setAttribute('role', 'img'); th.setAttribute('aria-label', '2 localizadores, 2 tarjetas y 2 Key Tag');
    if (tarj) th.style.gridTemplateColumns = '1.4fr auto 1.85fr auto 1.1fr';
    th.innerHTML = (tarj ? im('tarj-x2') + '<b>+</b>' + im('loc-x2') : im('loc-x2') + '<b>+</b>' + im('tarj-x2')) + '<b>+</b>' + im('key-x2');
    var w = poner(k.parentNode, crear('div', 'n3-pw', '<p class="n3-tx"><b>¿Es para regalar?</b>El pack trae todo.</p><div class="n3-pj" aria-hidden="true">' + reno[0] + '</div>'), k);
    poner(k.parentNode, crear('div', 'n3-pf', '<div class="n3-pj" aria-hidden="true">' + reno[1] + '</div>'), k);
    deshacer.push(function () { th.className = cls; th.removeAttribute('role'); th.removeAttribute('aria-label'); th.style.gridTemplateColumns = ''; th.innerHTML = ant; });
    if (quieto || !window.IntersectionObserver) return;
    w.classList.add('pre');
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect(); w.classList.remove('pre'); void w.offsetWidth; w.classList.add('entra');
      setTimeout(function () { w.classList.remove('entra'); }, 4800);
    }, { threshold: .6 });
    io.observe(w);
    var on = k.classList.contains('on');
    var mo = new MutationObserver(function () {
      var o = k.classList.contains('on');
      if (o && !on) { w.classList.remove('hola'); void w.offsetWidth; w.classList.add('hola'); }
      on = o;
    });
    mo.observe(k, { attributes: true, attributeFilter: ['class'] });
    deshacer.push(function () { io.disconnect(); mo.disconnect(); });
  }

  /* el botón se ata: va en una capa al lado, porque el botón se vuelve a dibujar mientras agrega */
  function ata(b, queda) {
    if (quieto || fin || !b.offsetParent) return;
    var pa = b.offsetParent, cs = getComputedStyle(b), rgb = (cs.backgroundColor.match(/\d+/g) || []).map(Number), rojo = rgb[0] > 170 && rgb[1] < 90;
    if (b.__at && b.__at.parentNode) b.__at.parentNode.removeChild(b.__at);
    var o = crear('span', 'n3-at', '<div><i></i></div>' + MONO); b.__at = o;
    o.setAttribute('aria-hidden', 'true');
    o.style.cssText = 'left:' + b.offsetLeft + 'px;top:' + b.offsetTop + 'px;width:' + b.offsetWidth + 'px;height:' + b.offsetHeight + 'px;border-radius:' + cs.borderTopLeftRadius;
    o.style.setProperty('--at', rojo ? '#F4EEE2' : '#E3262F'); o.style.setProperty('--ats', rojo ? '#D6CAB3' : '#A8162A');
    var rg = d.createRange(); rg.selectNodeContents(b);
    var libre = b.getBoundingClientRect().right - rg.getBoundingClientRect().right;
    o.style.setProperty('--r', (libre >= 60 ? 34 : Math.max(5, (libre - 8) / 2)) + 'px');
    pa.appendChild(o); void o.offsetWidth; o.classList.add('on');
    var t = setInterval(function () {
      var er = d.getElementById('msp-err');
      if (b.id === 'msp-add' && er && er.textContent.trim()) return suelta('cae');
    }, 150), f = setTimeout(function () { suelta('off'); }, queda);
    function suelta(c) { clearInterval(t); clearTimeout(f); o.classList.remove('on'); o.classList.add(c); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 260); }
  }
  function tocar(e) {
    var b = e.target && e.target.closest && e.target.closest('[data-n3ata],#msp-add,#msp-hoja .p-add,button.a-add.msac-btn');
    if (!b || b.disabled || b.classList.contains('p-off')) return;
    try { ata(b, b.tagName === 'A' ? 800 : 1700); } catch (x) { }
  }
  d.addEventListener('click', tocar, true);
  deshacer.push(function () { d.removeEventListener('click', tocar, true); });

  var n = 0;
  function tick() {
    if (fin) return;
    try {
      if (ahora() >= HASTA) return fallar();
      H.classList.add('msn3');
      gorrito(); barra(); guirnalda(); kitHome(); kitFicha();
    } catch (e) { return fallar(e); }
    setTimeout(tick, ++n < 34 ? 300 : 1500);
  }
  tick();
  addEventListener('resize', function () { if (fin) return; try { gorrito(); guirnalda(); } catch (e) { fallar(e); } });
}();

} catch (e) { if (window.console) console.error('ms-resto.js: navidad-deco.js', e); }

/* ---- navidad-fx.js ---- */
try {
/* My Search · Navidad: efectos chicos. Corre solo con window.msNuevo, del 01/12 al 31/12/2026 (hora argentina).
   - La home aparece al bajar, el carrito suena como un cascabel al sumar algo y las tarjetas responden al mouse en PC.
   - Falla abierta: todo el CSS vive bajo html.msfx, que se pone cuando el armado salió bien. Los estados escondidos
     los marca el JS; si algo falla se saca todo lo insertado y la página queda como sin este archivo.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msfx-css')) return;
  var DESDE = Date.parse('2026-12-01T00:00:00-03:00'), HASTA = Date.parse('2027-01-01T00:00:00-03:00');
  function ahora() { return +window.msAhora || Date.now(); }
  if (ahora() < DESDE || ahora() >= HASTA) return;

  function mm(q) { return !!(window.matchMedia && matchMedia(q).matches); }
  var quieto = mm('(prefers-reduced-motion: reduce)');
  var con = navigator.connection, ahorro = !!(con && con.saveData);
  var fino = mm('(hover:hover) and (pointer:fine)');
  var t0 = Date.now(), fin = 0, on = 0;
  var puestos = [], marcas = [], obs = [], tms = [], deshacer = [];
  var E = 'html.msfx ', HV = '@media (hover:hover) and (pointer:fine){';
  var css =
    E.slice(0, -1) + '{--fx-sale:cubic-bezier(.2,.7,.2,1);--fx-rebote:cubic-bezier(.34,1.56,.64,1)}' +
    /* aparecer al bajar */
    E + '.msfx-ap{opacity:0;transform:translateY(14px)}' +
    E + '.msfx-ap.en{opacity:1;transform:none;transition:opacity 560ms var(--fx-sale) var(--sd,0ms),transform 560ms var(--fx-sale) var(--sd,0ms)}' +
    /* cascabel */
    E + '#ajax-cart.din svg{transform-origin:50% 0;animation:msfx-cas 700ms ease-out}' +
    E + '#ajax-cart.din .js-cart-widget-amount{animation:msfx-pop 320ms var(--fx-rebote) 80ms}' +
    '@keyframes msfx-cas{0%{rotate:0deg}18%{rotate:-14deg}40%{rotate:10deg}62%{rotate:-6deg}82%{rotate:3deg}100%{rotate:0deg}}' +
    '@keyframes msfx-pop{0%{scale:1}50%{scale:1.28}100%{scale:1}}' +
    /* mouse en PC */
    HV +
      E + '#mshn-elegi .mshn-c:not(.msfx-ap){transition:transform 200ms var(--fx-sale)}' +
      E + '#mshn-elegi .mshn-c:not(.msfx-ap):hover{transform:translateY(-3px)}' +
      E + '#mshn-acc .mstr-c .im{overflow:hidden}' +
      E + '#mshn-acc .mstr-c .im img{transition:transform 400ms var(--fx-sale)}' +
      E + '#mshn-acc .mstr-c:hover .im img{transform:scale(1.04)}' +
      '}' +
    '@media(prefers-reduced-motion:reduce){' + E + '#ajax-cart.din svg,' + E + '#ajax-cart.din .js-cart-widget-amount{animation:none!important}}';

  var st = d.createElement('style'); st.id = 'msfx-css'; st.textContent = css; (d.head || H).appendChild(st);

  function qa(s) { return [].slice.call(d.querySelectorAll(s)); }
  function marca(el, c) { el.classList.add(c); marcas.push([el, c]); }
  function poner(padre, el, antes) { padre.insertBefore(el, antes || null); puestos.push(el); return el; }
  function crear(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; e.setAttribute('aria-hidden', 'true'); return e; }
  function tarde() { return Date.now() - t0 > 8000; }
  function abajo(el) { return el.getBoundingClientRect().top >= innerHeight * .92; }
  function enVista(el) { var r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; }
  function trasLoad(fn, ms) {
    function go() { tms.push(setTimeout(function () { if (fin) return; try { fn(); } catch (e) { fallar(e); } }, ms)); }
    if (d.readyState === 'complete') go(); else addEventListener('load', go);
  }

  function fallar(e) {
    if (e && window.console) console.error('navidad-fx.js', e);
    fin = 1;
    obs.forEach(function (o) { o.disconnect(); });
    tms.forEach(clearTimeout);
    deshacer.forEach(function (f) { try { f(); } catch (x) { } });
    puestos.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    marcas.forEach(function (m) { m[0].classList.remove(m[1]); });
    H.classList.remove('msfx');
    if (st.parentNode) st.parentNode.removeChild(st);
  }

  /* un solo observador para aparecer al bajar */
  var io = null, cola = [];
  if (window.IntersectionObserver && !quieto) {
    io = new IntersectionObserver(function (es) {
      try {
        var i = 0;
        es.forEach(function (x) { if (x.isIntersecting && x.target.__it) mostrar(x.target.__it, i++); });
      } catch (e) { fallar(e); }
    }, { threshold: .2, rootMargin: '0px 0px -8% 0px' });
    obs.push(io);
  }
  function observar(el, paso, grupo, ocultar) {
    var it = { e: el, p: paso, g: grupo, h: 0 };
    el.__it = it; cola.push(it);
    if (ocultar) marca(el, 'msfx-ap');
    io.observe(el);
    return it;
  }
  function mostrar(it, i) {
    if (it.h) return;
    if (it.g && it.g[0] === it) { it.g.forEach(function (o, k) { revelar(o, k); }); return; }
    revelar(it, i);
  }
  function revelar(it, i) {
    if (it.h) return;
    it.h = 1; io.unobserve(it.e);
    var e = it.e, sd = i * (it.p || 0);
    if (e.classList.contains('msfx-ap')) {
      e.style.setProperty('--sd', sd + 'ms');
      e.classList.add('en');
      tms.push(setTimeout(function () { e.classList.remove('msfx-ap', 'en'); e.style.removeProperty('--sd'); }, 960 + sd));
    }
  }

  var SECC = [['#mshn-elegi .mshn-c', 90, 9, 0], ['#mshn-kit .mshn-k', 0, 1, 0], ['#mshn-acc .mstr-c', 70, 4, 1],
    ['#mshn-vid figure', 70, 4, 0], ['#mshn-rv', 0, 1, 0]];
  function secciones() {
    if (!io || tarde()) return;
    SECC.forEach(function (s) {
      var lista = qa(s[0]).slice(0, s[2]), nuevos = lista.filter(function (e) { return !e.__it && !e.__vi; });
      nuevos.forEach(function (e) { e.__vi = 1; });
      var ocultos = nuevos.filter(abajo);
      if (!ocultos.length) return;
      if (s[3]) {
        var g = [];
        ocultos.forEach(function (e) { g.push(observar(e, s[1], g, 1)); });
        g.forEach(function (it, k) { if (k) io.unobserve(it.e); });
      } else ocultos.forEach(function (e) { observar(e, s[1], null, 1); });
    });
  }

  /* cascabel */
  function cascabel() {
    if (quieto || ahorro || cascabel.mo) return;
    var hd = d.querySelector('header.js-head-main');
    if (!hd) return;
    function leer() { var e = d.querySelector('#ajax-cart .js-cart-widget-amount'), n = e ? parseInt(e.textContent, 10) : NaN; return isNaN(n) ? null : n; }
    var ant = leer(), listo = 0, t;
    trasLoad(function () { ant = leer(); listo = 1; }, 1500);
    cascabel.mo = new MutationObserver(function () {
      try {
        var n = leer();
        if (n === null) return;
        if (listo && ant !== null && n > ant) {
          var c = d.getElementById('ajax-cart');
          if (c) { c.classList.remove('din'); void c.offsetWidth; c.classList.add('din'); clearTimeout(t); t = setTimeout(function () { c.classList.remove('din'); }, 800); }
        }
        ant = n;
      } catch (e) { fallar(e); }
    });
    cascabel.mo.observe(hd, { childList: true, characterData: true, subtree: true });
    obs.push(cascabel.mo);
  }

  function respaldo() {
    cola.forEach(function (it) { if (!it.h && enVista(it.e)) mostrar(it, 0); });
  }

  function todo() {
    secciones(); cascabel();
    if (!on) { on = 1; H.classList.add('msfx'); trasLoad(respaldo, 4000); }
  }
  var n = 0;
  function tick() {
    if (fin) return;
    try {
      if (ahora() >= HASTA) return fallar();
      todo();
    } catch (e) { return fallar(e); }
    setTimeout(tick, ++n < 34 ? 300 : 1000);
  }
  tick();
}();

} catch (e) { if (window.console) console.error('ms-resto.js: navidad-fx.js', e); }

/* ---- navidad-regalo.js ---- */
try {
/* My Search · Navidad: el popup del cupón (Marketing Nube, ex Perfit) envuelto para regalo.
   Solo cambia cómo se ve. El formulario, el envío y el cupón siguen siendo los de Marketing Nube, y el monto se lee de su
   título: si allá dice $5.000 acá dice $5.000, nunca otro número. Las condiciones (pie) también son las de allá.
   Del 01/12 al 31/12/2026, como el resto de la Navidad. Falla abierta: si no encuentra el monto, deja el popup como viene. */
!function () {
  if (!window.msNuevo || !window.MutationObserver) return;
  var d = document, H = d.documentElement, ahora = +window.msAhora || Date.now();
  if (ahora < Date.parse('2026-12-01T00:00:00-03:00') || ahora >= Date.parse('2027-01-01T00:00:00-03:00')) return;
  var FOTO = 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-matias-franco.jpg';
  var J = '"Plus Jakarta Sans",Inter,sans-serif', F = 'html.msn3 form.msrg';
  var css =
    'html.msn3 .p-layer:has(form.msrg){background:rgba(9,18,36,.66)!important}' +
    F + '{width:calc(100% - 32px)!important;max-width:400px!important;margin:max(28px,calc(50vh - 290px)) auto 28px!important;border-radius:18px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 24px 60px -12px rgba(0,0,0,.55)!important;font-family:Inter,sans-serif}' +
    F + ' *{font-family:inherit}' +
    F + ' .p-col-image{display:none!important}' +
    F + ' .p-grid{display:block!important}' +
    F + ' .p-col-form{padding:0!important;margin:0!important}' +
    /* tapa: papel, cinta y moño */
    F + ' .msrg-t{position:relative;padding:30px 24px 44px;text-align:center;color:#F4EEE2;background-color:var(--papel);background-image:var(--papel-dib);background-size:30px}' +
    F + ' .msrg-t:after{content:"";position:absolute;left:0;right:0;bottom:0;height:16px;background:linear-gradient(var(--cinta),var(--cinta) 60%,var(--cinta-som))}' +
    F + ' .msrg-t .e{display:block;font:700 13px/1 Inter,sans-serif;letter-spacing:.2px;color:#F4EEE2}' +
    F + ' .msrg-t .n{display:block;margin:10px 0 8px;font:800 62px/1 ' + J + ';letter-spacing:-.03em;color:#fff;font-variant-numeric:tabular-nums}' +
    F + ' .msrg-t .p{display:block;font:600 16px/1.3 Inter,sans-serif;color:#F4EEE2}' +
    F + ' .msrg-t .n3-mono{position:absolute;z-index:2;left:50%;bottom:-18px;width:84px;height:64px;margin-left:-42px;filter:drop-shadow(0 3px 2px rgba(60,10,16,.32))}' +
    /* cuerpo */
    F + ' .p-body{padding:34px 24px 20px!important;background:#fff!important;border-radius:0!important}' +
    F + ' .msrg-q{display:flex;align-items:center;gap:12px;margin:0 0 16px;text-align:left}' +
    F + ' .msrg-q img{flex:none;width:58px;height:58px;border-radius:50%;object-fit:cover;object-position:50% 18%}' +
    F + ' .msrg-q p{margin:0!important;font:500 15px/1.42 Inter,sans-serif!important;color:#3c4a63!important;text-align:left!important}' +
    F + ' .msrg-q b{font-weight:700;color:#13294b}' +
    F + ' :is(.p-title,.p-text,.p-interests){display:none!important}' +
    F + ' .p-field{margin:0 0 10px!important}' +
    F + ' .p-field input[type="text"]{height:52px!important;padding:0 16px!important;border:1.5px solid rgba(19,41,75,.22)!important;border-radius:12px!important;font-size:16px!important;color:#13294b!important;background:#fff!important;outline:0;box-shadow:none!important}' +
    F + ' .p-field input[type="text"]:focus{border-color:#13294b!important}' +
    F + ' .p-field input[type="text"].p-error{border-color:#B3182B!important;background:#fff!important}' +
    F + ' .p-body p.p-error-message{margin:6px 0 0!important;color:#B3182B!important;font-size:13px!important;text-align:left}' +
    F + ' button.p-submit{height:54px!important;margin:0!important;padding:0 20px!important;border-radius:12px!important;background:#E3262F!important;color:#fff!important;font:700 17px/1 ' + J + '!important;letter-spacing:0;text-transform:none}' +
    F + ' .p-body p.p-footer{margin:12px 0 0!important;font:400 12.5px/1.45 Inter,sans-serif!important;color:#5a6880!important;text-align:center!important}' +
    F + ' .p-perfit-ad{position:static!important;margin:8px 0 0!important;text-align:center}' + F + ' .p-perfit-ad a{font-size:11px!important;color:#8a94a6!important}' +
    F + ' .p-body:has(.p-success){display:flex;align-items:center;justify-content:center}' +
    F + ' .p-success{position:static!important;margin:0!important;padding:8px 0 14px;font:600 17px/1.45 ' + J + '!important;color:#13294b!important;text-align:center}' +
    F + '>.p-close{top:10px!important;right:10px!important;z-index:3;width:40px!important;height:40px!important;border-radius:50%!important;background:rgba(0,0,0,.22)!important;box-shadow:none!important;color:#fff!important;font:400 26px/1 Inter,sans-serif!important}' +
    '@media(min-width:768px){' + F + '{max-width:440px!important}' + F + ' .msrg-t .n{font-size:72px}' + F + ' .p-body{padding:38px 32px 22px!important}}' +
    '@media(prefers-reduced-motion:no-preference){' + F + ' .msrg-t .n3-mono{animation:msrg-m .5s .18s cubic-bezier(.34,1.5,.64,1) both}@keyframes msrg-m{from{opacity:0;transform:scale(.4) rotate(-10deg)}}}';

  function envolver(f) {
    if (f.classList.contains('msrg')) return;
    var t = f.querySelector('.p-title'), b = f.querySelector('.p-body'), g = f.querySelector('.p-submit'), m = t && /\$\s?\d{1,3}(?:\.\d{3})+/.exec(t.textContent), mo = d.querySelector('#msnb .n3-mono');
    if (!b || !g || !m || !H.classList.contains('msn3')) return;
    if (!d.getElementById('msrg-css')) { var s = d.createElement('style'); s.id = 'msrg-css'; s.textContent = css; d.head.appendChild(s); }
    var c = d.createElement('div'), q = d.createElement('div'), n = m[0].replace(/\s/g, '');
    c.className = 'msrg-t';
    c.innerHTML = '<span class="e">Regalo de Navidad</span><span class="n">' + n + '</span><span class="p">para tu primera compra</span>';
    if (mo) c.appendChild(mo.cloneNode(true));
    q.className = 'msrg-q';
    q.innerHTML = '<img src="' + FOTO + '" alt="Matías y Franco" width="58" height="58"><p><b>Somos Matías y Franco.</b> Dejanos tu mail y te mandamos el cupón.</p>';
    b.parentNode.insertBefore(c, b);
    t.parentNode.insertBefore(q, t);
    g.textContent = 'Quiero mi regalo';
    f.classList.add('msrg');
  }
  function mirar() {
    try { [].forEach.call(d.querySelectorAll('.p-layer form.p-optin'), envolver); } catch (e) { if (window.console) console.error('navidad-regalo.js', e); }
  }
  new MutationObserver(mirar).observe(d.body, { childList: true });
  mirar();
}();

} catch (e) { if (window.console) console.error('ms-resto.js: navidad-regalo.js', e); }
