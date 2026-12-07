/* Wigy · caja del botón «Agregar al carrito» (30/11/2026)
   Wigy empezó a envolver el botón en una caja propia con display:flex en fila. Los bloques que el sello
   agrega después del botón (nota del ahorro, reseñas, videos, FAQ, ficha técnica) quedaban adentro de esa
   caja y se veían en columnas angostas, una al lado de la otra. Esto la vuelve una columna. */
(function () {
  var d = document;
  if (d.getElementById('mswc-css')) return;
  var st = d.createElement('style');
  st.id = 'mswc-css';
  st.textContent =
    msW('.wigy-widget-bundle-cantidad .nube-box:has(> .wigy-bundle-cantidad-boton)') + '{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;align-items:stretch!important}' +
    msW('.wigy-widget-bundle-cantidad .nube-box:has(> .wigy-bundle-cantidad-boton)>*') + '{width:auto!important;max-width:100%!important;flex:none!important}';
  (d.head || d.documentElement).appendChild(st);
})();
