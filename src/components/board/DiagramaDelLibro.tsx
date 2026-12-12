import { ejemplos } from '../../data/ejemplos';
import { Diagram } from './Diagram';
import { replayGame } from '../../../packages/widgets-libro-ajedrez/src/nucleo';

export function DiagramaDelLibro({ id }: { id: string }) {
  const ejemplo = ejemplos[id];
  const line = ejemplo?.lines[0];
  if (!line || ejemplo.diagramPly === undefined) throw new Error(`Diagrama desconocido: ${id}`);

  const fen = replayGame(line.moves, line.startFen ?? ejemplo.startFen).fens[ejemplo.diagramPly];
  if (!fen) throw new Error(`Posición desconocida: ${id}`);

  return <Diagram fen={fen} caption={ejemplo.title} pinnable={false} />;
}
