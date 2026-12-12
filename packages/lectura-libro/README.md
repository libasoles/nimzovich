# lectura-libro

Lectura en voz alta para libros web (Astro + MDX): un botón de play por párrafo y por lista numerada, una barra fija, un punto gris que se desliza bajo la palabra que se oye y, si el libro lo tiene, un tablero fijo que acompaña al audio. Nació en Nimzovich; Kasparov lo usa tal cual. **Léelo entero antes de armar la lectura de un libro nuevo.**

El paquete no sabe nada de un libro en particular. Lo propio de cada uno (voz, colores, `locuciones.json`, qué hace el texto al oírse) se pasa por parámetros y variables CSS.

## Cómo funciona, de punta a punta

```
MDX ──rehypeLectura──▶ <p data-lectura-id="<huella>" data-lectura-texto="lo que dice la voz">
                                     │
              pnpm build ────────────┘ (el HTML de dist/ es la fuente de lo que hay que sintetizar)
                                     ▼
   generar-audios.py ──▶ public/audio/lectura/<voz>/<huella>.mp3  +  <huella>.json (ms de cada palabra)
                                     │
   pnpm build otra vez ──Parrafo.astro / ListaNumerada.astro──▶ agregan el botón si el MP3 existe
                                     ▼
   navegador: iniciarLectura ──▶ un Audio, la barra, el punto guía (iniciarGuia + sincroniaLectura), alOir(elemento)
```

Por eso **se compila dos veces**: la primera deja el texto y su huella; la segunda ya encuentra los MP3 y pone los botones. Un párrafo sin MP3 queda sin botón, sin error.

### 1. Qué se lee y cómo (`nucleo`: `rehypeLectura`, `locucion`)

- `rehypeLectura({ locuciones })` recorre el árbol. Un `<p>` se marca si tiene cuatro palabras o más (o si es un renglón de solo jugadas); un `<ol>` se marca entero. A cada uno le pone `data-lectura-texto` (lo que dirá la voz) y `data-lectura-id` (los primeros 20 hex del SHA-256 de ese texto).
- La huella es el nombre del MP3. **Cambiar la locución cambia la huella**: el audio viejo queda huérfano y el nuevo se sintetiza; el generador no repite lo que ya existe.
- `paraLocucion(texto)` traduce la notación de ajedrez a palabras («♘f3» → «caballo efe tres», «Dxb4+» → «dama por beh cuatro, jaque», enroques, coronaciones), quita los números de jugada, separa jugadas seguidas con una coma (pausa) y arregla ordinales y palabras que la voz lee mal. Es de **español con notación española/figurinas**: para otro idioma hay que escribir otra `locucion` (las columnas se escriben «a, beh, cé, dé, e, efe, ge, áche» porque la voz deletrea «be», «ce», «de»).
- `locuciones.json` (del libro, no del paquete): `{ "<huella del texto visible>": { "escrito": "hablado" } }` para un caso puntual. Se aplica antes de la expansión automática.
- Una lista numerada es **un solo audio**, con cada ítem precedido de su número («Uno. El centro. Dos. …»), aunque los ítems sean cortos.

### 2. Los audios (`scripts/generar-audios.py`)

Con la voz de Microsoft Edge (`edge-tts`, sin clave ni cuota), siempre dentro de `uv` para no instalar nada en el sistema:

```sh
pnpm build
uv run --no-project --with edge-tts packages/lectura-libro/scripts/generar-audios.py capitulos --voz es-MX-JorgeNeural
pnpm build
```

(En un proyecto fuera de `nimzovich/`, la ruta del script es `../nimzovich/packages/lectura-libro/scripts/generar-audios.py`. Se corre siempre desde la raíz del proyecto.)

- Lee `dist/**/index.html`, junta cada `data-lectura-id` → `data-lectura-texto` y sintetiza ocho a la vez, con tres reintentos.
- Con `boundary="WordBoundary"` Edge devuelve, además del audio, **el milisegundo en que empieza cada palabra** (llega en unidades de 100 ns). Se guarda como `[[ms, "palabra"], …]` en `<huella>.json`, junto al MP3. Es lo que sincroniza el punto guía.
- Idempotente: si MP3 y JSON existen, no hace nada. Si falta el JSON, vuelve a sintetizar y **solo reemplaza el MP3 si no pesa lo mismo** (la voz no repite los bytes, sí la duración; así los instantes siguen valiendo para el MP3 ya publicado).
- Escritura atómica (`.tmp` + `replace`) para no dejar MP3 a medias si se corta.
- Modo `prueba`: sintetiza una frase del libro con todas las voces `es-*` para que el lector elija (`--muestra-archivo`, `--muestra-inicio`, `--muestra-json`). Nimzovich tiene la página `/voces` para escucharlas. **La voz se elige una vez por libro y se anota en su `AGENTS.md`**; no la cambies sin que lo pida el usuario (regenera todo).
- Los MP3 viven en `public/audio/lectura/<voz>/` y se versionan con el libro.

### 3. El play (`iniciarLectura`)

Un solo `Audio` por página, un párrafo o lista a la vez:

- Tocar un botón lo reproduce; tocarlo sonando lo pausa; tocar otro pasa a ese. Al terminar, **pasa solo al siguiente** botón (saltando los que están en un `<details>` cerrado), lo centra en pantalla y sigue.
- **Barra fija** (`BarraLectura.astro`, ids `#barra-lectura`, `#barra-pausa`, `#barra-stop`, `#barra-seguir`, `#barra-cerrar`): aparece al primer play, bajo el encabezado (`.topbar`). Pausa conserva el punto; detener vuelve al inicio del párrafo; cerrar detiene y oculta. Reserva su alto en `--alto-barra-lectura` (úsalo en `scroll-padding-top`).
- **Seguimiento automático** (el punto de la barra; encendido por defecto, global y recordado en `localStorage[claveSeguir]`): si el punto de lectura sale de la franja visible, hace scroll para dejarlo a un tercio de ella. Con `prefers-reduced-motion` el scroll es instantáneo.
- **Pausa al tocar** (`pausaAlTocar`): en pantallas táctiles (`pointer: coarse`) cualquier toque mientras suena pausa la lectura. Scrollear no (no produce `click`). El toque no se consume. Detalles que costaron: se escucha en **captura** (ningún `stopPropagation` lo evita), se agregan listeners vacíos a los hijos de `body` (Safari iOS no emite `click` sobre texto si solo se escucha `document`), y los botones de la propia lectura quedan aparte para que no la reanuden enseguida.
- **Barra espaciadora** alterna el párrafo actual (o el primero visible), salvo que el foco esté en un control.
- **Wake lock**: mientras suena, la pantalla no se apaga (se vuelve a pedir al volver a la pestaña).
- Errores: `#error-lectura` muestra un mensaje fijo abajo.

### 4. El punto guía y la sincronía (`iniciarGuia`, `sincroniaLectura`)

El texto que se ve y el que se oye **no coinciden palabra a palabra** («♘f3» se oye «caballo efe tres»; hay sustituciones a mano; los números de jugada (`.nj`) se ven pero no se oyen). Cómo se resuelve:

1. `palabrasDe` recorre el DOM del párrafo y arma la lista de «lo que se oye»: palabras del texto (con su `Range`) e iconos de pieza (`svg.pieza-icono[aria-label]`); salta `.nj`, el botón y el propio punto. La puntuación que sigue a una jugada se pega a ella.
2. **Con marcas** (`iniciosConMarcas`): se pasa cada palabra escrita por `paraLocucion` y se la compara, sin tildes ni signos, con las palabras que devolvió la voz. Se empareja por **subsecuencia común más larga** (programación dinámica). Las palabras sin pareja se reparten por peso entre las vecinas que sí la tienen. Si no coincide ni la mitad, devuelve `null`: el JSON es de otro texto.
3. **Sin marcas o si no coinciden** (`inicios`): estima. Reparte la duración por peso: sílabas en español (`silabas`), +3 si cierra frase, +1,5 si cierra cláusula, y las jugadas cuentan por lo que se dice.
4. Mientras `audio.currentTime` avanza, un `requestAnimationFrame` busca por bisección (`palabraEn`) qué palabra suena y mueve el punto (`translate3d`) bajo ella, con una transición algo más larga que la palabra para que se arrastre y se funda con el siguiente movimiento. `seeked` y `play` reenganchan.
5. Cada palabra nueva llama a `alOir(elemento)`: **ese es el único enganche con el resto de la página**.

El JSON se pide recién al dar play (`fetch` del `.json` junto al `.mp3`); hasta que llega, vale la estimación.

### 5. Cómo se relaciona con el tablero fijo (solo libros con tablero)

El paquete **no conoce el tablero**. Nimzovich lo conecta a través de `alOir` y de eventos del documento (`src/lib/partidaEnlazada.ts`, `src/pages/[parte]/[slug].astro`):

- La prosa tiene botones (`button.jg-partida`, `.ref-diagrama`, `.casilla-citada`, `.zona-citada`, `.pos-texto`) que la compilación deja con `data-partida`, `data-linea`, `data-ply`, etc. Tocarlos o **oírlos** lleva al tablero fijo a esa posición.
- Al oír: `alOir(elemento)` mira si el elemento está dentro de uno de esos botones y, **una sola vez por mención** (guarda el último), emite el evento `partida:ir` con `fijar: 'audio'`. El tablero fijo lo escucha, se abre/avanza y se fija al pie. Si el lector lo desfijó, el audio no lo vuelve a fijar hasta que toque una jugada de esa partida.
- La franja visible ya cuenta con él: `iniciarLectura` lee `--tablero-fijo-alto` (alto reservado al pie) y `figure[data-pinned]` (diagrama anclado) para que el punto no quede tapado.
- Tocar una mención «diagrama N» **mientras suena** pausa la lectura (toque en pantallas táctiles); al cerrar el globo (`DIAGRAMA_CERRADO`) se reanuda si nada más empezó. Eso lo configuran `opcionesToque.reanudaSi` y `.ignorar` (los botones del tablero fijo no pausan).
- Un libro sin tablero fijo (Kasparov) no pasa `alOir` y no define esas variables: todo lo demás funciona igual.

## Integrar en un libro nuevo (lista)

1. **Plugin**: en `astro.config`, `[rehypeLectura, { locuciones }]` (de `lectura-libro/nucleo`) en `rehypePlugins`, **antes** de plugins que cambien el texto (resaltado, figurinas): la huella se calcula sobre el texto original.
2. **Componentes**: en el MDX, `components={{ p: Parrafo, ol: ListaNumerada }}` con dos envoltorios de tres líneas que pasan `voz` y `base={import.meta.env.BASE_URL}` a los del paquete. Hace falta que el libro compile `.astro` del paquete (alias de Vite, ver Kasparov: `paquetes.mjs`).
3. **Página**: `<BarraLectura />` dentro de `<Base>`, antes del `<main>`; un contenedor de prosa; y un `<script>` con `iniciarLectura({ texto, claveSeguir: '<libro>:seguir-lectura', alOir? })`. Hace falta un `.topbar` (encabezado fijo) para ubicar la barra.
4. **CSS**: `@import` de `lectura.css` y definir las variables `--lectura-*` (la lista está arriba del archivo).
5. **Voz**: probar con el modo `prueba`, que elija el usuario y anotarla en el `AGENTS.md` del libro (`vozDeLectura.ts` y el comando de generación).
6. **Audios**: build → generar → build (ver arriba). Verificar que cada párrafo elegible y cada lista tengan MP3, JSON y botón.
7. **Sin conexión (PWA)**: **excluir `audio/` del precache** y que el service worker deje pasar los pedidos de audio sin cachear (se piden por `Range` y pesan cientos de MB). En Nimzovich: `sw.js` devuelve sin responder si la ruta empieza con `audio/` o el pedido trae `Range`.
8. **Tests**: los del paquete (`pnpm test`) cubren locución, sincronía y marcado. Un caso nuevo de notación va a `locucion.test.ts`.
9. **Reglas de contenido** que no se negocian: no se agrega texto que el libro impreso no tenga (la locución es solo lo que está escrito); se omiten los números de jugada; el texto del capítulo no se toca para que suene mejor (se usa `locuciones.json`).

## Archivos

| Archivo | Qué es |
| --- | --- |
| `src/rehypeLectura.ts`, `src/locucion.ts` | Marcado y locución (node; `lectura-libro/nucleo`). |
| `src/sincroniaLectura.ts` | Instante de cada palabra: con marcas de la voz o estimado. |
| `src/guiaLectura.ts` | El punto guía (DOM). |
| `src/reproductor.ts` | `iniciarLectura`: audio, barra, seguimiento, wake lock, teclado. |
| `src/pausaAlTocar.ts` | Pausa al tocar en pantallas táctiles; `DIAGRAMA_CERRADO`. |
| `src/astro/*.astro` | `Parrafo`, `ListaNumerada`, `BarraLectura`. |
| `src/lectura.css` | Estilo con variables `--lectura-*`. |
| `scripts/generar-audios.py` | MP3 y JSON de instantes con `edge-tts`. |
