/* Bandera de lo nuevo, sin Wigy (07/12/2026): ?nuevo=1 lo prende en este navegador, ?nuevo=0 lo apaga.
   Con la bandera, build.sh deja afuera los scripts viejos que dependen de Wigy (van envueltos en if (!window.msNuevo)). */
!function () {
  var q = location.search.match(/[?&]nuevo=([01])/), on = false;
  try {
    if (q) { if (q[1] === '1') localStorage.setItem('msnuevo', '1'); else localStorage.removeItem('msnuevo'); }
    on = localStorage.getItem('msnuevo') === '1';
  } catch (e) {}
  window.msNuevo = on;
  if (on) document.documentElement.classList.add('msnuevo');
}();
