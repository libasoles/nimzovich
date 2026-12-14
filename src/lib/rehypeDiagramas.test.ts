import { describe, expect, it } from 'vitest';
import { diagramasDelLibro } from './diagramas';
import rehypeDiagramas, { corregirErratas, marcarMenciones } from './rehypeDiagramas';

const existe = (numero: string) => ['2', '3', '4', '15', '15a', 'III', 'V'].includes(numero);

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
    expect(html('los diagramas 2-4')).toBe('los [2:diagramas 2]-[4:4]');
  });

  it('reconoce los números romanos del apéndice', () => {
    expect(html('9. ♘xd4 ♗d7 (diagrama III), el Dr.')).toBe('9. ♘xd4 ♗d7 ([III:diagrama III]), el Dr.');
    expect(html('la posición del diagrama V.')).toBe('la posición del [V:diagrama V].');
    expect(html('el diagrama v, el diagrama vi')).toBe('el diagrama v, el diagrama vi');
  });

  it('deja el texto si el diagrama no existe', () => {
    expect(html('en el diagrama 99')).toBe('en el diagrama 99');
    expect(html('el diagrama siguiente')).toBe('el diagrama siguiente');
  });
});

describe('rehypeDiagramas: diagrama siguiente', () => {
  it('enlaza la figura numerada de una partida interactiva que sigue', () => {
    const arbol = {
      type: 'root',
      children: [
        { type: 'element', tagName: 'p', children: [{ type: 'text', value: 'Ver diagrama siguiente' }] },
        { type: 'mdxJsxFlowElement', name: 'PartidaDelLibro', attributes: [{ name: 'id', value: 'superproteccion-jacobsen' }] },
      ],
    };
    rehypeDiagramas()(arbol, { path: 'la-superproteccion.mdx' });
    expect(arbol.children[0]!.children![1]).toMatchObject({ tagName: 'button', properties: { dataDiagrama: '183' } });
  });

  it('apunta al primer Diagram que sigue y deja texto si no hay', () => {
    const diagrama = (caption: string) => ({
      type: 'mdxJsxFlowElement',
      name: 'Diagram',
      attributes: [{ name: 'caption', value: { type: 'mdxJsxAttributeValueExpression', value: JSON.stringify(caption) } }],
    });
    const parrafo = () => ({
      type: 'element',
      tagName: 'p',
      children: [{ type: 'element', tagName: 'em', children: [{ type: 'text', value: 'Ver diagrama siguiente' }] }],
    });
    const arbol = { type: 'root', children: [parrafo(), diagrama('Diagrama 46. Algo'), parrafo()] };
    rehypeDiagramas()(arbol as never, { path: 'el-peon-pasado.mdx' });
    const boton = (arbol.children[0] as any).children[0].children[1];
    expect(boton.properties.dataDiagrama).toBe('46');
    expect((arbol.children[2] as any).children[0].children[1]).toMatchObject({ type: 'text', value: 'diagrama siguiente' });
  });
});

describe('diagramasDelLibro', () => {
  it('resuelve los diagramas romanos dentro del capítulo que los numera', () => {
    const introduccion = diagramasDelLibro('el-centro-a-distancia');
    const apendice = diagramasDelLibro('la-revolucion-ajedrecistica');
    expect(introduccion.get('III')?.fen).toBe('3rr1k1/p2b3p/2p1pqp1/2bpN3/8/2P5/PP1NQPPP/4RR1K w - - 0 1');
    expect(apendice.get('III')?.fen).not.toBe(introduccion.get('III')?.fen);
    expect(diagramasDelLibro('el-peon-doblado-y-la-restriccion').get('III')).toBeUndefined();
    expect(diagramasDelLibro('el-peon-doblado-y-la-restriccion').get('131')).toEqual(introduccion.get('131'));
  });

  it('conserva las casillas numeradas de un esquema al registrarlo', () => {
    const diagramas = diagramasDelLibro('el-peon-d-aislado');
    expect(diagramas.get('162a')?.squareNumbers).toBe('c5:1 d5:2 e5:1');
  });

  it('reúne los esquemas, los ejemplos y los diagramas de los capítulos', () => {
    const diagramas = diagramasDelLibro();
    expect(diagramas.get('1')?.esquema).toBe('frontera');
    expect(diagramas.get('2')?.esquema).toBe('centro');
    expect(diagramas.get('5')?.fen).toBeTruthy();
    expect(diagramas.get('14')?.fen).toBe('8/1p4pp/5p2/8/8/3P3R/1R5P/3Q1R2 w - - 0 1');
    expect(diagramas.get('18')?.caption).toMatch(/^Diagrama 18\. Izquierda/);
    expect(diagramas.get('V')?.caption).toMatch(/^Diagrama V\. Posición después/);
    expect(diagramas.get('III')?.fen).toBe('r2qk2r/p1pbbppp/2pp1n2/8/3NP3/8/PPP2PPP/RNBQ1RK1 w kq - 0 10');
    expect(diagramas.get('198')?.fen).toBe('2b1r1k1/5p2/3p2pp/p1pP4/2P5/5PP1/PN3KP1/5R2 b - - 0 34');
    expect(diagramas.get('26')?.fen).toBe('r6r/pppbk1p1/2p2pP1/5P2/4P3/8/PPP1N3/2KR3R w - - 0 1');
  });
});

describe('corregirErratas', () => {
  const boton = (numero: string) => ({ type: 'element', tagName: 'button', properties: { className: ['ref-diagrama'], dataDiagrama: numero }, children: [{ type: 'text', value: `diagrama ${numero}` }] });
  const errata = { capitulo: 'c', frase: 'Supongamos que, en el diagrama 131, el peón', impreso: '131', diagrama: '144' };

  it('lleva la mención con errata al diagrama al que se refiere el texto, sin cambiar el texto (diagrama 131 por 144)', () => {
    const mencion = boton('131');
    const arbol = { type: 'root', children: [{ type: 'element', tagName: 'p', children: [{ type: 'text', value: 'Supongamos que, en el ' }, mencion, { type: 'text', value: ', el peón "d" blanco' }] }] };
    corregirErratas(arbol, 'c', [errata]);
    expect(mencion.properties.dataDiagrama).toBe('144');
    expect(mencion.children[0]!.value).toBe('diagrama 131');
  });

  it('falla si la mención registrada no está en el capítulo', () => {
    expect(() => corregirErratas({ type: 'root', children: [] }, 'c', [errata])).toThrow(/no se encontró/);
  });
});
