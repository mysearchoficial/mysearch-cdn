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
