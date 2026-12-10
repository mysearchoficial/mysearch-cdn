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
