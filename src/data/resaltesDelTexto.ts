import { columna, diagonal } from '../lib/zonasDelTablero';

/**
 * Frases del libro que describen una zona del tablero sin nombrarla con una casilla o una columna («el alfil de "b7" domina
 * una diagonal que lleva hasta el rey enemigo»). `rehypeZonasCitadas` las vuelve tocables: ilumina un momento esas casillas
 * sobre la posición de la última jugada enlazada del párrafo (o sobre el diagrama que menciona). El texto no cambia: la
 * `frase` debe estar tal cual en el libro (las comillas valen de cualquier tipo, los espacios de cualquier ancho).
 */
export interface ResalteDelTexto {
  frase: string;
  tipo: 'diagonal' | 'columna' | 'fila' | 'casilla';
  casillas: string[];
  etiqueta: string;
}

export const resaltesDelTexto: readonly ResalteDelTexto[] = [
  // Capítulo 4, tras 1... d4 2. ♘(♗)xd4: el alfil de b7 (diagonal hasta el flanco del rey blanco), la torre de d8 y el caballo.
  { frase: 'domina una diagonal que lleva hasta el rey enemigo', tipo: 'diagonal', casillas: diagonal('b7', 'h1'), etiqueta: 'la diagonal b7-h1' },
  { frase: 'dispone de toda la columna despejada', tipo: 'columna', casillas: columna('d'), etiqueta: 'la columna d' },
  { frase: 'una nueva casilla central', tipo: 'casilla', casillas: ['d5'], etiqueta: 'la casilla d5' },
];
