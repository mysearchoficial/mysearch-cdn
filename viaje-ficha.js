/* My Search · Kit Viaje: sus colores y sus piezas en el selector de packs de las fichas del Localizador y la Tarjeta.
   Precio, celulares y alta al carrito siguen en ficha-packs.js. */
!function () {
  var V = window.msViaje;
  if (!V || location.pathname.indexOf('/productos/') !== 0) return;
  var d = document, A = 'html.msv ';
  var st = d.createElement('style'), M = A + '#msp .p-c.k', T = '{background:#a93612;color:#fff}';
  st.id = 'msvs-css';
  st.textContent = M + T + M + ' .p-rib{background:var(--mv-ar);color:var(--mv-az)}' + M + ' .p-rib .p-env{color:var(--mv-az)}' + M + '.on{border-color:var(--mv-az)}' +
    M + ' :is(.p-m b,.p-m small,.p-pr,.p-pr small,.p-pr s,.p-pr b,.p-pr strong){color:#fff}' + M + ' .p-rd{border-color:rgba(255,255,255,.8);background:transparent}' + M + ' :is(.p-ql,.p-pr del,.p-lk.l){color:#fff}' + M + '.on .p-rd{border-color:#fff}' + M + '.on .p-rd:after{background:#fff}' +
    M + ' .p-m b{font-size:22px;line-height:1.1}' + M + ' .p-ah{background:#fff;color:var(--mv-co2)}' + M + ' .p-pie{background:transparent;border-top-color:rgba(255,255,255,.25)}' +
    A + '#msp .mv-th{width:100%;padding:12px 6px;border-radius:10px;background:var(--mv-ar)}' + A + '#msp .mv-th ul{margin:0;padding:0;list-style:none}' + A + '#msp .mv-th .mv-kp span{height:74px}' + A + '#msp .mv-th .mv-kp .k img{height:70px}' + A + '#msp .mv-th .mv-kp li{font-size:12.5px}' + A + '#msp .mv-th .mv-kp img{max-width:88px}' + A + '#msp .mv-th .mv-kp li:first-child img{max-width:62px}';
  d.head.appendChild(st);
  var n = 0;
  (function tick() {
    var th = d.querySelector('#msp .p-c.k .p-th');
    if (th) { th.className = 'mv-th'; th.innerHTML = V.piezas(); return; }
    if (++n < 60) setTimeout(tick, 200);
  })();
}();
