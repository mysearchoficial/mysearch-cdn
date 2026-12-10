#!/bin/sh
# Arma los dos archivos que carga el sello, juntando los scripts en este orden:
#   ms.js        lo que se ve primero (encabezado y portada); chico, para que la portada no espere al resto.
#   ms-resto.js  todo lo demás.
# Cada módulo va en try/catch: si uno falla, los demás siguen.
# Desde el 10/12/2026 Wigy está desinstalado: los scripts que dependían de él quedan en el repo pero fuera de acá.
cd "$(dirname "$0")"
armar() {
  salida="$1"; shift
  {
    echo "/* My Search · $salida — generado por build.sh, no editar a mano. */"
    for f in "$@"; do
      echo; echo "/* ---- $f ---- */"
      echo "try {"
      cat "$f"
      echo; echo "} catch (e) { if (window.console) console.error('$salida: $f', e); }"
    done
  } > "$salida"
}
armar ms.js nuevo-flag.js sin-popup.js tira-acc.js huecos.js encabezado.js portadas.js home-nueva.js navidad-portada.js
armar ms-resto.js faq-plegable.js paginas.js contacto.js carrito-lateral.js autopack-tarjeta.js transf-carrito.js accesorios.js galeria.js ficha-packs.js ficha-bloques.js ficha-videos.js carrito-nuevo.js pulido.js navidad.js navidad-deco.js navidad-fx.js navidad-regalo.js
