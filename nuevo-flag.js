/* Bandera de lo nuevo, sin Wigy: ?nuevo=1 lo prende en este navegador por 24 h, ?nuevo=0 lo apaga.
   Con la bandera, build.sh deja afuera los scripts viejos que dependen de Wigy y se ve una etiqueta para salir. */
!function () {
  var q = location.search.match(/[?&]nuevo=([01])/), on = false, DIA = 864e5;
  try {
    if (q) { if (q[1] === '1') localStorage.setItem('msnuevo', String(Date.now())); else localStorage.removeItem('msnuevo'); }
    var t = +localStorage.getItem('msnuevo');
    on = t > 0 && Date.now() - t < DIA;
    if (!on) localStorage.removeItem('msnuevo');
  } catch (e) {}
  window.msNuevo = on;
  if (!on) return;
  document.documentElement.classList.add('msnuevo');
  var poner = function () {
    if (!document.body || document.getElementById('msnuevo-tag')) return;
    var a = document.createElement('a');
    a.id = 'msnuevo-tag'; a.href = '?nuevo=0'; a.textContent = 'Versión nueva · salir';
    a.style.cssText = 'position:fixed;left:8px;bottom:84px;z-index:2147483000;background:#13294b;color:#fff;font:600 11px Inter,sans-serif;padding:4px 8px;border-radius:6px;opacity:.85;text-decoration:none';
    document.body.appendChild(a);
  };
  if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
}();
