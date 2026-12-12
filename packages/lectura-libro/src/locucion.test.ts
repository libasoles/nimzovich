import { describe, expect, it } from 'vitest';
import { numeroDeLista, paraLocucion } from './locucion';

describe('locución de los capítulos', () => {
  it.each([
    ['1. e4 e5 2. ♘f3', 'e cuatro, e cinco, caballo efe tres'],
    ['2… e5 3. c3 f6 4. c4? d5', 'e cinco, cé tres, efe seis, cé cuatro? dé cinco'],
    ['5. Dxb4+ Re7 6. Cf3', 'dama por beh cuatro, jaque, rey e siete, caballo efe tres'],
    ['Si 38. ....., Ta1+?, sigue b1=D+.', 'Si torre a uno, jaque?, sigue beh uno corona dama, jaque.'],
    ['21… Dxb4++ seguido de 22. O–O–O.', 'dama por beh cuatro, jaque mate seguido de enroque largo.'],
    ['Peones en h2-g2-f2, o bien gxh.', 'Peones en áche dos, ge dos, efe dos, o bien ge por áche.'],
    ['♘f6-♖h7 contra ♚h8.', 'caballo efe seis, torre áche siete contra rey áche ocho.'],
    ['Año 1913. Véase el diagrama 2.', 'Año 1913. Véase el diagrama 2.'],
    ['1.º) Dominio del punto f7 en la 5ª línea.', 'Primero. Dominio del punto efe siete en la quinta línea.'],
  ])('lee %s', (texto, esperado) => {
    expect(paraLocucion(texto)).toBe(esperado);
  });

  it('pronuncia el número de los ítems de prosa', () => {
    expect(numeroDeLista(2) + paraLocucion('Poseer un peón en e5.')).toBe('Dos. Poseer un peón en e cinco.');
  });

  it('escribe «jugable» con la tilde que la voz necesita para no leerla en inglés', () => {
    expect(paraLocucion('Jugable, aunque 3... ♗c5 es más agresivo.')).toBe('Jugáble, aunque alfil cé cinco es más agresivo.');
    expect(paraLocucion('También sería jugable llevar el alfil.')).toBe('También sería jugáble llevar el alfil.');
  });
});
