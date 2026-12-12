/**
 * Conjuntos de casillas que la prosa nombra: una columna («columna "d"»), una fila («la séptima fila»), una diagonal
 * («diagonal "a1-h8"») o lo que alcanza una pieza desde su casilla. Son funciones puras; las usan rehypeZonasCitadas
 * (en el build) y el tablero fijo (al pulsar).
 */

const COLUMNAS = 'abcdefgh';

const columnaDe = (casilla: string) => casilla.charCodeAt(0) - 97;
const filaDe = (casilla: string) => Number(casilla[1]) - 1;
const casillaEn = (columna: number, fila: number): string | undefined =>
  columna >= 0 && columna < 8 && fila >= 0 && fila < 8 ? `${COLUMNAS[columna]}${fila + 1}` : undefined;

/** Las ocho casillas de una columna, de la fila 1 a la 8. */
export function columna(letra: string): string[] {
  return Array.from({ length: 8 }, (_, fila) => `${letra}${fila + 1}`);
}

/** Las ocho casillas de una fila, de la columna a a la h. */
export function fila(numero: number): string[] {
  return Array.from(COLUMNAS, (letra) => `${letra}${numero}`);
}

/** La diagonal que une dos casillas, extremos incluidos; nada si no están en una misma diagonal. */
export function diagonal(desde: string, hasta: string): string[] {
  const dc = columnaDe(hasta) - columnaDe(desde);
  const df = filaDe(hasta) - filaDe(desde);
  if (dc === 0 || Math.abs(dc) !== Math.abs(df)) return [];
  return Array.from({ length: Math.abs(dc) + 1 }, (_, i) => casillaEn(columnaDe(desde) + Math.sign(dc) * i, filaDe(desde) + Math.sign(df) * i)!);
}

/** Orden de las filas nombradas con ordinal, de la primera a la octava. */
export const ORDINALES = ['primera', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava'] as const;

const DIAGONALES = [[1, 1], [1, -1], [-1, 1], [-1, -1]] as const;
const RECTAS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;
const SALTOS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]] as const;

/** La pieza que hay en una casilla de un FEN (mayúscula si es blanca), o undefined. */
export function piezaEn(fen: string, casilla: string): string | undefined {
  const filas = fen.split(' ')[0]!.split('/');
  let columnaActual = 0;
  for (const c of filas[7 - filaDe(casilla)] ?? '') {
    if (/\d/.test(c)) columnaActual += Number(c);
    else if (columnaActual++ === columnaDe(casilla)) return c;
  }
  return undefined;
}

/**
 * Las casillas que domina el alfil, la torre, la dama o el caballo que hay en `casilla`: los rayos siguen hasta la primera
 * pieza, que se incluye (sea propia o rival). Sin esas piezas en la casilla, no hay alcance.
 */
export function alcanceDe(fen: string, casilla: string): string[] {
  const pieza = piezaEn(fen, casilla)?.toLowerCase();
  if (!pieza || !'brqn'.includes(pieza)) return [];
  const salida: string[] = [];
  if (pieza === 'n') {
    for (const [dc, df] of SALTOS) {
      const destino = casillaEn(columnaDe(casilla) + dc, filaDe(casilla) + df);
      if (destino) salida.push(destino);
    }
    return salida;
  }
  const direcciones = pieza === 'b' ? DIAGONALES : pieza === 'r' ? RECTAS : [...DIAGONALES, ...RECTAS];
  for (const [dc, df] of direcciones) {
    for (let paso = 1; ; paso++) {
      const destino = casillaEn(columnaDe(casilla) + dc * paso, filaDe(casilla) + df * paso);
      if (!destino) break;
      salida.push(destino);
      if (piezaEn(fen, destino)) break;
    }
  }
  return salida;
}
