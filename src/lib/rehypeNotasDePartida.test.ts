import { describe, expect, it } from 'vitest';
import rehypeNotasDePartida, { anclaDeLinea, sanDelLibro, type Nodo } from './rehypeNotasDePartida';

const p = (...children: Nodo[]): Nodo => ({ type: 'element', tagName: 'p', properties: {}, children });
const t = (value: string): Nodo => ({ type: 'text', value });
const strong = (value: string): Nodo => ({ type: 'element', tagName: 'strong', properties: {}, children: [t(value)] });
const h3 = (value: string): Nodo => ({ type: 'element', tagName: 'h3', properties: {}, children: [t(value)] });
const partida = (id: string): Nodo => ({
  type: 'mdxJsxFlowElement',
  name: 'PartidaDelLibro',
  attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
  children: [],
});

describe('anclaDeLinea', () => {
  it('toma la última jugada de la línea en negrita', () => {
    expect(anclaDeLinea('27. ♗d2 ♗b4 28. ♗f4 h6')).toEqual({ numero: 28, color: 'black', san: 'h6' });
    expect(anclaDeLinea('26... ♖b2!')).toEqual({ numero: 26, color: 'black', san: 'Rb2' });
    expect(anclaDeLinea('18... ♕xa7 19. ♕d3 ♕a6!')).toEqual({ numero: 19, color: 'black', san: 'Qa6' });
    expect(anclaDeLinea('26… ♖b2!')).toEqual({ numero: 26, color: 'black', san: 'Rb2' });
    expect(anclaDeLinea('18… ♕xa7 19. ♕d3')).toEqual({ numero: 19, color: 'white', san: 'Qd3' });
    expect(anclaDeLinea('15. ♘c3!')).toEqual({ numero: 15, color: 'white', san: 'Nc3' });
    expect(anclaDeLinea('1. ♕h8+! ♔xh8 2. ♘xf7+')).toEqual({ numero: 2, color: 'white', san: 'Nxf7' });
  });

  it('ignora lo que no es una línea de jugadas', () => {
    expect(anclaDeLinea('Nimzovich – Tarrasch')).toBeUndefined();
  });

  it('normaliza figuras, coronaciones y signos', () => {
    expect(sanDelLibro('a8♕')).toBe('a8Q');
    expect(sanDelLibro('a8=Q+')).toBe('a8Q');
    expect(sanDelLibro('0-0-0')).toBe('O-O-O');
  });
});

describe('rehypeNotasDePartida', () => {
  it('marca los comentarios y le pasa a la partida del apartado dónde empieza cada uno', () => {
    const comentario = p(t('Ahora veremos cómo una base debilitada acentúa su debilidad en el final.'));
    const linea = p(strong('19. ♕d3 ♕a6!'));
    const pie = p(t('¹ Los próximos diez diagramas no están numerados. N.d.T.'));
    const juego = partida('cadena-paulsen');
    const otro = p(strong('19. ♕d3 ♕a6!'));
    const arbol = { type: 'root', children: [h3('Partida'), linea, juego, comentario, pie, h3('Otra'), otro] };

    rehypeNotasDePartida()(arbol);

    expect(linea.properties).toEqual({ dataNotaJugadas: 'n1' });
    expect(comentario.properties).toEqual({ dataNota: 'n1' });
    expect(pie.properties).toEqual({});
    const notas = JSON.parse(String(juego.attributes!.find(({ name }) => name === 'notas')?.value));
    expect(notas[0]).toEqual({ 38: 'n1' });
  });

  it('no marca la partida si ninguna jugada del apartado coincide', () => {
    const juego = partida('cadena-paulsen');
    rehypeNotasDePartida()({ type: 'root', children: [juego, p(strong('19. ♕d3 ♕a5')), p(t('Texto.'))] });
    expect(juego.attributes!.some(({ name }) => name === 'notas')).toBe(false);
  });
});
