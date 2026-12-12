/**
 * Partidas del texto: secuencias de la prosa que empiezan en «1.» desde la posición inicial y no se juegan en ninguna
 * <PartidaDelLibro> del apartado («1. e4 c5 2. ♘f3 ♘f6»). No tienen ejemplo en ejemplos.ts: el id lleva las jugadas,
 * así el tablero fijo las reproduce sin que el capítulo agregue nada.
 */

const PREFIJO = 'jugadas:';

const PREFIJO_POSICION = 'posicion:';

/** Un diagrama del libro sin partida propia («véase diagrama 25»): el id lleva su FEN y el tablero fijo lo muestra tal cual. */
export const idDePosicion = (fen: string): string => PREFIJO_POSICION + fen;

export function fenDePosicion(id: string): string | undefined {
  return id.startsWith(PREFIJO_POSICION) ? id.slice(PREFIJO_POSICION.length) : undefined;
}

export const TITULO_DE_PROSA = 'Jugadas del texto';

/**
 * Cada jugada es SAN, o «b:SAN» / «w:SAN» si el texto nombra solo las jugadas de un bando y ese bando juega seguido
 * (ver replayGame): «4... d6 y proseguir con ...♘f6, ...♗e7».
 */
export function idDeProsa(sans: readonly string[]): string {
  return PREFIJO + sans.join(' ');
}

/** Las jugadas (SAN) de una partida del texto, o nada si el id es de un ejemplo. */
export function jugadasDeProsa(id: string): string[] | undefined {
  return id.startsWith(PREFIJO) ? id.slice(PREFIJO.length).split(' ').filter(Boolean) : undefined;
}

const PREFIJO_VARIANTE = 'variante:';

/**
 * Una variante de la prosa que parte de un diagrama del libro con posición propia («si 1. ♖d7, sigue 1... ♖c8» en el
 * diagrama 30): el id lleva la FEN y las jugadas (SAN) desde ella.
 */
export const idDeVariante = (fen: string, sans: readonly string[]): string => `${PREFIJO_VARIANTE}${fen}|${sans.join(' ')}`;

export function varianteDeProsa(id: string): { fen: string; moves: string[] } | undefined {
  if (!id.startsWith(PREFIJO_VARIANTE)) return undefined;
  const [fen = '', jugadas = ''] = id.slice(PREFIJO_VARIANTE.length).split('|');
  return { fen, moves: jugadas.split(' ').filter(Boolean) };
}
