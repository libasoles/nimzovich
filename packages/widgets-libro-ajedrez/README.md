# widgets-libro-ajedrez

Componentes React para libros de ajedrez en la web, sacados del lector de *Mi sistema*.

| Componente | Qué es |
|---|---|
| `Board` | Tablero (chessground) de solo lectura o jugable: flechas, marcas ✓ ✕ ?, casillas que pulsan, última jugada, números en casillas, coordenadas dentro de las casillas. |
| `replayGame`, `jugarDesde`, `clampPly` | Reproducen una partida en SAN y devuelven la posición (FEN) de cada media jugada, sin dependencia de React. |
| `PiezaIcono`, `Figurinas`, `Jugada` | Íconos de piezas (Lucide) y jugadas con figurinas en vez de letras. |
| `Icon` | Íconos de interfaz (reset, cerrar, info…). |
| `describePosition` | Descripción de una posición para lectores de pantalla (español por defecto; `Board` acepta `describir` para otro idioma). |

## Estilos

El tema es del libro: `Board` no importa ningún CSS y pone a su contenedor la clase `clase` (por defecto `grau-board`). El libro importa `boardTheme.css` (el tema del lector de Nimzovich) o escribe el suyo con los mismos nombres de elementos de chessground, y le pasa su clase a `Board`. Kasparov usa el suyo. Con `boardTheme.css` los valores por defecto no pesan en la especificidad (`:where`), así que el libro los cambia con una regla suya. Las variables que lee: `--sq-light`, `--sq-dark`, `--sq-last`, `--sq-highlight`, `--sq-mark-ok`, `--sq-mark-no`, `--sq-pulso-clara`, `--sq-pulso-oscura`, `--sq-coord-light`, `--sq-coord-dark`, `--sq-sombra`, `--board-max`, `--f-body`, `--f-display`, `--f-widget`, y las de color de tinta (`--ink`, `--fg`, `--sand`, `--slate`, `--crimson`, `--vermilion`). Con otro libro se dan otros valores y el tablero cambia de paleta sin tocar el componente.

## Estado

Primera etapa: lo genérico. Siguen en el repositorio del libro, porque hoy leen sus datos o sus eventos: `Diagram`, `Esquema`, `VisorDeDiagramas`, `TableroFijo` y `PartidaDelLibro` (dependen de `ejemplos.ts`, del bus de eventos `partidaEnlazada` y de textos en español). La etapa siguiente es recibir esos datos por props o por un contexto.
