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
