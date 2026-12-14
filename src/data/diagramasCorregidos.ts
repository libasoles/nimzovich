/**
 * Menciones «diagrama N» con una errata de numeración en la edición impresa: el texto conserva el número impreso y el
 * botón abre el diagrama correcto. `frase` es el tramo del párrafo que contiene la mención, tal cual (comillas y espacios
 * de cualquier tipo); `rehypeDiagramas` falla si no la encuentra.
 */
export interface DiagramaCorregido {
  /** Archivo del capítulo, sin extensión. */
  capitulo: string;
  frase: string;
  /** El número impreso. */
  impreso: string;
  /** El diagrama al que se refiere el texto. */
  diagrama: string;
}

export const diagramasCorregidos: readonly DiagramaCorregido[] = [
  // Impresa 160 / PDF 162: «Supongamos que, en el diagrama 131, el peón "d" blanco se encuentra en "d5" (en lugar de
  // "d3")…». El impreso conserva el número de Hays (#131, PDF 131 de la edición inglesa), que en su numeración es el diagrama
  // 144, el esquema de los peones doblados del párrafo anterior. Su diagrama 131 es Capablanca – Martínez.
  {
    capitulo: 'el-peon-doblado-y-la-restriccion',
    frase: 'Supongamos que, en el diagrama 131, el peón "d" blanco se encuentra en "d5"',
    impreso: '131',
    diagrama: '144',
  },
];
