import { describe, expect, it } from 'vitest';
import type { Nodo } from './rehypeNotasDePartida';
import rehypePartidasMencionadas, { marcarMencion } from './rehypePartidasMencionadas';

const t = (value: string): Nodo => ({ type: 'text', value });
const jg = (value: string): Nodo => ({ type: 'element', tagName: 'span', properties: { className: ['jg'] }, children: [t(value)] });
const p = (...children: Nodo[]): Nodo => ({ type: 'element', tagName: 'p', properties: {}, children });
const texto = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(texto).join(''));

describe('rehypePartidasMencionadas', () => {
  const mencion = { capitulo: 'el-cambio', frase: 'partida n° 12, donde el caballo de "e3" protegía las casillas "g4" y "f5"', partida: 'nimzovich-behting', ply: 11 };

  it('envuelve el tramo registrado en un pos-texto con su posición, sin cambiar el texto (capítulo 5, «partida n° 12»)', () => {
    const parrafo = p(t('(como en la partida n° 12, donde el caballo de “'), jg('e3'), t('” protegía las casillas “'), jg('g4'), t('” y “'), jg('f5'), t('”). Por otro lado'));
    const antes = texto(parrafo);
    expect(marcarMencion(parrafo, mencion)).toBe(true);
    expect(texto(parrafo)).toBe(antes);
    const marca = parrafo.children!.find((hijo) => hijo.tagName === 'span' && (hijo.properties?.className as string[]).includes('pos-texto'))!;
    expect(marca.properties).toMatchObject({ dataPartida: 'nimzovich-behting', dataLinea: 0, dataPly: 11 });
    expect(texto(marca)).toBe('partida n° 12, donde el caballo de “e3” protegía las casillas “g4” y “f5”');
    expect(texto(parrafo.children![0]!)).toBe('(como en la ');
  });

  it('no corta un elemento por la mitad', () => {
    const parrafo = p(t('la partida n° 12, donde el caballo de "'), jg('e3 y más'), t('"'));
    expect(marcarMencion(parrafo, { ...mencion, frase: 'partida n° 12, donde el caballo de "e3' })).toBe(false);
  });

  it('falla el build si la frase registrada no está en el capítulo', () => {
    const arbol: Nodo = { type: 'root', children: [p(t('Otro texto.'))] };
    expect(() => rehypePartidasMencionadas()(arbol, { path: '/x/el-cambio.mdx' })).toThrow(/no se encontró/);
  });
});
