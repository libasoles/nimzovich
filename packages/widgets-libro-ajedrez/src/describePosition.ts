import { parseFen } from 'chessops/fen';
import type { Color, Role } from 'chessops/types';
import { makeSquare } from 'chessops/util';

const ORDER: Role[] = ['king', 'queen', 'rook', 'bishop', 'knight', 'pawn'];
const NAMES: Record<Role, [singular: string, plural: string]> = {
  king: ['Rey', 'Reyes'],
  queen: ['Dama', 'Damas'],
  rook: ['Torre', 'Torres'],
  bishop: ['Alfil', 'Alfiles'],
  knight: ['Caballo', 'Caballos'],
  pawn: ['Peón', 'Peones'],
};

export const FALLBACK_LABEL = 'Tablero de ajedrez';

/** Spanish description of a position, used as the board's accessible label. */
export function describePosition(fen: string): string {
  const hasTurn = fen.includes(' ');
  const setup = parseFen(hasTurn ? fen : `${fen} w - - 0 1`);
  if (setup.isErr) return FALLBACK_LABEL;
  const { board, turn } = setup.value;

  const side = (color: Color): string => {
    const squaresByRole = new Map<Role, string[]>();
    for (const [square, piece] of board) {
      if (piece.color !== color) continue;
      squaresByRole.set(piece.role, [...(squaresByRole.get(piece.role) ?? []), makeSquare(square)]);
    }
    return ORDER.flatMap((role) => {
      const squares = squaresByRole.get(role)?.sort();
      if (!squares) return [];
      const [singular, plural] = NAMES[role];
      return `${squares.length > 1 ? plural : singular} ${squares.join(', ')}`;
    }).join(', ');
  };

  return [
    `Blancas: ${side('white') || 'sin piezas'}.`,
    `Negras: ${side('black') || 'sin piezas'}.`,
    hasTurn ? `Juegan las ${turn === 'white' ? 'blancas' : 'negras'}.` : '',
  ]
    .filter(Boolean)
    .join(' ');
}
