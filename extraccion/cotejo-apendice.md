# Cotejo del apéndice

Se revisaron las páginas PDF 215–228 (impresas 213–226) contra sus imágenes a 130 ppp y los diagramas a 300 ppp. La capa de texto del PDF es un OCR con figurines rotos («llJf3», «J.f5») y espacios dentro de los números («1 9 1 1»), así que la fuente fue la imagen. La transcripción conserva el orden de lectura, los cinco apartados, el artículo de la *Wiener Schachzeitung* con su subtítulo, las cinco notas del traductor (¹–⁵), las cabeceras de las partidas n° 47–50, la indicación «Ver diagrama siguiente» y las negritas de los nombres de jugadores y de las jugadas sueltas.

## Diagramas

El apéndice numera en romanos los siete diagramas del artículo (I–VII) y en arábigos los otros tres (196–198). `rehypeDiagramas` y `diagramasDelLibro` aceptan ahora números romanos, así que «diagrama III» abre su globo como cualquier otra mención.

- Diagramas I, II, IV, VI y VII: son las posiciones de las líneas del texto y van como visores (`revolucion-diagrama-*`), con la posición del diagrama como inicio. Las posiciones generadas se compararon casilla por casilla con las imágenes.
- Diagrama III: la imagen no coincide con la línea del texto. Tiene el peón negro en "a7" (sin 3...a6) y la torre blanca en "f1" (sin 6.♖e1). Se respetó el diagrama impreso, que queda como `<Diagram>` estático; la línea del texto se lee en la prosa.
- Diagrama V: posición de Lasker – Janowski tras la jugada 22 de las blancas, sin jugadas en el libro. Diagrama estático. La dama de "c2" está dibujada con relleno negro, pero es blanca (la negra está en "d8").
- Diagrama 196: posición de Gregory – Nimzovich después de 12...c5, como diagrama estático dentro de la partida n° 47.
- Diagramas 197 (Nimzovich – Brinckmann, tras la jugada 19 de las blancas) y 198 (Jacobson – Nimzovich, Copenhague 1923): visores con la posición impresa como inicio.

## Partidas y líneas

Todas las líneas de los visores se recorrieron con chessops (`pnpm validate:content`) y son legales: las partidas n° 47–50 completas, Bernstein – Nimzovich, Schlechter – Nimzovich (con la línea Alekhine), Nimzovich – Leonhardt, Nimzovich – Spielmann (1904) y los fragmentos de los diagramas 197 y 198, con sus variantes. Quedaron fuera del visor:

- «9.♘d4 ♘xd4 10.cxd4» en la Española: sin un peón en "c3" la captura 10.cxd4 no es posible, así que se dejó solo en la prosa.
- «34.♖b1, 34...♖xb1+, seguido de 35...♖a1» (partida n° 47): el visor llega a 34...♖xb1+, porque el libro no da la jugada blanca 35.
- «14.♖ad1 y 15.d4» (partida n° 50): el libro no da la respuesta negra.

El id `nimzovich-spielmann` ya estaba en uso (capítulo 6), así que la partida n° 49 es `nimzovich-spielmann-1912` y la de 1904, `nimzovich-spielmann-1904`.

## Cortes de página

Los párrafos que el impreso parte entre dos páginas, incluidos los cortados a mitad de palabra («ba-/sado», «De-/fensa», «reha-/bilitada», «blan-/cas»), se unieron. El comentario de página va después del párrafo unido.

## Itálicas

*La partida moderna de ajedrez* y *Nuevos conceptos acerca del ajedrez moderno y no moderno* se sumaron a `OBRAS`, por ser títulos. «peón retrasado, señal de ataque» se escribió como dos itálicas, porque son dos conceptos y no una frase destacada.

## Locución

Tienen lectura en `src/data/locuciones.json` «n° 187», «págs. 5-8», «páginas 3-113», la fecha «28.12.1913», las cadenas «e5+d4+c3», «f7+e6+d5» y «d6+c7+c6», las diagonales «a8-h1» y «b7-e4», la maniobra «♘b8-c6-d8-f7» y la enumeración «I) … IV)».
