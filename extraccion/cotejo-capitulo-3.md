# Cotejo del capítulo 3

Se revisaron las páginas PDF 34–42 (impresas 32–40) contra sus imágenes. La transcripción conserva el orden de lectura, los párrafos, los subtítulos, los epígrafes, las referencias a los diagramas 27–37 (incluidos 30a y 32a) y el esquema final. Los figurines se representan con letras algebraicas internacionales y los peones de las listas de piezas, sin letra.

## Posiciones

Las trece posiciones se leyeron de las imágenes a 220 y 400 ppp. El impreso dibuja las damas blancas y la torre blanca de "b6" (diagrama 36) en negro; el color se fijó por las jugadas del texto. El diagrama 33 muestra solo las dos torres blancas y el rey negro, así que se muestra con `Diagram`, sin reproducción, como los diagramas estáticos del capítulo 2. Los FEN están en `src/data/ejemplos.ts` y, los de los diagramas 27 y 33, en el MDX.

## Jugadas del impreso

| Página PDF (impresa) | Lectura del impreso | Lectura para el visor |
| --- | --- | --- |
| 36 (34) | `1. Nf6+ Kh8 2. Qxh6+ … 2... gxf6 3. Rh7++` | `2... gxh6`. Después de 2.Dxh6+ el rey negro está en jaque y solo el peón de "g7" puede tomar la dama. |
| 39 (37) | `3. Rdg7+ Kf8 4. Ng5!` | `3. Rcg7+`. Tras 1.Tg7+ y 2.Th7 la torre de "d7" ya está en "h7"; la que vuelve a "g7" es la de "c7". |

El Markdown conserva las lecturas del impreso y el MDX usa las lecturas para el visor. Las 24 líneas de los trece visores se recorrieron con chessops: todas las medias jugadas son legales, incluidas las variantes intercaladas en la prosa que tienen visor propio (2.♔f1? y 2.♔e1! en 32a, 52...♖f7 y 57.♖e8 en 36, y las tres defensas de las negras en 37).

## Erratas de texto

- PDF 40 (38): «entonces hemos ganando un tiempo» se lee «hemos ganado» en el capítulo.
- PDF 41 (39): «Amenaza ..♖a7» se escribe con los tres puntos de las jugadas de las negras.

## Esquema

La página PDF 42 (impresa 40) es un organigrama en versalitas. Se reproduce con cajas en el componente `board/EsquemaFilas.astro`, con el texto en minúsculas porque el diseño no usa rótulos en mayúsculas.

## Diagrama 27 y las jugadas sueltas del apartado 2

Se cotejó la página PDF 35 (impresa 33), renderizada con `pdftoppm` a 110 ppp, contra el FEN `r5k1/p1pR2pp/1p6/8/8/8/PPP3PP/2K5 b - - 0 1`: torre negra en a8 y rey negro en g8; peones negros en a7, c7, g7, h7 y b6; torre blanca en d7; peones blancos en a2, b2, c2, g2, h2 y rey blanco en c1. Coincide pieza por pieza y en las ocho filas. El impreso no rotula quién juega en este diagrama; juegan negras porque la prosa abre con «...♖c8» (Ta8-c8, legal). El pie del impreso es «La séptima fila».

La prosa también nombra tres posiciones que el libro no dibuja. Se registran como esquemas en `ejemplos.ts` y no tienen figurines que cotejar; se comprobó que cada una se deduce del texto de la página 33:

- `esquema-diagrama-27-alfil-f1`: la posición tras «...♖c8» con un alfil blanco en f1 («un alfil en "f1" (en lugar de "g3")»). Con él, «♗a6» (Af1-a6, legal) ataca la torre de c8 y «desplaza la pieza defensora».
- `esquema-diagrama-27-alfil-g3`: la misma posición con un alfil blanco en g3 y un caballo negro en g6. El libro dice que «se habría logrado el propósito» sin dar jugadas, así que el esquema no tiene ninguna.
- Un alfil blanco añadido no cambia el material relevante del diagrama; el rey negro sigue en g8 y el blanco en c1 en las tres posiciones.

Las jugadas sueltas («...♖c8», «♗a6», «♖1d4») se enlazan con la regla del [caso 8](../docs/enlazado-de-jugadas.md#8-jugadas-sueltas-sin-número). No se tocó el texto del capítulo.
