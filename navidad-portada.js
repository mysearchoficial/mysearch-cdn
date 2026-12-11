/* My Search · Navidad: portada del kit. Una caja de regalo que se abre y de la que salen los 6 productos.
   Corre solo con window.msNuevo, en la home, del 01/12 al 31/12/2026 (hora argentina); el 01/01 se apaga solo.
   - Cada cara de la caja se proyecta a mano (vista paralela) y se escribe como matrix() 2D: no hay preserve-3d, así que
     el orden de las capas lo decide este archivo y no el navegador.
   - Al terminar empieza la nieve (un canvas, se frena fuera de pantalla y se apaga sola si el equipo no da) y el trineo
     pasa una vez por visita, lejos, por detrás de la caja.
   - Con movimiento reducido la caja aparece abierta y quieta, sin nieve ni trineo. Con ahorro de datos, sin nieve ni trineo.
   - Si falla una imagen o el armado, se saca todo y queda el carrusel de siempre.
   Lo genera navidad/v3/a_tienda.py desde la maqueta. Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  'use strict';
  if (!window.msNuevo || !window.requestAnimationFrame || !window.Promise) return;
  if (location.pathname !== '/' && location.pathname !== '') return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msnd-css')) return;
  var ahora = +window.msAhora || Date.now();
  if (ahora < Date.parse('2026-12-01T00:00:00-03:00') || ahora >= Date.parse('2027-01-01T00:00:00-03:00')) return;
  var IMG = 'https://media.mysearchoficial.com/explica/navidad-v3-', KIT = '/productos/localizador-mysearch/';
  var PRECIO = 149800, TRANSF = 134820, ANTES = 210060, PCT = 36;
  var quieto = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var css =
    '#msnd-hero{--h-fondo:#F1EADC;--h-piso:#E9E0CF;--h-tinta:#13294b;--h-tinta2:#4b5870;position:relative;background:var(--h-fondo);color:var(--h-tinta);font-family:Inter,system-ui,sans-serif}' +
    '#msnd-hero .hx-fijo{position:relative;overflow:hidden}' +
    '#msnd-hero .hx-in{position:relative;max-width:1180px;margin:0 auto;padding:40px 18px 0;box-sizing:border-box}' +
    '#msnd-hero .hx-tx{position:relative;z-index:3}' +
    '#msnd-hero .hx-fila{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:0 0 12px}' +
    '#msnd-hero .hx-et{background:#E3262F;color:#fff;font:800 11px/1 Inter,sans-serif;letter-spacing:.6px;padding:7px 9px;border-radius:4px}' +
    '#msnd-hero .hx-dias{font:600 12.5px/1 Inter,sans-serif}' +
    '#msnd-hero .hx-dias b{font-family:"Plus Jakarta Sans",Inter,sans-serif;font-weight:800}' +
    '#msnd-hero h2{margin:0;font:700 34px/1.04 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.035em;text-wrap:balance}' +
    '#msnd-hero .hx-baj{margin:10px 0 0;font-size:15px;line-height:1.42;color:var(--h-tinta2);max-width:24em}' +
    '#msnd-hero .hx-cta{display:flex;align-items:center;gap:14px;margin-top:16px}' +
    '#msnd-hero .hx-bt{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 24px;border-radius:12px;background:#13294b;color:#fff;text-decoration:none;font:700 16px/1 "Plus Jakarta Sans",Inter,sans-serif;white-space:nowrap}' +
    '#msnd-hero .hx-pr{font-size:12px;line-height:1.3;color:var(--h-tinta2)}' +
    '#msnd-hero .hx-pr del{display:block;font-weight:600;color:var(--h-tinta2);opacity:.75}' +
    '#msnd-hero .hx-pr b{display:block;font:800 19px/1.1 "Plus Jakarta Sans",Inter,sans-serif;color:var(--h-tinta)}' +
    '#msnd-hero .hx-esc{position:relative;height:340px;margin:0 -18px;z-index:1}' +
    '#msnd-hero .hx-st{position:absolute;left:0;top:0;width:0;height:0}' +
    '#msnd-hero .hx-st>*,#msnd-hero .hx-g>*{position:absolute;left:0;top:0;transform-origin:0 0;backface-visibility:hidden}' +
    '#msnd-hero .hx-g{position:absolute;left:0;top:0;width:0;height:0}' +
    '#msnd-hero .hx-c{overflow:hidden;will-change:transform;background-color:var(--c)}' +
    '#msnd-hero .hx-c::before{content:"";position:absolute;inset:0;background:var(--papel-dib,none);background-size:26px}' +
    '#msnd-hero .hx-c.int::before{display:none}' +
    '#msnd-hero .hx-c::after{content:"";position:absolute;inset:0;background:var(--luz,none)}' +
    '#msnd-hero .hx-c i{position:absolute;background:var(--k);box-shadow:inset 2px 0 0 -1px rgba(0,0,0,.16),inset -2px 0 0 -1px rgba(0,0,0,.16)}' +
    '#msnd-hero .hx-c i.h{box-shadow:inset 0 2px 0 -1px rgba(0,0,0,.16),inset 0 -2px 0 -1px rgba(0,0,0,.16)}' +
    '#msnd-hero .hx-p{display:block;max-width:none;will-change:transform}' +
    '#msnd-hero .hx-so{background:radial-gradient(closest-side,rgba(40,24,14,.5),rgba(40,24,14,.22) 55%,rgba(40,24,14,0));will-change:opacity}' +
    '#msnd-hero .hx-piso{filter:blur(14px);background:rgba(58,38,22,.42)}' +
    '#msnd-hero .hx-piso.c{filter:blur(5px);background:rgba(40,24,14,.5)}' +
    '#msnd-hero .hx-st svg{overflow:visible;display:block}' +
    '@media(min-width:768px){#msnd-hero .hx-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);align-items:center;min-height:540px;padding:0 30px}' +
    '#msnd-hero h2{font-size:54px}' +
    '#msnd-hero .hx-baj{font-size:17px;margin-top:16px}' +
    '#msnd-hero .hx-cta{margin-top:24px;gap:18px}' +
    '#msnd-hero .hx-bt{min-height:54px;padding:0 28px;font-size:17px}' +
    '#msnd-hero .hx-pr{font-size:13px}' +
    '#msnd-hero .hx-pr b{font-size:23px}' +
    '#msnd-hero .hx-esc{height:540px;margin:0}' +
    '}' +
    '@media(min-width:1600px){#msnd-hero .hx-in{min-height:620px;max-width:1320px}' +
    '#msnd-hero .hx-esc{height:620px}' +
    '#msnd-hero h2{font-size:64px}' +
    '}' +
    '#msnd-hero .hx-esc::before{content:"";position:absolute;left:52%;top:78%;width:150%;height:74%;transform:translate(-50%,-50%);background:radial-gradient(closest-side,#FBF7EF,rgba(251,247,239,0));pointer-events:none}' +
    '#msnd-hero{--h-fondo:#0F2040;--h-tinta:#fff;--h-tinta2:#C5CEDD}' +
    '#msnd-hero .hx-esc::before{background:radial-gradient(closest-side,#4A6CA3,rgba(62,92,143,.55) 45%,rgba(51,80,127,0))}' +
    '#msnd-hero .hx-piso{background:rgba(4,10,24,.62)}' +
    '#msnd-hero .hx-piso.c{background:rgba(3,8,20,.7)}' +
    '#msnd-hero .hx-so{background:radial-gradient(closest-side,rgba(3,8,20,.75),rgba(3,8,20,.35) 55%,rgba(3,8,20,0))}' +
    '#msnd-hero .hx-bt{background:#E3262F}' +
    '@media(min-width:768px){#msnd-hero .hx-esc::before{width:120%}' +
    '}' +
    '#msnd-hero .hx-nv{position:absolute;left:0;top:0;width:100%;height:100%;z-index:2;pointer-events:none;opacity:0;transition:opacity 1.2s}' +
    '#msnd-hero .hx-c.int.sello::before{display:block;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%3E%3Cg fill=\'none\' stroke=\'%23A8162A\' stroke-width=\'1\' opacity=\'.2\'%3E%3Cpath d=\'M8 4a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S12 11 12 8a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'8\' cy=\'8\' r=\'1.3\'/%3E%3Cpath d=\'M24 20a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S28 27 28 24a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'24\' cy=\'24\' r=\'1.3\'/%3E%3C/g%3E%3C/svg%3E");transform:scaleY(-1)}' +
    '#msnd-hero .hx-tri{--tw:108px;--y0:505px;--y1:425px;position:absolute;inset:0;overflow:hidden;z-index:0;pointer-events:none;color:#A9BEDF}' +
    '#msnd-hero .hx-tri>div{position:absolute;left:0;top:0;width:var(--tw);opacity:0;will-change:transform}' +
    '#msnd-hero .hx-tri svg{display:block;width:100%;height:auto;position:relative}' +
    '#msnd-hero .hx-tri .nz{fill:#FF5A5F}' +
    '#msnd-hero .hx-tri .es{position:absolute;right:97%;top:44%;width:80%;fill:#FFE2A0}' +
    '#msnd-hero .hx-tri.va>div{animation:hx-tri 7.5s cubic-bezier(.35,.1,.6,.95) forwards}' +
    '@keyframes hx-tri{0%{opacity:0;transform:translate3d(calc(var(--tw) * -1.1),var(--y0),0) rotate(-6deg) scale(.82)}8%{opacity:1}50%{transform:translate3d(46vw,calc(var(--y1) + 6px),0) rotate(-4deg) scale(.93)}94%{opacity:1}100%{opacity:0;transform:translate3d(104vw,var(--y1),0) rotate(2deg) scale(1)}}' +
    '@media(min-width:768px){#msnd-hero .hx-tri{--tw:150px}' +
    '#msnd-hero .hx-tri.va>div{animation-duration:11s}' +
    '}' +
    '#msnd-hero .hx-gor{position:absolute;pointer-events:none;transform-origin:50% 90%}' +
    '#msnd-hero{--papel:#B3182B;--papel-luz:#C8263A;--papel-som:#860F20;--cinta:#F4EEE2;--cinta-som:#D6CAB3;--crema:#F4EEE2;--crema-som:#E6DDCB;--papel-dib:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%3E%3Cg fill=\'none\' stroke=\'%23F4EEE2\' stroke-width=\'1\' opacity=\'.13\'%3E%3Cpath d=\'M8 4a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S12 11 12 8a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'8\' cy=\'8\' r=\'1.3\'/%3E%3Cpath d=\'M5.5 16.5h5\'/%3E%3Cpath d=\'M24 20a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S28 27 28 24a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'24\' cy=\'24\' r=\'1.3\'/%3E%3C/g%3E%3C/svg%3E");--sobre-cinta:#13294b;--btn-kit:#F4EEE2;--btn-kit-fg:#13294b;--sel:#13294b;--ahorro-fg:#B3182B;--rd:#F4EEE2;--mono-sombra:rgba(70,8,20,.38);}' +
    'html.msnd .section-slider-home{display:none!important}' +
    '#msnd-hero{order:0;margin:0;overflow:hidden}' +
    '#msnd-hero *{box-sizing:border-box}' +
    '#msnd-hero .hx-in{padding-top:54px}' +
    '#msnd-hero h2{color:var(--h-tinta);text-transform:none;font-weight:700}' +
    '#msnd-hero .hx-bt,#msnd-hero .hx-bt:hover{color:#fff!important;text-decoration:none!important}' +
    '#msnd-hero .hx-bt{transition:background-color .16s,transform .16s}' +
    '#msnd-hero .hx-bt:hover{background:#C91F27}' +
    '#msnd-hero .hx-bt:active{transform:scale(.98)}' +
    '#msnd-hero .hx-bt:focus-visible{outline:2px solid #fff;outline-offset:3px}' +
    '#msnd-hero .hx-p,#msnd-hero .hx-st img{height:auto;border:0;margin:0}' +
    '#msnd-hero .hx-dias{white-space:nowrap}' +
    '@media(max-width:767px){#msnd-hero .hx-nav{display:none}}' +
    '@media(max-width:374px){#msnd-hero h2{font-size:31px}#msnd-hero .hx-bt{padding:0 18px}}' +
    '@media(min-width:768px){#msnd-hero .hx-in{padding-top:0}#msnd-hero .hx-tx{padding-top:30px}}' +
    '@media(min-width:768px) and (max-width:1023px){#msnd-hero h2{font-size:42px}}' +
    '';
  var st = d.createElement('style'); st.id = 'msnd-css'; st.textContent = css; (d.head || H).appendChild(st);

  /* ---------- la caja ---------- */
  var DUR = 3400, YAW = -33 * Math.PI / 180, PIT = 21 * Math.PI / 180;
  var cy = Math.cos(YAW), sy = Math.sin(YAW), cp = Math.cos(PIT), sp = Math.sin(PIT);

  function pr(p) {
    var x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy;
    return [x, -p[1] * cp + z * sp, p[1] * sp + z * cp];
  }
  function lim(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function tr(t, a, b) { return lim((t - a) / (b - a)); }
  function sale(x) { return 1 - Math.pow(1 - x, 3); }
  function suave(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function rebote(x, s) { s = s || 1.2; var y = x - 1; return 1 + (s + 1) * y * y * y + s * y * y; }
  function mez(a, b, k) { return a + (b - a) * k; }
  function el(tag, cls, padre) { var e = document.createElement(tag); if (cls) e.className = cls; if (padre) padre.appendChild(e); return e; }
  function r(n) { return Math.round(n * 1000) / 1000; }

  /* o = esquina, u y v = direcciones unitarias de ancho y alto de la cara */
  function poner(e, o, u, v) {
    var O = pr(o), U = pr(u), V = pr(v);
    e.style.transform = 'matrix(' + [U[0], U[1], V[0], V[1], O[0], O[1]].map(r).join(',') + ')';
    return U[0] * V[1] - U[1] * V[0];
  }

  var MONO = '<svg viewBox="-60 -46 120 92" aria-hidden="true">' +
    '<path d="M-5 4C-16 16-24 28-31 42l11-2 7 7C-8 32-2 18 3 6Z" fill="var(--k2)"/><path d="M5 4C14 14 24 24 35 36l-11 1-4 9C10 34 2 20-2 7Z" fill="var(--k)"/>' +
    '<path d="M-3-1C-18-30-44-40-54-29-63-18-48 6-4 5Z" fill="var(--k)"/><path d="M-6 0C-19-17-36-25-43-18-49-11-34 1-6 3Z" fill="var(--k2)"/><path d="M-4 1C-20-3-38-3-50-12-47 0-28 8-4 5Z" fill="var(--k)"/>' +
    '<path d="M3-1C15-31 39-42 49-32 58-22 46 4 4 5Z" fill="var(--k)"/><path d="M6 0C17-18 32-28 39-21 45-14 32 0 6 3Z" fill="var(--k2)"/><path d="M4 1C18-4 35-5 46-14 44-2 27 7 4 5Z" fill="var(--k)"/>' +
    '<path d="M-9-5C-5-9 6-9 9-5 11 0 10 6 8 9 3 12-5 12-9 9-11 5-11-1-9-5Z" fill="var(--k)"/><path d="M-4-6C-5 0-5 5-3 11M3-7C4-1 4 5 3 11" fill="none" stroke="var(--k2)" stroke-width="1.3"/></svg>';

  function seda(sem, n) {
    /* papel de seda arrugado: una tira continua de planos, cada uno con su luz */
    var v = sem, T = [], M = [], h = '', i, C = ['#FDFAF3', '#F4ECDD', '#E9DFCC', '#F8F2E6', '#DDD1BB'];
    function az() { v = (v * 16807) % 2147483647; return v / 2147483647; }
    for (i = 0; i <= n; i++) {
      var x = i / n * 101 - 1 + (i && i < n ? (az() - .5) * 60 / n : 0);
      T.push([x, (i % 2 ? 1 : 7) + az() * 6]); M.push([x + (az() - .5) * 50 / n, 13 + az() * 4]);
    }
    function tri(a, b, c, k) { h += '<path d="M' + a + 'L' + b + 'L' + c + 'Z" fill="' + C[k] + '" stroke="' + C[k] + '" stroke-width=".3"/>'; }
    for (i = 0; i < n; i++) {
      var up = T[i + 1][1] < T[i][1];
      tri(T[i], T[i + 1], M[i], up ? 0 : 2); tri(T[i + 1], M[i + 1], M[i], up ? 3 : 4);
      tri(M[i], M[i + 1], [M[i][0], 24], up ? 1 : 3); tri(M[i + 1], [M[i + 1][0], 24], [M[i][0], 24], up ? 2 : 1);
    }
    return '<svg viewBox="0 0 100 22" preserveAspectRatio="none" width="100%" height="100%">' + h + '</svg>';
  }

  /* Destinos en unidades de ancho de caja, desde el centro del piso. w = ancho del recorte. */
  var COSAS = [
    { f: 'tarjeta', w: .80, x: .07, y: -.90, g: -12, en: 1, t0: .30, px: .05, py: -1.16, giro: 12 },
    { f: 'disco', w: .32, x: -.35, y: -.755, g: -12, en: 1, t0: .36, px: -.34, py: -1.10, giro: -60 },
    { f: 'keytag', w: .235, x: .66, y: -.17, g: -15, en: 0, t0: .42, px: .56, py: -1.12, giro: 70 },
    { f: 'tarjeta', w: .52, x: -.66, y: .04, g: 16, en: 0, t0: .48, px: -.60, py: -1.08, giro: -110 },
    { f: 'keytag', w: .235, x: -.33, y: .235, g: 74, en: 0, t0: .54, px: -.62, py: -1.10, giro: -120 },
    { f: 'disco', w: .36, x: .33, y: .17, g: -8, en: 0, t0: .60, px: .34, py: -1.05, giro: 120, gorro: 1 }
  ];
  var REL = { tarjeta: 413 / 628, disco: 1, keytag: 792 / 236 };

  function Escena(caja, base) {
    var W, H, D, L, s, F = {}, st, P = [], mono, sedaA, sedaB, gt, gi, gp, go, gq, gf, ua, us;
    function cara(g, n, w, h, c, luz, int) {
      var e = el('div', 'hx-c' + (int ? ' int' : ''), g);
      e.style.width = w + 'px'; e.style.height = h + 'px';
      e.style.setProperty('--c', c); if (luz) e.style.setProperty('--luz', luz);
      F[n] = e; return e;
    }
    function cinta(e, w, h, dir, k) {
      var b = el('i', dir, e), an = W * .125;
      if (dir === 'h') { b.style.cssText = 'left:0;width:100%;height:' + an + 'px;top:' + (h - an) / 2 + 'px'; } else { b.style.cssText = 'top:0;height:100%;width:' + an + 'px;left:' + (w - an) / 2 + 'px'; }
      b.style.setProperty('--k', k);
    }
    function armar() {
      var an = caja.clientWidth, al = caja.clientHeight;
      W = Math.min(an * .44, al * .53); H = W * .60; D = W * .80; L = W * .15; s = W * .012;
      caja.textContent = ''; P = []; F = {}; ua = us = null;
      st = el('div', 'hx-st', caja);
      st.style.transform = 'translate(' + an * .52 + 'px,' + al * .775 + 'px)';
      var K = 'var(--cinta,#E3262F)', K2 = 'var(--cinta-som,#A8162A)', PA = 'var(--papel,#13294b)', PL = 'var(--papel-luz,#1B3762)', PS = 'var(--papel-som,#0E1F3A)';
      gf = el('div', 'hx-g', st); gt = el('div', 'hx-g', st); gi = el('div', 'hx-g', st); gp = el('div', 'hx-g', st); go = el('div', 'hx-g', st); gq = el('div', 'hx-g', st);

      var so = el('div', 'hx-piso', gf); so.style.width = W * 1.5 + 'px'; so.style.height = D * 1.15 + 'px'; poner(so, [-W * .5, 0, -D * .5], [1, 0, 0], [0, 0, 1]);
      so = el('div', 'hx-piso c', gf); so.style.width = W * 1.05 + 'px'; so.style.height = D * 1.05 + 'px'; poner(so, [-W * .5, 0, -D * .5], [1, 0, 0], [0, 0, 1]);

      var IN = 'var(--crema-som,#E6DDCB)';
      cara(gi, 'fondo', W, D, '#BFB299', '', 1); poner(F.fondo, [-W / 2, 0, -D / 2], [1, 0, 0], [0, 0, 1]);
      cara(gi, 'iAtras', W, H, IN, 'linear-gradient(rgba(60,40,20,.05),rgba(60,40,20,.42))', 1); poner(F.iAtras, [-W / 2, H, -D / 2], [1, 0, 0], [0, -1, 0]);
      cara(gi, 'iIzq', D, H, '#D6CAB3', 'linear-gradient(rgba(60,40,20,.08),rgba(60,40,20,.46))', 1); poner(F.iIzq, [-W / 2, H, -D / 2], [0, 0, 1], [0, -1, 0]);
      sedaA = el('div', '', gi); sedaA.style.width = W + 'px'; sedaA.style.height = H * .46 + 'px'; sedaA.innerHTML = seda(7, 9);

      cara(go, 'frente', W, H, PA, 'linear-gradient(100deg,rgba(255,255,255,.07),rgba(255,255,255,0) 45%,rgba(0,0,0,.10))'); cinta(F.frente, W, H, 'v', K); poner(F.frente, [-W / 2, H, D / 2], [1, 0, 0], [0, -1, 0]);
      cara(go, 'lado', D, H, PS, 'linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.20))'); cinta(F.lado, D, H, 'v', K2); poner(F.lado, [W / 2, H, D / 2], [0, 0, -1], [0, -1, 0]);
      sedaB = el('div', '', go); sedaB.style.width = W + 'px'; sedaB.style.height = H * .30 + 'px'; sedaB.innerHTML = seda(41, 11);

      var tw = W + 2 * s, td = D + 2 * s;
      ['', 'I'].forEach(function (i) {
        cara(gt, 'tTecho' + i, tw, td, i ? 'var(--crema,#F4EEE2)' : PL, i ? 'linear-gradient(rgba(60,40,20,.16),rgba(60,40,20,.02) 60%)' : 'linear-gradient(120deg,rgba(255,255,255,.10),rgba(255,255,255,0) 60%)', i);
        cara(gt, 'tAtras' + i, tw, L, i ? '#CFC3AB' : PS, '', i); cara(gt, 'tIzq' + i, td, L, i ? '#D9CDB7' : PS, '', i);
        cara(gt, 'tDer' + i, td, L, i ? '#E2D8C5' : PS, '', i); cara(gt, 'tFrente' + i, tw, L, i ? '#EDE5D6' : PA, i ? '' : 'linear-gradient(rgba(255,255,255,.14),rgba(255,255,255,0) 12%)', i);
      });
      cinta(F.tTecho, tw, td, 'v', K); cinta(F.tTecho, tw, td, 'h', K); cinta(F.tFrente, tw, L, 'v', K); cinta(F.tDer, td, L, 'v', K2);
      F.tTechoI.className += ' sello';
      mono = el('div', '', gt); mono.style.width = W * .74 + 'px'; mono.style.height = W * .567 + 'px'; mono.innerHTML = MONO;
      mono.style.setProperty('--k', K); mono.style.setProperty('--k2', K2);

      COSAS.forEach(function (c) {
        var i = new Image(), w = W * c.w, so = null; i.src = base + c.f + '.webp'; i.className = 'hx-p'; i.alt = '';
        i.style.width = w + 'px'; i.style.height = w * REL[c.f] + 'px';
        if (!c.en) { so = el('div', 'hx-so', gq); so.style.width = w * 1.25 + 'px'; so.style.height = w * .34 + 'px'; }
        gp.appendChild(i); var go3 = null; if (c.gorro) { go3 = el('div', 'hx-gor', gq); go3.innerHTML = GORRO3; go3.style.width = w * .74 + 'px'; go3.style.zIndex = 9; }
        P.push({ e: i, c: c, w: w, h: w * REL[c.f], so: so, d: 0, k: -1, go: go3 });
      });
    }
    function tapa(a) {
      var y0 = H - L, z0 = -D / 2 - s, x0 = -W / 2 - s, tw = W + 2 * s, td = D + 2 * s, c = Math.cos(a), n = Math.sin(a);
      function p(x, y, z) { return [x0 + x, y0 + y * c + z * n, z0 - y * n + z * c]; }
      function q(x, y, z) { return [x, y * c + z * n, -y * n + z * c]; }
      var X = q(1, 0, 0), Z = q(0, 0, 1), B = q(0, -1, 0), M = [0, 0, -1];
      function par(nom, o, u, v) {
        /* se ve la cara de afuera o la de adentro según hacia dónde mira */
        var d = poner(F[nom], o, u, v); poner(F[nom + 'I'], o, u, v);
        F[nom].style.visibility = d > 0 ? 'visible' : 'hidden'; F[nom + 'I'].style.visibility = d > 0 ? 'hidden' : 'visible';
        F[nom].style.zIndex = 3; F[nom + 'I'].style.zIndex = 1;
        return d > 0;
      }
      var arr = par('tTecho', p(0, L, 0), X, Z);
      par('tFrente', p(0, L, td), X, B);
      par('tDer', p(tw, L, td), q(0, 0, -1), B);
      par('tIzq', p(0, L, 0), Z, B);
      par('tAtras', p(tw, L, 0), q(-1, 0, 0), B);
      var m = pr(p(tw / 2, L, td / 2)), mw = W * .74;
      mono.style.zIndex = arr ? 5 : 0;
      mono._m = [m[0], m[1]]; mono._w = mw;
    }
    function pintar(t) {
      /* t de 0 (cerrada) a 1 (todo apoyado) */
      var ap = tr(t, .10, .44), a = (ap < 1 ? rebote(suave(ap), .55) : 1) * 104 * Math.PI / 180;
      var apl = Math.sin(tr(t, 0, .10) * Math.PI) * .03;
      st.style.setProperty('--x', 0);
      [gt, gi, go, gp].forEach(function (g) { g.style.transform = apl ? 'scale(' + r(1 + apl * .5) + ',' + r(1 - apl) + ')' : ''; });
      if (a !== ua) { ua = a; tapa(a); }
      var men = Math.sin(tr(t, .02, .16) * Math.PI * 2) * 7 * (1 - tr(t, .02, .16));
      mono.style.transform = 'translate(' + r(mono._m[0] - mono._w / 2) + 'px,' + r(mono._m[1] - mono._w * .46) + 'px) rotate(' + r(men) + 'deg)';
      mono.style.transformOrigin = '50% 60%';
      gt.style.zIndex = a > .42 ? 1 : 6; gi.style.zIndex = 2; gp.style.zIndex = 3; go.style.zIndex = 4; gq.style.zIndex = 5; gf.style.zIndex = 0;
      var sd = rebote(tr(t, .24, .46), 1.4);
      if (sd !== us) { us = sd; poner(sedaA, [-W / 2, H + H * .34 * sd - H * .12, -D * .18], [1, 0, 0], [0, -1, 0]); sedaA.style.visibility = sd > 0 ? '' : 'hidden';
      poner(sedaB, [-W / 2, H + H * .20 * Math.max(0, sd), D * .47], [1, 0, 0], [0, -Math.max(.01, sd), 0]); sedaB.style.visibility = sd > 0.02 ? '' : 'hidden'; }

      P.forEach(function (p) {
        if (p.go) { var kg = tr(t, .90, 1), gg = p.w * .74; p.go.style.visibility = kg > 0 ? 'visible' : 'hidden'; p.go.style.transform = 'translate(' + r(p.c.x * W - gg * .60) + 'px,' + r(p.c.y * W - p.h * .5 - gg * .56 - (1 - Math.min(1, kg / .7)) * W * .30) + 'px) rotate(-12deg) scale(1,' + r(1 - Math.sin(tr(kg, .7, 1) * Math.PI) * .12) + ')'; }
        var c = p.c, k = tr(t, c.t0, c.t0 + .30); if (k === p.k) return; p.k = k; var sube = .46, x, y, g, e, ini = [0, -H * .30 / W];
        if (k < sube) { var q = sale(k / sube); x = mez(ini[0], c.px, q * .9); y = mez(ini[1], c.py, q); e = mez(.55, 1, q); g = mez(c.g + c.giro, c.g + c.giro * .45, q); }
        else { var z = (k - sube) / (1 - sube), cae = z < .82 ? Math.pow(z / .82, 2) : 1 - Math.sin((z - .82) / .18 * Math.PI) * .025; x = mez(mez(ini[0], c.px, .9), c.x, sale(z)); y = mez(c.py, c.y, cae); e = 1; g = mez(c.g + c.giro * .45, c.g, sale(z)); }
        var fuera = !c.en && k >= sube;
        if (p.d !== fuera) { p.d = fuera; (fuera ? gq : gp).appendChild(p.e); }
        p.e.style.visibility = k > 0 ? '' : 'hidden';
        p.e.style.transform = 'translate(' + r(x * W - p.w / 2) + 'px,' + r(y * W - p.h / 2) + 'px) rotate(' + r(g) + 'deg) scale(' + r(e) + ')';
        p.e.style.transformOrigin = '50% 50%';
        if (p.so) {
          var cer = k < sube ? 0 : Math.pow((k - sube) / (1 - sube), 4);
          p.so.style.opacity = r(cer); var gr = c.g * Math.PI / 180, mw = c.f === 'disco' ? p.w : Math.abs(p.h * Math.sin(gr)) + Math.abs(p.w * Math.cos(gr)), mh = c.f === 'disco' ? p.h : Math.abs(p.h * Math.cos(gr)) + Math.abs(p.w * Math.sin(gr));
          p.so.style.width = mw * 1.12 + 'px'; p.so.style.transform = 'translate(' + r(c.x * W - mw * (Math.abs(c.g) > 45 ? .60 : .53)) + 'px,' + r(c.y * W + mh * (Math.abs(c.g) > 45 ? .33 : .5) - p.w * .24) + 'px)';
        }
      });
    }
    armar();
    return { armar: armar, pintar: pintar };
  }

  /* Nieve de la portada: un canvas con tres distancias. Se frena sola cuando la portada no se ve. */
  var nv = null;
  function nieve(on, espera) {
    if (nv) { nv(); nv = null; }
    var f = document.querySelector('#msnd-hero .hx-fijo'), con = navigator.connection;
    if (!on || !f || matchMedia('(prefers-reduced-motion:reduce)').matches || (con && con.saveData)) return;
    var c = el('canvas', 'hx-nv', f), x = c.getContext('2d'), w, h, q = [], raf = 0, ve = true, ant = 0, d = 1, len = 0, cont = 0, esp = setTimeout(function () { c.style.opacity = 1; lista = 1; dale(); }, espera), lista = 0, tx = [0, 0, 0, 0];
    function med() { w = f.clientWidth; h = f.clientHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); var b = f.getBoundingClientRect(), T = f.querySelector('.hx-fila').getBoundingClientRect(), B = f.querySelector('.hx-cta').getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(f.querySelector('.hx-tx')); var R = rg.getBoundingClientRect(); tx = [T.left - b.left, T.top - b.top, Math.min(R.right - b.left, w < 768 ? w : w * .46), B.bottom - b.top]; var n = Math.min(90, Math.round(w * h / 9000)); q = []; for (var i = 0; i < n; i++) { var z = Math.pow(Math.random(), 1.8); q.push({ x: Math.random() * w, y: Math.random() * h, r: .8 + z * 2.4, v: 14 + z * 34, a: Math.random() * 6.3, s: 5 + z * 10, o: .35 + z * .5 }); } }
    function cua(n) {
      raf = 0; if (!ve || !lista || document.hidden) return; if (ant) { cont++; if (n - ant > 40) len++; if (cont === 90) { if (len > 40) { nieve(false); return; } cont = len = 0; } } var dt = Math.min(.05, (n - (ant || n)) / 1000); ant = n;
      x.clearRect(0, 0, w, h); x.fillStyle = '#fff';
      q.forEach(function (p) { p.y += p.v * dt; p.a += dt * .9; if (p.y > h + 4) { p.y = -4; p.x = Math.random() * w; } var X = p.x + Math.sin(p.a) * p.s, lejos = Math.max(tx[0] - X, X - tx[2], tx[1] - p.y, p.y - tx[3]); x.globalAlpha = p.o * lim((lejos - 4) / 26); if (!x.globalAlpha) return; x.beginPath(); x.arc(p.x + Math.sin(p.a) * p.s, p.y, p.r, 0, 6.3); x.fill(); });
      raf = requestAnimationFrame(cua);
    }
    function dale() { ant = 0; if (!raf) raf = requestAnimationFrame(cua); }
    var io = new IntersectionObserver(function (e) { ve = e[0].isIntersecting; if (ve) dale(); }); io.observe(f);
    med(); addEventListener('resize', med); document.addEventListener('visibilitychange', dale);
    nv = function () { ve = false; clearTimeout(esp); cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', med); document.removeEventListener('visibilitychange', dale); c.remove(); };
  }

  /* ---------- trineo y gorrito ---------- */
  function reno(x, y, k) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (k || 1) + ')">' +
      '<path d="M8 33C10 26 18 24.500 27 25.500 35 26 40 24 43.500 18.500 45 15 46 12 49 11.200 51 10.600 53 11 54.500 12.200L60.500 15.200C61.800 16 61.500 17.800 60 18.200L54.500 18.800C53.500 22 52.500 27 49.500 31.500 47.500 34.500 44 36 40 36.200 33 36.500 26 35.500 20 37.500 14 39.500 7 38.500 8 33Z"/>' +
      '<path d="M8.500 31C5.500 30.500 4 28.500 4.500 26 7 26.500 9.500 28 10.500 30.500Z"/><path d="M48.500 12.500C45.500 12 43.500 10.200 43.200 8.200 46 8.200 48.800 9.500 50 11.500Z"/>' +
      '<path d="M43 33C49 35 54 34.500 58.500 31.500L61 34.500 59.500 36C54 39.500 47 40 40 37.500Z"/><path d="M39 34C43 39 48 41.500 54.500 41.500L55.500 45 53.800 45.800C46 46 39 43 34 36.500Z"/>' +
      '<path d="M19 33C15 39 9.500 42 2 42.500L.500 46 2.500 47C11.500 46.500 19 43 24.500 36.500Z"/><path d="M13 32C10 36.500 5.500 38.500-1 38L-3 41-1.300 42.300C6.500 43 13.500 41 18.500 36Z"/>' +
      '<path d="M50 11C48.500 7 46 5.500 43 4.500 41 3.800 39.500 2 39.800-.5M46.200 6C46.800 3.500 46.300 1 44.800-1M51.500 10.800C51.200 6.500 53 4 55.800 2.500 57.500 1.500 58.200-.5 57.500-2.500M52.600 5.800C51.300 3.500 51.200 1 52.200-1.500" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></g>';
  }
  var TRINEO = '<svg viewBox="0 0 300 78" fill="currentColor" aria-hidden="true">' +
    '<path d="M64 41C96 33 112 38 141 37M141 37C176 31 190 33 214 30M214 30C236 25 250 26 272 25" fill="none" stroke="currentColor" stroke-width="1"/>' +
    '<g>' + reno(103, 10) + reno(168, 5) + reno(233, 1) + '</g><circle class="nz" cx="294" cy="18" r="2.600"/>' +
    /* trineo: casco con voluta, patín curvo, bolsa y Papá Noel */
    '<path d="M9 33C5 33 2.500 36 3.500 39.500 4.300 42 7 42.500 8.500 41 8 46 10 53 17 56.500 24 60 48 60 57 57.500 65 55 70 48 69.500 39.500 66 40.500 62.500 43 59 46 52 48 42 47 36 46 27 45 22 41 19 34 16 31 12 32 9 33Z"/>' +
    '<path d="M4 68.500H62C71 68.500 77 63 76.500 56.500 76.200 52.500 72 51.500 70.500 54.500M20 58.500L18 68M50 59L53 68" fill="none" stroke="currentColor" stroke-width="2.300" stroke-linecap="round"/>' +
    '<path d="M14 37C9.500 30 10 22 16.500 18.500 17 15.500 20 14.500 22.500 16.500 30 19.500 33 28 32 43L20 43Z"/>' +
    '<path d="M36 46C35 37 37 28.500 43.500 26 51 24 57 29.500 58 38L59 46Z"/><path d="M50 30C56 31.500 60.500 34 66.500 35.500L65.800 39.500C59 39.500 53 38.500 48 36Z"/>' +
    '<path d="M43 24.500C42 18.500 45.500 14.500 50 14.800 54.500 15 57 18.500 56.500 22.500L59.500 27.500C57.500 31 53 32.500 49.500 31 46 30 43.500 28 43 24.500Z"/>' +
    '<path d="M43.500 18.500C41.500 12 46 7.500 51 8.500 54.500 9.300 57 13 57.500 17.800Z"/><path d="M46 13C42 9.500 38 9.500 34.500 12.500L36 15C39 13.500 42 14.500 44.500 18Z"/><circle cx="34.500" cy="14.800" r="2.700"/></svg>';

  var GORRO3 = '<svg viewBox="0 0 120 92" aria-hidden="true"><defs><linearGradient id="g3a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0444C"/><stop offset=".55" stop-color="#D71F2A"/><stop offset="1" stop-color="#9C1220"/></linearGradient><linearGradient id="g3b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCD2C0"/></linearGradient><radialGradient id="g3c" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#D2C6B0"/></radialGradient></defs>' +
    '<path d="M17 68C18 38 36 11 66 9 88 8 104 26 108 52L100 56C95 45 90 40 84 38 90 48 94 58 95 68Z" fill="url(#g3a)"/><path d="M84 38C78 34 72 32 64 32 74 38 82 50 84 68H95C94 58 90 48 84 38Z" fill="#8E1423" opacity=".55"/>' +
    '<path d="M16 62C40 55 72 55 97 62 104 64 105 82 97 84 72 90 40 90 15 84 7 82 8 64 16 62Z" fill="url(#g3b)"/><circle cx="105" cy="58" r="11.500" fill="url(#g3c)"/></svg>';

  var ESTELA = '<svg class="es" viewBox="0 0 120 20" aria-hidden="true">' + [[114, 10, 1.5, .9], [106, 13, 1, .7], [99, 8, 1.2, .75], [90, 12, .9, .55], [82, 9, 1.1, .55], [72, 13, .8, .42], [63, 10, 1, .4], [52, 12, .7, .3], [41, 9, .8, .25], [28, 12, .6, .18], [14, 11, .6, .1]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" opacity="' + p[3] + '"/>'; }).join('') + '</svg>';
  /* en PC va por el cielo libre sobre la etiqueta; en celu, por detrás de la tapa */
  function altura(f, v) {
    var F = f.getBoundingClientRect(), E = f.querySelector('.hx-esc').getBoundingClientRect(), T = f.querySelector('.hx-fila').getBoundingClientRect(), pc = F.width >= 768, al = v.firstChild.offsetWidth * .26;
    var y = pc ? Math.max(40, Math.min(T.top - F.top - al * 1.9, 120)) : E.top - F.top + E.height * .12;
    v.style.setProperty('--y0', Math.round(pc ? y + 14 : y + E.height * .20) + 'px'); v.style.setProperty('--y1', Math.round(pc ? y - 6 : y) + 'px');
  }
  var tm = 0;
  function trineo(espera) {
    var f = d.querySelector('#msnd-hero .hx-fijo'), v = f && f.querySelector('.hx-tri'), con = navigator.connection;
    clearTimeout(tm); if (v) v.remove();
    if (!f || matchMedia('(prefers-reduced-motion:reduce)').matches || (con && con.saveData)) return;
    v = document.createElement('div'); v.className = 'hx-tri'; v.setAttribute('aria-hidden', 'true'); v.innerHTML = '<div>' + ESTELA + TRINEO + '</div>';
    f.insertBefore(v, f.firstChild);
    tm = setTimeout(function () { altura(f, v); v.classList.add('va'); }, espera);
    v.addEventListener('animationend', function (e) { if (e.target === v.firstChild) v.remove(); });
  }

  /* ---------- armado ---------- */
  function money(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function faltan() {
    var f = new Date(ahora - 3 * 3600000), dia = f.getUTCDate();
    if (f.getUTCMonth() !== 11 || dia >= 25) return '';
    return dia === 24 ? 'Hoy es Nochebuena' : (25 - dia === 1 ? 'Falta <b>1</b> día' : 'Faltan <b>' + (25 - dia) + '</b> días') + '<span class="hx-nav"> para Navidad</span>';
  }
  var pa = null;
  function quitar(e) {
    if (e && window.console) console.error('navidad-portada.js', e);
    try { nieve(false); } catch (x) { }
    if (pa) { removeEventListener('resize', pa); pa = null; }
    var s = d.getElementById('msnd-hero'); if (s) s.parentNode.removeChild(s);
    H.classList.remove('msnd');
  }
  function armado() {
    if (d.getElementById('msnd-hero')) return true;
    var cont = d.querySelector('.js-home-sections-container');
    if (!cont) return false;
    var s = d.createElement('section'), fa = faltan();
    s.id = 'msnd-hero';
    s.setAttribute('aria-label', 'Pack Navidad');
    s.innerHTML = '<div class="hx-fijo"><div class="hx-in"><div class="hx-tx"><div class="hx-fila"><span class="hx-et">PACK NAVIDAD · ' + PCT + '% MENOS</span>' + (fa ? '<span class="hx-dias">' + fa + '</span>' : '') + '</div>' +
      '<h2>El regalo que nunca se pierde.</h2><p class="hx-baj">2 localizadores, 2 tarjetas y 2 Key Tag. Se encuentran desde el celular, iPhone o Android.</p>' +
      '<div class="hx-cta"><a class="hx-bt" href="' + KIT + '" data-n3ata>Regalar el pack</a><div class="hx-pr"><del>' + money(ANTES) + '</del><b>' + money(TRANSF) + '</b>por transferencia<br>' + money(PRECIO) + ' con tarjeta</div></div></div>' +
      '<div class="hx-esc" aria-hidden="true"></div></div></div>';
    cont.insertBefore(s, cont.firstChild);
    H.classList.add('msnd');
    var es = Escena(s.querySelector('.hx-esc'), IMG), t = quieto ? 1 : 0, ancho = innerWidth;
    es.pintar(t);
    pa = function () { if (innerWidth === ancho) return; ancho = innerWidth; try { es.armar(); es.pintar(t); } catch (e) { quitar(e); } };
    addEventListener('resize', pa);
    var imgs = [].slice.call(s.querySelectorAll('.hx-p'));
    Promise.all(imgs.map(function (i) {
      return new Promise(function (ok, no) { if (i.complete && i.naturalWidth) return ok(); i.addEventListener('load', ok); i.addEventListener('error', function () { no(new Error('imagen ' + i.src)); }); });
    })).then(function () {
      if (quieto) return;
      function ir() {
        var t0 = 0;
        requestAnimationFrame(function f(n) {
          if (!pa) return;
          t0 = t0 || n; t = lim((n - t0) / DUR);
          try { es.pintar(t); } catch (e) { return quitar(e); }
          if (t < 1) requestAnimationFrame(f); else cielo();
        });
      }
      setTimeout(ir, 250);
    }).catch(quitar);
    return true;
  }
  function cielo() {
    try {
      nieve(true, 500);
      /* el trineo, una vez por visita y solo si la portada se está viendo */
      try { if (sessionStorage.getItem('msnd-tr')) return; } catch (e) { }
      var f = d.querySelector('#msnd-hero .hx-esc');
      if (!window.IntersectionObserver) return;
      var io = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return;
        io.disconnect();
        try { sessionStorage.setItem('msnd-tr', '1'); } catch (e) { }
        trineo(1200);
      }, { threshold: .35 });
      io.observe(f);
    } catch (e) { quitar(e); }
  }
  var n = 0, iv = setInterval(tick, 250);
  function tick() { try { if (armado() || ++n > 40) clearInterval(iv); } catch (e) { clearInterval(iv); quitar(e); } }
  tick();
}();
