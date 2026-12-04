import { describe, expect, it } from 'vitest';
import { diagramasDelLibro } from './diagramas';
import { marcarMenciones } from './rehypeDiagramas';

const existe = (numero: string) => ['2', '3', '4', '15', '15a'].includes(numero);

function html(value: string): string {
  return marcarMenciones(value, existe)
    .map((nodo) => (nodo.type === 'text' ? nodo.value : `[${nodo.properties?.dataDiagrama}:${nodo.children?.[0]?.value}]`))
    .join('');
}

describe('marcarMenciones', () => {
  it('convierte «diagrama N» en una referencia', () => {
    expect(html('las casillas del diagrama 2, con el punto')).toBe('las casillas del [2:diagrama 2], con el punto');
    expect(html('(véase diagrama 15).')).toBe('(véase [15:diagrama 15]).');
    expect(html('Volvamos al Diagrama 15a.')).toBe('Volvamos al [15a:Diagrama 15a].');
  });

  it('enlaza cada número de una mención plural', () => {
    expect(html('los diagramas 3 y 4')).toBe('los [3:diagramas 3] y [4:4]');
  });

  it('deja el texto si el diagrama no existe', () => {
    expect(html('en el diagrama 99')).toBe('en el diagrama 99');
    expect(html('el diagrama siguiente')).toBe('el diagrama siguiente');
  });
});

describe('diagramasDelLibro', () => {
  it('reúne los esquemas, los ejemplos y los diagramas de los capítulos', () => {
    const diagramas = diagramasDelLibro();
    expect(diagramas.get('1')?.esquema).toBe('frontera');
    expect(diagramas.get('2')?.esquema).toBe('centro');
    expect(diagramas.get('5')?.fen).toBeTruthy();
    expect(diagramas.get('14')?.fen).toBe('8/1p4pp/5p2/8/8/3P3R/1R5P/3q1R2 w - - 0 1');
    expect(diagramas.get('18')?.caption).toMatch(/^Diagrama 18\. Izquierda/);
    expect(diagramas.get('26')?.fen).toBe('r6r/pppbk1p1/2p2pP1/5P2/4P3/8/PPP1N3/2KR3R w - - 0 1');
  });
});
