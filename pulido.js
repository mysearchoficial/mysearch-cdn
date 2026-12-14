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
