# Cotejo del capítulo 4: esquemas de la prosa

Alcance: los esquemas `esquema-*` del capítulo 4 (*El peón pasado*), no una revisión completa del capítulo. Se cotejaron contra las imágenes de `mi_sistema.pdf` (PDF 65, 69, 70, 71, 74, 75 y 76; impresas 63, 67, 68, 69, 72, 73 y 74), a 100 ppp, con un recorte a 220 ppp del diagrama 58. La capa de texto del PDF no trae los figurines, así que la fuente fue la imagen.

## Posiciones descritas en la prosa

Cada lista de piezas del libro («♔d1, ♖h4 (blancas) – …») coincide con el FEN del esquema, pieza por pieza. En todos los casos el libro no dibuja la posición.

| Esquema | PDF | Posición del libro |
| --- | ---: | --- |
| `esquema-bloqueo-vacaciones` | 65 | blancas ♔d1, ♖h4; negras ♔a8, ♖h8, ♙h5, ♙b4 |
| `esquema-rodeo-peones` | 71 | ♔h5, ♙a4, ♙a5, ♙f5 – ♔d4, ♙b7, ♙f6 |
| `esquema-bloqueo-reserva` | 71 | ♔c4, ♙b4 – ♔c6 |
| `esquema-bloqueo-reserva-b5` | 71 | ♔c5, ♙b5 – ♔b7 (juegan negras: «1…♔b8??») |
| `esquema-peon-protegido` | 74 | ♔a1, ♙f5, ♙g4 – ♔e5, ♙g5 (juegan negras: «1…♔f4») |
| `esquema-peon-alejado` | 74 | ♔e4, ♙a4, ♙c4, ♙h2 – ♔d6, ♙a5, ♙e5, ♙g7 |
| `esquema-sacrificio-de-desvio` | 76 | ♔g3, ♙a4, ♙h2 – ♔h5, ♙a5 |

El bando que juega se dedujo de las jugadas numeradas del texto.

## Diagramas de dos figuras (57, 58 y 63)

Se leyó cada figura por separado. El divisor del diagrama 57 queda tras la columna «e»; el de los diagramas 58 y 63, tras la «d».

- **Diagrama 57** (PDF 69). Figura izquierda: ♔a5, ♙c6 (negras); ♙c5, ♔e6 (blancas). Figura derecha: ♔g8, ♙f5, ♙h5; ♙g3, ♙f2, ♔g2, ♙h2. El FEN del capítulo la reproduce. La variante con alfiles en «f1» y «f7» (PDF 70) parte de la figura derecha más esos dos alfiles.
- **Diagrama 58** (PDF 70). Figura izquierda: ♔b6; ♔c4, ♙b3. Figura derecha: ♔f7, ♙e6; ♙e5, ♔h5. Coincide con el FEN, comprobado en el recorte a 220 ppp.
- **Diagrama 63** (PDF 75). Figura izquierda: ♙a7, ♔c6 (negras); ♙c4, ♔d4, ♙a2 (blancas). Figura derecha: ♔f6, ♙h5; ♔e4, ♙f4, ♙h4. Coincide con el FEN. La jugada «1.c5 ♔c7» de la figura izquierda (PDF 76) ya estaba restituida en el commit 03c35be.

## Jugadas

Las líneas del impreso se leyeron en las páginas citadas y se reprodujeron desde su posición (`pnpm vitest run src`, `esquemas.test.ts`: todas las medias jugadas son legales). No se encontraron erratas de notación en estos pasajes.

## Diagrama 48 y «1...d4 2.♘(♗)xd4» (PDF 58–59)

Se leyeron las páginas 58 y 59 del PDF de Gude. Diagrama 48 (impreso p. 57, PDF 59, juegan negras): ♚h8, ♜d8, ♝b7, ♞f6, ♟d5 (negras); ♘b3, ♗f2, ♔g1 (blancas). Coincide con el FEN del capítulo. El impreso, en negrita, dice «1...d4 2.♘(♗)xd4»; la prosa de la p. 56 confirma que el peón puede ser bloqueado «con ♘d4 o ♗d4». Se registró `diagrama-48` (línea «1... d4») y la jugada ambigua se muestra con dos flechas (b3-d4 y f2-d4) sin jugar ninguna. Sin discrepancias.

## Pendiente o fuera de alcance

- La coronación «4.f8♕» se escribe sin «=» en el impreso; el parser la reconoce desde el commit 2d7f5e5.
- Quedan sin esquema las posiciones sin jugadas numeradas («supongamos que… se añade», diagrama 59; elasticidad del caballo) y las que siguen una partida (diagrama 62).
- Los números de página de los esquemas son los del PDF donde empieza la jugada o la descripción.
