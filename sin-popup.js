/* My Search · Sin el popup de $3.000 (Perfit / Marketing Nube) en las fichas y en el carrito.
   Decisión de los dueños (07/12/2026): tapa la compra. En la home y el resto sigue igual. */
!function () {
  var d = document, b = d.body;
  if (!b || !/\btemplate-(product|cart)\b/.test(b.className)) return;
  var st = d.createElement('style');
  st.textContent = '.p-layer{display:none!important}body.p-popup-open{overflow:auto!important}';
  d.head.appendChild(st);
}();
