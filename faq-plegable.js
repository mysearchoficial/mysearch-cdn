/* My Search · Preguntas frecuentes plegables.
   El editor de páginas de Tiendanube borra <details>, así que la página trae cada pregunta como
   <h3 class="msfaq-q"> seguida de su respuesta (<p>). Acá se arman las tarjetas plegables.
   Sin este script la página se lee igual, con todas las respuestas a la vista. */
!function () {
  var d = document, qs = d.querySelectorAll('h3.msfaq-q');
  if (!qs.length) return;
  var st = d.createElement('style');
  st.textContent =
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
    box.appendChild(q); cuerpo.appendChild(a); box.appendChild(cuerpo);
    q.setAttribute('role', 'button'); q.setAttribute('tabindex', '0'); q.setAttribute('aria-expanded', 'false');
    function cambiar() { var on = box.classList.toggle('on'); q.setAttribute('aria-expanded', on ? 'true' : 'false'); }
    q.addEventListener('click', cambiar);
    q.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cambiar(); } });
    if (q.id && location.hash === '#' + q.id) { box.classList.add('on'); q.setAttribute('aria-expanded', 'true'); }
  });
}();
