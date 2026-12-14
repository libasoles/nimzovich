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

// Vacío: la única errata conocida («diagrama 131» por 144, El peón doblado, PDF 162) se corrigió en el texto a pedido del
// usuario (ver extraccion/cotejo-condiciones-previas.md). El mecanismo queda para erratas que convenga conservar.
export const diagramasCorregidos: readonly DiagramaCorregido[] = [];
