# Cotejo del capítulo 5

Se revisaron las páginas PDF 83–86 (impresas 81–84) contra sus imágenes a 150 y 300 ppp. La transcripción conserva el orden de lectura, los párrafos, los subtítulos (incluido el apartado 3a y el rótulo «Serie de cambios que ilustran los casos 1 y 2»), las referencias a los diagramas 71–74 y la indicación «Ver diagrama siguiente». La capa de texto del PDF trae los figurines mal reconocidos, así que la fuente fue la imagen. Los figurines se representan con letras algebraicas internacionales y los peones de las listas de piezas, sin letra.

## Posiciones

Las cuatro posiciones se leyeron de las imágenes. El impreso dibuja varias piezas blancas con relleno negro. Su color se fijó a partir de las jugadas del texto:

- Diagrama 71: las torres de "e2" y "e1" son blancas (2.♖e8+ y 3.♖xe8+).
- Diagrama 72: la torre de "d3" es blanca (32.♖b3).
- Diagrama 73: las torres de "e3" y "c2" son blancas (21...♖xe3 22.♗xe3 y 23.♖e2).
- Diagrama 74: las torres de "e1" y "f1" son blancas (6.♖f7+ y 8.♖d1+). El diagrama muestra la posición anterior a 1.d5, aunque en la página aparece después de 3.♘e5. Las negras conservan el enroque, como sugiere «Las negras debían haber enrocado».

La posición de la jugada 55 de Rosselli–Rubinstein, que el libro da en la prosa, es la posición inicial de la segunda y la tercera línea del visor del diagrama 73. Las otras posiciones descritas en la prosa (casos 1, 2, 3 y 3a, y la lucha por "e4") quedan como texto, como en el capítulo 3. Los FEN están en `src/data/ejemplos.ts`.

## Jugadas

Las cinco líneas de los cuatro visores se recorrieron con chessops (`pnpm validate:content`): todas las medias jugadas son legales, incluida la variante 62.f5 de Rosselli–Rubinstein. No se encontraron erratas de notación. El mate de 10.♗f3++ se registra como `Bf3#` en el visor.

## Locución

«partida n° 11», «partida n° 12» y «tiempo(s)» tienen su lectura en `src/data/locuciones.json`.
