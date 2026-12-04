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
