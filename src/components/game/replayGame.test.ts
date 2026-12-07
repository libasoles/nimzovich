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
});
