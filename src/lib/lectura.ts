/** Lo propio de este libro en la lectura en voz alta; el resto vive en packages/lectura-libro. */
import type { OpcionesPausaAlTocar } from '../../packages/lectura-libro/src/index';

export { vozDeLectura } from './vozDeLectura';

/** Los botones del tablero fijo no pausan la lectura, y tocar «diagrama N» la reanuda al cerrar el globo. */
export const opcionesToque: OpcionesPausaAlTocar = {
  ignorar: '[data-tablero-fijo] button',
  reanudaSi: 'button.ref-diagrama',
};
