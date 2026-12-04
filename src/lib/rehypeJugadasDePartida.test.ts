import { describe, expect, it } from 'vitest';
import rehypeFigurinas from './rehypeFigurinas';
import rehypeJugadasDePartida from './rehypeJugadasDePartida';
import type { Nodo } from './rehypeNotasDePartida';

const t = (value: string): Nodo => ({ type: 'text', value });
const p = (...children: Nodo[]): Nodo => ({ type: 'element', tagName: 'p', properties: {}, children });
const strong = (value: string): Nodo => ({ type: 'element', tagName: 'strong', properties: {}, children: [t(value)] });
const h3 = (value: string): Nodo => ({ type: 'element', tagName: 'h3', properties: {}, children: [t(value)] });
const partida = (id: string): Nodo => ({
  type: 'mdxJsxFlowElement',
  name: 'PartidaDelLibro',
  attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
  children: [],
});

function procesar(...children: Nodo[]): Nodo {
  const arbol = { type: 'root', children };
  rehypeFigurinas()(arbol as never);
  rehypeJugadasDePartida()(arbol);
  return arbol;
}

const enlazadas = (nodo: Nodo): Record<string, unknown>[] => [
  ...(nodo.tagName === 'button' ? [nodo.properties!] : []),
  ...(nodo.children ?? []).flatMap(enlazadas),
];

describe('rehypeJugadasDePartida', () => {
  it('enlaza cada jugada de una línea en negrita con su media jugada en la partida', () => {
    const linea = p(strong('7. d5 ♘e7 8. e5 ♘e4'));
    procesar(h3('Nimzovich – Aficionado'), linea, partida('nimzovich-aficionado'));

    expect(enlazadas(linea).map(({ dataPartida, dataLinea, dataPly }) => [dataPartida, dataLinea, dataPly])).toEqual([
      ['nimzovich-aficionado', 0, 13],
      ['nimzovich-aficionado', 0, 14],
      ['nimzovich-aficionado', 0, 15],
      ['nimzovich-aficionado', 0, 16],
    ]);
    expect(enlazadas(linea)[0]).toMatchObject({ type: 'button', className: expect.arrayContaining(['jg', 'jg-partida']) });
  });

  it('elige la variante que coincide con la jugada', () => {
    const prosa = p(t('Si 3... ♕xd5, sigue 4. ♘c3, y si 3... ♘xd5, 4. e4, y en ambos casos'));
    procesar(h3('El cambio'), partida('el-cambio'), prosa);

    expect(enlazadas(prosa).map(({ dataLinea, dataPly }) => [dataLinea, dataPly])).toEqual([
      [0, 6], [0, 7], [1, 6], [1, 7],
    ]);
  });

  it('no enlaza jugadas que no coinciden ni partidas de otro apartado', () => {
    const distinta = p(t('Por ejemplo, después de 1. e4 e5, tanto el avance d3 como d4'));
    const otroApartado = p(strong('7. d5 ♘e7'));
    procesar(h3('A'), partida('nimzovich-aficionado'), distinta, h3('B'), otroApartado);

    expect(enlazadas(distinta).map(({ dataPly }) => dataPly)).toEqual([1, 2]);
    expect(enlazadas(otroApartado)).toEqual([]);
  });
});
