/* Versión nueva (sin Wigy) para todos desde el 09/12/2026; Wigy desinstalado el 10/12/2026.
   window.msNuevo queda siempre en true: los módulos todavía lo consultan. */
window.msNuevo = true;
document.documentElement.classList.add('msnuevo');
try { localStorage.removeItem('msnuevo'); } catch (e) {}
