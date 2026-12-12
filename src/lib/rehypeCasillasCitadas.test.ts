import { describe, expect, it } from 'vitest';
import rehypeCasillasCitadas from './rehypeCasillasCitadas';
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
  rehypeCasillasCitadas()(raiz);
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
      rehypeCasillasCitadas()({ type: 'root', children: [nodo] }, { path: archivo });
      expect(marcadas(nodo)).toHaveLength(esperadas);
    }
  });
});
