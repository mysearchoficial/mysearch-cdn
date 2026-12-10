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
