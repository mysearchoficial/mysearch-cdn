/* My Search · Kit Viaje: base de la campaña (datos del kit, dibujos y estilos que comparten la portada, el inicio y la ficha).
   Reemplaza a la Navidad y no tiene fecha de fin: se saca quitando los módulos viaje*.js de build.sh.
   El kit es el producto no listado que antes se llamaba Pack Navidad (mismo id, contenido y precio).
   El ahorro compara contra las seis piezas compradas sueltas, igual que los otros packs de la tienda.
   Falla abierta: el CSS vive bajo html.msv, que se pone acá. */
!function () {
  if (!window.msNuevo) return;
  var d = document, H = d.documentElement;
  if (window.msViaje) return;
  var s = d.querySelector('script[src*="mysearch-cdn@"]'), m = s && /^(.*mysearch-cdn@[^/]+)\//.exec(s.src);
  var IMG = (m ? m[1] : 'https://cdn.jsdelivr.net/gh/mysearchoficial/mysearch-cdn@main') + '/img/viaje/';
  function plata(n) { return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  var V = window.msViaje = {
    id: '387590981', img: IMG, plata: plata,
    url: '/productos/localizador-mysearch/#kit',
    precio: 149800, antes: 2 * 49900 + 2 * 59900 + 2 * 6900, transf: .9, cuotas: 3,
    wa: 'https://wa.me/5493816155468?text='
  };
  V.ahorro = Math.round((V.antes - V.precio) * V.transf);
  V.pct = Math.round((V.antes - V.precio) / V.antes * 100);

  function foto(n, w, h, c) { return '<img src="' + IMG + n + '.webp" width="' + w + '" height="' + h + '" alt=""' + (c || ' loading="lazy"') + '>'; }
  V.foto = foto;
  V.precioHtml = function () {
    return '<div class="mv-pr"><s>' + plata(V.antes * V.transf) + '</s><b>' + plata(V.precio * V.transf) + '</b><small>por transferencia</small><small>' + plata(V.precio) + ' con tarjeta</small></div>';
  };
  V.piezas = function () {
    var a = foto('disco', 240, 240), t = foto('tarjeta', 640, 426), k = foto('keytag', 158, 520);
    return '<ul class="mv-kp"><li><span>' + a + a + '</span><b>2 localizadores</b></li><li class="t"><span>' + t + t + '</span><b>2 tarjetas</b></li><li class="k"><span>' + k + k + '</span><b>2 Key Tag</b></li></ul>';
  };
  V.donde = function () {
    function li(k, w, h, x, y, r, t, p) {
      return '<li class="' + k + '"><svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="' + IMG + 'dv-' + k + '.webp" width="' + w + '" height="' + h + '"/><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle class="o" cx="' + x + '" cy="' + y + '" r="' + r + '"/></svg><div><b>' + t + '</b><p>' + p + '</p></div></li>';
    }
    return '<h2>Dónde va cada uno</h2><p class="mv-baj">Un kit, cuatro cosas cubiertas.</p><ul class="mv-dv">' +
      li('valija', 540, 810, 222, 459, 97, 'Valija', 'Una tarjeta en el bolsillo.') +
      li('mochila', 720, 1080, 392, 522, 100, 'Mochila', 'Un localizador colgado con su Key Tag.') +
      li('llaves', 720, 846, 264, 423, 90, 'Llaves de casa', 'El otro localizador, con el otro Key Tag.') +
      li('billetera', 540, 635, 299, 310, 97, 'Billetera', 'La otra tarjeta, en el lugar de una de crédito.') + '</ul>';
  };

  var J = '"Plus Jakarta Sans",Inter,sans-serif', A = 'html.msv ';
  var RAYAS = 'repeating-linear-gradient(90deg,rgba(90,22,2,.34) 0 4px,rgba(255,255,255,.07) 4px 24px,transparent 24px 64px)';
  V.rayas = RAYAS;
  var css = [
    'html.msv{--mv-az:#13294b;--mv-az2:#5a6880;--mv-co:#c9431a;--mv-co2:#a93612;--mv-ar:#efe0c8}',
    /* barra de aviso: correa de valija. La etiqueta cuelga del logo. */
    A + '#msnb{background:repeating-linear-gradient(90deg,rgba(255,255,255,.05) 0 2px,transparent 2px 5px),var(--mv-co);border:solid var(--mv-ar);border-width:3px 0;box-shadow:inset 0 1px 0 var(--mv-co2),inset 0 -1px 0 var(--mv-co2)}',
    A + '.mv-tag{position:absolute;z-index:2;width:12px;height:25px;border-radius:4px 4px 7px 7px;pointer-events:none;background:radial-gradient(circle at 50% 5px,#13294b 2px,transparent 2.5px),linear-gradient(#fff,#fff) 50% 13px/6px 2px no-repeat,linear-gradient(#fff,#fff) 50% 18px/6px 2px no-repeat,#e2653c;transform-origin:50% 0;animation:mv-pend 4s ease-in-out infinite}',
    '@keyframes mv-pend{0%,100%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}',
    /* piezas comunes */
    A + '.mv{box-sizing:border-box;width:100%;max-width:1180px;margin:0 auto;padding:28px 18px;color:var(--mv-az);font:400 16px/1.5 Inter,sans-serif;text-align:left}' + A + '.mv *{box-sizing:border-box}' + A + '.mv ul{margin:0;padding:0;list-style:none}' + A + '.mv li{margin:0}' + A + '.mv p{margin:0}' + A + '.mv img{border:0}',
    A + '.mv h2{margin:0;color:inherit;font:800 26px/1.15 ' + J + ';letter-spacing:-.02em;text-transform:none;text-align:left}' + A + '.mv .mv-baj{margin-top:4px;color:var(--mv-az2)}',
    A + '.mv-bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:54px;padding:10px 26px;border:0;border-radius:10px;background:var(--mv-co);color:#fff!important;font:700 17px/1.2 ' + J + ';text-align:center;text-decoration:none!important;text-transform:none;letter-spacing:0;cursor:pointer;transition:background .18s,transform .18s}' + A + '.mv-bt:hover{background:var(--mv-co2)}' + A + '.mv-bt:active{transform:scale(.98)}' + A + '.mv-bt:focus-visible{outline:2px solid currentColor;outline-offset:3px}',
    A + '.mv-bt.claro{background:#fff;color:var(--mv-az)!important}' + A + '.mv-bt.claro:hover{background:#efece3}' + A + '.mv-bt.az{background:var(--mv-az)}' + A + '.mv-bt.az:hover{background:#0d1e38}' + A + '.mv-bt[disabled]{opacity:.6;cursor:default}',
    A + '.mv-pr{display:flex;flex-direction:column;color:inherit;font:400 14px/1.35 Inter,sans-serif;font-variant-numeric:tabular-nums}' + A + '.mv-pr s{opacity:.85}' + A + '.mv-pr b{font:800 32px/1.1 ' + J + ';letter-spacing:-.02em}' + A + '.mv-pr small{font-size:14px;opacity:.9}',
    A + '.mv-kp{display:grid;grid-template-columns:1fr 1.25fr .9fr;gap:8px;text-align:center}' + A + '.mv-kp li{display:flex;flex-direction:column;justify-content:flex-end;gap:12px;font:700 13.5px/1.2 ' + J + ';color:var(--mv-az)}' + A + '.mv-kp b{white-space:nowrap;font-weight:700}' + A + '.mv-kp span{display:flex;justify-content:center;align-items:center;height:104px;filter:drop-shadow(0 9px 8px rgba(70,40,15,.35))}',
    A + '.mv-kp img{display:block;width:62%;max-width:none;height:auto;margin:0 -10%}' + A + '.mv-kp img+img{transform:translateY(26%)}' + A + '.mv-kp .t img{width:70%;margin:0 -14%;transform:rotate(-8deg) translateY(-14%)}' + A + '.mv-kp .t img+img{transform:translateY(26%)}' + A + '.mv-kp .k img{width:auto;height:98px;margin:0 2px;transform:rotate(7deg)}' + A + '.mv-kp .k img+img{transform:rotate(-6deg)}',
    /* dónde va cada uno */
    A + '.mv .mv-dv{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}' + A + '.mv-dv li{position:relative;overflow:hidden;border-radius:16px;aspect-ratio:3/4.3;color:#fff}' + A + '.mv-dv svg{position:absolute;left:0;top:-24%;width:100%;height:124%;display:block}' + A + '.mv-dv li div{position:absolute;inset:auto 0 0;padding:44px 14px 14px;background:linear-gradient(transparent,rgba(9,18,34,.88) 62%)}' + A + '.mv-dv b{display:block;font:700 19px/1.2 ' + J + '}' + A + '.mv-dv p{font-size:14px;line-height:1.35;color:#fff}',
    A + '.mv-dv circle{fill:none;stroke:#fff;stroke-width:5}' + A + '.mv-dv .o{transform-box:fill-box;transform-origin:center;animation:mv-onda 3.2s ease-out infinite}@keyframes mv-onda{from{transform:scale(1);opacity:.9}to{transform:scale(1.55);opacity:0}}',
    '@media(min-width:768px){' + A + '.mv{padding:36px 30px}' + A + '.mv h2{font-size:32px}' + A + '.mv .mv-dv{grid-template-columns:1.3fr 1.05fr 1fr;grid-template-rows:1fr 1fr;gap:16px;height:clamp(500px,46vw,640px)}' + A + '.mv-dv li{aspect-ratio:auto}' + A + '.mv-dv svg{top:0;height:100%}' + A + '.mv-dv .valija,' + A + '.mv-dv .mochila{grid-row:span 2}' + A + '.mv-dv b{font-size:22px}' + A + '.mv-dv p{font-size:15px}}',
    '@media(prefers-reduced-motion:reduce){' + A + '.mv-tag,' + A + '.mv-dv .o{animation:none!important}}'
  ].join('');
  var st = d.createElement('style'); st.id = 'msv-css'; st.textContent = css; (d.head || H).appendChild(st);
  H.classList.add('msv');

  function etiqueta() {
    var logo = d.querySelector('header #logo img') || d.querySelector('#logo .logo-img');
    if (!logo) return;
    var caja = logo.closest('#logo') || logo.parentNode, t = caja.querySelector('.mv-tag');
    if (!t) {
      if (getComputedStyle(caja).position === 'static') caja.style.position = 'relative';
      t = d.createElement('span'); t.className = 'mv-tag'; t.setAttribute('aria-hidden', 'true'); caja.appendChild(t);
    }
    var r = logo.getBoundingClientRect(), c = caja.getBoundingClientRect();
    if (!r.width) return;
    t.style.left = (r.right - c.left + 5) + 'px'; t.style.top = (r.top - c.top + 3) + 'px';
  }
  function seguro() { try { etiqueta(); } catch (e) { if (window.console) console.error('viaje.js', e); } }
  [0, 400, 1500, 4000].forEach(function (ms) { setTimeout(seguro, ms); });
  addEventListener('resize', seguro);
}();
