# Cotejo de las condiciones previas (2026-12-13)

Revisión de todos los capítulos en busca de posiciones que la prosa supone y el lector no tenía a la vista: listas de piezas sin esquema, posiciones modificadas de un diagrama, partidas citadas como condición, párrafos que comentan un diagrama sin nombrarlo. Fuente principal: `mi_sistema.pdf` (traducción española), imágenes a 130–300 ppp; segunda fuente: `mi_sistema_hays_1991.pdf` (OCR con `jitesoft/tesseract-ocr` en Docker y lectura de las imágenes). Se comprobó en `dist` que cada pieza con casilla dentro de un `pos-texto`, casilla citada o zona citada esté en la posición que abre.

## Esquemas nuevos (cotejados con la imagen impresa)

| Esquema | Capítulo | PDF | Lectura impresa |
| --- | --- | ---: | --- |
| `esquema-defensor-centralizado` | El cambio | 83 | ♘d4, ♙e3, ♙f3, ♙g3, ♙h3 – ♗e7, ♙d5, ♙f7, ♙g7, ♙h7 |
| `esquema-lucha-de-cambios` | El cambio | 85 | ♖e1, ♗c2, ♘e4, ♙f3, ♙g2, ♙h2 – ♖f8, ♗g6, ♘f6, ♙e5, ♙g7, ♙h7 |
| `esquema-elasticidad-caballo` | El peón pasado | 65 | blancas: ♘d4, ♙e3, ♙f2; negras: ♗b7, ♙d5 |
| `esquema-rey-bloqueador` | El peón pasado | 67 | ♔g4, ♗d1, ♙g5; ♔g6, ♘a7; 1.♗c2+ |
| `esquema-ataque-frontal` | El peón pasado | 70 | ♔f5; ♙f6 |
| `esquema-ejercicio-base-d4` | La cadena de peones | 129 | peones a2, b2, f2, g2, h2 – a7, b7, f7, g7, h7, más el peón blanco «d4» de la consigna |
| `esquema-semiclavada`, `esquema-peon-clavado-columna` | La clavada | 100 | ♗h1 – ♗c6, ♔b7; ♖g6 – ♙g7, ♔g8 |
| `esquema-septima-absoluta`, `esquema-septima-peon-pasado` | La séptima y octava filas | 37 | torre blanca en a7, rey negro en f8, peón negro en f6; ♔h1, ♖e7, ♙b6 – ♔h8, ♖d8 |
| `esquema-diagrama-16-modificado` | Las columnas abiertas | 25 | diagrama 16 sin los alfiles de b6 y e3, peones negros en h7 y g6 |
| `esquema-centralizacion-caballo`, `esquema-isla-de-piezas` | Los elementos estratégicos en el final | 88 | ♔e1, ♘b3, ♙a5, ♙e2, ♙f2, ♙g3, ♙h2 – ♔f8, ♗g6, ♙a6, ♙d6, ♙f7, ♙g7, ♙h7; ♔e2, ♘c2, ♙e3, ♙f2, ♙g2, ♙h3 – ♔f8, ♖d8, ♙f7, ♙g7, ♙h7 |
| `esquema-caballo-zugzwang` | ídem | 92 | ♔e5, ♘c4, ♙a4, ♙b5, ♙g5 – ♔e7, ♘c8, ♙a5, ♙b6, ♙g6; 1.♘e3, o 1.♔d5 |
| `esquema-sexta-fila` | ídem | 94 | ♔g5, ♖c1, ♙a2, ♙b2, ♙d4, ♙f4 – ♔g7, ♖d7, ♙a7, ♙b7, ♙f5, ♙g6 |
| `esquema-final-de-alfiles` | El centro a distancia | 161 | ♔e5, ♗h3, ♙a2, ♙c3, ♙f4, ♙h2 – ♔e7, ♗f7, ♙a6, ♙d5, ♙e6, ♙h7; 1.f5 exf5 2.♗xf5 |
| `esquema-alfil-contra-caballo`, `esquema-alfil-inferior` | El peón «d» aislado | 192 | ♗g2, ♙c5 – ♘b8, ♙c6; ♗b4, ♙c5 – ♘e6, ♙c6 |
| `esquema-diagrama-144-modificado` | El peón doblado | 162 | diagrama 144 con d5, ♔g1, ♖e2 – ♔f8, ♖c8; Hays (#131, pág. 121) igual |
| `esquema-diagrama-153-modificado` | ídem | 176 | diagrama 153 con el caballo negro en c5 |
| `esquema-peones-colgantes` | ídem | 170 | Blancas: ♔g1, ♖c1, ♖f1, ♗e2, ♘f3, ♙a2, ♙b2, ♙d4, ♙e3, ♙f2, ♙g2, ♙h2. Negras: ♔g8, ♖d7, ♖f8, ♗b7, ♘f6, ♙a5, ♙b6, ♙c6, ♙d5, ♙f7, ♙g7, ♙h7 |
| `esquema-cuna`, `esquema-mayoria-cualitativa` | ídem | 174 | ♔g1, ♙f2, ♙g2, ♙h2 – ♙e4, ♙f4, ♙g7, ♙h7; peones a2…h3 – a7…h7 |
| `esquema-superproteccion-columna`, `esquema-superproteccion-base` | La superprotección | 198, 202 | ♖d1, ♘c3, ♙e4 – ♙c7, ♙d6; ♙d4, ♙e5 – ♙d5, ♙e6 |

Todas coinciden con la transcripción del sitio, salvo lo que sigue.

## Discrepancias y erratas

- **El peón «d» aislado, PDF 192.** El impreso trae «♗b4, ♙c5 (blancas) – ♘e6, ♙c6 (negras)» (la «aparente inferioridad» del alfil). El sitio tenía «♘b4». Se restituyó «♗b4» y se regeneró el audio del párrafo con Jorge.
- **El peón pasado, PDF 65.** El impreso trae «1.♖xb4» (la torre de «h4» toma el peón de «b4»). El sitio tenía «1. ♖hb4» y un comentario en `ejemplos.ts` que lo atribuía al libro. Se restituyó «1. ♖xb4» (texto, línea `Rxb4` y comentario) y se regeneró el audio del renglón.
- **La cadena de peones, PDF 128.** El texto da un peón negro en «b6»; `cadena-base-d6` lo tenía en «b7». Hays lo dibuja (diagrama 110b, pág. 97) con el peón en «b6». Se corrigió la FEN; las líneas siguen siendo legales. El impreso trae además «♗e5» entre las negras, errata por «♙e5» (Hays dibuja un peón; el sitio ya decía «♙e5»).
- **El peón doblado, PDF 162.** «Supongamos que, en el diagrama 131…»: El impreso conserva el número de Hays; en su numeración es el diagrama 144. Por decisión del usuario se corrigió el texto a «diagrama 144» (2026-12-13) y se regeneró el audio del párrafo.
- **Las columnas abiertas, PDF 30.** «♘c6» entre las blancas de la posición italiana, errata ya anotada en `ejemplos.ts` (el caballo va de c3 a f5).

## Partidas y diagramas citados como condición (`partidasMencionadas.ts`)

- Leonhardt – Nimzovich (PDF 63–64): el alfil de «c5» que bloquea «c6», tras 18… ♗b7 (media jugada 36); el caballo de «e6» antes de …g6-g5, tras 30. ♕a3 (59).
- Nimzovich – von Freymann (PDF 65 y 81): el alfil de «f4», tras 26. ♗f4 (51); el comentario final sobre el caballo de «f4», tras 19. ♘f4! (37).
- Nimzovich – Giese (PDF 198): la casilla «e5», en el diagrama 126.
- Nimzovich – Aficionado (PDF 13): la ventaja de torre, posición de partida.
- Párrafos que comentan un diagrama sin nombrarlo: 18 (dos), 33, 115, 116, 158, 164, III y V del apéndice.

## Sin resolver

- Los elementos estratégicos en el final, PDF 90: «véase la partida n° 11, en la que 38. ♖f5 crea un refugio para el rey blanco de "f3"». La partida n° 11 (de las partidas ilustrativas de los tres primeros capítulos) no está en el sitio; la casilla queda sobre el tablero que esté abierto.
- El peón doblado, PDF 174: «Es imposible representar el germen de la restricción a base de diagramas…» describe dos estructuras sin piezas concretas; el autor rechaza dibujarlas y no se registraron.
