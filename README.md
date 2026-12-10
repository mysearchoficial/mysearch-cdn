# mysearch-cdn

Código propio de la tienda mysearchoficial.com (Tiendanube, diseño Lima), servido por jsDelivr.

Este repositorio es público: todo lo que corre en la tienda se puede leer desde el navegador. **Nunca subir claves, tokens ni datos de clientes.**

## Archivos

| Archivo | Qué hace | Cómo se carga |
|---|---|---|
| `kit-bf.js` | Opción "Kit Black Friday" dentro del selector de packs del Localizador y la Tarjeta, elegida de entrada. Con ella elegida, "Agregar al carrito" carga por separado 3 localizadores (del sistema elegido), 1 tarjeta y 2 Key Tag negros, y lleva al carrito. El precio sale del 3x2 de Wigy más la promoción de Tiendanube "Black Friday kit". Aparece sola desde el 25/11/2026 hasta el 01/12/2026 00:00 (hora Argentina). | Una línea en el sello del pie de página |

Para ver la pestaña antes de la fecha: agregar `?msbf=1` a la URL de la ficha (queda guardado en ese navegador; `?msbf=0` lo apaga).

## Versiones

Cada cambio se publica con el número del commit en la URL, así jsDelivr sirve esa versión exacta:

```
https://cdn.jsdelivr.net/gh/mysearchoficial/mysearch-cdn@<commit>/kit-bf.js
```


## ms.js (desde el 26/11/2026)
El sello carga **un solo archivo**, `ms.js`, que se arma con `./build.sh` juntando, en este orden:
`sello-wigy.js` (los 5 scripts del sello que dependen de Wigy: Ficha Localizador v6, ficha Localizador v2, ficha Tarjeta, packs premium y packs miniaturas, más las reglas de Wigy del CSS avanzado, todos con el prefijo `app-23370_`; se sacaron del sello porque el servidor no deja guardarlo más grande), `wigy-clases.js` (`window.msW`: los selectores de Wigy con y sin el prefijo `app-23370_` que NubeSDK le pone a sus clases desde diciembre de 2026; todo selector de Wigy nuevo va envuelto en `msW(...)`), `wigy-caja.js`, `bf-timer.js` (barra Black Friday con contador, dentro del encabezado fijo), `combo-os.js` (selector iPhone/Android al pie del combo elegido), `carrito-lateral.js` (agregar y abrir el carrito lateral en vez de ir a /comprar/; acomoda las etiquetas de la barra de Wigy 169380),
`kit-bf.js` (Kit Black Friday), `pack3-tarjeta.js` ("Lleva 3" de la Tarjeta agrega el kit nativo "Pack 3 Tarjetas", producto 383780051), `autopack-tarjeta.js` (3 tarjetas sueltas en el carrito se cambian solas por el pack), `transf-carrito.js` (línea "O $X con Transferencia" en el carrito cuando el tema la oculta por promos), `barra-compra.js` (barra de compra fija en celular) y `videos-arriba.js`.
Después de editar cualquiera, correr `./build.sh`, commitear y cambiar el commit en la línea del sello.
`bf-timer.js` y `kit-bf.js` se apagan solos el 01/12/2026 00:00; el resto queda.

## Navidad (01/12 al 31/12/2026, se apaga sola el 01/01/2027; el "Faltan N días" se va el 25/12)
- `navidad-portada.js`: portada con la caja que se abre, la nieve y el trineo. Si falla una imagen, vuelve el carrusel.
- `navidad-deco.js`: gorrito del logo, guirnalda, kit envuelto en la home y las fichas, reno y moño al agregar.
- `navidad-fx.js`: aparición al bajar, cascabel del carrito y mouse en PC.
- `navidad-regalo.js`: el popup del cupón de Marketing Nube envuelto para regalo. Solo el aspecto; el monto se lee de su título.
- `css-avanzado.min.css`: va al final del campo "CSS avanzado" del tema (no en el sello), así se aplica antes de dibujar la página. Tapa lo viejo hasta que corre `ms.js`; si `ms.js` no carga, el `onerror` del sello pone `html.ms-no` y se muestra la tienda sin cambios.
- `navidad.js`: etiqueta "Ideal para regalar".

Las imágenes son `explica/navidad-v3-*.webp`, en media.mysearchoficial.com. Se prueba otra fecha con `window.msAhora`.

## Carga en dos partes (desde el 10/12/2026)
`build.sh` arma dos archivos y el sello carga los dos, con el mismo commit:
- `ms.js`: lo que se ve primero (encabezado y portada). Solo se adelanta en la portada; en las demás páginas lo llama `ms-resto.js`. No ponerle `fetchpriority`: en las fichas le gana a la foto.
- `ms-resto.js`: fichas, carrito, páginas, pulido y el resto de Navidad.

Con un solo archivo, la portada esperaba a bajar 146 KB y en un celular lento tardaba unos 8 segundos en aparecer; así tarda unos 4. Un módulo nuevo va en `ms-resto.js`, salvo que dibuje lo primero que se ve. Si alguno de los dos no carga, su `onerror` pone `html.ms-no`.

## Pulido general
- `pulido.js` va después de `carrito-nuevo.js` y antes de `navidad.js`. Tiene el ancho único de toda la tienda, el pie azul, las categorías con sus preguntas, el login, Contacto, Quiénes somos y los ajustes de celular y tablet. No depende de la fecha.
- La tarjeta roja del kit en las categorías se cambia sola por "¿No sabés cuál te conviene?" después del 31/12/2026.
