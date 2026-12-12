# rehype-libro-ajedrez

Plugins [rehype](https://github.com/rehypejs/rehype) para libros de ajedrez en la web. Salieron del lector de *Mi sistema* de Nimzovich (edición de Antonio Gude) y no tienen ninguna palabra ni signo propios del libro: el idioma, la tipografía y las posiciones registradas se les dan como configuración.

## Qué hay

| Pieza | Qué hace |
|---|---|
| `rehypeFigurinas` | Convierte figurinas («♘») y letras de pieza («C») en íconos, y marca cada jugada («24. ♘e2», «…O-O») y cada casilla suelta. |
| `rehypeCasillasCitadas` | «un alfil en "g3"», «el peón de "h2"»: la mención se vuelve un botón que lleva a la posición donde esa pieza está. |
| `rehypeZonasCitadas` | «la columna "d"», «la séptima fila», «diagonal "a1-h8"», «f2-f4-f5», frases registradas («domina una diagonal…») y jugadas propuestas («bloqueado con ♘d4 o ♗d4»): botones que iluminan esas casillas o dibujan flechas breves. |
| `geometria` | Columnas, filas, diagonales, alcance de una pieza, camino de un caballo: funciones puras sobre FEN, sin idioma. |
| `crearMenciones` | Las menciones a diagramas («diagramas 3 y 4») según el idioma. |

Los plugins solo escriben atributos `data-*` y clases en el HTML; qué hacer al tocarlos (abrir un tablero, dibujar flechas) es cosa del lector del libro.

## Configuración

`ConfigLibro` (en `src/config.ts`) reúne lo que cambia de un libro a otro:

- **`notacion`**: las letras de las piezas (`RDTAC` en español, `KQRBN` en inglés).
- **`tipografia`**: las comillas que abren y cierran una casilla citada, y los guiones de una ruta.
- **`vocabulario`**: las palabras con que la prosa nombra piezas, colores, columnas, filas, diagonales, diagramas, destinos de caballo, ordinales de fila y la frase que antecede a una jugada propuesta. Son fuentes de regex y admiten plurales.
- **`textos`**: los nombres accesibles de los botones que se agregan.

`configEspanol` es la del libro de Gude. Para otro libro se parte de ella y se cambia lo que haga falta:

```ts
import { configEspanol, type ConfigLibro } from 'rehype-libro-ajedrez';

export const configIngles: ConfigLibro = {
  ...configEspanol,
  notacion: { letras: 'KQRBN' },
  vocabulario: { ...configEspanol.vocabulario, diagrama: 'diagrams?', /* … */ },
};
```

## Lo que el libro aporta

Cada plugin recibe en sus opciones lo que no puede saber:

- `rehypeFigurinas({ icono })`: cómo dibujar una pieza.
- `rehypeCasillasCitadas({ posiciones })`: dónde están registradas las posiciones (`idDeDiagrama(numero)` y `fensDe(id)`).
- `rehypeZonasCitadas({ fenDeDiagrama, resaltes })`: el FEN de cada diagrama y las frases que describen una zona sin nombrarla.

El ejemplo completo está en `src/lib/libroAjedrez.ts` de este repositorio.

## Estado

Primera etapa de la extracción. Todavía en el repositorio del libro, importado por ruta relativa y sin build. Falta mover `rehypeJugadasDePartida` (el enlazado de jugadas numeradas, ramas y flechas), que hoy depende de `ejemplos.ts` y del reproductor de partidas, y `rehypeNotasDePartida`.
