import { describe, expect, it } from 'vitest';
import { IllegalMoveError, clampPly, jugarDesde, noteAt, replayGame } from './replayGame';

const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('replayGame', () => {
  it('returns the start position plus one position per move', () => {
    const game = replayGame(['e4', 'e5', 'Nf3']);
    expect(game.fens).toHaveLength(4);
    expect(game.fens[0]).toBe(START_FEN);
    expect(game.fens[1]).toBe('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1');
  });

  it('describes each move with squares, colour and move number', () => {
    const { moves } = replayGame(['e4', 'e5', 'Nf3']);
    expect(moves[0]).toMatchObject({ san: 'e4', from: 'e2', to: 'e4', color: 'white', moveNumber: 1 });
    expect(moves[1]).toMatchObject({ san: 'e5', from: 'e7', to: 'e5', color: 'black', moveNumber: 1 });
    expect(moves[2]).toMatchObject({ san: 'Nf3', from: 'g1', to: 'f3', moveNumber: 2 });
  });

  it('handles castling, captures and checks', () => {
    const game = replayGame(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'O-O']);
    expect(game.moves[6]).toMatchObject({ san: 'O-O', from: 'e1', to: 'g1' });
    expect(game.fens[7]).toContain('RNBQ1RK1');
  });

  it('rejects an illegal move, naming the move and its ply', () => {
    expect(() => replayGame(['e4', 'e5', 'Ke3'])).toThrow(IllegalMoveError);
    expect.assertions(3);
    try {
      replayGame(['e4', 'e5', 'Qh5', 'Qxa1']);
    } catch (error) {
      expect(error).toBeInstanceOf(IllegalMoveError);
      expect(error).toMatchObject({ san: 'Qxa1', ply: 4 });
    }
  });

  it('rejects a move that is not parseable', () => {
    expect(() => replayGame(['e4', 'zz'])).toThrow(IllegalMoveError);
  });

  it('can start from a given position', () => {
    const game = replayGame(['Kd2'], '4k3/8/8/8/8/8/8/4K3 w - - 0 1');
    expect(game.fens[1]).toBe('4k3/8/8/8/8/8/3K4/8 b - - 1 1');
  });

  it('shows a position with no kings at all (diagrama 46, capítulo 4) without inventing them', () => {
    const fen = '8/6p1/2p1n3/P2pP2P/6P1/1P6/8/8 w - - 0 1';
    expect(replayGame([], fen).fens).toEqual([fen]);
  });
});

describe('clampPly', () => {
  it('keeps the current ply within the game', () => {
    expect(clampPly(-3, 10)).toBe(0);
    expect(clampPly(4, 10)).toBe(4);
    expect(clampPly(99, 10)).toBe(10);
  });
});

describe('noteAt', () => {
  const notes = { 3: { title: 'Tres', text: 'a' }, 7: { title: 'Siete', text: 'b' } };
  it('shows the latest note at or before the current ply', () => {
    expect(noteAt(notes, 3)?.title).toBe('Tres');
    expect(noteAt(notes, 6)?.title).toBe('Tres');
    expect(noteAt(notes, 9)?.title).toBe('Siete');
  });
  it('has no note before the first one', () => {
    expect(noteAt(notes, 0)).toBeUndefined();
    expect(noteAt(notes, 2)).toBeUndefined();
  });
});

describe('jugarDesde', () => {
  it('juega una jugada legal y devuelve la posición y la jugada en SAN', () => {
    const hecha = jugarDesde(START_FEN, 'e2', 'e4');
    expect(hecha?.move).toMatchObject({ san: 'e4', from: 'e2', to: 'e4', color: 'white', moveNumber: 1 });
    expect(hecha?.fen.split(' ')[1]).toBe('b');
  });

  it('rechaza una jugada ilegal', () => {
    expect(jugarDesde(START_FEN, 'e2', 'e5')).toBeUndefined();
  });

  it('entiende el enroque como lo mueve el tablero (rey a g1)', () => {
    const hecha = jugarDesde('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', 'e1', 'g1');
    expect(hecha?.move).toMatchObject({ san: 'O-O', to: 'g1' });
  });

  it('«b:» y «w:» juegan seguidas las jugadas de un bando, sin que el otro mueva', () => {
    const negras = replayGame(['e4', 'e5', 'b:d6', 'b:Nf6']);
    expect(negras.moves.map(({ san, color, moveNumber }) => [san, color, moveNumber])).toEqual([
      ['e4', 'white', 1], ['e5', 'black', 1], ['d6', 'black', 2], ['Nf6', 'black', 3],
    ]);
    expect(negras.fens.at(-1)!.split(' ')[0]).toBe('rnbqkb1r/ppp2ppp/3p1n2/4p3/4P3/8/PPPP1PPP/RNBQKBNR');

    const blancas = replayGame(['w:d4', 'w:Nf3']);
    expect(blancas.moves.map(({ color, moveNumber }) => [color, moveNumber])).toEqual([['white', 1], ['white', 2]]);
    expect(blancas.fens.at(-1)!.split(' ')[0]).toBe('rnbqkbnr/pppppppp/8/8/3P4/5N2/PPP1PPPP/RNBQKB1R');
  });

  it('juega un esquema sin uno de los reyes y no deja el rey oculto en los FEN', () => {
    // «Blancas: ♖g1, ♗e3, ♙h2. Negras: ♔h7, ♙h6» (las blancas no nombran rey).
    const game = replayGame(['Bd4', 'w:Rg7+'], '8/7k/7p/8/8/4B3/7P/6R1 w - - 0 1');
    expect(game.moves.map(({ san, moveNumber }) => [san, moveNumber])).toEqual([['Bd4', 1], ['Rg7+', 2]]);
    for (const fen of game.fens) expect(fen.split(' ')[0]!.match(/K/g)).toBeNull();
  });

  it('arma el tablero vacío del tablero fijo (zona citada sin posición propia)', () => {
    const { fens, moves } = replayGame([], '8/8/8/8/8/8/8/8 w - - 0 1');
    expect(moves).toEqual([]);
    expect(fens[0]!.split(' ')[0]).toBe('8/8/8/8/8/8/8/8');
  });
});
