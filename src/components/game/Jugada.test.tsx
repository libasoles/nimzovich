import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Jugada } from './Jugada';
import { replayGame } from './replayGame';

describe('Jugada', () => {
  it('renders white and black pieces as accessible SVGs', () => {
    const { moves: [white, black] } = replayGame(['Nf3', 'Nf6']);
    const blancas = renderToStaticMarkup(<Jugada move={white!} />);
    const negras = renderToStaticMarkup(<Jugada move={black!} />);
    expect(blancas).toMatch(/<svg[^>]+fill="none"[^>]+aria-label="Caballo blanco"/);
    expect(negras).toMatch(/<svg[^>]+fill="currentColor"[^>]+aria-label="Caballo negro"/);
    expect(negras).toMatch(/<\/svg>f6$/);
  });

  it('renders the promoted piece and preserves notation around it', () => {
    const { moves: [move] } = replayGame(['e8=Q+'], '7k/4P3/8/8/8/8/8/K7 w - - 0 1');
    const html = renderToStaticMarkup(<Jugada move={move!} />);
    expect(html).toMatch(/^1\. e8=<svg[^>]+aria-label="Dama blanca"/);
    expect(html).toMatch(/<\/svg>\+$/);
  });

  it('renders pawn moves and castling as text', () => {
    const { moves: [move] } = replayGame(['e4']);
    const { moves: [castle] } = replayGame(['O-O'], '4k3/8/8/8/8/8/8/4K2R w K - 0 1');
    expect(renderToStaticMarkup(<Jugada move={move!} />)).toBe('1. e4');
    expect(renderToStaticMarkup(<Jugada move={castle!} />)).toBe('1. O-O');
  });
});
