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
    kit: { id: '387590981', precio: 149800, locs: 2, tarjs: 2 },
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
      { k: 'cargador', en: 'loc tarj', ord: { loc: 0, tarj: 1 }, conKit: 'loc', id: '375890360', url: '/productos/cargador-inalambrico-mysearch-83pei/', nombre: 'Cargador inalámbrico', corto: 'cargador', props: [], hoja: 2, respaldo: { lista: 23900, precio: 19900 } },
      { k: 'loc1', en: 'tarj', ord: { tarj: 2 }, id: '334471967', url: '/productos/localizador-mysearch/', nombre: 'Localizador MySearch', corto: 'localizador', props: ['Celular'], os: true, hoja: 3 }
    ],
    img: {
      loc: 'https://media.mysearchoficial.com/packs/loc-1.webp',
      loc2: 'https://media.mysearchoficial.com/packs/loc-2.webp',
      loc3: 'https://media.mysearchoficial.com/packs/loc-3.webp',
      tarj: 'https://media.mysearchoficial.com/packs/tarj-1.webp',
      tarj2: 'https://media.mysearchoficial.com/packs/tarj-2.webp',
      tarj3: 'https://media.mysearchoficial.com/packs/tarj-3.webp',
      kit: window.msViaje ? window.msViaje.img + 'kit.webp' : '',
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

    function kitVigente() { return !!window.msViaje; }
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
      pack('kit', 'Kit Viaje', 0, KITB, CFG.kit.precio, CFG.img.kit)
    ];
    function cinta(x) {
      var env = x.precio >= CFG.envio, cu = x.precio >= CFG.cuotas;
      var izq = x.k === '3' ? 'MÁS ELEGIDO' : '';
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
    // El kit viene marcado solo si se llega desde uno de sus enlaces (#kit).
    var delKit = kitVigente() && location.hash === '#kit';
    var est = { k: delKit ? 'kit' : '3', os: detectarOs(), osOk: esCelu(), mezcla: false, mix: [], accs: {}, mas: false, agregando: false, error: false };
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
    // El kit ya trae Key Tag. Y en el Localizador el cargador va solo con el kit, por las tarjetas.
    function cabe(c) { return est.k === 'kit' ? c.k !== 'keytag' : !(esLoc && c.conKit === 'loc'); }
    // Los cargados que tienen alguna variante con stock, en el orden de CFG.
    function accOfrecidos() {
      var r = [];
      lista().forEach(function (c) {
        var v = accVariante(c.k);
        if (v && cabe(c)) r.push({ clave: c.k, cfg: c, v: v, A: ACC[c.k] });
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
      var k = est.k, x = k === 'kit' ? 'el Kit Viaje' : nombre(+k);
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
      return k === 'kit' ? 'Kit Viaje' : nombre(+k);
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
      return porOrden(accOfrecidos().filter(function (a) { return a.cfg.hoja; })).slice(0, 3);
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
      var k = est.k, x = k === 'kit' ? 'Kit Viaje' : nombre(+k), o = osTexto();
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
    // ---------- llegada desde un enlace del kit ----------
    function irAlKit(suave) {
      var c = root.querySelector('.p-c.k');
      if (c) window.scrollTo({ top: Math.max(0, c.getBoundingClientRect().top + window.pageYOffset - 84), behavior: suave ? 'smooth' : 'auto' });
    }
    d.addEventListener('ms:kit', function () { elegir('kit'); irAlKit(!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)); });
    var nv = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (delKit && !(nv && nv.type === 'back_forward')) {
      // La página se sigue acomodando mientras carga: se corrige hasta que la persona toca algo.
      var quieto = false;
      ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (e) { window.addEventListener(e, function () { quieto = true; }, { passive: true, once: true }); });
      [0, 300, 800, 1500, 2500].forEach(function (t) { setTimeout(function () { if (!quieto) irAlKit(false); }, t); });
    }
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
