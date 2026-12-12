import { describe, expect, it } from 'vitest';
import { opcionesCasillasCitadas, rehypeCasillasCitadas } from './libroAjedrez';
import type { Nodo } from './rehypeNotasDePartida';

const t = (value: string): Nodo => ({ type: 'text', value });
const el = (tagName: string, properties: Record<string, unknown>, ...children: Nodo[]): Nodo => ({ type: 'element', tagName, properties, children });
const jg = (casilla: string) => el('span', { className: ['jg', 'jg-trazo-1'] }, t(casilla));
const pos = (...children: Nodo[]) => el('span', { className: ['pos-texto'], dataPartida: 'esquema-x', dataLinea: 0, dataPly: 0 }, ...children);
const p = (...children: Nodo[]) => el('p', {}, ...children);

const plano = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(plano).join(''));
const botones = (nodo: Nodo): Nodo[] => [
  ...(nodo.tagName === 'button' ? [nodo] : []),
  ...(nodo.children ?? []).flatMap(botones),
];
const marcadas = (nodo: Nodo) =>
  botones(nodo)
    .filter((b) => (b.properties?.className as string[]).includes('casilla-citada'))
    .map((b) => [plano(b), b.properties?.dataCasilla]);

function procesar(...children: Nodo[]): Nodo {
  const raiz = { type: 'root', children };
  rehypeCasillasCitadas(opcionesCasillasCitadas)(raiz);
  return raiz;
}

describe('rehypeCasillasCitadas', () => {
  it('marca «pieza en “casilla”» dentro de la posición descrita y deja el texto igual (capítulo 3, diagrama 27)', () => {
    const parrafo = p(
      t('Si modificamos la posición del diagrama, '),
      pos(
        t('añadiendo una torre blanca en “'), jg('d1'), t('”, retirando el peón de “'), jg('h2'),
        t('” y, para equilibrar el material, situando un caballo negro en “'), jg('g6'),
        t('”, el punto de ataque será el mismo peón de “'), jg('c7'), t('”. El curso lógico…'),
      ),
    );
    const antes = plano(parrafo);
    procesar(parrafo);
    expect(plano(parrafo)).toBe(antes);
    expect(marcadas(parrafo)).toEqual([
      ['torre blanca en “d1”', 'd1'],
      ['peón de “h2”', 'h2'],
      ['caballo negro en “g6”', 'g6'],
      ['peón de “c7”', 'c7'],
    ]);
  });

  it('lleva la posición, la línea y la media jugada de la descripción, y un nombre accesible', () => {
    const parrafo = p(pos(t('un alfil en “'), jg('g3'), t('”')));
    procesar(parrafo);
    const [boton] = botones(parrafo);
    expect(boton!.properties).toMatchObject({
      type: 'button', dataPartida: 'esquema-x', dataLinea: 0, dataPly: 0, dataCasilla: 'g3',
      ariaLabel: 'alfil en “g3”: ver la casilla en el tablero',
    });
  });

  it('marca con alcance las menciones de alfil, torre, dama y caballo, y no las de rey ni peón', () => {
    const parrafo = p(pos(
      t('un alfil en “'), jg('g3'), t('”, el rey de “'), jg('e1'), t('”, el peón de “'), jg('h2'), t('” y torres en “'), jg('f1'), t('” y “'), jg('d2'), t('”'),
    ));
    procesar(parrafo);
    expect(botones(parrafo).map((b) => [b.properties?.dataCasilla, b.properties?.dataAlcance])).toEqual([
      ['g3', 'true'], ['e1', undefined], ['h2', undefined], ['f1', 'true'], ['d2', 'true'],
    ]);
  });

  it('marca cada pieza de la lista «Blancas: ♔h2, ♖b7, ♘f6. Negras: …» con su casilla (capítulo 3)', () => {
    const pieza = (nombre: string, casilla: string) =>
      el('span', { className: ['jg', 'jg-trazo-1'] }, el('span', { className: ['jg-fig'] }, el('svg', { ariaLabel: nombre })), t(casilla));
    const parrafo = p(pos(
      t('Blancas: '), pieza('Rey blanco', 'h2'), t(', '), pieza('Torre blanca', 'b7'), t(', '), pieza('Caballo blanco', 'f6'),
      t('. Negras: '), pieza('Rey negro', 'f8'), t(', '), pieza('Peón negro', 'c2'), t('. '),
    ));
    const antes = plano(parrafo);
    procesar(parrafo);
    expect(plano(parrafo)).toBe(antes);
    expect(botones(parrafo).map((b) => [b.properties?.dataCasilla, b.properties?.dataAlcance, b.properties?.dataPartida])).toEqual([
      ['h2', undefined, 'esquema-x'], ['b7', 'true', 'esquema-x'], ['f6', 'true', 'esquema-x'], ['f8', undefined, 'esquema-x'], ['c2', undefined, 'esquema-x'],
    ]);
    expect(botones(parrafo)[1]!.properties?.ariaLabel).toBe('Torre blanca: ver la casilla en el tablero');
  });

  it('fuera de una posición descrita, una pieza con casilla («♖b7» en una jugada) no se marca', () => {
    const jugada = el('span', { className: ['jg'] }, el('span', { className: ['jg-fig'] }, el('svg', { ariaLabel: 'Torre blanca' })), t('b7'));
    const parrafo = p(t('1. '), jugada);
    procesar(parrafo);
    expect(botones(parrafo)).toHaveLength(0);
  });

  it('no marca sin posición registrada (fuera de una descripción de posición)', () => {
    const parrafo = p(t('Con un alfil en “'), jg('g3'), t('” las blancas…'));
    procesar(parrafo);
    expect(botones(parrafo)).toEqual([]);
  });

  it('no marca la columna, la fila o la casilla suelta, ni el destino de una jugada enlazada', () => {
    const enlazada = el('button', { className: ['jg', 'jg-partida'], dataPartida: 'esquema-x' }, t('g6'));
    const parrafo = p(pos(
      t('la torre en la columna “c”, el ataque sobre “'), jg('c7'), t('”, la casilla “'), jg('e4'),
      t('”, el caballo en “'), enlazada, t('” y la torre de “'), jg('b7'), t('”'),
    ));
    procesar(parrafo);
    expect(marcadas(parrafo)).toEqual([['torre de “b7”', 'b7']]);
  });

  it('acepta comillas rectas y la pieza con mayúscula inicial', () => {
    const parrafo = p(pos(t('Un alfil en "'), jg('d5'), t('".')));
    const antes = plano(parrafo);
    procesar(parrafo);
    expect(plano(parrafo)).toBe(antes);
    expect(marcadas(parrafo)).toEqual([['alfil en "d5"', 'd5']]);
  });

  it('en una enumeración plural marca también las casillas que siguen («torres en “f1” y “d2”»)', () => {
    const parrafo = p(pos(
      t('Blancas: torres en “'), jg('f1'), t('” y “'), jg('d2'), t('”, caballo en “'), jg('d4'),
      t('”. Negras: rey en “'), jg('f8'), t('”.'),
    ));
    const antes = plano(parrafo);
    procesar(parrafo);
    expect(plano(parrafo)).toBe(antes);
    expect(marcadas(parrafo)).toEqual([
      ['torres en “f1”', 'f1'], ['“d2”', 'd2'], ['caballo en “d4”', 'd4'], ['rey en “f8”', 'f8'],
    ]);
  });

  it('no extiende el singular a «y “casilla”» ni marca lo que no es una pieza', () => {
    const parrafo = p(pos(
      t('el alfil en “'), jg('c4'), t('” y “'), jg('e5'), t('”; el ataque de “'), jg('a2'), t('”'),
    ));
    procesar(parrafo);
    expect(marcadas(parrafo)).toEqual([['alfil en “c4”', 'c4']]);
  });

  it('no actúa en la introducción ni en los capítulos 1 y 2', () => {
    const parrafo = () => p(pos(t('un alfil en “'), jg('g3'), t('”')));
    for (const [archivo, esperadas] of [
      ['/x/src/content/capitulos/introduccion.mdx', 0],
      ['/x/src/content/capitulos/el-centro-y-el-desarrollo.mdx', 0],
      ['/x/src/content/capitulos/las-columnas-abiertas.mdx', 0],
      ['/x/src/content/capitulos/la-septima-y-octava-filas.mdx', 1],
    ] as const) {
      const nodo = parrafo();
      rehypeCasillasCitadas(opcionesCasillasCitadas)({ type: 'root', children: [nodo] }, { path: archivo });
      expect(marcadas(nodo)).toHaveLength(esperadas);
    }
  });

  describe('por contenido, sin span.pos-texto (capítulo 3, diagrama 27)', () => {
    const marcador = (id: string): Nodo => ({ type: 'mdxJsxFlowElement', name: 'PosicionDelTexto', attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }], children: [] });
    const h2 = el('h2', {}, t('2. El ataque'));
    const posiciones = () => [marcador('diagrama-27'), marcador('esquema-diagrama-27-alfil-f1'), marcador('esquema-diagrama-27-alfil-g3')];
    const destinos = (nodo: Nodo) => botones(nodo).map((b) => [b.properties?.dataCasilla, b.properties?.dataPartida, b.properties?.dataPly]);

    it('lleva «alfil en "g3"», «caballo en "g6"» y «alfil en "f1"» a la posición que tiene esa pieza', () => {
      const parrafo = p(
        t('En consecuencia, supongamos que las blancas tuviesen un alfil en "'), jg('g3'), t('" y las negras un caballo en "'), jg('g6'),
        t('", entonces se habría logrado el propósito. O bien un alfil en "'), jg('f1'), t('" (en lugar de "'), jg('g3'), t('"), en cuyo caso…'),
      );
      const antes = plano(parrafo);
      procesar(h2, parrafo, ...posiciones());
      expect(plano(parrafo)).toBe(antes);
      expect(destinos(parrafo)).toEqual([
        ['g3', 'esquema-diagrama-27-alfil-g3', 0],
        ['g6', 'esquema-diagrama-27-alfil-g3', 0],
        ['f1', 'esquema-diagrama-27-alfil-f1', 0],
      ]);
    });

    it('exige el color cuando el texto lo nombra', () => {
      const negro = p(t('un alfil negro en "'), jg('g3'), t('"'));
      const blanco = p(t('un alfil blanco en "'), jg('g3'), t('"'));
      procesar(h2, negro, blanco, ...posiciones());
      expect(destinos(negro)).toEqual([]);
      expect(destinos(blanco)).toHaveLength(1);
    });

    it('deja como texto la pieza que ya está en todas las posiciones o en ninguna', () => {
      const parrafo = p(t('el rey en "'), jg('g8'), t('" y la torre en "'), jg('h5'), t('"'));
      procesar(h2, parrafo, ...posiciones());
      expect(destinos(parrafo)).toEqual([]);
    });

    it('no usa las posiciones de otro apartado', () => {
      const parrafo = p(t('un alfil en "'), jg('g3'), t('"'));
      procesar(h2, parrafo, el('h2', {}, t('3. Otro')), ...posiciones());
      expect(destinos(parrafo)).toEqual([]);
    });
  });
});
