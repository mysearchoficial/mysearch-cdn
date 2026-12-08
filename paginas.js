/* My Search · Arreglos de las páginas de contenido (Preguntas frecuentes, ¿Quiénes somos?).
   El editor de páginas de Tiendanube borra display, box-sizing y object-fit de los estilos inline:
   los botones con fondo quedaban en línea y encimados. */
!function () {
  var d = document;
  if (!d.body || !/template-page/.test(d.body.className)) return;
  var st = d.createElement('style');
  st.textContent =
    '.template-page .user-content a[style*="background"]{display:block!important;box-sizing:border-box;max-width:100%;text-align:center;border-radius:12px}' +
    '.template-page .user-content ul[style*="background"]{border-radius:12px}' +
    '.template-page .user-content img[width][height]{object-fit:cover;object-position:center 30%}';
  d.head.appendChild(st);
}();
