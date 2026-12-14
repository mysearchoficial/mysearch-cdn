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
