import { describe, expect, it } from 'vitest';
import { idDeEjemploDeDiagrama, numerosMencionados } from './mencionesDeDiagramas';

describe('mencionesDeDiagramas', () => {
  it('lista los diagramas que menciona un texto, en orden', () => {
    expect(numerosMencionados('(véase diagrama 25, y también partida número 5)')).toEqual(['25']);
    expect(numerosMencionados('los diagramas 3 y 4, y luego el diagrama 15a')).toEqual(['3', '4', '15a']);
    expect(numerosMencionados('sin menciones')).toEqual([]);
  });

  it('halla el ejemplo cuyo título es «Diagrama N. …»', () => {
    expect(idDeEjemploDeDiagrama('25')).toBe('diagrama-25');
    expect(idDeEjemploDeDiagrama('2')).not.toBe('diagrama-25');
    expect(idDeEjemploDeDiagrama('9999')).toBeUndefined();
  });
});
