import { TableroFijo as TableroFijoDelPaquete } from 'tablero-libro';
import 'widgets-libro-ajedrez/boardTheme.css';
import { ejemplos } from '../../data/ejemplos';

/** El tablero fijo de este libro: el del paquete, con los ejemplos de `ejemplos.ts`. */
export function TableroFijo() {
  return <TableroFijoDelPaquete ejemplos={ejemplos} claveExpandido="nimzovich:tablero-fijo-expandido" />;
}
