/* My Search · Sin el popup de $3.000 (Perfit / Marketing Nube) en las fichas y en el carrito.
   Decisión de los dueños (07/12/2026): tapa la compra. En la home y el resto sigue igual, salvo con el carrito lateral
   abierto (10/12/2026): ahí tampoco se ve. */
!function () {
  var d = document, b = d.body, H = d.documentElement;
  if (!b) return;
  var st = d.createElement('style');
  if (/\btemplate-(product|cart)\b/.test(b.className)) {
    st.textContent = '.p-layer{display:none!important}body.p-popup-open{overflow:auto!important}';
    d.head.appendChild(st);
    return;
  }
  st.textContent = 'html.ms-sinpop .p-layer{display:none!important}';
  d.head.appendChild(st);
  var m = d.getElementById('modal-cart');
  if (!m || !window.MutationObserver) return;
  function mirar() { H.classList.toggle('ms-sinpop', m.classList.contains('modal-show')); }
  new MutationObserver(mirar).observe(m, { attributes: true, attributeFilter: ['class'] });
  mirar();
}();
