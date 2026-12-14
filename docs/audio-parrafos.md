# Audio por párrafo

**Jorge (México)**, `es-MX-JorgeNeural`, es la voz elegida para los capítulos. Microsoft Edge sintetiza los audios al generarlos. El lector reproduce los MP3 de `public/audio/lectura/`.

El código de la lectura (locución, marcado, reproductor, barra, punto guía, generador de audios, CSS) vive en el paquete `lectura-libro` ([README](https://github.com/libasoles/chess-book-tools/blob/main/packages/lectura-libro/README.md)), compartido con Kasparov y pensado para los libros que vengan. Ahí está explicado de punta a punta cómo se genera el audio, cómo funciona el play, cómo se sincroniza con el punto de lectura y cómo se relaciona con el tablero fijo. Este documento fija lo propio de este libro.

## Qué se lee

- Se lee la prosa de cuatro palabras o más, incluidas las jugadas y variantes que aparecen en los párrafos. Los títulos, los diagramas y los textos de menos de cuatro palabras quedan fuera, salvo los renglones de solo jugadas, que se leen aunque sean cortos («4. ♘f3» se lee «caballo efe tres»).
- **Se omiten los números de jugada**, tanto de blancas como de negras. Por ejemplo, `1. e4 e5 2. ♘f3` se lee «e cuatro e cinco caballo efe tres». Un bloque que arranca con un número de jugada se trata como párrafo.
- Cada lista numerada se lee entera con **un solo botón y un solo audio**, nunca uno por renglón. Todos los ítems entran, aunque tengan menos de cuatro palabras, cada uno con su número al inicio y cerrado con punto. Por ejemplo, «Uno. El centro. Dos. Juego en las columnas abiertas. …». Los demás números que forman parte de la prosa, como años y referencias a diagramas, se conservan.

## Cómo se lee el ajedrez

- Nombrá la pieza y la casilla. Las figuras y las iniciales españolas tienen la misma locución. Las columnas se dicen «a, beh, cé, dé, e, efe, ge, áche». Se escriben así porque la voz deletrea «be», «ce» y «de» («be e», «ce e», «de e») en vez de decir la letra. Las filas se escriben en letras para la síntesis.
- **Entre jugadas seguidas va una pausa.** Una secuencia como `2… e5 3. c3 f6 4. c4? d5` se lee «e cinco, cé tres, efe seis, cé cuatro? dé cinco»: cada jugada se separa de la siguiente con una coma, salvo que ya la cierre un signo como `?` o `!`. La pausa la agrega `paraLocucion` en `locucion.ts` del paquete `lectura-libro`; no la escribas en el capítulo.
- Las capturas usan «por». `+` se lee «jaque» y `++` o `#`, «jaque mate». `Dxb4+` se lee «dama por beh cuatro, jaque».
- Los enroques se leen «enroque corto» o «enroque largo». Las coronaciones incluyen «corona» y el nombre de la pieza elegida.
- Los ordinales que abren un punteo, como `1.º` o `1.º)`, se leen «Primero.». Dentro de una oración, «la 5ª línea» se lee «la quinta línea».
- La notación impresa se conserva en el capítulo. Revisá las variantes en el audio. Para un caso particular, registrá la sustitución en [locuciones.json](../src/data/locuciones.json) con los primeros 20 caracteres del SHA-256 del texto visible normalizado a espacios simples. Las sustituciones se aplican antes de la expansión automática. Por ejemplo, la diagonal `a2-g8` se lee «de a dos a ge ocho».

## Generación y comprobación

```sh
pnpm build
uv run --no-project --with edge-tts node_modules/lectura-libro/scripts/generar-audios.py capitulos --voz es-MX-JorgeNeural --podar
pnpm build
```

La primera compilación deja el texto de locución en `data-lectura-texto` y su huella en `data-lectura-id`. Un cambio en la locución genera una huella nueva y el generador reutiliza los audios que siguen vigentes. Junto a cada `<huella>.mp3` guarda `<huella>.json`, con el milisegundo en que la voz empieza cada palabra. Si a un MP3 le falta el JSON, lo vuelve a sintetizar y solo reemplaza el audio si no dura lo mismo. Después de regenerar, verificá que cada párrafo elegible y cada lista numerada tengan su MP3, su JSON y su botón. `--podar` borra los MP3, JSON y `.tmp` que ningún párrafo usa: no quedan audios viejos en el repo.

## Punto guía

Mientras suena un párrafo o una lista, un punto gris (`.guia-lectura`) se desliza bajo la palabra que se oye, como en Grau. `guiaLectura.ts` del paquete `lectura-libro` lo mueve y `sincroniaLectura.ts` del paquete `lectura-libro` toma el instante de cada palabra del JSON del audio y lo empareja con lo escrito, porque una jugada se escribe «♘f3» y se oye «caballo efe tres». Si el JSON no está o no coincide, estima: reparte la duración por sílabas, suma pausas por la puntuación y cuenta las jugadas por su locución. Los números de jugada (`.nj`) no cuentan porque no se leen.
