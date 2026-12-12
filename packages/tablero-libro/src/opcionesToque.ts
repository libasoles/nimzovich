import type { OpcionesPausaAlTocar } from 'lectura-libro';

/** Los botones del tablero fijo no pausan la lectura, y tocar «diagrama N» la reanuda al cerrar el globo. */
export const OPCIONES_TOQUE_TABLERO: OpcionesPausaAlTocar = {
  ignorar: '[data-tablero-fijo] button',
  reanudaSi: 'button.ref-diagrama',
};
