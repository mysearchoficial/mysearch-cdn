/* Versión nueva (sin Wigy) para todos desde el 09/12/2026.
   ?nuevo=0 vuelve a la anterior en este navegador por 24 h (para comparar); ?nuevo=1 vuelve a la nueva.
   Con la nueva, build.sh deja afuera los scripts viejos que dependen de Wigy. */
!function () {
  var q = location.search.match(/[?&]nuevo=([01])/), on = true, DIA = 864e5;
  try {
    if (q) { if (q[1] === '0') localStorage.setItem('msnuevo', '0:' + Date.now()); else localStorage.removeItem('msnuevo'); }
    var t = localStorage.getItem('msnuevo');
    if (t && t.indexOf('0:') === 0 && Date.now() - +t.slice(2) < DIA) on = false;
    else if (t) localStorage.removeItem('msnuevo');
  } catch (e) {}
  window.msNuevo = on;
  if (on) { document.documentElement.classList.add('msnuevo'); return; }
  var poner = function () {
    if (!document.body || document.getElementById('msnuevo-tag')) return;
    var a = document.createElement('a');
    a.id = 'msnuevo-tag'; a.href = '?nuevo=1'; a.textContent = 'Versión anterior · volver a la nueva';
    a.style.cssText = 'position:fixed;left:8px;top:100px;z-index:2147483000;background:#13294b;color:#fff;font:600 11px Inter,sans-serif;padding:4px 8px;border-radius:6px;opacity:.85;text-decoration:none';
    document.body.appendChild(a);
  };
  if (document.body) poner(); else document.addEventListener('DOMContentLoaded', poner);
}();
