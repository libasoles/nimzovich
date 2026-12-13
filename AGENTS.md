## Contenido de los capítulos

Los capítulos llevan solo texto, diagramas y partidas del libro de Nimzovich (traducción española). No agregues nada que la edición impresa no tenga: ni índices de secciones al comienzo del capítulo, ni meta-comentarios, ni paráfrasis editoriales. La interfaz se explica sola. Si delegás contenido a un subagente, incluí esta regla en el prompt.

## Cotejo con la edición impresa

Antes de dar por terminado un capítulo nuevo o un cambio en una posición, partida o jugada, seguí [Cotejo](docs/cotejo.md). Usá el PDF de la traducción española como fuente principal, cotejá las imágenes y la prosa, y comprobá la posición y las jugadas que muestra el lector. En un capítulo nuevo, cotejá todos sus tableros y líneas. Registrá el alcance, las discrepancias y cómo se resolvieron en `extraccion/`. Si delegás contenido, incluí esta regla en el encargo.

## Diseño

Antes de crear o modificar una página, un capítulo, un tablero o una partida, leé [Diseño](docs/diseno.md). Ahí están la paleta sacada de la tapa, la tipografía, los tableros y el formato de los capítulos. En resumen: el proyecto se basa en Grau pero tiene identidad propia, con tinta violeta, el degradé de la tapa como único gesto fuerte y tableros de arena y pizarra azul, con a1 oscura (nunca violetas). No traslades el oro ni el verde de Grau.

Una itálica de más de cuatro palabras es una frase destacada y lleva resaltador celeste. Lo pone `rehypeResaltado`, así que el texto queda como está. Los títulos de obras y capítulos en itálica van en su lista `OBRAS`. Ver [Diseño](docs/diseno.md#capítulos).

Escribí los subtítulos como encabezados Markdown. El lector genera los enlaces al `#id` y muestra el `#` como en Grau. El comportamiento está detallado en [Diseño](docs/diseno.md#capítulos).

Toda mención a un diagrama en la prosa («diagrama 2», «véase diagrama 15», «diagramas 3 y 4») lleva un subrayado discontinuo y, al tocarla, abre ese diagrama en un globo anclado a la mención, aunque el diagrama esté en otro capítulo. No la escribas a mano como enlace ni como componente: dejá el texto del libro tal cual y asegurate de que el diagrama esté registrado. Cuenta como registrado si su pie empieza con «Diagrama N.» en un `<Diagram fen=… caption=…/>` de un capítulo, en el `title` de un ejemplo de `ejemplos.ts` o en `esquemas.ts`. Si el diagrama no existe todavía, la mención queda como texto plano. El detalle está en [Diseño](docs/diseno.md#capítulos).

No bloquees la pantalla del lector. Nada de modales, fondos que tapen la página ni capas que impidan leer, scrollear o tocar el resto. Lo que se abre (diagramas, notas, menús, ayudas) va en un globo no modal anclado al elemento que lo abrió. Se cierra con Esc, con la cruz, tocando fuera o tocando de nuevo el origen. Ver [Diseño](docs/diseno.md#interacción).

Si una jugada de la prosa no es clickeable o se enlaza a la posición equivocada, leé [Enlazado de jugadas](docs/enlazado-de-jugadas.md) antes de tocar `rehypeJugadasDePartida`. Ahí están las heurísticas, los casos del libro que las motivaron y cómo diagnosticar. Primero cotejá la transcripción con el impreso. Si ya coincide, corregí el enlazado sin cambiar el texto del libro. Al sumar o cambiar una heurística, agregá el caso a ese documento y un test. Ese documento también guía el traslado de estas reglas al libro de Grau.

## Resaltado de casillas

Toda casilla que nombra la prosa se puede tocar para verla en el tablero («d3», «f2-f4-f5», «…g7-g5», «♘d1-e3», «el peón "f"»). Después de `pnpm build`, y antes de dar por terminado un capítulo nuevo o un cambio en el procesado del texto, corré `pnpm audit:resaltado`. Tiene que decir que todas las casillas sueltas están resaltadas. Si lista algo, falta una regla: corregí `rehypeZonasCitadas` y no el texto del libro. Agregá un test y actualizá [Diseño](docs/diseno.md#capítulos) («Zonas citadas»). No esperes a que el lector lo note. Si delegás contenido, incluí esta regla en el encargo.

`rehypeFigurinas`, `rehypeCasillasCitadas`, `rehypeZonasCitadas` y la geometría del tablero viven en el paquete `rehype-libro-ajedrez` (ver su README en el repo compartido): no tienen palabras ni signos propios de este libro, que están en `ConfigLibro` (`configEspanol`). Lo propio del libro (íconos, posiciones de `ejemplos.ts`, `resaltesDelTexto.ts`) se les pasa desde `src/lib/libroAjedrez.ts`. Una regla de idioma nueva va a la configuración, no dentro del plugin.

Los componentes genéricos (`Board`, `replayGame`, `PiezaIcono`, `Figurinas`, `Jugada`, `Icon`) viven en el paquete `widgets-libro-ajedrez` (ver su README), con su tema en `boardTheme.css`. Lo que no toca React ni CSS (`replayGame`, `piezasLucide`) se importa desde `widgets-libro-ajedrez/nucleo`, para que lo puedan usar `scripts/` y los plugins de rehype; el resto, desde `widgets-libro-ajedrez`. `Diagram`, `Esquema` y `VisorDeDiagramas` siguen en el proyecto hasta que reciban sus datos por props. El tablero fijo, la partida del libro, el enlace entre jugadas de la prosa y tablero (`partidaEnlazada`) y el pegamento con la lectura en voz alta (`conectarTablero`) viven en el paquete `tablero-libro` (ver su README): `src/components/game/` solo tiene los envoltorios que le pasan `ejemplos.ts`. Los estilos de los paquetes leen variables `--libro-*` y `--lectura-*` definidas en `global.css`.

## Paquetes compartidos

`widgets-libro-ajedrez`, `rehype-libro-ajedrez`, `lectura-libro`, `tablero-libro` y `lexico-libro` viven en [libasoles/chess-book-tools](https://github.com/libasoles/chess-book-tools), compartidos con Kasparov y los libros futuros. Son código fuente (sin build) y llegan como dependencias de git fijadas a una etiqueta (`#vX.Y.Z&path:/packages/<nombre>` en `package.json`); `.npmrc` usa `node-linker=hoisted` porque Vite no carga las rutas con `#` que pnpm crea para esas dependencias. Están en `node_modules/<nombre>`: leé el código y su README ahí. **No los edites en `node_modules`**: un cambio de un paquete se hace en el repo compartido, con su test y una etiqueta nueva, y se prueba acá y en Kasparov (`pnpm test` y `pnpm build`) antes de subir la etiqueta. Antes de terminar, el cambio del paquete también se mergea y se pushea en ese repo.

## Glosario y diccionario

Los conceptos de ajedrez y de Nimzovich van en `src/data/glosario.ts`; las palabras cultas, poco usadas o propias de la traducción («en cuña»), en `src/data/diccionario.ts`. El texto del capítulo no se toca: el subrayado y el globo salen de `formas`. Al agregar un capítulo, revisá si trae conceptos o palabras nuevas y sumalos. El mecanismo (plugin, globo, páginas) y los criterios para elegir entradas y escribir `formas` están en el paquete `lexico-libro` (ver su README); `src/lib/lexico.test.ts` exige que cada entrada aparezca en el texto. Las páginas se enlazan desde la sección «Editorial» al pie de la portada. Detalle en [Diseño](docs/diseno.md#capítulos).

## Voz de lectura

Después de la prueba de voces de Microsoft Edge, el usuario eligió **Jorge (México)**, con el identificador `es-MX-JorgeNeural`. Usá esa voz al generar o regenerar los audios de los párrafos, incluidos los de capítulos nuevos. La voz del lector se configura en [vozDeLectura.ts](src/lib/vozDeLectura.ts). Si delegás una tarea de audio a otro agente, incluí esta decisión en el encargo.

Antes de generar o modificar audio, leé y seguí [Audio por párrafo](docs/audio-parrafos.md). El código de la lectura vive en el paquete `lectura-libro` (ver su README): lo comparten Kasparov y los libros nuevos, así que un cambio de locución, sincronía, reproductor o generador se hace ahí, no en una copia. Un libro nuevo con lectura en voz alta sigue la lista «Integrar en un libro nuevo» de ese README. Omití los números de jugada y conservá la numeración de las listas de prosa. Entre jugadas seguidas dejá una pausa: «2… e5 3. c3 f6 4. c4? d5» se lee «e cinco, ce tres, efe seis, ce cuatro? de cinco». Cada lista numerada lleva un solo botón y un solo audio con todos sus ítems, aunque sean cortos. Revisá las variantes y verificá que cada párrafo elegible y cada lista numerada tengan su MP3 y su botón.

## Cierre del trabajo

Todo agente, al terminar, mergea su trabajo a `main` y hace push a `origin/main`. Es obligatorio. Si no puede hacerlo desde su worktree, lo hace desde el checkout de `main`. Si `main` avanzó mientras trabajaba, integrá solo tus commits (rebase o cherry-pick) y corré `pnpm test` y `pnpm build` antes del push. Después borrá tu rama, local y remota si la subiste, y tu worktree. Si delegás trabajo a otro agente, incluí esta regla en el encargo.
