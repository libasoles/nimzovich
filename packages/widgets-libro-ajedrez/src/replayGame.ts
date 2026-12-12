import { Chess, castlingSide, normalizeMove } from 'chessops/chess';
import { makeFen, parseFen } from 'chessops/fen';
import type { Setup } from 'chessops/setup';
import { makeSan, parseSan } from 'chessops/san';
import type { Key } from 'chessground/types';
import type { Color } from 'chessops/types';
import { makeSquare, parseSquare, squareFile, squareRank } from 'chessops/util';
import type { Square } from 'chessops/types';

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export interface GameMove {
  san: string;
  from: Key;
  to: Key;
  color: Color;
  /** Move number as printed in a score sheet (1 for 1.e4 and 1…e5). */
  moveNumber: number;
}

export interface ReplayedGame {
  /** fens[n] is the position after n plies; fens[0] is the start. */
  fens: string[];
  /** moves[n] is the ply that leads from fens[n] to fens[n + 1]. */
  moves: GameMove[];
}

export class IllegalMoveError extends Error {
  constructor(
    readonly san: string,
    /** 1-based ply at which the move was found illegal. */
    readonly ply: number,
  ) {
    super(`Jugada ilegal o ilegible en la media jugada ${ply}: ${san}`);
    this.name = 'IllegalMoveError';
  }
}

/**
 * Algunos esquemas de la prosa nombran solo las piezas que importan («Blancas: ♖g1, ♗e3, ♙h2»), sin uno de los reyes.
 * chessops exige uno por bando, así que se le suma uno «oculto» en la casilla vacía que menos piezas rivales alcanzan, y
 * los FEN que se muestran lo vuelven a quitar.
 */
function conReyesOcultos(setup: Setup): { pos: Chess; ocultos: Square[] } {
  const directa = Chess.fromSetup(setup);
  if (directa.isOk) return { pos: directa.value, ocultos: [] };
  const ocultos: Square[] = [];
  // Un tablero sin piezas (donde el tablero fijo ilumina una zona citada): dos reyes lejanos, ocultos.
  if (setup.board.occupied.isEmpty()) {
    setup.board.set(0, { role: 'king', color: 'white' });
    setup.board.set(63, { role: 'king', color: 'black' });
    return { pos: Chess.fromSetup(setup).unwrap(), ocultos: [0, 63] };
  }
  for (const color of ['white', 'black'] as const) {
    if (!setup.board.pieces(color, 'king').isEmpty()) continue;
    const rival = setup.board[color === 'white' ? 'black' : 'white'];
    const libres: { casilla: Square; alcance: number }[] = [];
    for (let casilla = 0; casilla < 64; casilla++) {
      if (setup.board.has(casilla)) continue;
      const alcance = [...rival].filter((origen) => {
        const pieza = setup.board.get(origen)!;
        const dc = Math.abs(squareFile(origen) - squareFile(casilla));
        const dr = Math.abs(squareRank(origen) - squareRank(casilla));
        if (pieza.role === 'knight') return dc * dr === 2;
        if (pieza.role === 'king' || pieza.role === 'pawn') return Math.max(dc, dr) <= 2;
        if (pieza.role === 'rook') return dc === 0 || dr === 0;
        if (pieza.role === 'bishop') return dc === dr;
        return dc === 0 || dr === 0 || dc === dr;
      }).length;
      libres.push({ casilla, alcance });
    }
    // A igual alcance, la más lejana al centro (los rincones primero).
    libres.sort((a, b) => a.alcance - b.alcance || centro(b.casilla) - centro(a.casilla));
    for (const { casilla } of libres) {
      const probada = setup.board.clone();
      probada.set(casilla, { role: 'king', color });
      // Si falta también el rey rival (diagrama 46: solo peones y un caballo), este todavía no está y chessops lo
      // reporta primero: ese error no descarta la casilla; el rey rival se prueba después con este ya puesto.
      const prueba = Chess.fromSetup({ ...setup, board: probada });
      const faltaElOtro = setup.board.pieces(color === 'white' ? 'black' : 'white', 'king').isEmpty();
      if (prueba.isErr && !(faltaElOtro && prueba.error.message === 'ERR_KINGS')) continue;
      setup.board.set(casilla, { role: 'king', color });
      ocultos.push(casilla);
      break;
    }
  }
  return { pos: Chess.fromSetup(setup).unwrap(), ocultos };
}

const centro = (casilla: Square) => Math.abs(squareFile(casilla) - 3.5) + Math.abs(squareRank(casilla) - 3.5);

function fenSinOcultos(pos: Chess, ocultos: readonly Square[]): string {
  const setup = pos.toSetup();
  for (const casilla of ocultos) setup.board.take(casilla);
  return makeFen(setup);
}

/** Plays SAN moves from a start position, recording every position. Throws IllegalMoveError. */
export function replayGame(sans: readonly string[], startFen: string = START_FEN): ReplayedGame {
  const setup = parseFen(startFen).unwrap();
  const { pos, ocultos } = conReyesOcultos(setup);
  const fens = [fenSinOcultos(pos, ocultos)];
  const moves: GameMove[] = [];

  sans.forEach((token, index) => {
    // «b:d6» / «w:f4»: la jugada la hace ese bando aunque no le toque, porque el texto nombra solo sus jugadas
    // («...♘f6, ...♗e7»). El otro bando no mueve: no se inventan sus respuestas.
    const forzada = /^([wb]):(.+)$/.exec(token);
    const san = forzada ? forzada[2]! : token;
    if (forzada) {
      const color: Color = forzada[1] === 'w' ? 'white' : 'black';
      if (pos.turn !== color) {
        if (color === 'white') pos.fullmoves += 1;
        pos.turn = color;
      }
      pos.epSquare = undefined;
    }
    const move = parseSan(pos, san);
    // chessops' parseSan returns undefined for illegal or malformed SAN; drops/promotions
    // have no `from`, which never occurs in standard games.
    if (!move || !('from' in move)) throw new IllegalMoveError(san, index + 1);
    // chessops encodes castling as king-takes-rook; show the king's real destination.
    const from: Key = makeSquare(move.from);
    const side = castlingSide(pos, move);
    moves.push({
      san,
      from,
      to: side ? (`${side === 'h' ? 'g' : 'c'}${from[1]}` as Key) : makeSquare(move.to),
      color: pos.turn,
      moveNumber: pos.toSetup().fullmoves,
    });
    pos.play(move);
    fens.push(fenSinOcultos(pos, ocultos));
  });

  return { fens, moves };
}

/** Juega la jugada que hizo el lector con el mouse o el dedo; nada si no es legal en esa posición. */
export function jugarDesde(fen: string, from: Key, to: Key): { fen: string; move: GameMove } | undefined {
  const setup = parseFen(fen).unwrap();
  const { pos, ocultos } = conReyesOcultos(setup);
  const origen = parseSquare(from);
  const destino = parseSquare(to);
  if (origen === undefined || destino === undefined) return undefined;
  const pieza = pos.board.get(origen);
  const promueve = pieza?.role === 'pawn' && (to[1] === '8' || to[1] === '1');
  const move = normalizeMove(pos, { from: origen, to: destino, ...(promueve ? { promotion: 'queen' as const } : {}) });
  if (!pos.isLegal(move)) return undefined;
  const color = pos.turn;
  const moveNumber = pos.toSetup().fullmoves;
  const san = makeSan(pos, move);
  const side = castlingSide(pos, move);
  pos.play(move);
  return {
    fen: fenSinOcultos(pos, ocultos),
    move: { san, from, to: side ? (`${side === 'h' ? 'g' : 'c'}${from[1]}` as Key) : to, color, moveNumber },
  };
}

export function clampPly(ply: number, total: number): number {
  return Math.max(0, Math.min(total, ply));
}

export interface GameNote {
  title: string;
  text: string;
}

/** Notes keyed by the ply they comment on; each one stays until the next. */
export type GameNotes = Readonly<Record<number, GameNote>>;

export function noteKeyAt(notes: GameNotes, ply: number): number | undefined {
  const keys = Object.keys(notes)
    .map(Number)
    .filter((key) => key <= ply);
  return keys.length ? Math.max(...keys) : undefined;
}

export function noteAt(notes: GameNotes, ply: number): GameNote | undefined {
  const key = noteKeyAt(notes, ply);
  return key === undefined ? undefined : notes[key];
}
