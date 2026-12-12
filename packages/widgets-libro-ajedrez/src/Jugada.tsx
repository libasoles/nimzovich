import type { GameMove } from './replayGame';
import { PiezaIcono } from './PiezaIcono';
import type { NombrePieza } from './piezasLucide';

const PIEZA_SAN: Partial<Record<string, NombrePieza>> = {
  K: 'rey', Q: 'dama', R: 'torre', B: 'alfil', N: 'caballo',
};

export function Jugada({ move, showNumber = true }: { move: GameMove; showNumber?: boolean }) {
  const negra = move.color === 'black';
  const partes = move.san.split(/(^[KQRBN]|(?<==)[QRBN])/);
  return (
    <>
      {showNumber && `${move.moveNumber}${negra ? '…' : '.'} `}
      {partes.map((parte, index) => {
        const nombre = index % 2 ? PIEZA_SAN[parte] : undefined;
        return nombre ? <PiezaIcono key={index} pieza={{ nombre, negra }} /> : parte;
      })}
    </>
  );
}
