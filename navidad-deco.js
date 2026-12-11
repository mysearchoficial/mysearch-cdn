/* My Search · Navidad: la tienda con su propio papel de regalo.
   Corre solo con window.msNuevo, del 01/12 al 31/12/2026 (hora argentina); el 01/01 se apaga solo.
   - Regla: lo que es el kit va envuelto (papel rojo con el pin de la marca, cinta crema y moño); lo que no, queda limpio.
   - Gorrito en el logo, moño en la barra de aviso y guirnalda que cuelga del encabezado (home y fichas) y se guarda al bajar.
   - Kit en la home y en la ficha: muestra las 6 piezas que trae. En la ficha se asoma el reno, que saluda al elegir el kit.
   - Al tocar un botón de compra se ata un moño; si no se pudo agregar, se cae.
   - Falla abierta: el CSS vive bajo html.msn3; si algo falla se saca lo insertado y la página queda como sin este archivo.
   Para probar fechas: window.msAhora = <ms> antes del script. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msn3-css')) return;
  var HASTA = Date.parse('2027-01-01T00:00:00-03:00');
  function ahora() { return +window.msAhora || Date.now(); }
  if (ahora() < Date.parse('2026-12-01T00:00:00-03:00') || ahora() >= HASTA) return;
  var IMG = 'https://media.mysearchoficial.com/explica/navidad-v3-', D = IMG + 'disco.webp';
  var home = location.pathname === '/' || location.pathname === '', ficha = location.pathname.indexOf('/productos/') === 0 && location.pathname.length > 12;
  var quieto = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var puestos = [], deshacer = [], fin = 0;

  /* ---------- dibujos ---------- */
  function rad(id, cx, cy, r, st) { return '<radialGradient id="' + id + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '">' + st.map(function (x) { return '<stop offset="' + x[0] + '" stop-color="' + x[1] + '"/>'; }).join('') + '</radialGradient>'; }
  var GR = '<defs>' + rad('gPiel', '.36', '.26', '.85', [[0, '#D9A672'], [.45, '#BB8452'], [1, '#85532F']]) + rad('gHoc', '.4', '.3', '.8', [[0, '#FBE6CB'], [.6, '#E9C59D'], [1, '#C4946A']]) +
    rad('gOre', '.4', '.3', '.9', [[0, '#C08A58'], [1, '#85532F']]) + rad('gAst', '.3', '.2', '1', [[0, '#A0714A'], [1, '#5F3D26']]) + rad('gRojo', '.34', '.2', '.95', [[0, '#EE4455'], [.5, '#CB1F31'], [1, '#86101F']]) +
    rad('gBla', '.38', '.25', '.9', [[0, '#FFFFFF'], [.6, '#F7F1E8'], [1, '#D3C6B3']]) + rad('gCara', '.4', '.3', '.85', [[0, '#FCDCC2'], [.6, '#F0BE9C'], [1, '#CF8C6A']]) + rad('gAzul', '.35', '.25', '.9', [[0, '#3A5C93'], [.55, '#1F3D6C'], [1, '#0E1F3A']]) +
    rad('gNar', '.36', '.28', '.85', [[0, '#FFC9AE'], [.6, '#E99A7B'], [1, '#C06C50']]) + '</defs>';
  function svg(h) { return '<svg viewBox="0 0 160 140" aria-hidden="true">' + GR + h + '</svg>'; }
  var AS = '#7C5436', C1 = '#B98555', C2 = '#A06F44', HO = '#EBCBA6', OJ = '#1B1A1E';
  function ojo(x, y, r) { return '<g class="oj"><circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + OJ + '"/><circle cx="' + (x + r * .34) + '" cy="' + (y - r * .36) + '" r="' + r * .3 + '" fill="#fff"/></g>'; }

  var asta = '<path d="M60 44C52 36 46 26 47 8M50.500 28C42 27 35 21 33 12M47 17C51 14 54 10 55 5" fill="none" stroke="url(#gAst)" stroke-width="6.4" stroke-linecap="round" stroke-linejoin="round"/>';
  var oreja = '<path d="M52 60C42 46 26 43 14 49 20 63 36 72 52 68Z" fill="url(#gOre)"/><path d="M47 61C39 52 29 50 21 52 27 61 37 66 47 65Z" fill="#E7B9A0"/>';
  var CARA = 'M80 34C107 34 119 50 118 73 117 102 106 132 80 132 54 132 43 102 42 73 41 50 53 34 80 34Z';
  var reno = [svg('<defs><clipPath id="pjr"><path d="' + CARA + '"/></clipPath></defs><g class="cu"><g class="cab">' +
    asta + '<g transform="matrix(-1 0 0 1 160 0)">' + asta + oreja + '</g>' + oreja +
    '<path d="M33 13V19" stroke="#A8162A" stroke-width="1.600"/><circle cx="33" cy="24" r="5.500" fill="#E3262F"/><circle cx="31.300" cy="22.200" r="1.500" fill="#fff" opacity=".8"/>' +
    '<path d="' + CARA + '" fill="url(#gPiel)"/><g clip-path="url(#pjr)"><path d="M66 30C70 46 75 54 80 58 85 54 90 46 94 30Z" fill="#7C4E2C" opacity=".42"/>' +
    '<ellipse cx="80" cy="104" rx="31" ry="27" fill="url(#gHoc)"/></g>' +
    '<ellipse cx="54" cy="84" rx="7" ry="4.500" fill="#E08A6C" opacity=".45"/><ellipse cx="106" cy="84" rx="7" ry="4.500" fill="#E08A6C" opacity=".5"/>' +
    '<path d="M55 60Q60 56 66 58M94 58Q100 56 105 60" fill="none" stroke="' + AS + '" stroke-width="2.600" stroke-linecap="round"/>' +
    ojo(62, 71, 5.4) + ojo(98, 71, 5.4) +
    '<g class="senal" fill="none" stroke="#E3262F" stroke-width="2"><circle cx="80" cy="87" r="16"/><circle cx="80" cy="87" r="16"/></g>' +
    '<ellipse cx="81.500" cy="94" rx="15" ry="11" fill="#7A4A2A" opacity=".3"/><image href="' + D + '" x="65" y="72" width="30" height="30"/><path d="M71 106Q80 112.500 89 106" fill="none" stroke="' + AS + '" stroke-width="2.600" stroke-linecap="round"/>' +
    '</g></g>'),
  svg('<g class="pat">' + [[30, 0], [108, 2]].map(function (p) { return '<g transform="translate(' + p + ')"><path d="M0 110C0 102 5 98 11 98 17 98 22 102 22 110V117H0Z" fill="url(#gPiel)"/><path d="M0 115H22V118C22 124 17 127 11 127 5 127 0 124 0 118Z" fill="#4A3122"/><path d="M11 117V127" stroke="#2F1E14" stroke-width="1.600"/></g>'; }).join('') + '</g>')];

  function guirnaldaSvg (W, pc) {
    var ow0 = pc ? 168 : 98, n = Math.max(3, Math.round(W / ow0)), ow = W / n, c = pc ? 21 : 14, y0 = pc ? 3 : 2, lar = pc ? 9.5 : 7, v = 11, P = ['', '', ''], i, k, h = '';
    function az() { v = (v * 16807) % 2147483647; return v / 2147483647; }
    function y(u) { return y0 + 4 * c * u * (1 - u); }
    for (var x = 0; x <= ow; x += pc ? 1.9 : 1.7) {
      var u = x / ow, tg = Math.atan2(4 * c * (1 - 2 * u), ow);
      for (k = 0; k < 6; k++) { var lado = k % 2 ? 1 : -1, an = tg + lado * (.5 + az() * .75), l = lar * (.6 + az() * .6); P[k % 3] += 'M' + x.toFixed(1) + ' ' + y(u).toFixed(1) + 'l' + (Math.cos(an) * l).toFixed(1) + ' ' + (Math.sin(an) * l).toFixed(1); }
    }
    var onda = '<g id="gx-onda" fill="none" stroke-linecap="round" stroke-width="' + (pc ? 1.5 : 1.25) + '"><path d="' + P[0] + '" stroke="#12352A"/><path d="' + P[1] + '" stroke="#23523F"/><path d="' + P[2] + '" stroke="#477A5F"/></g>';
    for (i = 0; i < n; i++) h += '<use href="#gx-onda" x="' + (i * ow).toFixed(1) + '"/>';
    function bola(x, yy, r) { return '<circle cx="' + x + '" cy="' + yy + '" r="' + r + '" fill="url(#gx-b)"/><circle cx="' + (x - r * .35) + '" cy="' + (yy - r * .4) + '" r="' + r * .2 + '" fill="#fff" opacity=".9"/>'; }
    var r = pc ? 7.5 : 5.6, L = 0;
    for (i = 0; i < n; i++) {
      [.2, .8].forEach(function (u) {
        var x = +(i * ow + u * ow).toFixed(1), yy = +(y(u) + (pc ? 5 : 3.6)).toFixed(1), q = pc ? 3.6 : 2.8;
        h += '<circle cx="' + x + '" cy="' + yy + '" r="' + q + '" fill="#C9A75E"/><g class="lit" style="--i:' + (L++) + '"><circle cx="' + x + '" cy="' + yy + '" r="' + q * 3 + '" fill="#FFD98A" opacity=".26"/><circle cx="' + x + '" cy="' + yy + '" r="' + q * 1.8 + '" fill="#FFD98A" opacity=".4"/><circle cx="' + x + '" cy="' + yy + '" r="' + q + '" fill="#FFE9B8"/><circle cx="' + x + '" cy="' + yy + '" r="' + q * .45 + '" fill="#fff"/></g>';
      });
      var mx = +((i + .5) * ow).toFixed(1), my = +(y(.5) + r + (pc ? 5 : 3)).toFixed(1);
      h += '<path d="M' + mx + ' ' + (y(.5)) + 'V' + (my - r) + '" stroke="#C9A75E" stroke-width="1.4"/>';
      if (i % 2) { var t = r * 2.3; h += '<image href="' + D + '" x="' + (mx - t / 2) + '" y="' + (my - t / 2) + '" width="' + t + '" height="' + t + '"/>'; } else h += bola(mx, my, r);
      if (i) h += bola(+(i * ow - 4).toFixed(1), y0 + 5, r * .5) + bola(+(i * ow + 3.5).toFixed(1), y0 + 6.5, r * .5);
    }
    var Hh = pc ? 50 : 36, mh = pc ? 34 : 26, mw = mh * 120 / 92;
    return '<svg class="nueva" viewBox="0 0 ' + W + ' ' + Hh + '" style="--paso:' + Math.round(1100 / L) + 'ms"><defs>' + rad('gx-b', '.35', '.28', '.85', [[0, '#F4606E'], [.45, '#CF2032'], [1, '#6E0C19']]) + onda + '</defs>' + h + '</svg>';
  }
  var GORRO = '<svg viewBox="0 0 120 92" aria-hidden="true"><defs><linearGradient id="n3ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F0444C"/><stop offset=".55" stop-color="#D71F2A"/><stop offset="1" stop-color="#9C1220"/></linearGradient><linearGradient id="n3gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DCD2C0"/></linearGradient><radialGradient id="n3gc" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#D2C6B0"/></radialGradient></defs>' +
    '<path d="M17 68C18 38 36 11 66 9 88 8 104 26 108 52L100 56C95 45 90 40 84 38 90 48 94 58 95 68Z" fill="url(#n3ga)"/><path d="M84 38C78 34 72 32 64 32 74 38 82 50 84 68H95C94 58 90 48 84 38Z" fill="#8E1423" opacity=".55"/>' +
    '<path d="M16 62C40 55 72 55 97 62 104 64 105 82 97 84 72 90 40 90 15 84 7 82 8 64 16 62Z" fill="url(#n3gb)"/><circle cx="105" cy="58" r="11.500" fill="url(#n3gc)"/></svg>';
  var MONO = '<svg class="n3-mono" viewBox="-60 -46 120 92" aria-hidden="true">' +
    '<path d="M-5 4C-16 16-24 28-31 42l11-2 7 7C-8 32-2 18 3 6Z" fill="var(--k2)"/><path d="M5 4C14 14 24 24 35 36l-11 1-4 9C10 34 2 20-2 7Z" fill="var(--k)"/>' +
    '<path d="M-3-1C-18-30-44-40-54-29-63-18-48 6-4 5Z" fill="var(--k)"/><path d="M-6 0C-19-17-36-25-43-18-49-11-34 1-6 3Z" fill="var(--k2)"/><path d="M-4 1C-20-3-38-3-50-12-47 0-28 8-4 5Z" fill="var(--k)"/>' +
    '<path d="M3-1C15-31 39-42 49-32 58-22 46 4 4 5Z" fill="var(--k)"/><path d="M6 0C17-18 32-28 39-21 45-14 32 0 6 3Z" fill="var(--k2)"/><path d="M4 1C18-4 35-5 46-14 44-2 27 7 4 5Z" fill="var(--k)"/>' +
    '<path d="M-9-5C-5-9 6-9 9-5 11 0 10 6 8 9 3 12-5 12-9 9-11 5-11-1-9-5Z" fill="var(--k)"/><path d="M-4-6C-5 0-5 5-3 11M3-7C4-1 4 5 3 11" fill="none" stroke="var(--k2)" stroke-width="1.3"/></svg>';

  var css =
    'html.msn3{--papel:#B3182B;--papel-luz:#C8263A;--papel-som:#860F20;--cinta:#F4EEE2;--cinta-som:#D6CAB3;--crema:#F4EEE2;--crema-som:#E6DDCB;--papel-dib:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 32 32\'%3E%3Cg fill=\'none\' stroke=\'%23F4EEE2\' stroke-width=\'1\' opacity=\'.13\'%3E%3Cpath d=\'M8 4a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S12 11 12 8a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'8\' cy=\'8\' r=\'1.3\'/%3E%3Cpath d=\'M5.5 16.5h5\'/%3E%3Cpath d=\'M24 20a4 4 0 0 0-4 4c0 3 4 6.5 4 6.5S28 27 28 24a4 4 0 0 0-4-4Z\'/%3E%3Ccircle cx=\'24\' cy=\'24\' r=\'1.3\'/%3E%3C/g%3E%3C/svg%3E");--sobre-cinta:#13294b;--btn-kit:#F4EEE2;--btn-kit-fg:#13294b;--sel:#13294b;--ahorro-fg:#B3182B;--rd:#F4EEE2;--mono-sombra:rgba(70,8,20,.38);}' +
    'html.msn3 .n3-mono{--k:var(--cinta);--k2:var(--cinta-som);overflow:visible}' +
    'html.msn3 .n3-gor{position:absolute;z-index:3;width:23px;height:18px;pointer-events:none;transform:rotate(-16deg) scaleX(-1);transform-origin:60% 90%}' +
    'html.msn3 .n3-gor svg{display:block;width:100%;height:100%}' +
    '@media(min-width:768px){html.msn3 .n3-gor{width:29px;height:22px}}' +
    'html.msn3 #msnb:before,html.msn3 #msnb:after{content:"";position:absolute;left:0;right:0;height:1px;background:rgba(255,255,255,.32)}' +
    'html.msn3 #msnb:before{top:3px}html.msn3 #msnb:after{bottom:3px}' +
    'html.msn3 #msnb .n3-mono{--k:#F4EEE2;--k2:#D6CAB3;flex:none;width:20px;height:15px;margin:0 8px 0 0;stroke:none}' +
    'html.msn3 #n3-gir{position:absolute;left:0;right:0;top:100%;height:60px;z-index:-1;overflow:hidden;pointer-events:none}' +
    'html.msn3 #n3-gir>div{height:36px;transition:transform .22s cubic-bezier(.4,0,.2,1);filter:drop-shadow(0 5px 5px rgba(5,14,30,.28))}' +
    'html.msn3 #n3-gir.sube>div{transform:translateY(-130%)}' +
    'html.msn3 #n3-gir svg{display:block;width:100%;height:100%;overflow:visible}' +
    'html.msn3 #n3-gir .lit{animation:n3-enc .26s linear both;animation-delay:calc(var(--i)*var(--paso,60ms) + .4s)}' +
    '@media(min-width:768px){html.msn3 #n3-gir{height:78px}html.msn3 #n3-gir>div{height:50px}}' +
    '@keyframes n3-enc{from{opacity:0}to{opacity:1}}' +
    'html.msn3 .n3-tr{display:grid;grid-template-columns:1.85fr auto 1.4fr auto 1.1fr;align-items:center;gap:0 7px;box-sizing:border-box;width:100%;height:84px;margin:0;padding:8px 12px;border-radius:8px;background:var(--crema);box-shadow:inset 0 2px 6px rgba(90,60,30,.16)}' +
    'html.msn3 .n3-tr i{display:block;width:100%;height:100%;margin:0;padding:0;border:0;border-radius:0;background:transparent center/contain no-repeat}' +
    'html.msn3 .n3-tr b{font:700 15px/1 "Plus Jakarta Sans",Inter,sans-serif;color:rgba(19,41,75,.55)}' +
    'html.msn3 #msp .p-c.k{background-color:var(--papel);background-image:var(--papel-dib);background-size:32px;color:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08),0 1px 2px rgba(19,41,75,.05),0 6px 16px -6px rgba(19,41,75,.10);z-index:1}' +
    'html.msn3 #msp .p-c.k.on{border-color:#13294b;box-shadow:0 2px 4px rgba(19,41,75,.06),0 14px 32px -10px rgba(19,41,75,.22)}' +
    'html.msn3 #msp .p-c.k .p-rib{justify-content:flex-start;gap:16px;padding:9px 14px;color:#13294b;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 2px/100% 1px no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 calc(100% - 3px)/100% 1px no-repeat,var(--cinta)}' +
    'html.msn3 #msp .p-c.k .p-rib .p-env{color:#13294b}' +
    'html.msn3 #msp .p-c.k .p-rd{border-color:rgba(255,255,255,.75);background:transparent}' +
    'html.msn3 #msp .p-c.k.on .p-rd{border-color:#F4EEE2}html.msn3 #msp .p-c.k.on .p-rd:after{background:#F4EEE2}' +
    'html.msn3 #msp .p-c:not(.k):not(.on):not(.g) .p-rd{border-color:#8D98AB}' +
    'html.msn3 #msp .p-c.k .p-ah{background:#fff;color:#B3182B}' +
    'html.msn3 #msp .p-c.k .p-pie{background:transparent;border-top-color:rgba(255,255,255,.16)}' +
    'html.msn3 #msp .p-c.k .p-seg{background:rgba(0,0,0,.24)}' +
    'html.msn3 #msp .p-c.k .p-m small,html.msn3 #msp .p-c.k .p-pr small,html.msn3 #msp .p-c.k .p-pr s,html.msn3 #msp .p-c.k .p-ql,html.msn3 #msp .p-c.k .p-lk.l{color:rgba(255,255,255,.88)}' +
    'html.msn3 #msp .p-c.k .n3-tr{flex:0 0 100%}' +
    'html.msn3 .n3-pw{--pw:132px;position:relative;z-index:0;height:96px;margin:0;pointer-events:none}' +
    'html.msn3 .n3-pf{--pw:132px;position:relative;z-index:2;height:0;margin:0;pointer-events:none}' +
    'html.msn3 .n3-tx{position:absolute;left:2px;bottom:12px;margin:0;font:500 14px/1.35 Inter,sans-serif;color:#5a6880}' +
    'html.msn3 .n3-tx b{display:block;font:700 18px/1.25 "Plus Jakarta Sans",Inter,sans-serif;letter-spacing:-.01em;color:#13294b}' +
    'html.msn3 .n3-pj{position:absolute;right:10px;width:var(--pw);height:calc(var(--pw)*.875);bottom:calc(var(--pw)*-.175)}' +
    'html.msn3 .n3-pw.no,html.msn3 .n3-pw.no+.n3-pf{display:none}' +
    'html.msn3 .n3-pj svg{display:block;width:100%;height:100%;overflow:visible}' +
    'html.msn3 .n3-pw .n3-pj svg{filter:drop-shadow(0 5px 7px rgba(60,30,15,.22))}html.msn3 .n3-pf .n3-pj svg{filter:drop-shadow(0 3px 3px rgba(50,20,12,.35))}' +
    '@media(min-width:768px){html.msn3 .n3-pw,html.msn3 .n3-pf{--pw:148px}html.msn3 .n3-pw{height:106px}html.msn3 .n3-pj{right:16px}html.msn3 .n3-tx b{font-size:20px}}' +
    'html.msn3 .n3-pj .oj{transform-box:fill-box;transform-origin:center}' +
    'html.msn3 .n3-pj .cab{transform-box:view-box;transform-origin:80px 125px}' +
    'html.msn3 .n3-pw.pre .cu{transform:translateY(130px)}html.msn3 .n3-pw.pre+.n3-pf .pat{opacity:0}' +
    'html.msn3 .n3-pw.entra .cu{animation:n3-sube .52s cubic-bezier(.2,.7,.2,1) both}' +
    'html.msn3 .n3-pw.entra+.n3-pf .pat{animation:n3-apoya .36s cubic-bezier(.2,.7,.2,1) .16s both}' +
    'html.msn3 .n3-pw.entra .oj{animation:n3-parp 3.4s linear .9s 1 both}' +
    'html.msn3 .n3-pw.hola .cab{animation:n3-cab .7s cubic-bezier(.65,0,.35,1)}' +
    'html.msn3 .n3-pw .senal circle{opacity:0;transform-box:fill-box;transform-origin:center}' +
    'html.msn3 .n3-pw.hola .senal circle{animation:n3-sen 1.3s ease-out .1s 2}html.msn3 .n3-pw.entra .senal circle{animation:n3-sen 1.3s ease-out .7s 2}' +
    'html.msn3 .n3-pw.hola .senal circle+circle{animation-delay:.45s}html.msn3 .n3-pw.entra .senal circle+circle{animation-delay:1.05s}' +
    '@keyframes n3-sube{0%{transform:translateY(130px)}70%{transform:translateY(-5px)}100%{transform:none}}' +
    '@keyframes n3-apoya{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}' +
    '@keyframes n3-parp{0%,4%,32%,36%,100%{transform:scaleY(1)}6%,10%,34%,35%{transform:scaleY(.12)}}' +
    '@keyframes n3-cab{0%,100%{transform:rotate(0)}40%{transform:rotate(4deg)}}' +
    '@keyframes n3-sen{0%{opacity:.9;transform:scale(.8)}100%{opacity:0;transform:scale(2.5)}}' +
    'html.msn3 #mshn-kit{padding-top:26px}' +
    'html.msn3 .mshn-k.n3{position:relative;overflow:visible;background-color:var(--papel);background-image:var(--papel-dib);background-size:32px}' +
    'html.msn3 .mshn-k.n3 .bn{position:relative;z-index:1;justify-content:flex-start;gap:18px;padding:0 70px 0 16px;border-radius:14px 14px 0 0;font-weight:800;color:#13294b;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 2px/100% 1px no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 0 calc(100% - 3px)/100% 1px no-repeat,var(--cinta)}' +
    'html.msn3 .n3-v{position:absolute;z-index:2;top:0;bottom:0;right:28px;width:18px;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 2px 0/1px 100% no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) calc(100% - 3px) 0/1px 100% no-repeat,var(--cinta)}' +
    'html.msn3 .mshn-k.n3>.n3-mono{position:absolute;z-index:3;top:-18px;right:-4px;width:82px;height:63px;filter:drop-shadow(0 2px 0 var(--mono-sombra))}' +
    'html.msn3 .mshn-k.n3 .bd{position:relative;z-index:1;display:flex;flex-direction:column;align-items:stretch;gap:16px;padding:16px 58px 18px 16px}' +
    'html.msn3 .n3-ma{display:flex;flex-direction:column;gap:16px;min-width:0}' +
    'html.msn3 .mshn-k.n3 .t b{font-size:18px;line-height:1.22;letter-spacing:-.01em;text-wrap:balance}' +
    'html.msn3 .mshn-k.n3 .t .pr{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px;margin:8px 0 0;color:rgba(255,255,255,.88)}' +
    'html.msn3 .mshn-k.n3 .t .pr strong{font-size:26px;letter-spacing:-.01em;font-variant-numeric:tabular-nums}' +
    'html.msn3 .mshn-k.n3 .t .pr del{flex-basis:100%;font:600 14px Inter,sans-serif;color:rgba(255,255,255,.6);font-variant-numeric:tabular-nums}' +
    'html.msn3 .mshn-k.n3 .t small{display:block;margin-top:6px;font:500 13px/1.35 Inter,sans-serif;color:rgba(255,255,255,.88);font-variant-numeric:tabular-nums}' +
    'html.msn3 .mshn-k.n3 .t em{font-style:normal;font-weight:700;color:#fff}' +
    'html.msn3 .mshn-k.n3 a{align-self:flex-start;min-width:176px;height:50px;background:#F4EEE2;color:#13294b;box-shadow:0 8px 20px -10px rgba(0,0,0,.5)}' +
    '@media(hover:hover){html.msn3 .mshn-k.n3 a:hover{background:#fff}}' +
    '.mshn-k.n3 a:after{content:"";flex:none;width:16px;height:16px;margin-left:8px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12h14M13 6l6 6-6 6%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23000%27 stroke-width=%272.4%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3E%3Cpath d=%27M5 12h14M13 6l6 6-6 6%27/%3E%3C/svg%3E") center/contain no-repeat}' +
    'html.msn3 .mshn-k.n3 a:focus-visible{outline-color:#fff}' +
    'html.msn3 .n3-ba{display:none}' +
    '@media(max-width:359px){html.msn3 .n3-tr{gap:0 4px;padding:8px}}' +
    '@media(min-width:768px){html.msn3 .n3-v{width:26px;right:38px}html.msn3 .mshn-k.n3>.n3-mono{width:118px;height:90px;top:-30px;right:-8px}html.msn3 .mshn-k.n3 .bn{padding:0 130px 0 20px}html.msn3 .mshn-k.n3 .bd{flex-direction:row;align-items:center;gap:28px;padding:24px 118px 24px 24px}html.msn3 .n3-ma{flex:0 0 300px}html.msn3 .n3-ma .n3-tr{display:none}html.msn3 .mshn-k.n3 .t b{font-size:22px}' +
    'html.msn3 .n3-ba{display:grid;flex:1 1 auto;grid-template-columns:repeat(3,1fr);gap:10px;align-items:center;padding:14px;border-radius:8px;background:var(--crema);box-shadow:inset 0 2px 8px rgba(90,60,30,.18)}html.msn3 .n3-ba i{display:block;height:72px;background:center/contain no-repeat}}' +
    '@media(min-width:1000px){html.msn3 .n3-ma{flex-basis:400px}html.msn3 .n3-ba{grid-template-columns:1fr 1fr 1.5fr 1.5fr .62fr .62fr;gap:6px 14px;min-height:170px;padding:22px 26px;align-content:center}html.msn3 .n3-ba i{height:112px}}' +
    '.n3-at{position:absolute;z-index:5;pointer-events:none;--k:var(--at);--k2:var(--ats)}' +
    '.n3-at>div{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;overflow:hidden}' +
    '.n3-at i{position:absolute;top:0;bottom:0;right:var(--r,40px);width:8px;background:linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) 1px 0/1px 100% no-repeat,linear-gradient(rgba(0,0,0,.14),rgba(0,0,0,.14)) calc(100% - 2px) 0/1px 100% no-repeat,var(--at);transform:scaleY(0);transform-origin:50% 0;transition:transform .16s cubic-bezier(.65,0,.35,1)}' +
    '.n3-at svg{position:absolute;top:-7px;right:calc(var(--r,40px) - 6px);width:20px;height:15px;overflow:visible;opacity:0;transform:scale(.2) rotate(-12deg);transform-origin:50% 60%;transition:transform .14s cubic-bezier(.34,1.56,.64,1),opacity .1s}' +
    '.n3-at.on i{transform:scaleY(1)}.n3-at.on svg{opacity:1;transform:none}' +
    '.n3-at.off i{transform:scaleY(0);transform-origin:50% 100%;transition-duration:.2s}.n3-at.off svg{opacity:0;transition-duration:.2s}' +
    '.n3-at.cae i{transform:translateY(4px) scaleY(1);opacity:0;transition:transform .22s,opacity .22s}.n3-at.cae svg{transform:translateY(4px);opacity:0;transition:transform .22s,opacity .22s}' +
    '@media(prefers-reduced-motion:reduce){html.msn3 .n3-pj *,html.msn3 #n3-gir .lit{animation:none!important}html.msn3 #n3-gir>div{transition:none}}' +
    '';
  var st = d.createElement('style'); st.id = 'msn3-css'; st.textContent = css; (d.head || H).appendChild(st);

  function $(s, r) { return (r || d).querySelector(s); }
  function crear(tag, cls, html) { var e = d.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function poner(padre, el, antes) { padre.insertBefore(el, antes || null); puestos.push(el); return el; }
  function money(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function im(n) { return '<i style="background-image:url(' + IMG + n + '.webp)"></i>'; }
  function fallar(e) {
    if (e && window.console) console.error('navidad-deco.js', e);
    fin = 1;
    deshacer.forEach(function (f) { try { f(); } catch (x) { } });
    puestos.forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    H.classList.remove('msn3');
    if (st.parentNode) st.parentNode.removeChild(st);
  }

  /* gorrito en el logo */
  function gorrito() {
    var logo = $('header #logo img') || $('#logo .logo-img');
    if (!logo || !logo.parentNode) return;
    var caja = logo.closest('#logo') || logo.parentNode, g = $('.n3-gor', caja);
    if (!g) {
      if (getComputedStyle(caja).position === 'static') caja.style.position = 'relative';
      g = poner(caja, crear('span', 'n3-gor', GORRO)); g.setAttribute('aria-hidden', 'true');
    }
    var r = logo.getBoundingClientRect(), c = caja.getBoundingClientRect(), pc = innerWidth >= 768;
    if (!r.width) return;
    g.style.left = (r.left - c.left - (pc ? 10 : 8)) + 'px';
    g.style.top = (r.top - c.top - (pc ? 13 : 10)) + 'px';
  }

  /* moño en la barra de aviso */
  function barra() {
    var b = d.getElementById('msnb');
    if (b && !$('.n3-mono', b)) poner(b, crear('span', '', MONO).firstChild, b.firstChild);
  }

  /* guirnalda */
  var gw = 0;
  function guirnalda() {
    if (!home && !ficha) return;
    var hd = $('header.js-head-main');
    if (!hd) return;
    var g = d.getElementById('n3-gir');
    if (!g) {
      g = crear('div', '', '<div></div>'); g.id = 'n3-gir'; g.setAttribute('aria-hidden', 'true');
      poner(hd, g);
      var pend = 0, ver = function () { pend = 0; g.classList.toggle('sube', (window.pageYOffset || 0) > 120); };
      var alScroll = function () { if (!pend) { pend = 1; requestAnimationFrame(ver); } };
      addEventListener('scroll', alScroll, { passive: true });
      deshacer.push(function () { removeEventListener('scroll', alScroll); });
      ver();
    }
    var w = Math.round(hd.clientWidth);
    if (w && w !== gw) { gw = w; g.firstChild.innerHTML = guirnaldaSvg(w, w >= 768); }
  }

  /* kit en la home */
  var TRAE = ' role="img" aria-label="2 localizadores, 2 tarjetas y 2 Key Tag"';
  function kitHome() {
    var k = $('#mshn-kit .mshn-k');
    if (!k || k.classList.contains('n3') || !k.getAttribute('data-tr')) return;
    var bd = $('.bd', k), a = $('a', bd);
    if (!bd || !a) return;
    var antes = [].slice.call(bd.childNodes), p = +k.getAttribute('data-precio'), tr = +k.getAttribute('data-tr'), ah = +k.getAttribute('data-ahorro'), pct = +k.getAttribute('data-pct');
    var ma = crear('div', 'n3-ma', '<div class="t"><b>2 localizadores, 2 tarjetas y 2 Key Tag</b><div class="pr">' + (ah > 0 ? '<del>' + money(tr + ah) + '</del>' : '') + '<strong>' + money(tr) + '</strong>por transferencia</div>' +
      '<small>' + money(p) + ' con tarjeta' + (ah > 0 ? '<br><em>Ahorrás ' + money(ah) + ' · ' + pct + '%</em>' : '') + '</small></div>' +
      '<div class="n3-tr"' + TRAE + '>' + im('loc-x2') + '<b>+</b>' + im('tarj-x2') + '<b>+</b>' + im('key-x2') + '</div>');
    var ba = crear('div', 'n3-ba', im('disco') + im('disco') + im('tarjeta') + im('tarjeta') + im('keytag') + im('keytag'));
    ba.setAttribute('role', 'img'); ba.setAttribute('aria-label', '2 localizadores, 2 tarjetas y 2 Key Tag');
    var tx = a.textContent;
    bd.textContent = ''; bd.appendChild(ma); ma.appendChild(a); bd.appendChild(ba);
    a.textContent = 'Regalar el pack'; a.setAttribute('data-n3ata', '');
    k.classList.add('n3');
    var v = poner(k, crear('div', 'n3-v')), m = poner(k, crear('span', '', MONO).firstChild);
    v.setAttribute('aria-hidden', 'true'); m.setAttribute('aria-hidden', 'true');
    deshacer.push(function () { a.textContent = tx; bd.textContent = ''; antes.forEach(function (n) { bd.appendChild(n); }); k.classList.remove('n3'); });
  }

  /* kit en la ficha, con el reno */
  function kitFicha() {
    var k = $('#msp .p-c.k');
    if (!k || k.__n3) return;
    var th = $('.p-th', k), tit = $('.p-m b', k);
    if (!th || !tit) return;
    k.__n3 = 1;
    var tarj = /^\s*2 tarjetas/i.test(tit.textContent), ant = th.innerHTML, cls = th.className;
    th.className = 'n3-tr'; th.setAttribute('role', 'img'); th.setAttribute('aria-label', '2 localizadores, 2 tarjetas y 2 Key Tag');
    if (tarj) th.style.gridTemplateColumns = '1.4fr auto 1.85fr auto 1.1fr';
    th.innerHTML = (tarj ? im('tarj-x2') + '<b>+</b>' + im('loc-x2') : im('loc-x2') + '<b>+</b>' + im('tarj-x2')) + '<b>+</b>' + im('key-x2');
    var w = poner(k.parentNode, crear('div', 'n3-pw', '<p class="n3-tx"><b>¿Es para regalar?</b>El pack trae todo.</p><div class="n3-pj" aria-hidden="true">' + reno[0] + '</div>'), k);
    poner(k.parentNode, crear('div', 'n3-pf', '<div class="n3-pj" aria-hidden="true">' + reno[1] + '</div>'), k);
    deshacer.push(function () { th.className = cls; th.removeAttribute('role'); th.removeAttribute('aria-label'); th.style.gridTemplateColumns = ''; th.innerHTML = ant; });
    if (quieto || !window.IntersectionObserver) return;
    w.classList.add('pre');
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect(); w.classList.remove('pre'); void w.offsetWidth; w.classList.add('entra');
      setTimeout(function () { w.classList.remove('entra'); }, 4800);
    }, { threshold: .6 });
    io.observe(w);
    var on = k.classList.contains('on');
    var mo = new MutationObserver(function () {
      var o = k.classList.contains('on');
      if (o && !on) { w.classList.remove('hola'); void w.offsetWidth; w.classList.add('hola'); }
      on = o;
    });
    mo.observe(k, { attributes: true, attributeFilter: ['class'] });
    deshacer.push(function () { io.disconnect(); mo.disconnect(); });
  }

  /* el botón se ata: va en una capa al lado, porque el botón se vuelve a dibujar mientras agrega */
  function ata(b, queda) {
    if (quieto || fin || !b.offsetParent) return;
    var pa = b.offsetParent, cs = getComputedStyle(b), rgb = (cs.backgroundColor.match(/\d+/g) || []).map(Number), rojo = rgb[0] > 170 && rgb[1] < 90;
    if (b.__at && b.__at.parentNode) b.__at.parentNode.removeChild(b.__at);
    var o = crear('span', 'n3-at', '<div><i></i></div>' + MONO); b.__at = o;
    o.setAttribute('aria-hidden', 'true');
    o.style.cssText = 'left:' + b.offsetLeft + 'px;top:' + b.offsetTop + 'px;width:' + b.offsetWidth + 'px;height:' + b.offsetHeight + 'px;border-radius:' + cs.borderTopLeftRadius;
    o.style.setProperty('--at', rojo ? '#F4EEE2' : '#E3262F'); o.style.setProperty('--ats', rojo ? '#D6CAB3' : '#A8162A');
    var rg = d.createRange(); rg.selectNodeContents(b);
    var libre = b.getBoundingClientRect().right - rg.getBoundingClientRect().right;
    o.style.setProperty('--r', (libre >= 60 ? 34 : Math.max(5, (libre - 8) / 2)) + 'px');
    pa.appendChild(o); void o.offsetWidth; o.classList.add('on');
    var t = setInterval(function () {
      var er = d.getElementById('msp-err');
      if (b.id === 'msp-add' && er && er.textContent.trim()) return suelta('cae');
    }, 150), f = setTimeout(function () { suelta('off'); }, queda);
    function suelta(c) { clearInterval(t); clearTimeout(f); o.classList.remove('on'); o.classList.add(c); setTimeout(function () { if (o.parentNode) o.parentNode.removeChild(o); }, 260); }
  }
  function tocar(e) {
    var b = e.target && e.target.closest && e.target.closest('[data-n3ata],#msp-add,#msp-hoja .p-add,button.a-add.msac-btn');
    if (!b || b.disabled || b.classList.contains('p-off')) return;
    try { ata(b, b.tagName === 'A' ? 800 : 1700); } catch (x) { }
  }
  d.addEventListener('click', tocar, true);
  deshacer.push(function () { d.removeEventListener('click', tocar, true); });

  var n = 0;
  function tick() {
    if (fin) return;
    try {
      if (ahora() >= HASTA) return fallar();
      H.classList.add('msn3');
      gorrito(); barra(); guirnalda(); kitHome(); kitFicha();
    } catch (e) { return fallar(e); }
    setTimeout(tick, ++n < 34 ? 300 : 1500);
  }
  tick();
  addEventListener('resize', function () { if (fin) return; try { gorrito(); guirnalda(); } catch (e) { fallar(e); } });
}();
