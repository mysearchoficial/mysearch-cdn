#!/bin/sh
# Arma ms.js (el único archivo que carga el sello) juntando los scripts en este orden.
# Cada módulo va en try/catch: si uno falla, los demás siguen.
# VIEJOS: dependen de Wigy; van envueltos para que no corran con la bandera ?nuevo=1 (nuevo-flag.js).
cd "$(dirname "$0")"
NUEVOS="encabezado.js galeria.js portadas.js home-nueva.js ficha-packs.js ficha-bloques.js ficha-videos.js carrito-nuevo.js"
VIEJOS="sello-wigy.js wigy-caja.js bf-timer.js combo-os.js kit-bf.js pack3-tarjeta.js barra-compra.js videos-arriba.js"
{
  echo "/* My Search · ms.js — generado por build.sh, no editar a mano. */"
  for f in nuevo-flag.js sin-popup.js tira-acc.js huecos.js faq-plegable.js paginas.js contacto.js sello-wigy.js wigy-clases.js wigy-caja.js bf-timer.js combo-os.js carrito-lateral.js kit-bf.js pack3-tarjeta.js autopack-tarjeta.js transf-carrito.js barra-compra.js videos-arriba.js accesorios.js $NUEVOS; do
    echo; echo "/* ---- $f ---- */"
    echo "try {"
    case " $VIEJOS " in
      *" $f "*) echo "if (!window.msNuevo) {"; cat "$f"; echo; echo "}";;
      *) cat "$f";;
    esac
    echo; echo "} catch (e) { if (window.console) console.error('ms.js: $f', e); }"
  done
} > ms.js
