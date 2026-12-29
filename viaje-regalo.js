/* My Search · Kit Viaje: el popup del cupón (Marketing Nube, ex Perfit) con los colores de la campaña.
   Solo cambia cómo se ve. El formulario, el envío y el cupón siguen siendo los de Marketing Nube, y el monto se lee de su
   título: si allá dice $5.000 acá dice $5.000. Las condiciones (pie) también son las de allá.
   Falla abierta: si no encuentra el monto, deja el popup como viene. */
!function () {
  if (!window.msNuevo || !window.MutationObserver) return;
  var d = document, H = d.documentElement;
  if (!window.msViaje) return;
  var FOTO = 'https://d1a9qnv764bsoo.cloudfront.net/stores/007/481/104/rte/mysearch-matias-franco.jpg';
  var J = '"Plus Jakarta Sans",Inter,sans-serif', F = 'html.msv form.msvr';
  var css =
    'html.msv .p-layer:has(form.msvr){background:rgba(9,18,36,.66)!important}' +
    F + '{width:calc(100% - 32px)!important;max-width:400px!important;margin:max(28px,calc(50vh - 290px)) auto 28px!important;border-radius:18px!important;overflow:hidden!important;background:#fff!important;box-shadow:0 24px 60px -12px rgba(0,0,0,.55)!important;font-family:Inter,sans-serif}' +
    F + ' *{font-family:inherit}' +
    F + ' .p-col-image{display:none!important}' +
    F + ' .p-grid{display:block!important}' +
    F + ' .p-col-form{padding:0!important;margin:0!important}' +
    /* tapa: etiqueta de valija */
    F + ' .msvr-t{position:relative;padding:42px 24px 30px;text-align:center;color:#F4EEE2;background:var(--mv-co)}' +
    F + ' .msvr-t:before{content:"";position:absolute;left:50%;top:12px;width:46px;height:12px;margin-left:-23px;border-radius:8px;background:#6e1f06}' + F + ' .msvr-t:after{content:"";position:absolute;left:0;right:0;bottom:0;border-bottom:3px dashed #fff}' +
    F + ' .msvr-t .e{display:block;font:700 13px/1 Inter,sans-serif;letter-spacing:.2px;color:#F4EEE2}' +
    F + ' .msvr-t .n{display:block;margin:10px 0 8px;font:800 62px/1 ' + J + ';letter-spacing:-.03em;color:#fff;font-variant-numeric:tabular-nums}' +
    F + ' .msvr-t .p{display:block;font:600 16px/1.3 Inter,sans-serif;color:#F4EEE2}' +
    /* cuerpo */
    F + ' .p-body{padding:24px 24px 20px!important;background:#fff!important;border-radius:0!important}' +
    F + ' .msvr-q{display:flex;align-items:center;gap:12px;margin:0 0 16px;text-align:left}' +
    F + ' .msvr-q img{flex:none;width:58px;height:58px;border-radius:50%;object-fit:cover;object-position:50% 18%}' +
    F + ' .msvr-q p{margin:0!important;font:500 15px/1.42 Inter,sans-serif!important;color:#3c4a63!important;text-align:left!important}' +
    F + ' .msvr-q b{font-weight:700;color:#13294b}' +
    F + ' :is(.p-title,.p-text,.p-interests){display:none!important}' +
    F + ' .p-field{margin:0 0 10px!important}' +
    F + ' .p-field input[type="text"]{height:52px!important;padding:0 16px!important;border:1.5px solid rgba(19,41,75,.22)!important;border-radius:12px!important;font-size:16px!important;color:#13294b!important;background:#fff!important;outline:0;box-shadow:none!important}' +
    F + ' .p-field input[type="text"]:focus{border-color:#13294b!important}' +
    F + ' .p-field input[type="text"].p-error{border-color:#B3182B!important;background:#fff!important}' +
    F + ' .p-body p.p-error-message{margin:6px 0 0!important;color:#B3182B!important;font-size:13px!important;text-align:left}' +
    F + ' button.p-submit{height:54px!important;margin:0!important;padding:0 20px!important;border-radius:12px!important;background:var(--mv-co)!important;color:#fff!important;font:700 17px/1 ' + J + '!important;letter-spacing:0;text-transform:none}' +
    F + ' .p-body p.p-footer{margin:12px 0 0!important;font:400 12.5px/1.45 Inter,sans-serif!important;color:#5a6880!important;text-align:center!important}' +
    F + ' .p-perfit-ad{position:static!important;margin:8px 0 0!important;text-align:center}' + F + ' .p-perfit-ad a{font-size:11px!important;color:#8a94a6!important}' +
    F + ' .p-body:has(.p-success){display:flex;align-items:center;justify-content:center}' +
    F + ' .p-success{position:static!important;margin:0!important;padding:8px 0 14px;font:600 17px/1.45 ' + J + '!important;color:#13294b!important;text-align:center}' +
    F + '>.p-close{top:10px!important;right:10px!important;z-index:3;width:40px!important;height:40px!important;border-radius:50%!important;background:rgba(0,0,0,.22)!important;box-shadow:none!important;color:#fff!important;font:400 26px/1 Inter,sans-serif!important}' +
    '@media(min-width:768px){' + F + '{max-width:440px!important}' + F + ' .msvr-t .n{font-size:72px}' + F + ' .p-body{padding:28px 32px 22px!important}}';

  function envolver(f) {
    if (f.classList.contains('msvr')) return;
    var t = f.querySelector('.p-title'), b = f.querySelector('.p-body'), g = f.querySelector('.p-submit'), m = t && /\$\s?\d{1,3}(?:\.\d{3})+/.exec(t.textContent);
    if (!b || !g || !m || !H.classList.contains('msv')) return;
    if (!d.getElementById('msvr-css')) { var s = d.createElement('style'); s.id = 'msvr-css'; s.textContent = css; d.head.appendChild(s); }
    var c = d.createElement('div'), q = d.createElement('div'), n = m[0].replace(/\s/g, '');
    c.className = 'msvr-t';
    c.innerHTML = '<span class="e">Para tu próximo viaje</span><span class="n">' + n + '</span><span class="p">de regalo en tu primera compra</span>';
    q.className = 'msvr-q';
    q.innerHTML = '<img src="' + FOTO + '" alt="Matías y Franco" width="58" height="58"><p><b>Somos Matías y Franco.</b> Dejanos tu mail y te mandamos el cupón.</p>';
    b.parentNode.insertBefore(c, b);
    t.parentNode.insertBefore(q, t);
    g.textContent = 'Quiero mi cupón';
    f.classList.add('msvr');
  }
  function mirar() {
    try { [].forEach.call(d.querySelectorAll('.p-layer form.p-optin'), envolver); } catch (e) { if (window.console) console.error('viaje-regalo.js', e); }
  }
  new MutationObserver(mirar).observe(d.body, { childList: true });
  mirar();
}();
