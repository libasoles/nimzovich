/**
 * Tramos de la prosa que se apoyan en una posición de otra partida o diagrama sin dibujarla («como en la partida n° 12,
 * donde el caballo de "e3" protegía las casillas "g4" y "f5"»). Ningún algoritmo sabe qué momento de la partida tiene en
 * mente el autor, así que se registran a mano después de leer el capítulo y la partida citada.
 *
 * `rehypePartidasMencionadas` envuelve el tramo en un `span.pos-texto` con esa posición: las casillas y zonas que nombra se
 * iluminan sobre ella (`rehypeCasillasCitadas`, `rehypeZonasCitadas`) y, al oírlo, el tablero fijo la abre. El texto no
 * cambia: `frase` debe estar tal cual en el capítulo (las comillas valen de cualquier tipo, los espacios de cualquier ancho)
 * y aparecer una sola vez en él.
 */
export interface PartidaMencionada {
  /** Archivo del capítulo, sin extensión. */
  capitulo: string;
  frase: string;
  /** Id de `ejemplos.ts`. */
  partida: string;
  linea?: number;
  /** Media jugada que muestra el tablero (0 es la posición de partida). */
  ply: number;
}

export const partidasMencionadas: readonly PartidaMencionada[] = [
  // Capítulo 5 (El cambio), impresa 81 / PDF 83: el impreso trae «n° 12» (Leonhardt – Nimzovich, sin caballo en e3), pero la
  // partida es la n° 14, Nimzovich – Behting, tras 6. ♘e3!: Hays dice «game No. 14 where the Ne3 "protects" the points g4
  // and f5» (PDF 63). Se conserva el texto impreso y la mención lleva a la n° 14 (ver extraccion/cotejo-capitulo-5.md).
  {
    capitulo: 'el-cambio',
    frase: 'partida n° 12, donde el caballo de "e3" protegía las casillas "g4" y "f5"',
    partida: 'nimzovich-behting',
    ply: 11,
  },
];
