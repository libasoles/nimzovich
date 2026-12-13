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

## Esquemas de la prosa (casos 1 y 3, y 3a)

Se cotejaron contra las imágenes de PDF 83 y 84 (impresas 81 y 82) las tres posiciones que el libro describe con palabras y que ahora abren el tablero fijo al tocar sus jugadas:

- `esquema-cambio-simple` (PDF 83): ♖e1, ♗e4 (blancas) – ♔g8, ♘c6, ♗b3, ♙f7, ♙g7, ♙h7 (negras). Coincide. Se enlazan 1.♗xc6 y 1.♗f3. No se enlaza 1.♖a1: las blancas no nombran rey y el rey oculto que añade `replayGame` cae en «a1». Tampoco las respuestas 1…♔f8 / 1…g6, que el texto no empareja con una jugada blanca.
- `esquema-tiempo-en-la-retirada` (PDF 84): ♔b1, ♖b3, ♘d2, ♙f3 – ♔h8, ♗f6, ♘b6, ♙a7, ♙a5. Coincide. Línea 1.♘e4 a4 2.♖xb6 axb6 3.♘xf6.
- `esquema-dama-condenada` (PDF 84): ♔h2, ♕b2, ♙a2, ♙e5, ♙h3 – ♔b8, ♕d6, ♘b7, ♙a4; juegan negras (1…a3 2.♕xb7+). Coincide.

La posición «♘d4, ♗e3, ♙f3, ♙g3, ♙h3 – ♗e7, ♘d5, ♙f7, ♙g7, ♙h7» (PDF 83) no trae jugadas y queda como texto.

## «Como en la partida n° 12» (2026-12-13)

Impresa 81 / PDF 83, apartado 2: el impreso trae «como en la partida n° 12, donde el caballo de "e3" protegía las casillas "g4" y "f5"». La partida n° 12 (Leonhardt – Nimzovich) nunca tiene un caballo en e3. Hays (PDF 63) dice «as in game No. 14 where the Ne3 "protects" the points g4 and f5», y la n° 14, Nimzovich – Behting, juega 6. ♘e3!. Se conservó el texto impreso y la mención se registró en `src/data/partidasMencionadas.ts` hacia `nimzovich-behting` tras 6. ♘e3 (media jugada 11).

