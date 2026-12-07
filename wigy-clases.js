/* Wigy · selectores con y sin prefijo (07/12/2026)
   Desde diciembre de 2026 NubeSDK le antepone «app-23370_» a cada clase de Wigy («wigy-selected» pasa a ser
   «app-23370_wigy-selected») y renombra cualquier clase sin prefijo que se le agregue, así que no se
   pueden copiar. window.msW(sel) devuelve el selector en las dos formas; los scripts de este repo lo
   usan en querySelector, closest y CSS. Va primero en ms.js. */
window.msW = function (sel) {
  var p = sel.replace(/\.wigy-/g, '.app-23370_wigy-');
  return p === sel ? sel : sel + ',' + p;
};
