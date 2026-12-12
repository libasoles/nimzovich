import { describe, expect, it } from 'vitest';
import { ejemplos } from './ejemplos';
import { replayGame } from '../../packages/widgets-libro-ajedrez/src/nucleo';

describe('esquemas de la prosa', () => {
  const esquemas = Object.entries(ejemplos).filter(([id]) => id.startsWith('esquema-'));

  it.each(esquemas)('%s: cada línea se juega entera', (_id, ejemplo) => {
    for (const linea of ejemplo.lines) {
      const partida = replayGame(linea.moves, linea.startFen ?? ejemplo.startFen);
      expect(partida.moves).toHaveLength(linea.moves.length);
    }
  });
});
