import { describe, expect, it } from 'vitest';
import { inicios, palabraEn, peso, silabas } from './sincroniaLectura';

describe('silabas', () => {
  it.each([
    ['casa', 2],
    ['ajedrez', 3],
    ['tiempo', 2], // diptongo
    ['país', 2], // hiato con tilde
    ['poeta', 3], // hiato de dos fuertes
    ['cuidado', 3],
    ['ciudad', 2],
    ['estratégicamente', 7],
    ['y', 1],
  ])('%s → %i', (palabra, esperadas) => {
    expect(silabas(palabra)).toBe(esperadas);
  });
});

describe('peso', () => {
  it('la puntuación suma pausa', () => {
    expect(peso('casa.')).toBeGreaterThan(peso('casa,'));
    expect(peso('casa,')).toBeGreaterThan(peso('casa'));
  });

  it('los números pesan por sus dígitos', () => {
    expect(peso('1972')).toBe(2);
  });

  it.each([
    ['hxg3,', 'áche por ge tres,'],
    ['e2++.', 'e dos jaque mate.'],
    ['xg3+;', 'por ge tres jaque;'],
    ['g3!', 'ge tres'],
  ])('reserva para %s el tiempo de «%s»', (jugada, locucion) => {
    expect(peso(jugada)).toBe(locucion.split(' ').map(peso).reduce((a, b) => a + b));
  });
});

describe('inicios y palabraEn', () => {
  const starts = inicios(['El', 'ajedrez', 'es', 'bello.']);

  it('empieza en 0 y termina en 1, creciente', () => {
    expect(starts[0]).toBe(0);
    expect(starts.at(-1)).toBe(1);
    expect(starts).toEqual([...starts].sort((a, b) => a - b));
  });

  it('ubica la palabra según la fracción', () => {
    expect(palabraEn(starts, 0)).toBe(0);
    expect(palabraEn(starts, 0.3)).toBe(1);
    expect(palabraEn(starts, 0.999)).toBe(3);
    expect(palabraEn(starts, 1)).toBe(3);
  });

  it('sin palabras no hay índice', () => {
    expect(palabraEn(inicios([]), 0.5)).toBe(-1);
  });
});
