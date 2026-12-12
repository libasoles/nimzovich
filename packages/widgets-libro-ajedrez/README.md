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

`Board` importa `boardTheme.css`, que lee variables CSS que el libro define: `--sq-light`, `--sq-dark`, `--sq-last`, `--sq-highlight`, `--sq-mark-ok`, `--sq-mark-no`, `--sq-pulso-clara`, `--sq-pulso-oscura`, `--sq-coord-light`, `--sq-coord-dark`, `--board-max`, `--f-body`, `--f-display`, `--f-widget`, y las de color de tinta (`--ink`, `--fg`, `--sand`, `--slate`, `--crimson`, `--vermilion`). Con otro libro se dan otros valores y el tablero cambia de paleta sin tocar el componente.

## Estado

Primera etapa: lo genérico. Siguen en el repositorio del libro, porque hoy leen sus datos o sus eventos: `Diagram`, `Esquema`, `VisorDeDiagramas`, `TableroFijo` y `PartidaDelLibro` (dependen de `ejemplos.ts`, del bus de eventos `partidaEnlazada` y de textos en español). La etapa siguiente es recibir esos datos por props o por un contexto.
