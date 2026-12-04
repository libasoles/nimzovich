/**
 * Orientación que pide el texto del libro: si dice «Juegan las negras» el tablero
 * se ve desde las negras. Si no lo dice con esas palabras, devuelve `undefined`
 * (no se adivina a partir de la posición).
 */
export function orientationFromText(text: unknown): 'black' | undefined {
  return typeof text === 'string' && /\bjuegan\s+las\s+negras\b/i.test(text) ? 'black' : undefined;
}
