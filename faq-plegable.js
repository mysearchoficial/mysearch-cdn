/* My Search · Preguntas frecuentes plegables.
   El editor de páginas de Tiendanube borra <details>, así que la página trae cada pregunta como
   <h3 class="msfaq-q"> seguida de su respuesta (<p>). Acá se arma el acordeón.
   Versión nueva (window.msNuevo): el mismo acordeón de filetes de las fichas y la home, con "+" que gira.
   Sin este script la página se lee igual, con todas las respuestas a la vista. */
!function () {
  var d = document, qs = d.querySelectorAll('h3.msfaq-q');
  if (!qs.length) return;
  var N = !!window.msNuevo;
  var st = d.createElement('style');
  st.textContent = N ?
    '.msfaq{max-width:760px;margin:0 auto;padding:0;border-bottom:1px solid rgba(19,41,75,.09)}' +
    '.msfaq:not(.msfaq+.msfaq){border-top:1px solid rgba(19,41,75,.09)}' +
    '.msfaq h3.msfaq-q{box-sizing:border-box;display:flex!important;align-items:center;justify-content:space-between;gap:12px;min-height:56px;margin:0!important;padding:16px 0!important;cursor:pointer;font:600 15.5px/1.3 "Plus Jakarta Sans",Inter,sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:#13294b!important;-webkit-tap-highlight-color:transparent}' +
    '.msfaq h3.msfaq-q:after{content:"";flex:none;width:18px;height:18px;background:linear-gradient(currentColor,currentColor) center/18px 1.75px no-repeat,linear-gradient(currentColor,currentColor) center/1.75px 18px no-repeat;transition:transform .2s cubic-bezier(.2,.7,.2,1)}' +
    '.msfaq.on h3.msfaq-q:after{transform:rotate(45deg)}' +
    '.msfaq h3.msfaq-q:focus-visible{outline:2px solid #13294b;outline-offset:2px}' +
    '.msfaq .msfaq-a{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows .24s cubic-bezier(.2,.7,.2,1),visibility 0s .24s}' +
    '.msfaq.on .msfaq-a{grid-template-rows:1fr;visibility:visible;transition-delay:0s}' +
    '.msfaq .msfaq-i{min-height:0;overflow:hidden}' +
    '.msfaq .msfaq-a p{margin:0!important;padding:0 32px 18px 0;font:400 15px/1.6 Inter,sans-serif;color:#5a6880}' +
    '@media(min-width:768px){.msfaq h3.msfaq-q{font-size:16.5px!important}}' +
    '@media(prefers-reduced-motion:reduce){.msfaq .msfaq-a,.msfaq h3.msfaq-q:after{transition:none}}' :
    '.msfaq{background:#fff;border:1px solid #e2e2dc;border-radius:12px;margin:0 0 10px;padding:0 16px}' +
    '.msfaq h3.msfaq-q{margin:0!important;padding:15px 28px 15px 0!important;cursor:pointer;position:relative;font-size:16px!important}' +
    '.msfaq h3.msfaq-q:after{content:"";position:absolute;right:4px;top:50%;width:9px;height:9px;margin-top:-7px;border-right:2px solid #13294b;border-bottom:2px solid #13294b;transform:rotate(45deg);transition:transform .2s}' +
    '.msfaq.on h3.msfaq-q:after{transform:rotate(-135deg);margin-top:-2px}' +
    '.msfaq .msfaq-a{display:none;padding:0 0 15px}.msfaq.on .msfaq-a{display:block}' +
    '.msfaq .msfaq-a p{margin:0!important}';
  d.head.appendChild(st);
  [].forEach.call(qs, function (q) {
    var a = q.nextElementSibling;
    if (!a || a.tagName !== 'P') return;
    var box = d.createElement('div'); box.className = 'msfaq';
    var cuerpo = d.createElement('div'); cuerpo.className = 'msfaq-a';
    q.parentNode.insertBefore(box, q);
    box.appendChild(q);
    if (N) { var i = d.createElement('div'); i.className = 'msfaq-i'; i.appendChild(a); cuerpo.appendChild(i); } else cuerpo.appendChild(a);
    box.appendChild(cuerpo);
    q.setAttribute('role', 'button'); q.setAttribute('tabindex', '0'); q.setAttribute('aria-expanded', 'false');
    function cambiar() { var on = box.classList.toggle('on'); q.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    q.addEventListener('click', cambiar);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cambiar(); } });
    if (q.id && location.hash === '#' + q.id) { box.classList.add('on'); q.setAttribute('aria-expanded', 'true'); }
  });
}();
