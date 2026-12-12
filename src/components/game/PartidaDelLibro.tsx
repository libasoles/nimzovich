import { PartidaDelLibro as PartidaDelPaquete } from 'tablero-libro';
import 'widgets-libro-ajedrez/boardTheme.css';
import { ejemplos } from '../../data/ejemplos';

/** Una partida reproducible dentro del texto: la del paquete, con el ejemplo que lleva ese id en `ejemplos.ts`. */
export function PartidaDelLibro(props: { id: string; notas?: string; lineaInicial?: number }) {
  return <PartidaDelPaquete {...props} ejemplo={ejemplos[props.id]} />;
}
