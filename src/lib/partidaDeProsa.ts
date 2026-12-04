/**
 * Partidas del texto: secuencias de la prosa que empiezan en «1.» desde la posición inicial y no se juegan en ninguna
 * <PartidaDelLibro> del apartado («1. e4 c5 2. ♘f3 ♘f6»). No tienen ejemplo en ejemplos.ts: el id lleva las jugadas,
 * así el tablero fijo las reproduce sin que el capítulo agregue nada.
 */

const PREFIJO = 'jugadas:';

export const TITULO_DE_PROSA = 'Jugadas del texto';

export function idDeProsa(sans: readonly string[]): string {
  return PREFIJO + sans.join(' ');
}

/** Las jugadas (SAN) de una partida del texto, o nada si el id es de un ejemplo. */
export function jugadasDeProsa(id: string): string[] | undefined {
  return id.startsWith(PREFIJO) ? id.slice(PREFIJO.length).split(' ').filter(Boolean) : undefined;
}
