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
    // Accesorios por uso. Precio, variantes y stock se leen de su ficha.
    acc: {
      auto: { id: '375889757', url: '/productos/funda-imantada-para-localizador-mysearch-1rekf/', nombre: 'Funda imantada', corto: 'funda', razon: 'Se pega sola a cualquier metal: auto, moto o camioneta', props: [] },
      llaves: { id: '334472124', url: '/productos/key-tag/', nombre: 'Key Tag', corto: 'Key Tag', razon: 'Va en las llaves, la mochila, la cartera o la valija', props: ['Color'], pref: 'Negro' },
      'mascota-perro': { id: '334472039', url: '/productos/collar-perro/', nombre: 'Collar para perro', corto: 'collar', razon: 'Soporte con tornillo: el localizador no se sale', props: ['Color', 'Talle'] },
      'mascota-gato': { id: '334472089', url: '/productos/collar-gato/', nombre: 'Collar para gato', corto: 'collar', razon: 'Soporte para tu localizador MySearch', props: ['Color'] }
    },
    img: {
      loc: 'https://acdn-us.mitiendanube.com/stores/007/481/104/products/pieza-1-portada-17a2c5d753519ee10417946976935073-240-0.webp',
      tarj: 'https://acdn-us.mitiendanube.com/stores/007/481/104/products/uc-7f9e7136cfdaa32cfe17949304044449-240-0.webp',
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

  function caer(e) {
    try { if (window.console) console.error('ficha-packs: se deja el formulario nativo', e); } catch (x) {}
    H.classList.remove('msp-on', 'msp-bar-on', 'msp-sel');
    [root, bar, st].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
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
    var KITD = CFG.kit.hasta.slice(8, 10) + '/' + CFG.kit.hasta.slice(5, 7);
    var PACKS = esLoc ? [
      pack('1', '1 localizador', '', L.precio, L.precio, CFG.img.loc, ''),
      pack('3', '3 localizadores', '', 3 * L.precio, 2 * L.precio, CFG.img.loc, ''),
      pack('kit', '3 localizadores<br>+ 1 tarjeta<br>+ 2 Key Tag', '', KITB, CFG.kit.precio, CFG.img.loc, '')
    ] : [
      pack('1', '1 tarjeta', '', T.precio, T.precio, CFG.img.tarj, ''),
      pack('3', '3 tarjetas', '', 3 * T.precio, CFG.pack3Tarj.precio, CFG.img.tarj, ''),
      pack('kit', 'Esta tarjeta<br>+ 3 localizadores<br>+ 2 Key Tag', '', KITB, CFG.kit.precio, CFG.img.tarj, '')
    ];
    PACKS.forEach(function (x) { if (x.ahorro > 0) x.etiqueta = 'Ahorrás ' + plata(x.ahorro) + ' · ' + x.pct + '%'; });
    var RIB = { '3': '<span>MÁS ELEGIDO</span><span>' + (esLoc ? '<em>3x2</em>' : '') + '<em>ENVÍO GRATIS</em></span>', kit: '<span>KIT BLACK FRIDAY</span><span><em>ENVÍO GRATIS</em></span>' };
    if (!kitVigente()) PACKS = PACKS.filter(function (x) { return x.k !== 'kit'; });

    // ---------- estado ----------
    function detectarOs() {
      var ua = navigator.userAgent || '';
      if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'iOS';
      return 'Android';
    }
    var est = { k: kitVigente() ? 'kit' : '3', os: detectarOs(), mezcla: false, mix: [], uso: null, masc: 'perro', acc: false, sel: {}, extra: false, agregando: false, error: false };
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

    // ---------- accesorio ----------
    function accClave() {
      if (est.uso === 'auto' || est.uso === 'llaves') return est.uso;
      if (est.uso === 'mascota') return 'mascota-' + est.masc;
      return null;
    }
    function accDisponibles(A) { return (A.vs || []).filter(function (v) { return v.disp; }); }
    function accVariante(clave) {
      var A = ACC[clave], c = CFG.acc[clave];
      if (!A || A.estado !== 'ok') return null;
      var vs = accDisponibles(A);
      if (!vs.length) return null;
      var m = vs.filter(function (v) {
        return c.props.every(function (_, i) { return est.sel[i] === undefined || v.o[i] === est.sel[i]; });
      })[0];
      var libre = c.props.every(function (_, i) { return est.sel[i] === undefined; });
      var p = libre && c.pref && vs.filter(function (v) { return v.o[0] === c.pref; })[0];
      return p || m || vs[0];
    }
    // Lo que se ofrece ahora: null si no hay nada que ofrecer.
    function accOfrecido() {
      var k = accClave();
      if (!k || !esLoc) return null;
      if (est.k === 'kit' && k === 'llaves') return null;
      var v = accVariante(k);
      return v ? { clave: k, cfg: CFG.acc[k], v: v, A: ACC[k] } : null;
    }
    function accActivo() { var o = accOfrecido(); return o && est.acc ? o : null; }
    function cargarAcc(k) {
      if (ACC[k]) return;
      var c = CFG.acc[k], o = ACC[k] = { estado: 'cargando' };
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
      }).catch(function () { o.estado = 'error'; }).then(function () { seg(pintar)(); });
    }

    // ---------- cuentas ----------
    function accTransf() { var a = accActivo(); return a ? a.v.transf : 0; }
    function accPrecio() { var a = accActivo(); return a ? a.v.precio : 0; }
    function cargTransf() { return esTarj && est.extra ? tr(CFG.cargador.precio) : 0; }
    function cargPrecio() { return esTarj && est.extra ? CFG.cargador.precio : 0; }
    function total() { return pk().transf + accTransf() + cargTransf(); }
    function totalTarjeta() { return pk().precio + accPrecio() + cargPrecio(); }
    function etiqueta() {
      var k = est.k, n = unidades(k);
      var x = k === 'kit' ? 'el kit' : esLoc ? (n === 1 ? '1 localizador' : '3 localizadores') : (k === '1' ? '1 tarjeta' : '3 tarjetas');
      var o = osTexto(), a = accActivo();
      return 'Agregar ' + x + (o ? ' · ' + o : '') + (a ? ' + ' + a.cfg.corto : '') + (esTarj && est.extra ? ' + cargador' : '');
    }

    // ---------- estilos ----------
    var AZ = '#13294b', LIMA = '#d6f367', R = '#E3262F', S = '#msp';
    var css =
      'html.msp-on form[data-store="product-form-' + ID + '"],html.msp-on .wigy-widget-bundle-cantidad,html.msp-on .app-23370_wigy-widget-bundle-cantidad{display:none!important}' +
      S + '{display:block;margin:0 0 18px;font-family:Inter,sans-serif;color:' + AZ + ';text-align:left;line-height:1.3;-webkit-tap-highlight-color:transparent}' +
      S + ' *{box-sizing:border-box}' +
      S + ' .p-h{margin:0 0 10px;font:800 17px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';letter-spacing:0;text-transform:none}' +
      S + ' .p-z{margin:14px 0 12px}' +
      S + ' .p-box{margin:0}' +
      S + ' .p-c{position:relative;margin:0 0 10px;border:2px solid #e3e1d8;border-radius:14px;overflow:hidden;background:#fff;color:' + AZ + '}' +
      S + ' .p-c.on{border-color:' + AZ + ';box-shadow:0 6px 18px rgba(19,41,75,.14)}' +
      S + ' .p-c.k{background:#0b0b0c;color:#fff;border-color:#3a2224}' +
      S + ' .p-c.k.on{border-color:' + R + ';box-shadow:0 6px 18px rgba(227,38,47,.25)}' +
      S + ' .p-c.g{background:#f3f2ee;color:#8a90a0;box-shadow:none}' +
      S + ' .p-c.g.on{border-color:#e3e1d8}' +
      S + ' .p-rib{display:flex;justify-content:space-between;align-items:center;gap:6px;background:' + AZ + ';color:#fff;padding:7px 12px;font:800 10.5px Inter,sans-serif;letter-spacing:.4px;text-transform:uppercase;white-space:nowrap}' +
      S + ' .p-c.k .p-rib{background:' + R + '}' +
      S + ' .p-rib span{display:flex;gap:4px}' +
      S + ' .p-rib em{font:800 10.5px Inter,sans-serif;font-style:normal;background:' + LIMA + ';color:' + AZ + ';border-radius:99px;padding:3px 8px;letter-spacing:.2px}' +
      S + ' .p-c.k .p-rib em{background:#0b0b0c;color:#fff}' +
      S + ' .p-hd{display:grid;grid-template-columns:20px 48px minmax(0,1fr) auto;column-gap:10px;row-gap:8px;align-items:center;padding:12px;cursor:pointer;outline:none}' +
      S + ' .p-c.g .p-hd{cursor:default}' +
      S + ' .p-hd:focus-visible{outline:3px solid #5b8def;outline-offset:-5px;border-radius:12px}' +
      S + ' .p-c.k .p-hd:focus-visible{outline-color:' + LIMA + '}' +
      S + ' .p-rd{width:20px;height:20px;border-radius:50%;border:1.5px solid #9aa3b5;display:flex;align-items:center;justify-content:center;background:#fff}' +
      S + ' .p-c.on .p-rd{border-color:' + AZ + '}' +
      S + ' .p-c.on .p-rd:after{content:"";width:10px;height:10px;border-radius:50%;background:' + AZ + '}' +
      S + ' .p-c.k .p-rd{border-color:#6b6f78;background:transparent}' +
      S + ' .p-c.k.on .p-rd{border-color:' + R + '}' +
      S + ' .p-c.k.on .p-rd:after{background:' + R + '}' +
      S + ' .p-c.g .p-rd{border-color:#c4c8d0}' +
      S + ' .p-c.g.on .p-rd:after{display:none}' +
      S + ' .p-im{position:relative;display:block;width:48px;height:48px;border-radius:10px;border:1px solid #e3e1d8;background:#fff center/contain no-repeat;overflow:hidden}' +
      S + ' .p-c.g .p-im{opacity:.5}' +
      S + ' .p-im b{position:absolute;right:0;bottom:0;background:' + AZ + ';color:#fff;font:800 10px Inter,sans-serif;padding:2px 5px;border-radius:7px 0 0 0}' +
      S + ' .p-m{min-width:0}' +
      S + ' .p-m b{display:block;font:700 14.5px "Plus Jakarta Sans",Inter,sans-serif;line-height:1.3}' +
      S + ' .p-c.k .p-m{grid-column:2 / 4}' +
      S + ' .p-c.k .p-m b{font-size:15px}' +
      S + ' .p-m small{display:block;margin-top:2px;font:500 12px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-pr{text-align:right;line-height:1.15;white-space:nowrap}' +
      S + ' .p-pr small{display:block;font:500 11px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-pr strong{display:block;font:800 22px "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums;color:' + AZ + '}' +
      S + ' .p-pr s{display:block;text-decoration:none;margin-top:2px;font:500 11.5px Inter,sans-serif;font-variant-numeric:tabular-nums;color:#5d6678}' +
      S + ' .p-c.k .p-pr small,' + S + ' .p-c.k .p-pr s{color:#b9bdc6}' +
      S + ' .p-c.k .p-pr strong{color:#fff}' +
      S + ' .p-c.g .p-pr strong{font:700 14px Inter,sans-serif;color:#8a90a0}' +
      S + ' .p-fo{grid-column:2 / -1;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}' +
      S + ' .p-ah{display:inline-block;max-width:100%;margin-left:auto;background:' + LIMA + ';color:' + AZ + ';font:800 11.5px Inter,sans-serif;border-radius:99px;padding:4px 10px;white-space:nowrap}' +
      S + ' .p-c.k .p-ah{background:' + R + ';color:#fff}' +
      S + ' .p-th{display:flex;align-items:center;gap:4px}' +
      S + ' .p-th i{display:block;width:36px;height:32px;border-radius:9px;border:1px solid #2a2c31;background:#fff center/contain no-repeat}' +
      S + ' .p-th b{font-size:12px}' +
      S + ' .p-pie{display:none;background:#fff;color:' + AZ + ';border-top:1px solid #e6e8ee;padding:12px 14px 14px}' +
      S + ' .p-c.on .p-pie{display:block}' +
      S + ' .p-pie:empty{display:none!important}' +
      // celular, como combo-os.js
      S + ' .p-ql{margin:0 0 8px;font:700 13px Inter,sans-serif;color:' + AZ + '}' +
      S + ' .p-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
      S + ' .p-seg button{display:flex;align-items:center;justify-content:center;gap:8px;min-width:0;height:46px;margin:0;padding:0 6px;border:1.5px solid #d5d9e2;border-radius:10px;background:#fff;color:' + AZ + ';font:700 15px Inter,sans-serif;line-height:1.1;cursor:pointer}' +
      S + ' .p-seg button img{flex:none;width:22px;height:22px}' +
      S + ' .p-seg button span{display:block;min-width:0;text-align:left}' +
      S + ' .p-seg button small{display:block;margin-top:1px;font:500 10.5px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-seg button[aria-pressed=true]{background:' + AZ + ';border-color:' + AZ + ';color:#fff}' +
      S + ' .p-seg button[aria-pressed=true] small{color:#d7deea}' +
      S + ' .p-c.k .p-seg button[aria-pressed=true]{background:#0b0b0c;border-color:#0b0b0c}' +
      S + ' .p-seg button:disabled{background:#eceae4;border-color:#e3e1d8;color:#8a90a0;cursor:default}' +
      S + ' .p-seg button:disabled img{opacity:.45}' +
      S + ' .p-seg button:focus-visible,' + S + ' .p-chips button:focus-visible,' + S + ' .p-lk:focus-visible,' + S + ' .p-pl button:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      S + ' .p-u{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #f0f1f4}' +
      S + ' .p-u:first-of-type{border-top:0}' +
      S + ' .p-u>span{font:600 13.5px Inter,sans-serif;white-space:nowrap}' +
      S + ' .p-pl{display:inline-flex;background:#f1f3f7;border-radius:999px;padding:3px}' +
      S + ' .p-pl button{min-width:0;margin:0;padding:7px 14px;border:0;border-radius:999px;background:transparent;color:' + AZ + ';font:700 13px Inter,sans-serif;cursor:pointer}' +
      S + ' .p-pl button[aria-pressed=true]{background:' + AZ + ';color:#fff}' +
      S + ' .p-c.k .p-pl button[aria-pressed=true]{background:#0b0b0c}' +
      S + ' .p-pl button:disabled{color:#8a90a0;cursor:default}' +
      S + ' .p-pl button small{display:block;font:500 10px Inter,sans-serif}' +
      S + ' .p-lk{display:block;margin:10px 0 0;padding:4px 0;border:0;background:none;color:' + AZ + ';font:600 12.5px Inter,sans-serif;text-decoration:underline;text-align:left;cursor:pointer}' +
      // uso y accesorio
      S + ' .p-chips{display:flex;flex-wrap:wrap;gap:8px}' +
      S + ' .p-chips button{min-width:0;height:40px;margin:0;padding:0 14px;border:1.5px solid #d5d9e2;border-radius:999px;background:#fff;color:' + AZ + ';font:700 14px Inter,sans-serif;cursor:pointer}' +
      S + ' .p-chips button[aria-pressed=true]{border-color:' + AZ + ';background:' + AZ + ';color:#fff}' +
      S + ' .p-chips.s{margin:10px 0 0}' +
      S + ' .p-chips.s button{height:34px;font-size:13px}' +
      S + ' .p-ar{display:block;margin:10px 0 0;border:2px solid #e3e1d8;border-radius:14px;background:#fff;overflow:hidden}' +
      S + ' .p-ar.on{border-color:' + AZ + ';box-shadow:0 6px 18px rgba(19,41,75,.14)}' +
      S + ' .p-ar label{display:grid;grid-template-columns:22px 44px minmax(0,1fr) auto;column-gap:10px;align-items:center;padding:10px 12px;cursor:pointer}' +
      S + ' .p-ar input{width:22px;height:22px;margin:0;accent-color:' + AZ + ';cursor:pointer}' +
      S + ' .p-ar .p-im{width:44px;height:44px}' +
      S + ' .p-ar b{display:block;font:700 14.5px "Plus Jakarta Sans",Inter,sans-serif}' +
      S + ' .p-ar small{display:block;margin-top:2px;font:500 12px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-ar .p-ap{text-align:right;white-space:nowrap}' +
      S + ' .p-ar .p-ap strong{display:block;font:800 17px "Plus Jakarta Sans",Inter,sans-serif;font-variant-numeric:tabular-nums}' +
      S + ' .p-vs{display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 10px 54px}' +
      S + ' .p-vs label{display:flex;align-items:center;gap:6px;padding:0;cursor:default;font:600 12px Inter,sans-serif;color:#5d6678;grid-template-columns:none}' +
      S + ' .p-vs select{height:36px;max-width:100%;border:1.5px solid #d5d9e2;border-radius:8px;padding:0 8px;background:#fff;color:' + AZ + ';font:600 14px Inter,sans-serif}' +
      S + ' .p-nota{margin:10px 0 0;font:500 13px Inter,sans-serif;color:#5d6678}' +
      S + ' .p-nota a{color:' + AZ + ';font-weight:600}' +
      S + ' .p-x{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:11px 12px;border:2px solid #e3e1d8;border-radius:14px;background:#fff;font:600 13.5px Inter,sans-serif;cursor:pointer}' +
      S + ' .p-x input{flex:none;width:22px;height:22px;margin:0;accent-color:' + AZ + ';cursor:pointer}' +
      S + ' .p-x span{flex:1;min-width:0}' +
      S + ' .p-x b{flex:none;font-weight:800}' +
      S + ' .p-add{display:block;width:100%;min-height:56px;margin:0;padding:8px 12px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 17px Inter,sans-serif;line-height:1.2;cursor:pointer;letter-spacing:0;box-shadow:0 6px 16px rgba(19,41,75,.22)}' +
      S + ' .p-add:disabled{opacity:.65;cursor:default}' +
      S + ' .p-add:focus-visible{outline:3px solid #5b8def;outline-offset:2px}' +
      S + ' .p-err{margin:10px 0 0;padding:10px 12px;border-radius:10px;background:#fdecee;color:#a3121c;font:700 13.5px Inter,sans-serif}' +
      '@media(max-width:374px){' +
        S + ' .p-hd{column-gap:8px;padding:11px 9px}' + S + ' .p-im{width:42px;height:42px}' + S + ' .p-m b{font-size:13.5px}' +
        S + ' .p-pr strong{font-size:19px}' + S + ' .p-rib{font-size:9.5px;letter-spacing:.2px;padding:6px 9px}' + S + ' .p-rib em{font-size:9.5px;padding:3px 6px}' +
        S + ' .p-seg button{font-size:14px}' + S + ' .p-pl button{padding:6px 11px}' +
        S + ' .p-ar label{column-gap:8px;padding:9px}' + S + ' .p-vs{padding-left:9px}' +
      '}' +
      // barra fija (celular)
      '#msp-bar{display:none}' +
      '@media(max-width:767px){' +
        '#msp-bar{position:fixed;left:0;right:0;bottom:0;z-index:1000;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#faf8f3;border-top:2px solid ' + AZ + ';box-shadow:0 -6px 20px rgba(19,41,75,.08);font-family:Inter,sans-serif;box-sizing:border-box;transform:translateY(120%);visibility:hidden;transition:transform .2s}' +
        '#msp-bar.on{transform:none;visibility:visible}' +
        '#msp-bar.k{background:#0b0b0c;border-top-color:' + R + '}#msp-bar.k small,#msp-bar.k strong{color:#fff}' +
        '#msp-bar>div{min-width:0}' +
        '#msp-bar small{display:block;font:700 12px Inter,sans-serif;color:' + AZ + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '#msp-bar strong{display:block;margin-top:2px;font:800 20px "Plus Jakarta Sans",Inter,sans-serif;color:' + AZ + ';white-space:nowrap}' +
        '#msp-bar button{flex:none;height:46px;margin:0;padding:0 18px;border:0;border-radius:14px;background:' + AZ + ';color:#fff;font:700 15px Inter,sans-serif;cursor:pointer;white-space:nowrap}#msp-bar.k button{background:' + R + '}' +
        '#msp-bar button:disabled{opacity:.65}' +
        'html.msp-bar-on .btn-whatsapp,html.msp-bar-on .js-btn-fixed-bottom{transform:translateY(calc(-1 * var(--msp-bh,0px)))}' +
        'html.msp-sel:not(.msp-bar-on) .btn-whatsapp,html.msp-sel:not(.msp-bar-on) .js-btn-fixed-bottom{opacity:0;pointer-events:none}' +
      '}' +
      '@media(max-width:374px){#msp-bar{gap:8px;padding-left:12px;padding-right:12px}#msp-bar strong{font-size:18px}#msp-bar button{padding:0 12px;font-size:14px}}';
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
        (kit ? '' : '<span class="p-im" style="background-image:url(' + x.thumb + ')">' + (n > 1 ? '<b>x' + n + '</b>' : '') + '</span>') +
        '<div class="p-m"><b>' + x.titulo + '</b></div>' +
        '<div class="p-pr"></div>' +
        (x.etiqueta || kit ? '<div class="p-fo">' +
          (kit ? '<div class="p-th"><i style="background-image:url(' + CFG.img.loc + ')"></i><b>+</b><i style="background-image:url(' + CFG.img.tarj + ')"></i><b>+</b><i style="background-image:url(' + CFG.img.key + ')"></i></div>' : '') +
          (x.etiqueta ? '<span class="p-ah">' + x.etiqueta + '</span>' : '') + '</div>' : '') +
        '</div><div class="p-pie"></div></div>';
    });
    h += '</div>';
    if (esTarj) h += '<label class="p-x"><input type="checkbox" id="msp-extra"><span>Sumá el cargador inalámbrico</span><b>' + plata(CFG.cargador.precio) + '</b></label>';
    if (esLoc) h += '<div class="p-z" id="msp-u"></div>';
    h += '<button type="button" class="p-add" id="msp-add"></button><div id="msp-err" role="alert"></div>';
    root.innerHTML = h;
    form.parentNode.insertBefore(root, form);

    bar = d.createElement('div');
    bar.id = 'msp-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Pack elegido');
    bar.innerHTML = '<div><small></small><strong></strong></div><button type="button">Agregar</button>';
    d.body.appendChild(bar);

    var elAdd = root.querySelector('#msp-add'), elErr = root.querySelector('#msp-err'), elExtra = root.querySelector('#msp-extra');
    var elU = root.querySelector('#msp-u');
    var bSm = bar.querySelector('small'), bPr = bar.querySelector('strong'), bBtn = bar.querySelector('button');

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
      var c = otros ? cuenta(otros) : null;
      return '<div class="' + (act === 'mos' ? 'p-pl' : 'p-seg') + '" role="group" aria-label="' + (act === 'mos' ? 'Localizador ' + (i + 1) : 'Celular') + '">' + CFG.os.map(function (x) {
        var o = x[0], nota = '', ok;
        if (otros) ok = cap(o) >= c[o] + 1; else ok = cap(o) >= n;
        if (!ok) nota = !SO[o].disp || cap(o) === 0 ? 'Sin stock' : 'Quedan ' + cap(o);
        var tx = x[1] + (nota ? '<small>' + nota + '</small>' : '');
        return '<button type="button" data-act="' + act + '" data-v="' + o + '" data-i="' + i + '" data-f="' + act + i + o + '" aria-pressed="' + (valor === o ? 'true' : 'false') + '"' + (ok ? '' : ' disabled') + '>' +
          (act === 'mos' ? tx : '<img src="' + CFG.img.app[o] + '" alt=""><span>' + tx + '</span>') + '</button>';
      }).join('') + '</div>';
    }
    function htmlCelular() {
      var n = nLoc(est.k);
      if (!n) return '';
      if (est.mezcla && n === 3) {
        var s = '<p class="p-ql">¿Para qué celular es cada uno?</p>';
        for (var i = 0; i < 3; i++) s += '<div class="p-u"><span>Localizador ' + (i + 1) + '</span>' + botonesOs('mos', est.mix[i], i) + '</div>';
        return s + '<button type="button" class="p-lk" data-act="unica" data-f="unica">‹ Mismo celular para todos</button>';
      }
      return '<p class="p-ql">¿Qué celular usás?</p>' + botonesOs('os', est.os, -1) +
        (n === 3 && hayTotal(3) && OSV.every(function (o) { return cap(o) > 0; }) ? '<button type="button" class="p-lk" data-act="cada" data-f="cada">¿En casa hay iPhone y Android? Elegí uno por uno ›</button>' : '');
    }
    function htmlUso() {
      var U = [['auto', 'Auto'], ['llaves', 'Llaves/mochila'], ['mascota', 'Mascota'], ['billetera', 'Billetera']];
      var s = '<p class="p-ql">¿Dónde lo vas a usar?</p><div class="p-chips" role="group" aria-label="Uso">' + U.map(function (u) {
        return '<button type="button" data-act="uso" data-v="' + u[0] + '" data-f="uso' + u[0] + '" aria-pressed="' + (est.uso === u[0] ? 'true' : 'false') + '">' + u[1] + '</button>';
      }).join('') + '</div>';
      if (est.uso === 'mascota') {
        s += '<div class="p-chips s" role="group" aria-label="Mascota">' + [['perro', 'Perro'], ['gato', 'Gato']].map(function (m) {
          return '<button type="button" data-act="masc" data-v="' + m[0] + '" data-f="masc' + m[0] + '" aria-pressed="' + (est.masc === m[0] ? 'true' : 'false') + '">' + m[1] + '</button>';
        }).join('') + '</div>';
      }
      if (est.uso === 'billetera') {
        return s + '<p class="p-nota">Para la billetera hay una más finita: la <a href="/productos/tarjeta-localizadora-mysearch-1pxep/">Tarjeta Localizadora</a>.</p>';
      }
      var k = accClave();
      if (!k) return s;
      var A = ACC[k], c = CFG.acc[k];
      if (est.k === 'kit' && k === 'llaves') return s + '<p class="p-nota">El kit ya trae 2 Key Tag.</p>';
      if (!A || A.estado === 'cargando') return s + '<p class="p-nota">Buscando ' + esc(c.nombre.toLowerCase()) + '…</p>';
      if (A.estado === 'error') return s;
      var o = accOfrecido();
      if (!o) return s + '<p class="p-nota">Por ahora no hay stock de ' + esc(c.nombre.toLowerCase()) + '.</p>';
      var v = o.v, im = A.img ? 'background-image:url(' + esc(A.img) + ')' : '';
      s += '<div class="p-ar' + (est.acc ? ' on' : '') + '"><label><input type="checkbox" data-act="tilde" data-f="tilde"' + (est.acc ? ' checked' : '') + '>' +
        '<span class="p-im" style="' + im + '"></span><span><b>' + esc(c.nombre) + '</b><small>' + esc(c.razon) + '</small></span>' +
        '<span class="p-ap"><strong>+' + plata(v.transf) + '</strong><small>' + plata(v.precio) + ' con tarjeta</small></span></label>';
      var vs = accDisponibles(A), sel = '';
      c.props.forEach(function (nom, i) {
        var vals = []; vs.forEach(function (x) { if (x.o[i] && vals.indexOf(x.o[i]) < 0) vals.push(x.o[i]); });
        if (vals.length < 2) return;
        sel += '<label>' + esc(nom) + '<select data-act="var" data-i="' + i + '" data-f="var' + i + '">' + vals.map(function (x) {
          return '<option value="' + esc(x) + '"' + (v.o[i] === x ? ' selected' : '') + '>' + esc(x) + '</option>';
        }).join('') + '</select></label>';
      });
      return s + (sel ? '<div class="p-vs">' + sel + '</div>' : '') + '</div>';
    }
    function htmlPrecio(x) {
      if (sinStock(x.k)) return '<strong>Sin stock</strong>';
      return '<small>por transferencia</small><strong>' + plata(x.transf) + '</strong><s>' + plata(x.precio) + ' con tarjeta</s>';
    }

    // ---------- pintar ----------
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
        ponerHtml(pie, on && !g && nLoc(k) ? htmlCelular() : '');
      });
      root.classList.toggle('k', est.k === 'kit');
      if (elU) ponerHtml(elU, htmlUso());
      if (elExtra) elExtra.checked = est.extra;
      var tot = total();
      elAdd.disabled = est.agregando || sinActual; elAdd.setAttribute('aria-busy', est.agregando ? 'true' : 'false');
      elAdd.textContent = sinActual ? 'Sin stock' : est.agregando ? 'Agregando…' : etiqueta();
      var msg = est.error ? '<p class="p-err">' + (est.error === 'kit' ? 'No pudimos agregar todo el kit, revisá el carrito' : 'No pudimos agregarlo, probá de nuevo') + '</p>' : '';
      ponerHtml(elErr, msg);
      var nom = (est.k === 'kit' ? 'Kit' : sel.titulo) + (osTexto() ? ' · ' + osTexto() : '') + (accActivo() ? ' + ' + accActivo().cfg.corto : '') + (esTarj && est.extra ? ' + cargador' : '');
      var fb = est.k + nom + tot + est.agregando + sinActual;
      if (fb !== ultimo) {
        ultimo = fb;
        bar.className = (est.k === 'kit' ? 'k ' : '') + (bar.className.indexOf('on') > -1 ? 'on' : '');
        bSm.textContent = nom; bPr.textContent = plata(tot);
        bBtn.disabled = est.agregando || sinActual; bBtn.textContent = est.agregando ? 'Agregando…' : sinActual ? 'Sin stock' : 'Agregar';
      }
      var e = JSON.stringify(elegidoBase());
      if (e !== ultimoEl) { var primera = !ultimoEl; ultimoEl = e; if (!primera) emitir('cambio', elegido()); }
    }

    // ---------- contrato ----------
    var oyentes = { cambio: [], agregado: [] };
    function emitir(ev, dato) { (oyentes[ev] || []).forEach(function (f) { try { f(dato); } catch (e) {} }); }
    function elegidoBase() {
      var a = accActivo();
      return { producto: esLoc ? 'localizador' : 'tarjeta', pack: est.k, unidades: unidades(est.k), os: cuenta(osLista()),
        uso: est.uso ? (est.uso === 'mascota' ? 'mascota-' + est.masc : est.uso) : null,
        accesorio: a ? { id: a.cfg.id, variante: a.v.id } : null, cargador: !!(esTarj && est.extra),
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
      try { if (est.uso) localStorage.setItem('msuso', est.uso === 'mascota' ? 'mascota-' + est.masc : est.uso); else localStorage.removeItem('msuso'); } catch (e) {}
    }
    function usoCambio() {
      est.acc = false; est.sel = {};
      var k = accClave(); if (k && esLoc) cargarAcc(k);
      guardarUso();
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
        else if (a === 'uso') { est.uso = est.uso === v ? null : v; usoCambio(); }
        else if (a === 'masc') { est.masc = v; usoCambio(); }
        else return;
        est.error = false; pintar(); return;
      }
      var r = t.closest && t.closest('.p-c');
      if (r && !t.closest('.p-pie')) elegir(r.getAttribute('data-c'));
    }));
    root.addEventListener('change', seg(function (e) {
      var t = e.target;
      if (t.getAttribute('data-act') === 'tilde') { est.acc = t.checked; pintar(); }
      else if (t.getAttribute('data-act') === 'var') { est.sel[+t.getAttribute('data-i')] = t.value; pintar(); }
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
    if (elExtra) elExtra.addEventListener('change', seg(function () { est.extra = elExtra.checked; pintar(); }));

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
      var a = accActivo();
      if (a) {
        var s = [['add_to_cart', a.cfg.id]];
        a.v.o.forEach(function (x, i) { if (x) s.push(['variation[' + i + ']', x]); });
        s.push(['quantity', '1']);
        p.push(s);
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
      var ps = pasos(), kit = est.k === 'kit', antes = null, nativo = typeof window.msCarrito === 'function', ev = elegido(), val = totalTarjeta();
      est.agregando = true; est.error = false; pintar();
      carritoServidor().then(function (a) {
        antes = a;
        if (nativo) return window.msCarrito(ps);
        var pr = Promise.resolve();
        ps.forEach(function (c) { pr = pr.then(function () { return post(c); }); });
        return pr;
      }).then(function () { return carritoServidor(); }).then(function (despues) {
        if (!completo(antes, despues, ps)) throw new Error('faltan pasos');
        pixel(ps, val);
        est.agregando = false; pintar(); emitir('agregado', ev);
        if (!nativo) location.href = '/comprar/';
      }).catch(function () { est.agregando = false; est.error = kit ? 'kit' : 'gen'; try { pintar(); } catch (e) { caer(e); } });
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
    var fuera = false;
    function barra() {
      if (!bar.parentNode) return;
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
