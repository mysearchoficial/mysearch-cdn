/* My Search · Selector de packs propio de las fichas del Localizador y la Tarjeta (desde el 07/12/2026).
   Reemplaza el widget de packs de Wigy (descuento_cantidad) y los scripts que lo retocaban. Corre solo con
   window.msNuevo. Se dibuja apenas está el DOM, antes del formulario nativo del producto (que queda oculto)
   y no depende de Wigy. Lo único externo es window.msCarrito (carrito-lateral.js); si no está, POST a /comprar/.
   Precios: salen de LS.variants de la ficha; lo que no está en la página va en CFG. */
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
    kit: {
      hasta: '2026-12-31T23:59:59-03:00',
      tarjeta: '383743858', precio: 134040
    },
    // El localizador es dual; en Tiendanube la variante sigue existiendo y siempre se manda esta.
    variante: 'Android',
    img: {
      loc: 'https://acdn-us.mitiendanube.com/stores/007/481/104/products/pieza-1-portada-17a2c5d753519ee10417946976935073-240-0.webp',
      tarj: 'https://acdn-us.mitiendanube.com/stores/007/481/104/products/uc-7f9e7136cfdaa32cfe17949304044449-240-0.webp',
      key: 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/ms-th-keytag.jpg'
    }
  };

  var esLoc = !!d.querySelector('[data-store^="product-image-' + CFG.loc + '"]');
  var esTarj = !d.querySelector('[data-store^="product-image-' + CFG.loc + '"]') && !!d.querySelector('[data-store^="product-image-' + CFG.tarj + '"]');
  if (!esLoc && !esTarj) return;
  var ID = esLoc ? CFG.loc : CFG.tarj;
  var KITT = '3 localizadores<br>+ 1 tarjeta<br>+ 2 Key Tag';

  function montar() {
    var form = d.querySelector('form[data-store="product-form-' + ID + '"]') || d.querySelector('form.js-product-form');
    if (!form || !form.parentNode || d.getElementById('msp')) return !!d.getElementById('msp');
    var t0 = window.performance && performance.now ? performance.now() : 0;

    // Precios de la ficha.
    try {
      var v = window.LS && LS.variants && LS.variants[0];
      if (v && v.price_number) {
        var p = CFG.precios[esLoc ? 'loc' : 'tarj'];
        p.precio = v.price_number;
        if (v.compare_at_price_number) p.lista = v.compare_at_price_number;
      }
    } catch (e) {}

    var kitHasta = Date.parse(CFG.kit.hasta);
    function kitVigente() { return window.msBF !== 0 && window.msBF !== false && Date.now() < kitHasta; }
    function plata(n) { return '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

    var L = CFG.precios.loc, T = CFG.precios.tarj;
    // Ahorro: lo mismo comprado de a uno (base, con tarjeta), pagado igual que el precio grande (transferencia).
    function pack(k, titulo, sub, base, precio, thumbs, ids) {
      var tr = Math.round(precio * (1 - CFG.transf)), bt = Math.round(base * (1 - CFG.transf));
      return { k: k, titulo: titulo, sub: sub, precio: precio, transf: tr, ahorro: bt - tr, pct: Math.round((bt - tr) / bt * 100), thumbs: thumbs, ids: ids };
    }
    var KITB = 3 * L.precio + T.precio + CFG.keytag.cant * CFG.keytag.precio;
    var KITI = [CFG.loc, CFG.kit.tarjeta, CFG.keytag.id];
    var PACKS = esLoc ? [
      pack('1', '1 localizador', '', L.precio, L.precio, [CFG.img.loc], [CFG.loc]),
      pack('3', '3 localizadores', 'Llevás 3, pagás 2', 3 * L.precio, 2 * L.precio, [CFG.img.loc], [CFG.loc]),
      pack('kit', KITT, '', KITB, CFG.kit.precio, [CFG.img.loc, CFG.img.tarj, CFG.img.key], KITI)
    ] : [
      pack('1', '1 tarjeta', '', T.precio, T.precio, [CFG.img.tarj], [CFG.tarj]),
      pack('3', '3 tarjetas', 'Pack de 3 tarjetas', 3 * T.precio, CFG.pack3Tarj.precio, [CFG.img.tarj], [CFG.pack3Tarj.id]),
      pack('kit', KITT, '', KITB, CFG.kit.precio, [CFG.img.loc, CFG.img.tarj, CFG.img.key], KITI)
    ];
    if (!kitVigente()) PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; });
    var RIB = { '3': esLoc ? 'MÁS ELEGIDO · 3x2 · ENVÍO GRATIS' : 'MÁS ELEGIDO · ENVÍO GRATIS' };

    var est = { k: kitVigente() ? 'kit' : '3', extra: false, agregando: false, error: false };
    function pk() { for (var i = 0; i < PACKS.length; i++) if (PACKS[i].k === est.k) return PACKS[i]; return PACKS[0]; }
    function visibles() { return PACKS.filter(function (x) { return x.k !== 'kit' || kitVigente(); }); }
    function conLoc(k) { return esLoc ? k !== 'tarj' : k === 'kit'; }
    function unidades(k) { return k === 'kit' || (esLoc && k === '3') ? 3 : 1; }
    function totalTarjeta() { return pk().precio + (esTarj && est.extra ? CFG.cargador.precio : 0); }
    function etiqueta() {
      var k = est.k, n = unidades(k), x = k === 'kit' ? 'el kit' : esLoc ? (n === 1 ? '1 localizador' : '3 localizadores') : (k === '1' ? '1 tarjeta' : '3 tarjetas');
      return 'Agregar ' + x + (esTarj && est.extra ? ' + cargador' : '');
    }
    function total() { var x = pk(); return x.transf + (esTarj && est.extra ? Math.round(CFG.cargador.precio * (1 - CFG.transf)) : 0); }

    // ---------- estilos ----------
    var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F';
    var S = '#msp';
    var css =
      'html.msp-on form[data-store="product-form-' + ID + '"],html.msp-on .wigy-widget-bundle-cantidad,html.msp-on .app-23370_wigy-widget-bundle-cantidad{display:none!important}' +
      S + '{display:block;margin:0 0 18px;font-family:Inter,sans-serif;color:' + AZ + ';text-align:left;line-height:1.3;-webkit-tap-highlight-color:transparent}' +
      S + ' *{box-sizing:border-box}' +
      S + ' .p-h{margin:0 0 10px;font:800 17px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';letter-spacing:0;text-transform:none}' +
      S + ' .p-c{position:relative;margin:0 0 10px;border:2px solid #e3e1d8;border-radius:14px;overflow:hidden;background:#fff;color:' + AZ + '}' +
      S + ' .p-c.on{border-color:' + AZ + ';box-shadow:0 6px 18px rgba(19,41,75,.14)}' +
      S + ' .p-c.k{background:#0b0b0c;color:#fff;border-color:#3a2224}' +
      S + ' .p-c.k.on{border-color:' + R + ';box-shadow:0 6px 18px rgba(227,38,47,.25)}' +
      S + ' .p-rib{display:flex;justify-content:space-between;align-items:center;gap:6px;background:' + LIMA + ';color:' + AZ + ';padding:6px 12px;font:800 10.5px Inter,sans-serif;letter-spacing:.4px;text-transform:uppercase;white-space:nowrap}' +
      S + ' .p-c.k .p-rib{background:' + R + ';color:#fff}' +
      S + ' .p-rib span{display:flex;gap:4px}' +
      S + ' .p-rib em{font:800 9.5px Inter,sans-serif;font-style:normal;background:#0b0b0c;color:#fff;border-radius:99px;padding:3px 7px;letter-spacing:.1px}' +
      S + ' .p-hd{display:grid;grid-template-columns:20px auto minmax(0,1fr) auto;column-gap:10px;row-gap:8px;align-items:center;padding:12px;cursor:pointer;outline:none}' +
      S + ' .p-hd:focus-visible{outline:3px solid ' + AZ + ';outline-offset:-5px;border-radius:12px}' +
      S + ' .p-c.k .p-hd:focus-visible{outline-color:' + LIMA + '}' +
      S + ' .p-rd{width:20px;height:20px;border-radius:50%;border:1.5px solid #9aa3b5;display:flex;align-items:center;justify-content:center}' +
      S + ' .p-c.on .p-rd{border-color:' + AZ + '}' +
      S + ' .p-c.on .p-rd:after{content:"";width:10px;height:10px;border-radius:50%;background:' + AZ + '}' +
      S + ' .p-c.k .p-rd{border-color:#6b6f78}' +
      S + ' .p-c.k.on .p-rd{border-color:' + R + '}' +
      S + ' .p-c.k.on .p-rd:after{background:' + R + '}' +
      S + ' .p-im{position:relative;display:block;width:52px;height:52px;border-radius:10px;border:1px solid #e3e1d8;background:#fff center/contain no-repeat;overflow:hidden}' +
      S + ' .p-im b{position:absolute;right:0;bottom:0;background:' + AZ + ';color:#fff;font:800 10px Inter,sans-serif;padding:2px 5px;border-radius:7px 0 0 0}' +
      S + ' .p-m{min-width:0}' +
      S + ' .p-m b{display:block;font:700 14.5px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.3}' +
      S + ' .p-c.k .p-m b{font-size:13.5px}' +
      S + ' .p-m small{display:block;margin-top:2px;font:500 12px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-c.k .p-m small{color:#b9bdc6}' +
      S + ' .p-pr{text-align:right;line-height:1.15;white-space:nowrap}' +
      S + ' .p-pr small{display:block;font:500 10.5px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-pr strong{display:block;font:800 21px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + '}' +
      S + ' .p-pr s{display:block;text-decoration:none;margin-top:2px;font:500 11.5px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-c.k .p-pr small,' + S + ' .p-c.k .p-pr s{color:#b9bdc6}' +
      S + ' .p-c.k .p-pr strong{color:#fff}' +
      S + ' .p-ah{grid-column:2 / -1;justify-self:start;display:inline-block;max-width:100%;background:' + LIMA + ';color:' + AZ + ';font:800 11.5px Inter,sans-serif;border-radius:99px;padding:4px 10px;white-space:nowrap}' +
      S + ' .p-c.k .p-ah{background:' + R + ';color:#fff}' +
      S + ' .p-th{grid-column:2 / -1;display:flex;align-items:center;gap:4px}' +
      S + ' .p-th i{display:block;width:36px;height:32px;border-radius:9px;border:1px solid #2a2c31;background:#fff center/contain no-repeat}' +
      S + ' .p-th b{font-size:12px}' +
      S + ' .p-pie{display:none;background:#fff;color:' + AZ + ';border-top:1px solid #e6e8ee;padding:12px 14px 14px}' +
      S + ' .p-c.on .p-pie{display:block}' +
      S + ' .p-pie p{margin:0;font:600 12.5px Inter,sans-serif;color:' + AZ + '}' +
      S + ' .p-x{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:11px 12px;border:1.5px dashed #c9ccd6;border-radius:12px;background:#fff;font:600 13.5px Inter,sans-serif;cursor:pointer}' +
      S + ' .p-x input{flex:none;width:22px;height:22px;margin:0;accent-color:' + AZ + ';cursor:pointer}' +
      S + ' .p-x span{flex:1;min-width:0}' +
      S + ' .p-x b{flex:none;font-weight:800}' +
      S + ' .p-add{display:block;width:100%;height:56px;margin:0;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 17px Inter,sans-serif;cursor:pointer;letter-spacing:0;box-shadow:0 6px 16px rgba(19,41,75,.22)}' +
      S + '.k .p-add{background:' + R + ';box-shadow:0 6px 16px rgba(227,38,47,.28)}' +
      S + ' .p-add:disabled{opacity:.65;cursor:default}' +
      S + ' .p-add:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      S + ' .p-err{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#fdecee;color:#a3121c;font:700 13.5px Inter,sans-serif}' +
      '@media(max-width:374px){' +
        S + ' .p-hd{column-gap:8px;padding:11px 9px}' + S + ' .p-im{width:42px;height:42px}' + S + ' .p-m b{font-size:13.5px}' +
        S + ' .p-pr strong{font-size:19px}' + S + ' .p-rib{font-size:9.5px;letter-spacing:.2px;padding:6px 9px}' + S + ' .p-rib em:last-child{display:none}' +
      '}' +
      // barra fija (celular)
      '#msp-bar{display:none}' +
      '@media(max-width:767px){' +
        '#msp-bar{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#faf8f3;border-top:2px solid ' + AZ + ';box-shadow:0 -6px 20px rgba(19,41,75,.08);font-family:Inter,sans-serif;box-sizing:border-box;transform:translateY(120%);visibility:hidden;transition:transform .2s}' +
        '#msp-bar.on{transform:none;visibility:visible}' +
        '#msp-bar.k{background:#0b0b0c;border-top-color:' + R + '}' +
        '#msp-bar>div{min-width:0}' +
        '#msp-bar small{display:block;font:700 12px Inter,sans-serif;color:' + AZ + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#msp-bar.k small{color:#fff}' +
        '#msp-bar strong{display:flex;align-items:center;gap:7px;margin-top:2px;font:800 20px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';white-space:nowrap}#msp-bar.k strong{color:#fff}' +
        '#msp-bar strong em{font:800 10px Inter,sans-serif;font-style:normal;background:' + LIMA + ';color:' + AZ + ';border-radius:999px;padding:3px 7px}#msp-bar.k strong em{background:' + R + ';color:#fff}' +
        '#msp-bar button{flex:none;height:46px;margin:0;padding:0 18px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 15px Inter,sans-serif;cursor:pointer;white-space:nowrap}#msp-bar.k button{background:' + R + '}' +
        '#msp-bar button:disabled{opacity:.65}' +
        'html.msp-bar-on .btn-whatsapp,html.msp-bar-on .js-btn-fixed-bottom{transform:translateY(calc(-1 * var(--msp-bh,0px)))}' +
        'html.msp-sel:not(.msp-bar-on) .btn-whatsapp,html.msp-sel:not(.msp-bar-on) .js-btn-fixed-bottom{opacity:0;pointer-events:none}' +
      '}' +
      '@media(max-width:374px){#msp-bar{gap:8px;padding-left:12px;padding-right:12px}#msp-bar strong{font-size:18px}#msp-bar button{padding:0 12px;font-size:14px}}';
    var st = d.createElement('style'); st.id = 'msp-css'; st.textContent = css; (d.head || H).appendChild(st);

    // ---------- estructura (se arma una vez) ----------
    var root = d.createElement('section');
    root.id = 'msp'; root.setAttribute('aria-label', 'Elegí tu pack');
    var h = '<h3 class="p-h">Elegí tu pack</h3><div role="radiogroup" aria-label="Pack">';
    PACKS.forEach(function (x) {
      var kit = x.k === 'kit';
      var rib = kit ? '<div class="p-rib"><b>KIT BLACK FRIDAY</b><span><em>ENVÍO GRATIS</em></span></div>'
        : RIB[x.k] ? '<div class="p-rib"><b>' + RIB[x.k] + '</b></div>' : '';
      h += '<div class="p-c' + (kit ? ' k' : '') + '" data-c="' + x.k + '">' + rib +
        '<div class="p-hd" role="radio" tabindex="-1" aria-checked="false" data-r="' + x.k + '">' +
        '<i class="p-rd"></i>' +
        '<span class="p-im" style="background-image:url(' + x.thumbs[0] + ')">' + (!kit && unidades(x.k) > 1 ? '<b>x' + unidades(x.k) + '</b>' : '') + '</span>' +
        '<div class="p-m"><b>' + x.titulo + '</b>' + (x.sub ? '<small>' + x.sub + '</small>' : '') + '</div>' +
        '<div class="p-pr"><small>por transferencia</small><strong>' + plata(x.transf) + '</strong><s>' + plata(x.precio) + ' con tarjeta</s></div>' +
        (x.ahorro > 0 ? '<span class="p-ah">Ahorrás ' + plata(x.ahorro) + ' · ' + x.pct + '%</span>' : '') +
        (kit ? '<div class="p-th"><i style="background-image:url(' + x.thumbs[0] + ')"></i><b>+</b><i style="background-image:url(' + x.thumbs[1] + ')"></i><b>+</b><i style="background-image:url(' + x.thumbs[2] + ')"></i></div>' : '') +
        '</div><div class="p-pie"></div></div>';
    });
    h += '</div>';
    if (esTarj) h += '<label class="p-x"><input type="checkbox" id="msp-extra"><span>Sumá un cargador inalámbrico</span><b>' + plata(CFG.cargador.precio) + '</b></label>';
    h += '<button type="button" class="p-add" id="msp-add"></button><div id="msp-err" role="alert"></div>';
    root.innerHTML = h;
    form.parentNode.insertBefore(root, form);
    H.classList.add('msp-on');

    var bar = d.createElement('div');
    bar.id = 'msp-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Pack elegido');
    bar.innerHTML = '<div><small></small><strong></strong></div><button type="button">Agregar</button>';
    d.body.appendChild(bar);

    var elAdd = root.querySelector('#msp-add'), elErr = root.querySelector('#msp-err'), elExtra = root.querySelector('#msp-extra');
    var bSm = bar.querySelector('small'), bPr = bar.querySelector('strong'), bBtn = bar.querySelector('button');

    var PIE = '<p>Sirve para iPhone y Android: lo elegís cuando lo vinculás</p>';

    // ---------- pintar ----------
    var ultimo = '';
    function pintar() {
      var sel = pk();
      [].forEach.call(root.querySelectorAll('.p-c'), function (c) {
        var on = c.getAttribute('data-c') === est.k;
        c.classList.toggle('on', on);
        var r = c.querySelector('.p-hd');
        r.setAttribute('aria-checked', on ? 'true' : 'false'); r.tabIndex = on ? 0 : -1;
        var pie = c.querySelector('.p-pie');
        if (on && conLoc(c.getAttribute('data-c'))) { if (!pie.innerHTML) pie.innerHTML = PIE; pie.style.display = ''; }
        else pie.style.display = 'none';
      });
      root.classList.toggle('k', est.k === 'kit');
      if (elExtra) elExtra.checked = est.extra;
      var tot = total();
      elAdd.disabled = est.agregando; elAdd.setAttribute('aria-busy', est.agregando ? 'true' : 'false');
      elAdd.textContent = est.agregando ? 'Agregando…' : etiqueta();
      var msg = est.error ? '<p class="p-err">' + (est.error === 'kit' ? 'No pudimos agregar todo el kit, revisá el carrito' : 'No pudimos agregarlo, probá de nuevo') + '</p>' : '';
      if (elErr.getAttribute('data-h') !== msg) { elErr.innerHTML = msg; elErr.setAttribute('data-h', msg); }
      var ex = esTarj && est.extra ? ' + cargador' : '';
      var nom = est.k === 'kit' ? 'Kit Black Friday' : sel.titulo;
      var envio = est.k !== '1' ? '<em>ENVÍO GRATIS</em>' : '';
      var fb = est.k + nom + ex + tot + est.agregando;
      if (fb !== ultimo) {
        ultimo = fb;
        bar.className = (est.k === 'kit' ? 'k ' : '') + (bar.className.indexOf('on') > -1 ? 'on' : '');
        bSm.textContent = nom + ex;
        bPr.innerHTML = plata(tot) + envio;
        bBtn.disabled = est.agregando; bBtn.textContent = est.agregando ? 'Agregando…' : 'Agregar';
      }
    }

    // ---------- acciones ----------
    function elegir(k) {
      if (est.k === k) return;
      est.k = k; est.error = false;
      pintar();
    }
    root.addEventListener('click', function (e) {
      var t = e.target;
      var r = t.closest('.p-c');
      if (r && !t.closest('.p-pie')) elegir(r.getAttribute('data-c'));
    });
    root.addEventListener('keydown', function (e) {
      var r = e.target.closest && e.target.closest('[role="radio"]');
      if (!r || e.target !== r) return;
      var k = r.getAttribute('data-r');
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(k); return; }
      var dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      var vs = visibles(), i = -1;
      vs.forEach(function (x, j) { if (x.k === k) i = j; });
      var nx = vs[(i + dir + vs.length) % vs.length];
      elegir(nx.k);
      root.querySelector('[data-r="' + nx.k + '"]').focus();
    });
    if (elExtra) elExtra.addEventListener('change', function () { est.extra = elExtra.checked; pintar(); });

    function locPasos() {
      return [[['add_to_cart', CFG.loc], ['variation[0]', CFG.variante], ['quantity', String(unidades(est.k))]]];
    }
    function pasos() {
      var p;
      if (est.k === 'kit') {
        p = locPasos().concat([[['add_to_cart', CFG.kit.tarjeta], ['quantity', '1']],
          [['add_to_cart', CFG.keytag.id], ['variation[0]', CFG.keytag.variante], ['quantity', String(CFG.keytag.cant)]]]);
      } else if (esLoc) {
        p = locPasos();
      } else if (est.k === '1') {
        p = [[['add_to_cart', CFG.tarj], ['quantity', '1']]];
      } else {
        p = [[['add_to_cart', CFG.pack3Tarj.id],
          ['kit_selections', JSON.stringify([{ kit_component_id: CFG.pack3Tarj.componente, variant_id: CFG.pack3Tarj.variante, quantity: 3 }])],
          ['quantity', '1']]];
      }
      if (esTarj && est.extra) p.push([['add_to_cart', CFG.cargador.id], ['quantity', '1']]);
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
        var x = t.slice(i + 10), prof = 0, str = false, esc = false, fin = -1;
        for (var k = 0; k < x.length; k++) {
          var ch = x[k];
          if (str) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') str = false; continue; }
          if (ch === '"') str = true; else if (ch === '{') prof++; else if (ch === '}') { prof--; if (!prof) { fin = k + 1; break; } }
        }
        if (fin < 0) return null;
        var c = JSON.parse(x.slice(0, fin)), cuenta = {};
        (c.items || []).forEach(function (it) { cuenta[it.product_id] = (cuenta[it.product_id] || 0) + (+it.quantity || 0); });
        return cuenta;
      }).catch(function () { return null; });
    }
    // Lo que tiene que haber sumado el carrito por producto.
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
    function pixel(ps) {
      if (typeof window.fbq !== 'function') return;
      var ids = [];
      ps.forEach(function (c) { c.forEach(function (f) { if (f[0] === 'add_to_cart' && ids.indexOf(f[1]) < 0) ids.push(f[1]); }); });
      try { window.fbq('track', 'AddToCart', { value: totalTarjeta(), currency: 'ARS', content_ids: ids, content_type: 'product' }); } catch (e) {}
    }
    function agregar() {
      if (est.agregando) return;
      if (est.k === 'kit' && !kitVigente()) {
        var kc = root.querySelector('[data-c="kit"]'); if (kc) kc.remove();
        PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; }); est.k = '3'; pintar(); return;
      }
      est.agregando = true; est.error = false; pintar();
      var ps = pasos(), kit = est.k === 'kit', antes = null, nativo = typeof window.msCarrito === 'function';
      carritoServidor().then(function (a) {
        antes = a;
        if (nativo) return window.msCarrito(ps);
        var pr = Promise.resolve();
        ps.forEach(function (c) { pr = pr.then(function () { return post(c); }); });
        return pr;
      }).then(function () { return carritoServidor(); }).then(function (despues) {
        if (!completo(antes, despues, ps)) throw new Error('faltan pasos');
        pixel(ps);
        est.agregando = false; pintar();
        if (!nativo) location.href = '/comprar/';
      }).catch(function () { est.agregando = false; est.error = kit ? 'kit' : 'gen'; pintar(); });
    }
    elAdd.addEventListener('click', agregar);
    bBtn.addEventListener('click', agregar);

    // ---------- barra fija ----------
    function cookies() {
      var c = d.querySelector('.js-notification-cookie-banner');
      if (!c || c.offsetParent === null && getComputedStyle(c).position !== 'fixed') return 0;
      var cs = getComputedStyle(c);
      return cs.display === 'none' || cs.visibility === 'hidden' ? 0 : c.offsetHeight;
    }
    var fuera = false;
    function barra() {
      var movil = window.matchMedia('(max-width:767px)').matches;
      var mostrar = movil && fuera;
      bar.classList.toggle('on', mostrar);
      H.classList.toggle('msp-bar-on', mostrar);
      if (mostrar) { bar.style.bottom = cookies() + 'px'; H.style.setProperty('--msp-bh', bar.offsetHeight + 'px'); }
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        var r = es[es.length - 1];
        fuera = !r.isIntersecting && r.boundingClientRect.bottom < 0;
        barra();
      }).observe(elAdd);
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { H.classList.toggle('msp-sel', es[es.length - 1].isIntersecting); }).observe(root);
    }
    window.addEventListener('resize', barra);
    d.addEventListener('click', function () { setTimeout(barra, 80); }, true);

    pintar();
    window.msPacks = { montadoMs: Math.round(t0), estado: est, pasos: pasos, packs: PACKS };
    return true;
  }

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', function () { montar(); });
  else montar();
}();
