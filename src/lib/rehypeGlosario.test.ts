import { describe, expect, it } from 'vitest';
import { diccionario } from '../data/diccionario';
import { glosario } from '../data/glosario';
import { expresionDeFormas, partidorDeConceptos, type Termino } from './partirConceptos';
import { marcarConceptos } from './rehypeGlosario';

const terminos: Termino[] = [
  { tipo: 'glosario', id: 'peon-pasado', termino: 'Peón pasado', definicion: 'Peón sin rivales delante.', formas: 'pe[oó]n pasado|peones pasados' },
  { tipo: 'diccionario', id: 'en-cuna', termino: 'En cuña', definicion: 'Metido a modo de cuña.', formas: 'en cuña' },
];
const partir = partidorDeConceptos(terminos);

const resumen = (texto: string) =>
  partir(texto).map(({ texto, termino }) => (termino ? `[${termino.id}:${texto}]` : texto)).join('');

describe('partirConceptos', () => {
  it('marca términos completos y conserva la escritura del libro', () => {
    expect(resumen('El Peón pasado avanza en cuña.')).toBe('El [peon-pasado:Peón pasado] avanza [en-cuna:en cuña].');
    expect(resumen('dos peones\npasados')).toBe('dos [peon-pasado:peones\npasados]');
  });

  it('prefiere la coincidencia más larga', () => {
    const conProtegido = partidorDeConceptos([
      ...terminos,
      { tipo: 'glosario', id: 'protegido', termino: 'Peón pasado protegido', definicion: '…', formas: 'pe[oó]n pasado protegido' },
    ]);
    expect(conProtegido('un peón pasado protegido').map(({ termino }) => termino?.id)).toEqual([undefined, 'protegido']);
  });

  it('no marca partes de otra palabra', () => {
    expect(resumen('los peones pasadosx')).toBe('los peones pasadosx');
  });
});

describe('marcarConceptos', () => {
  it('convierte los términos en botones y no toca títulos, botones ni pies', () => {
    const arbol = {
      type: 'root',
      children: [
        { type: 'element', tagName: 'h2', children: [{ type: 'text', value: 'El peón pasado' }] },
        { type: 'element', tagName: 'p', children: [{ type: 'text', value: 'Un peón pasado.' }] },
        { type: 'element', tagName: 'button', children: [{ type: 'text', value: 'peón pasado' }] },
        { type: 'element', tagName: 'figcaption', children: [{ type: 'text', value: 'peón pasado' }] },
      ],
    };
    marcarConceptos(arbol, partir);
    const [titulo, parrafo, boton, pie] = arbol.children as { children: { type: string; tagName?: string; properties?: Record<string, unknown> }[] }[];
    expect(titulo!.children).toHaveLength(1);
    expect(boton!.children[0]!.type).toBe('text');
    expect(pie!.children[0]!.type).toBe('text');
    const marcado = parrafo!.children[1]!;
    expect(marcado.tagName).toBe('button');
    expect(marcado.properties).toMatchObject({ dataTermino: 'glosario', dataEntrada: 'peon-pasado', ariaControls: 'definicion-glosario' });
  });
});

describe('datos', () => {
  const entradas = [...glosario.map(({ id, formas }) => ({ id, formas })), ...diccionario.map(({ id, formas }) => ({ id, formas }))];

  it('tiene ids únicos y formas válidas', () => {
    expect(new Set(entradas.map(({ id }) => id)).size).toBe(entradas.length);
    for (const { formas } of entradas) expect(() => expresionDeFormas(formas)).not.toThrow();
  });

  it('incluye «en cuña» en el diccionario', () => {
    expect(diccionario.some(({ formas }) => expresionDeFormas(formas).test('en cuña'))).toBe(true);
  });
});
