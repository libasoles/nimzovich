import { Chess } from 'chessops/chess';
import { chessgroundDests } from 'chessops/compat';
import { parseFen } from 'chessops/fen';
import type { Key } from 'chessground/types';

/** Legal moves for the side to move, in chessground's format; null when the FEN is unusable. */
export function playableMoves(fen: string): { color: 'white' | 'black'; dests: Map<Key, Key[]> } | null {
  const setup = parseFen(fen.includes(' ') ? fen : `${fen} w - - 0 1`);
  if (setup.isErr) return null;
  const pos = Chess.fromSetup(setup.value);
  if (pos.isErr) return null;
  return { color: pos.value.turn, dests: chessgroundDests(pos.value) as Map<Key, Key[]> };
}
