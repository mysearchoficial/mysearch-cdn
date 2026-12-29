/* My Search · Kit Viaje en el inicio: portada con la valija, dónde va cada uno, clientas en el aeropuerto y bloque del kit.
   La portada tapa el carrusel del administrador (html.msv-hero). Si falla el armado o la imagen de la valija, se saca y vuelve el carrusel.
   Los demás bloques entran cuando home-nueva.js terminó (html.mshn-on). */
!function () {
  var V = window.msViaje;
  if (!V || (location.pathname !== '/' && location.pathname !== '')) return;
  var d = document, H = d.documentElement;
  if (d.getElementById('msvh-css')) return;
  var J = '"Plus Jakarta Sans",Inter,sans-serif', A = 'html.msv ', P = A + '#mv-hero ', H0 = 'html.msv.msv-hero :is(#mv-hero .g,.mv)', C = A + 'body.template-home .js-home-sections-container>';
  var quieto = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var css = [
    'html.msv-hero .section-slider-home{display:none!important}',
    C + '#mv-hero{order:0}' + C + '#mv-donde,' + C + '#mv-ellas,' + C + '#mshn-kit{order:3}' + C + '#mshn-vid{order:4}' + C + '#mshn-elegi{order:5}' + C + '#mshn-acc{order:6}',
    A + '#mv-hero{position:relative;overflow:hidden;margin:0;background:#0c1c36;color:#fff;isolation:isolate;font:400 16px/1.5 Inter,sans-serif}' + P + '*{box-sizing:border-box}',
    P + '.esc,' + P + '.pai{position:absolute;inset:0;width:100%;height:100%;max-width:none}' + P + '.pai{object-fit:cover;object-position:50% 30%}' + P + '.esc{z-index:-1}' + P + '.esc:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(9,22,44,.92) 0,rgba(9,22,44,.8) 48%,rgba(9,22,44,.1) 74%)}',
    P + '.g{position:relative;display:grid;max-width:1180px;margin:0 auto;padding:22px 18px 0}' + P + '.t{position:relative;z-index:2;text-align:left}',
    P + 'h2{margin:0;color:#fff;max-width:14ch;font:800 clamp(34px,9.6vw,42px)/1.05 ' + J + ';letter-spacing:-.03em;text-transform:none}' + P + '.b{margin:12px 0 18px;max-width:40ch;color:#e6ecf4}',
    P + '.tab{display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 16px;font-weight:600;font-size:15px}' + P + '.tab b{display:flex;gap:2px;min-height:30px}',
    P + '.tab i{display:grid;place-items:center;width:20px;height:30px;border-radius:3px;background:linear-gradient(#1b1d22 49%,#000 49% 51%,#25282e 51%);color:#ffe9c4;font:700 18px/1 ' + J + '}' + P + '.tab i.v{visibility:hidden}' + P + '.tab i.gi{animation:mv-flap .16s}@keyframes mv-flap{0%{transform:scaleY(.55)}100%{transform:none}}',
    P + '.c{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px}',
    P + '.v{position:relative;justify-self:center;width:min(94vw,420px);margin:14px 0 8px}' + P + '.v a{display:block}' + P + '.vj{position:relative;aspect-ratio:1080/1000}' + P + '.vj img{position:absolute;inset:0;width:100%;height:100%;max-width:none}',
    P + '.cin{position:absolute;inset:auto 0 0;height:54px;z-index:-1;background:linear-gradient(#5b6675,#39424f 10%,#1a212b 12%,#0e141c)}' + P + '.cin i{position:absolute;inset:8px 0 0;background:repeating-linear-gradient(100deg,#222b37 0 74px,#0c1118 74px 78px);animation:mv-cinta 3.4s linear 2 forwards}@keyframes mv-cinta{to{background-position-x:-312px}}',
    A + '#mv-hero.va .vj{animation:mv-llega 1.5s cubic-bezier(.2,.7,.25,1) both}@keyframes mv-llega{from{transform:translateX(110vw)}}' + A + '#mv-hero.va .x{animation:mv-cae .55s cubic-bezier(.25,1.2,.5,1) calc(1.35s + var(--i)*.16s) both}@keyframes mv-cae{from{transform:translateY(-9%) scale(1.03);opacity:0}}',
    /* franja de confianza: sigue la cinta */
    A + '.mshn-conf{background:#0e141c!important;color:#fff!important;border:0!important}' + A + '.mshn-conf :is(b,strong,span,small,div){color:#fff!important}' + A + '.mshn-conf svg{color:#ffd08a!important}',
    /* clientas */
    A + '#mv-ellas .e{display:grid;gap:22px;align-items:center}' + A + '#mv-ellas .f{position:relative;overflow:hidden;width:100%;max-width:340px;margin:0 auto;border-radius:22px;background:#efece3;aspect-ratio:4/5}' + A + '#mv-ellas .f button{display:block;width:100%;height:100%;padding:0;border:0;background:none;cursor:pointer}' + A + '#mv-ellas .f :is(img,video){display:block;width:100%;height:100%;object-fit:cover;object-position:50% 14%}' + A + '#mv-ellas .f video{object-fit:contain;background:#0e141c}',
    A + '#mv-ellas .f span{position:absolute;left:14px;bottom:14px;display:flex;align-items:center;gap:8px;padding:10px 18px 10px 12px;border-radius:24px;background:var(--mv-az);color:#fff;font:700 15px/1.2 ' + J + '}',
    A + '#mv-ellas blockquote{margin:0 0 10px;padding:0;border:0;color:inherit;font:700 clamp(23px,3vw,36px)/1.2 ' + J + ';letter-spacing:-.02em}' + A + '#mv-ellas p{color:var(--mv-az2)}',
    /* kit */
    A + '#mshn-kit{margin:0!important;padding:0!important}',
    A + '.mv-kv{display:grid;gap:22px;padding:26px 20px;border-radius:26px;overflow:hidden;color:#fff;background:linear-gradient(180deg,#a93612 58%,rgba(169,54,18,0) 66%),' + V.rayas + ',#a93612}' + A + '.mv-kv :is(.mv-pr s,.mv-pr small){opacity:1}' + A + '.mv .mv-kv h2{margin-bottom:8px;font-size:clamp(28px,4vw,42px)}' + A + '.mv-kv .mv-pr{margin:16px 0 8px}' + A + '.mv-kv .mv-pr b{font-size:38px}' + A + '.mv .mv-kv .a{margin-bottom:18px;font-weight:600}',
    A + '.mv-kv .p{min-width:0;padding:16px 8px;border-radius:18px;background:var(--mv-ar);box-shadow:inset 0 0 0 3px #d8c19b,inset 0 0 0 6px var(--mv-ar),inset 0 0 0 7px rgba(19,41,75,.25)}' + A + '.mv-kv .mv-kp span{height:130px}' + A + '.mv-kv .mv-kp .k img{height:124px}',
    '@media(max-width:767px){html.msv-arriba .btn-whatsapp,html.msv-arriba .js-btn-fixed-bottom{opacity:0!important;visibility:hidden!important}}',
    '@media(min-width:768px){' + P + '.pai{width:109%}' + P + '.esc:after{background:linear-gradient(90deg,rgba(9,22,44,.93) 0,rgba(9,22,44,.82) 30%,rgba(9,22,44,.5) 41%,transparent 53%)}',
    P + '.g{grid-template-columns:minmax(0,1.02fr) minmax(0,1fr);align-items:center;gap:20px;min-height:clamp(480px,46vw,660px);padding:0 30px}' + P + '.t{padding:28px 0 82px}' + P + 'h2{font-size:clamp(40px,5vw,72px)}' + P + '.b{font-size:18px}' + P + '.v{width:min(108%,660px);align-self:end;margin:26px 0 14px}' + P + '.cin{height:72px}',
    A + '.mv-kv{background:linear-gradient(90deg,#a93612 46%,rgba(169,54,18,0) 54%),' + V.rayas + ',#a93612;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:center;gap:40px;padding:44px 48px}' + A + '.mv-kv .p{padding:40px 26px}' + A + '.mv-kv .mv-kp span{height:190px}' + A + '.mv-kv .mv-kp .k img{height:184px}' + A + '.mv-kv .mv-kp li{font-size:17px}' + A + '#mv-ellas .e{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:56px}' + A + '#mv-ellas .f{max-width:none}}',
    '@media(min-width:768px) and (max-width:1023px){' + A + '.mv-kv{gap:24px;padding:32px 26px}' + A + '.mv-kv .p{padding:30px 12px}' + A + '.mv-kv .mv-kp span{height:130px}' + A + '.mv-kv .mv-kp .k img{height:124px}' + A + '.mv-kv .mv-kp li{font-size:13.5px}}',
    /* mismos márgenes que las secciones propias de la tienda, en cada ancho */
    H0 + '{padding-left:16px;padding-right:16px}@media(min-width:768px){' + H0 + '{max-width:1168px;padding-left:24px;padding-right:24px}}@media(min-width:1200px){' + H0 + '{max-width:1158px}}@media(min-width:1400px){' + H0 + '{max-width:1318px}}',
    '@media(prefers-reduced-motion:reduce){' + P + '*{animation:none!important}}'
  ].join('');
  var st = d.createElement('style'); st.id = 'msvh-css'; st.textContent = css; (d.head || H).appendChild(st);

  var hero = null, giro = 0;
  function sacar(e) {
    if (e && window.console) console.error('viaje-home.js: vuelve el carrusel', e);
    clearInterval(giro); H.classList.remove('msv-hero', 'msv-arriba');
    if (hero && hero.parentNode) hero.parentNode.removeChild(hero);
    hero = null;
  }
  function portada(caja) {
    var im = V.img, p = ' fetchpriority="high"';
    hero = d.createElement('section'); hero.id = 'mv-hero';
    hero.innerHTML = '<div class="esc" aria-hidden="true"><picture><source media="(max-width:767px)" srcset="' + im + 'lago-m.webp"><img class="pai" src="' + im + 'lago.webp" width="1920" height="880" alt=""></picture></div>' +
      '<div class="g"><div class="t"><p class="tab" aria-hidden="true"><span>Tu valija en</span><b></b></p><h2>Tu valija viaja.<br>Vos sabés <span style="white-space:nowrap">dónde está.</span></h2>' +
      '<p class="b">2 localizadores, 2 tarjetas y 2 Key Tag para la valija, la mochila, la billetera y las llaves. Los ves en el mapa de tu celular, sin abono.</p>' +
      '<div class="c"><a class="mv-bt" href="' + V.url + '">Ver el Kit Viaje</a>' + V.precioHtml() + '</div></div>' +
      '<div class="v"><a href="' + V.url + '" tabindex="-1" aria-hidden="true"><div class="vj">' + V.foto('valija', 1080, 1000, p) +
      [1, 2, 3].map(function (n) { return V.foto('valija-' + n, 1080, 1000, ' class="x" style="--i:' + (n - 1) + '"'); }).join('') + '</div></a></div></div>' +
      '<div class="cin" aria-hidden="true"><i></i></div>';
    var vs = hero.querySelector('.vj img');
    vs.onerror = function () { sacar(new Error('no cargó la valija')); };
    if (!quieto) hero.classList.add('va');
    caja.insertBefore(hero, caja.firstChild);
    H.classList.add('msv-hero');
    cartel(hero.querySelector('.tab b'));
    function arriba() { H.classList.toggle('msv-arriba', !!hero && (window.pageYOffset || 0) < 500); }
    arriba(); addEventListener('scroll', arriba, { passive: true });
  }
  function cartel(f) {
    var ds = ['EZEIZA', 'BARILOCHE', 'CATARATAS', 'MADRID', 'TU CASA'], AZ = 'ABCDEFGHIJLMNOPRSTUVZ', cs = [], i = 0, k;
    for (k = 0; k < 9; k++) cs.push(f.appendChild(d.createElement('i')));
    function poner(p, ya) {
      cs.forEach(function (c, j) {
        var fin = p[j] && p[j] !== ' ' ? p[j] : ' ', v = ya || c.textContent === fin ? 0 : 2 + j % 3;
        (function gira() {
          c.classList.toggle('v', !v && fin === ' '); c.textContent = v ? AZ[Math.floor(Math.random() * AZ.length)] : fin;
          if (v) { c.classList.remove('gi'); void c.offsetWidth; c.classList.add('gi'); v--; setTimeout(gira, 70); }
        })();
      });
    }
    poner(ds[0], true);
    if (!quieto) giro = setInterval(function () { if (!d.hidden) poner(ds[i = (i + 1) % ds.length]); }, 4600);
  }

  function bloque(id, html) { var s = d.createElement('section'); s.id = id; s.innerHTML = '<div class="mv">' + html + '</div>'; return s; }
  function bloques(kit) {
    var caja = kit.parentNode, vid = 'https://media.mysearchoficial.com/videos/video-aeropuerto';
    var ellas = bloque('mv-ellas', '<div class="e"><div class="f"><button type="button"><img src="' + vid + '.webp" width="360" height="640" alt="Dos clientas en el aeropuerto con su localizador" loading="lazy"><span><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>Ver el video</span></button></div>' +
      '<div><blockquote>“Estamos aquí viajando, y estamos felices y re tranquilas porque tenemos MySearch en la valija.”</blockquote><p>Clientas de MySearch, en el aeropuerto</p></div></div>');
    ellas.querySelector('button').addEventListener('click', function () {
      var v = d.createElement('video'); v.src = vid + '.mp4'; v.controls = true; v.playsInline = true; v.autoplay = true;
      this.parentNode.replaceChild(v, this); v.focus();
      var p = v.play(); if (p && p.catch) p.catch(function () { });
    });
    caja.insertBefore(bloque('mv-donde', V.donde()), kit);
    caja.insertBefore(ellas, kit);
    kit.innerHTML = '<div class="mv"><div class="mv-kv"><div><h2>Kit Viaje</h2><p>Lo que llevás encima y lo que despachás, en un solo kit.</p>' + V.precioHtml() +
      '<p class="a">Ahorrás ' + V.plata(V.ahorro) + ' (' + V.pct + '%) contra comprar las seis piezas sueltas. Envío gratis. Con tarjeta, ' + V.cuotas + ' cuotas sin interés de ' + V.plata(Math.floor(V.precio / V.cuotas)) + '.</p>' +
      '<a class="mv-bt claro" href="' + V.url + '">Elegir el mío</a></div><div class="p">' + V.piezas() + '</div></div></div>';
  }

  var n = 0;
  (function tick() {
    try {
      var caja = d.querySelector('.js-home-sections-container');
      if (caja && !hero && !n) { n = 1; portada(caja); }
      var kit = d.getElementById('mshn-kit');
      if (kit && H.classList.contains('mshn-on') && !d.getElementById('mv-donde')) return bloques(kit);
    } catch (e) { return sacar(e); }
    if (++n < 100) setTimeout(tick, 150);
  })();
}();
