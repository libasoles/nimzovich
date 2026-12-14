import { describe, expect, it } from 'vitest';
import type { Nodo } from './rehypeNotasDePartida';
import rehypePartidasMencionadas, { marcarMencion, posicionDeMencion } from './rehypePartidasMencionadas';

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

  it('ignora las figuras de la frase, acepta «...» por «…» y, con alFinal, sigue hasta el final del párrafo', () => {
    const fig = (casilla: string): Nodo => ({ type: 'element', tagName: 'span', properties: { className: ['jg'] }, children: [{ type: 'element', tagName: 'span', properties: { className: ['jg-fig'] }, children: [] }, t(casilla)] });
    const parrafo = p(t('Antes. Después de 1. '), fig('d4'), t(', seguido de …'), jg('f5'), t('. Y más texto.'));
    const ok = marcarMencion(parrafo, { capitulo: 'x', frase: 'Después de 1. ♘d4, seguido de ...f5', alFinal: true, partida: 'esquema-isla-de-piezas', ply: 0 });
    expect(ok).toBe(true);
    const marca = parrafo.children!.find((hijo) => (hijo.properties?.className as string[] | undefined)?.includes('pos-texto'))!;
    expect(texto(marca)).toBe('Después de 1. d4, seguido de …f5. Y más texto.');
  });

  it('busca dentro de una posición ya marcada y el tramo interior lleva su propia posición', () => {
    const exterior: Nodo = { type: 'element', tagName: 'span', properties: { className: ['pos-texto'], dataPartida: 'a' }, children: [t('Veamos: g6 (blancas) – g7, g8 (negras). Pero')] };
    const parrafo = p(t('Texto. '), exterior);
    expect(marcarMencion(parrafo, { capitulo: 'x', frase: 'g6 (blancas) – g7, g8 (negras)', partida: 'b', ply: 0 })).toBe(true);
    const interior = exterior.children!.find((hijo) => hijo.tagName === 'span')!;
    expect(interior.properties).toMatchObject({ dataPartida: 'b', dataPly: 0 });
  });

  it('con «diagrama», lleva la posición del diagrama del libro (su FEN si no tiene partida)', () => {
    expect(posicionDeMencion({ capitulo: 'la-cadena-de-peones', frase: 'x', diagrama: '116' }, 'la-cadena-de-peones')).toMatchObject({ dataPartida: 'posicion:8/1p3p2/4p3/3pP3/2pP4/2P5/1P6/8 b - - 0 1', dataPly: 0 });
    expect(posicionDeMencion({ capitulo: 'el-peon-doblado-y-la-restriccion', frase: 'x', diagrama: '158' })).toMatchObject({ dataPartida: 'doblado-van-vliet', dataPly: 0 });
  });

  it('falla el build si la frase registrada no está en el capítulo', () => {
    const arbol: Nodo = { type: 'root', children: [p(t('Otro texto.'))] };
    expect(() => rehypePartidasMencionadas()(arbol, { path: '/x/el-cambio.mdx' })).toThrow(/no se encontró/);
  });
});
