# Diseño

*Mi sistema* comparte la estructura del lector de Grau (portada, índice, capítulos, tableros de Chessground), pero tiene identidad propia. Grau es el tratado clásico: Garamond, tinta negra y oro. Nimzovich es el hipermoderno: grotesca expandida, tinta violeta y el degradé de la tapa. No se trasladan el oro ni el verde de Grau.

Los tokens viven en `src/styles/global.css`. Usá las variables y no repitas los hex en los componentes.

## Paleta

Sale de la tapa de la edición (página 1 de `mi_sistema.pdf`).

| Familia | Tokens | Uso |
| --- | --- | --- |
| Neutros | `--paper` `#faf7f5`, `--panel` `#f3ebe6`, `--line` `#e2d6d0` | Fondo, paneles de partidas, filetes finos |
| Violeta | `--ink` `#1f1533`, `--muted` `#5c5163`, `--violet` `#3b2c9e`, `--lilac` `#9486b4` | Texto, títulos, foco, nombre del autor |
| Tapa | `--amber` `#e09a35`, `--vermilion` `#d0502f`, `--crimson` `#a3213a`, `--plum` `#5a1a5e` | Degradé y acentos. `--accent` es el carmesí |
| Tostados | `--sand` `#f4e7d2`, `--ochre` `#c4925c`, `--umber` `#7a4a2a` | Casilla clara del tablero (arena) |
| Pizarra | `--slate` `#6f8fa6`, `--last-move` `#f0b9a0` | Casilla oscura del tablero y última jugada |

- **El degradé** (`--tapa`) es el único gesto fuerte y aparece solo en tres lugares: la portada (diagonal y con grano), la franja bajo la barra superior y el filete bajo el título de cada capítulo. No lo uses como decoración en otros sitios.
- **El carmesí** se usa para la numeración de capítulos, para el nombre de la parte sobre el título y para las etiquetas «Anterior» y «Siguiente».
- **El violeta** marca el foco del teclado y las líneas de los esquemas.
- **El negro puro** no se usa: la tinta es `--ink`.

## Tableros

- **Casillas:** arena (`--sand`) y pizarra (`--slate`). El azul es lo frío del juego frente a lo cálido del libro, como las piezas azules sobre el fondo naranja de la tapa. El azul tiende al verde, no al violeta. **No usar tableros violetas ni lilas** (el usuario los rechazó), ni el ocre de la versión anterior.
- **a1 es oscura:** el degradado cónico empieza por `--sq-dark`. Grau tiene las casillas invertidas; no copies su orden.
- **Última jugada:** bermellón claro y **opaco** (`--last-move`). El bermellón translúcido se vuelve malva sobre el azul. El destino va liso; el origen lleva una trama de semitono como en los diagramas impresos de los años 60 (puntos bermellón en retícula a 45° sobre el color propio de la casilla, arena o pizarra), que de lejos se lee más suave y distingue las dos casillas aunque el peón avance una sola. Sobre la pizarra los puntos son durazno claro (`--last-move`), porque el bermellón medio se funde en malva. `Board` marca el origen con la clase `last-from`, y con `last-from-dark` si la casilla es oscura. La jugada actual de la lista se subraya con el mismo rosa (`--last-move`).
- **Coordenadas:** van en tinta oscura, para que se lean sobre las dos casillas.
- **Borde:** de 3px en `--ink`, sobre `cg-container` y no sobre `.grau-board`. Chessground achica el tablero a un múltiplo de 8 píxeles físicos, y en un celular queda hasta 3 px más chico que el marco. Por eso el borde, las coordenadas y las rayas superpuestas (`::before`/`::after` de `.grau-board`) se miden con `--cg-size`, el tamaño real que pone `Board.tsx`, y no con porcentajes del marco. Si no, a la derecha y abajo aparece una franja de borde más gruesa.
- **Esquemas del centro y la frontera** (`EsquemaCentro.astro`): usan las mismas casillas, con las líneas y el punto en carmesí.
- **Botón principal de las partidas** («Reproducir»): ámbar mezclado con papel.

Todo lo visual de los tableros está en `src/components/board/boardTheme.css`.

## Tipografía

- **Archivo** (`--f-display`) para títulos, botones, controles y pies de diagrama. Se usa el eje de ancho (`font-stretch` 108–125%) en los títulos grandes.
- **Newsreader** (`--f-body`) para el texto del libro, con interlineado 1,68; en pantallas de hasta 45rem baja a 1,5 para que los renglones no queden separados.
- **La portada** repite la tapa: «mi sistema» en minúscula blanca y «NIMZOVICH» en mayúsculas anchas, en violeta. Fuera del nombre del autor no hay rótulos en mayúsculas.
- **Logo e íconos de la PWA:** «NIM / ZOV / ICH» en tres renglones, en Archivo blanca (peso 800, ancho 112), cada renglón justificado al mismo ancho, sobre el degradé de la tapa. El texto va en trazos, así que no depende de fuentes. `scripts/generar-iconos.py` (con fonttools, en Docker) genera los SVG: el común con esquinas redondeadas, el maskable y el apple-touch sin redondeo y con el bloque dentro de la zona segura, y `public/favicon.svg`. Los PNG de `public/icons/` salen de esos SVG con `rsvg-convert`.

## Capítulos

- **Encabezado:** el nombre de la parte en carmesí, el título y el filete con el degradé.
- **Después del encabezado** viene directamente el texto. **No se genera un índice de secciones al comienzo del capítulo**: el libro no lo tiene.
- **Índice lateral (escritorio):** si el capítulo tiene al menos dos `h2`, en pantallas de 80rem o más aparece pegada al borde izquierdo de la ventana, lejos del texto, una lista sutil de sus `h2` y `h3` (Archivo de 1rem, en `--muted` aclarado con un 15 % de papel —4,8:1, lo más claro que cumple el contraste—, con un filete en `--line`; títulos recortados a tres líneas). Se queda fija al scrollear y marca la sección que se está leyendo con tinta, seminegrita y un trazo carmesí a la izquierda (`aria-current="location"`). Sale de los `headings` de Astro, no del texto: no agrega contenido al capítulo. No aparece en pantallas más angostas ni al imprimir.
- **Contenido:** solo texto del libro, sin meta-comentarios ni ayudas que no estén en la edición impresa.
- **Subtítulos (`h2`–`h6`):** escribilos como encabezados Markdown. `rehypeAnclas` reutiliza los IDs de Astro y convierte el texto en un enlace a su propio `#id`. Como en Grau, en escritorio aparece un `#` a la izquierda al pasar el puntero o al enfocar con Tab. Al activar el enlace, el navegador actualiza el fragmento de la URL y desplaza la página al subtítulo. Si el subtítulo ya contiene un enlace o un botón, el `#` queda visible como enlace aparte al final del texto.
- **Jugadas en la prosa:** como en Grau, se resaltan también las jugadas sin número y las referencias a casillas. La jugada y sus puntos suspensivos van en tinta sobre un trazo de resaltador durazno (`--move-stroke`, ámbar suavizado con papel como en el botón «Reproducir»). El trazo no es un rectángulo: es un dibujo translúcido, levemente inclinado, con puntas desparejas y pasadas que se pisan. `rehypeFigurinas` reparte cinco trazos (`jg-trazo-1` a `jg-trazo-5`) en orden, así dos jugadas seguidas nunca se marcan igual. Los trazos cambian de grosor, no de altura: todos quedan centrados sobre los glifos y cubren lo mismo hacia arriba que hacia abajo. El número, más chico, va en rosa oscuro (`--move-number-ink`) sobre rosa claro (`--move-number-bg`).
- **Frases destacadas:** una itálica de más de cuatro palabras es una frase que el libro destaca (un principio, una regla, una definición) y lleva resaltador celeste, hecho a pulso como el de las jugadas. El texto del capítulo no se toca: `rehypeResaltado` le pone `resaltado` y uno de tres trazos (`resaltado-1` a `resaltado-3`) en orden. Como la frase ocupa varios renglones, el trazo es un fondo que se repite en cada uno (`box-decoration-break: clone`): dos puntas desparejas de ancho fijo y un cuerpo con dos pasadas que oscurecen donde se pisan. Los colores van opacos dentro de los SVG (`#eaf6fc`, celeste muy suave, y `#dcf0f9` donde se pisan) para que las puntas y el cuerpo empalmen sin costura. No se resaltan los títulos, las notas al pie ni los títulos de obras y de capítulos (lista `OBRAS` del plugin; sumá ahí los que traiga un capítulo nuevo).
- **Menciones a diagramas:** cada «diagrama N» de la prosa (también «diagramas 3 y 4», con un botón por número) lleva un subrayado discontinuo en carmesí. Al tocarla se abre un globo anclado a la mención, debajo o arriba según el espacio, con el mismo tablero y el mismo pie que en el texto. El tablero es tan grande como permita el lado elegido (con 500 px como máximo, igual que en el texto, y 256 px como mínimo). Si no entra en ninguno de los dos lados, va debajo con todo el ancho disponible. No es modal (ver [Interacción](#interacción)). Se cierra con la cruz, con Esc, tocando fuera o tocando de nuevo la mención. Tocar otra mención lo mueve a esa. `rehypeDiagramas` convierte las menciones en `button.ref-diagrama[data-diagrama]` y `VisorDeDiagramas` muestra el globo (`popover="manual"`). Las posiciones salen de `diagramasDelLibro()` (`src/lib/diagramas.ts`), que reúne todo el libro, así que una mención puede abrir un diagrama de otro capítulo. Un diagrama queda registrado cuando su pie empieza con «Diagrama N.», ya sea en un `<Diagram>` de un `.mdx`, en el `title` de un ejemplo de `ejemplos.ts` (en la posición con que abre) o en `esquemas.ts`. Las menciones a diagramas que todavía no existen quedan como texto. No se enlazan los pies de figura ni los títulos.
- **Comentarios de las partidas:** en escritorio ancho (desde 80rem, cuando existe el margen del índice lateral), cada `PartidaDelLibro` muestra en el margen derecho, a la altura del tablero, el comentario del libro a la jugada actual: sin fondo y con un solo filete sutil a la izquierda (`--line`), con el ícono `comment` (26 px, violeta) flotando a la derecha del primer renglón, de modo que solo a ese renglón le quita ancho, en cuerpo 1,25rem. No repite la línea de jugadas en negrita como título, porque esas jugadas ya se ven en el tablero y en la planilla. A medida que avanza la partida, el comentario se reemplaza por el de la última línea comentada hasta esa jugada. Si no hay comentario (antes de la primera línea comentada, o si una línea no tiene texto después), el recuadro no aparece. El texto no se duplica: `rehypeNotasDePartida` marca dentro de cada apartado (entre subtítulos) las líneas en negrita (`data-nota-jugadas`) y los párrafos que las siguen (`data-nota`), y le pasa a cada partida la prop `notas` con la media jugada en la que empieza cada comentario, para cada línea. Solo se enlaza cuando la última jugada de la línea en negrita coincide con la de la partida en ese número y color. El componente copia esos párrafos ya renderizados, sin el botón de audio. En pantallas más angostas el recuadro no aparece y el comentario se lee en el texto.
- **Jugadas enlazadas a una partida:** una jugada de la prosa que también se juega en una `PartidaDelLibro` del mismo apartado (entre subtítulos) se puede tocar. Se ve igual que las demás, con su trazo de resaltador. Al tocarla, el tablero de esa partida se fija al pie de la pantalla en esa jugada (`TableroFijo`) y la página se desplaza para que la jugada quede arriba, bajo la barra. El tablero fijo es como un globo: sin borde, con fondo de papel, sombra suave y el ancho del texto. Muestra el título del ejemplo, la variante si hay más de una, la jugada actual subrayada en `--last-move`, los botones ◀ ▶ y el ícono `pinOff` para desfijarlo. También se desfija con Esc. No es modal: reserva su altura al pie (`--tablero-fijo-alto`, usada en el `padding-bottom` del `body` y en el `scroll-padding-bottom`) para que nada quede debajo. La jugada de la prosa que muestra el tablero se subraya con el mismo rosa (`aria-current="step"`). El tablero fijo, la partida del texto y la prosa se siguen entre sí con el evento `partida:ir` de `src/lib/partidaEnlazada.ts`. `rehypeJugadasDePartida`, que corre después de `rehypeFigurinas`, convierte el `span.jg` en `button.jg.jg-partida[data-partida][data-linea][data-ply]` solo si el número, el color y la jugada coinciden con alguna línea de la partida. Si hay varias líneas o partidas posibles, sigue la línea de la jugada anterior y, si no, elige la partida más cercana. El texto no cambia.
- **Lectura en voz alta y tablero:** mientras suena un párrafo, cuando el audio llega a una jugada enlazada, el tablero se fija al pie y avanza a esa jugada, como si se reprodujera la partida (`iniciarGuia` avisa cada palabra con `alOir`). Si el lector desfija un tablero que fijó el audio, el audio no lo vuelve a fijar hasta que se toque una jugada de esa partida.
- **Glosario y diccionario:** como en Grau, los conceptos de ajedrez y del sistema de Nimzovich (`src/data/glosario.ts`) llevan un subrayado discontinuo violeta y las palabras cultas o poco usadas de la traducción (`src/data/diccionario.ts`, por ejemplo «en cuña») uno punteado. Al tocarlos se abre un globo anclado al término con el nombre y la definición, sin enlace a la página del glosario o del diccionario. Se cierra igual que el de los diagramas. `rehypeGlosario` convierte cada forma de `formas` en `button.termino[data-definicion]` (no toca títulos, pies, enlaces ni botones) y `DefinicionGlosario.astro` muestra el globo. Las definiciones viven solo en esos archivos y en las páginas del glosario y el diccionario, nunca en el texto del capítulo. Las dos páginas están enlazadas desde el índice de la portada.
- **Al final:** navegación en dos columnas, con «Anterior» y «Siguiente».

## Interacción

- **No bloquear la pantalla.** El lector siempre puede seguir leyendo, scrolleando y tocando la página. No uses modales (`showModal()`, `<dialog>` modal), fondos oscurecidos, capas a pantalla completa ni bloqueos del scroll.
- **Globos anclados al origen.** Lo que se abre a pedido (diagramas, notas, menús, ayudas) aparece junto al elemento que lo abrió, como `popover="manual"` en coordenadas del documento para que acompañe el scroll. Si no entra debajo del origen, va arriba, y nunca se sale del viewport en horizontal.
- **Globos sin borde.** Los globos no llevan borde, solo fondo de papel, esquinas apenas redondeadas y una sombra suave. El borde grueso de 3px es de los tableros, no de los globos.
- **Cierre.** Con Esc, con una cruz visible, tocando fuera o tocando de nuevo el origen. El origen lleva `aria-expanded` y `aria-controls`.

## Botones

Los estilos globales de `button` y `select` van dentro de `:where()`, con especificidad cero, para que los módulos CSS de los componentes puedan sobreescribirlos sin pelear con el orden de carga.

## Contraste

- **Texto:** mínimo 4,5:1 contra su fondo real, y medido en la página, no solo en el CSS. Un color que cumple en números puede no leerse en un trazo fino: no uses versalitas de EB Garamond ni pesos finos por debajo de 16 px. Los rótulos chicos de los controles (como «Juego libre» sobre el tablero) van en Archivo seminegrita y en `--ink`.
- **Íconos y controles desactivados:** opacidad 0,5–0,55, que deja unos 3:1. Nunca por debajo de 0,5.
- **Sobre el degradé o la barra oscura:** el texto va en blanco, papel o `#f4cf9a`. Nunca en violeta sobre carmesí.
