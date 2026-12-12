# tablero-libro

El **tablero fijo** al pie de la pantalla, la **partida reproducible** dentro del texto y el pegamento que los une con la prosa y con la lectura en voz alta ([lectura-libro](../lectura-libro/README.md)). No sabe nada de un libro en particular: los ejemplos (partidas y posiciones) los pone cada libro por props.

## Piezas

| Pieza | Qué es |
| --- | --- |
| `TableroFijo({ ejemplos, claveExpandido? })` | Isla React. Se abre al tocar u oír una jugada enlazada, una casilla citada, una zona o una mención «diagrama N». No es modal. Compacto o expandido (se recuerda en `localStorage[claveExpandido]`), flechas, juego libre y pulso de casillas citadas. Reserva su alto al pie en `--tablero-fijo-alto`. |
| `PartidaDelLibro({ id, ejemplo, notas?, lineaInicial? })` | Isla React: tablero, planilla y comentario de una partida dentro del texto. |
| `conectarTablero({ texto, posiciones })` | Pegamento del navegador. Devuelve `{ alOir, opcionesToque }` para `iniciarLectura`. |
| `irA`, `alIrA`, `resaltarCasillas`, `pedidoDe`… | Eventos del documento (`partida:ir`, `tablero:resaltar`) con los que se hablan la prosa, el tablero fijo y las partidas. |
| `idDePosicion`, `idDeProsa`, `idDeVariante`, … (`tablero-libro/nucleo`) | Ids de partidas que no son ejemplos: una posición suelta, las jugadas de la prosa, una variante desde un diagrama. Sin React ni DOM. |
| `Ejemplo`, `Linea`, `Flecha` | Los tipos de lo que el libro registra. |

## Datos por props

Un libro registra sus ejemplos (`Record<string, Ejemplo>`) y envuelve las islas:

```tsx
// src/components/game/TableroFijo.tsx
export const TableroFijo = () => <TableroFijoBase ejemplos={ejemplos} claveExpandido="milibro:tablero-fijo-expandido" />;
// src/components/game/PartidaDelLibro.tsx: busca el ejemplo, así el catálogo no viaja entero a cada isla
export const PartidaDelLibro = (p) => <PartidaBase {...p} ejemplo={ejemplos[p.id]} />;
```

Una isla recibe solo `id` por serialización de Astro; por eso el envoltorio importa el catálogo en el JS del cliente (no en el HTML).

## Estilo

El CSS de los componentes usa estas variables (el libro las define en `:root`, con los valores de su paleta): `--libro-tinta`, `--libro-tenue`, `--libro-papel`, `--libro-panel`, `--libro-acento`, `--libro-linea`, `--libro-ambar`, `--libro-fuente-ui`, `--libro-fuente-titulo`, `--libro-fuente-cuerpo`. Los tableros usan además el tema de `widgets-libro-ajedrez/boardTheme.css` (`--last-move`, etc.). `--font-scale` y `--board-max` los respeta.

## Cómo se conecta con la lectura en voz alta

```ts
const tablero = conectarTablero({ texto, posiciones });
iniciarLectura({ texto, claveSeguir: 'milibro:seguir-lectura', alOir: tablero.alOir, pausaAlTocar: tablero.opcionesToque });
```

- `posiciones` (JSON en la página): para cada diagrama del capítulo, la partida y el ply donde lleva al tablero (`{ partida, linea, ply, titulo }`). Se arma al compilar la página con `idDePosicion(fen)` para los diagramas sin partida.
- La compilación del texto deja botones con `data-*` (`button.jg-partida`, `.casilla-citada`, `.zona-citada`, `.pos-texto`, `button.ref-diagrama`). Tocarlos lleva el tablero con `fijar: 'toque'`; **oírlos** (`alOir`) lo hace con `fijar: 'audio'`, una vez por mención.
- Si el lector desfija un tablero que abrió el audio, el audio no lo reabre hasta que toque algo de esa partida. Las menciones «diagrama N» comparten esa decisión (`MENCIONES`).
- Con el tablero fijo cerrado, una zona citada oída **nunca** abre un tablero vacío; tocada, sí.
- `opcionesToque` (de `OPCIONES_TOQUE_TABLERO`): los botones del tablero no pausan la lectura, y tocar una mención de diagrama la reanuda al cerrar el globo.
- Un libro **sin jugadas enlazadas** (solo diagramas) igual puede usar el tablero fijo con las menciones: basta `posiciones` y el `ref-diagrama` que produce `rehypeDiagramas`.

## Dependencias

Pares: `react`, `chessground`, `widgets-libro-ajedrez` (Board, Jugada, Icon, replayGame), `rehype-libro-ajedrez` (geometría: `alcanceDe`, `rutaDeCaballo`) y `lectura-libro` (`pausaAlTocar`).
