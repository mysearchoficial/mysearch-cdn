#!/bin/sh
# Arma ms.js (el único archivo que carga el sello) juntando los scripts en este orden.
# Cada módulo va en try/catch: si uno falla, los demás siguen.
# Desde el 10/12/2026 Wigy está desinstalado: los scripts que dependían de él quedan en el repo pero fuera de ms.js.
cd "$(dirname "$0")"
{
  echo "/* My Search · ms.js — generado por build.sh, no editar a mano. */"
  for f in nuevo-flag.js sin-popup.js tira-acc.js huecos.js faq-plegable.js paginas.js contacto.js carrito-lateral.js autopack-tarjeta.js transf-carrito.js accesorios.js encabezado.js galeria.js portadas.js home-nueva.js ficha-packs.js ficha-bloques.js ficha-videos.js carrito-nuevo.js pulido.js navidad.js navidad-portada.js navidad-deco.js navidad-fx.js navidad-regalo.js; do
    echo; echo "/* ---- $f ---- */"
    echo "try {"
    cat "$f"
    echo; echo "} catch (e) { if (window.console) console.error('ms.js: $f', e); }"
  done
} > ms.js
