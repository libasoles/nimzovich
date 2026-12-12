import { describe, expect, it } from 'vitest';
import { alcanceDe, columna, diagonal, fila } from './zonasDelTablero';

describe('zonasDelTablero', () => {
  it('columna y fila dan las ocho casillas', () => {
    expect(columna('d')).toEqual(['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8']);
    expect(fila(7)).toEqual(['a7', 'b7', 'c7', 'd7', 'e7', 'f7', 'g7', 'h7']);
  });

  it('diagonal une dos casillas, extremos incluidos, en cualquier sentido', () => {
    expect(diagonal('a1', 'h8')).toEqual(['a1', 'b2', 'c3', 'd4', 'e5', 'f6', 'g7', 'h8']);
    expect(diagonal('h1', 'a8')).toHaveLength(8);
    expect(diagonal('g2', 'd5')).toEqual(['g2', 'f3', 'e4', 'd5']);
    expect(diagonal('b1', 'h7')).toHaveLength(7);
  });

  it('diagonal no inventa nada si las casillas no comparten diagonal', () => {
    expect(diagonal('a1', 'a8')).toEqual([]);
    expect(diagonal('c3', 'd5')).toEqual([]);
    expect(diagonal('e4', 'e4')).toEqual([]);
  });

  it('el alfil domina su diagonal hasta la primera pieza, que se incluye', () => {
    const fen = '8/8/8/3p4/8/5B2/8/8 w - - 0 1';
    expect(alcanceDe(fen, 'f3').sort()).toEqual(['d1', 'd5', 'e2', 'e4', 'g2', 'g4', 'h1', 'h5']);
  });

  it('la torre y la dama recorren rectas, y la dama también diagonales', () => {
    expect(alcanceDe('8/8/8/8/8/8/8/R7 w - - 0 1', 'a1')).toHaveLength(14);
    expect(alcanceDe('8/8/8/8/3Q4/8/8/8 w - - 0 1', 'd4')).toHaveLength(27);
  });

  it('el caballo salta y respeta el borde', () => {
    expect(alcanceDe('8/8/8/8/8/8/8/N7 w - - 0 1', 'a1').sort()).toEqual(['b3', 'c2']);
    expect(alcanceDe('8/8/8/8/3N4/8/8/8 w - - 0 1', 'd4')).toHaveLength(8);
  });

  it('el rey, el peón y la casilla vacía no tienen alcance', () => {
    expect(alcanceDe('8/8/8/8/3K4/8/8/8 w - - 0 1', 'd4')).toEqual([]);
    expect(alcanceDe('8/8/8/8/3P4/8/8/8 w - - 0 1', 'd4')).toEqual([]);
    expect(alcanceDe('8/8/8/8/8/8/8/8 w - - 0 1', 'd4')).toEqual([]);
  });
});
