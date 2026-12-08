#!/bin/sh
# Arma ms.js (el único archivo que carga el sello) juntando los scripts en este orden.
# VIEJOS: dependen de Wigy; van envueltos para que no corran con la bandera ?nuevo=1 (nuevo-flag.js).
cd "$(dirname "$0")"
NUEVOS="ficha-packs.js"
VIEJOS="sello-wigy.js wigy-caja.js combo-os.js kit-bf.js pack3-tarjeta.js barra-compra.js videos-arriba.js"
{
  echo "/* My Search · ms.js — generado por build.sh, no editar a mano. */"
  for f in nuevo-flag.js sello-wigy.js wigy-clases.js wigy-caja.js bf-timer.js combo-os.js carrito-lateral.js kit-bf.js pack3-tarjeta.js autopack-tarjeta.js transf-carrito.js barra-compra.js videos-arriba.js accesorios.js $NUEVOS; do
    echo; echo "/* ---- $f ---- */"
    case " $VIEJOS " in
      *" $f "*) echo "if (!window.msNuevo) {"; cat "$f"; echo; echo "}";;
      *) cat "$f";;
    esac
  done
} > ms.js
