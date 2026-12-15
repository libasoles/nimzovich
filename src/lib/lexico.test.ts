import { readdirSync, readFileSync } from 'node:fs';
import { expresionDeFormas, partidorDeConceptos, revisarEntradas } from 'lexico-libro';
import { describe, expect, it } from 'vitest';
import { diccionario } from '../data/diccionario';
import { glosario } from '../data/glosario';
import { resumenes } from '../data/resumenes';
import { indice } from './indice';
import { terminos } from './lexico';

// El libro: los capítulos y las notas de las partidas (`ejemplos.ts`).
const carpeta = new URL('../content/capitulos/', import.meta.url);
const textos = [
  ...readdirSync(carpeta).map((archivo) => ({ texto: readFileSync(new URL(archivo, carpeta), 'utf8') })),
  { texto: readFileSync(new URL('../data/ejemplos.ts', import.meta.url), 'utf8') },
];
// Entradas que no se subrayan en lo publicado: «agazapada» va siempre en itálica («postura *agazapada*») y la forma no
// cruza el <em>; «abanderado» es del Apéndice, que todavía no se publica (está en `extraccion/apendice/`).
const SIN_SUBRAYADO = ['glosario/posicion-agazapada', 'diccionario/abanderado'];

describe('glosario y diccionario', () => {
  it('tienen ids únicos y formas válidas', () => {
    expect(revisarEntradas(terminos)).toEqual([]);
  });

  it('cada concepto del glosario apunta a un capítulo del índice', () => {
    const capitulos = new Set(indice.map(({ id }) => id));
    expect(glosario.filter(({ capitulo }) => !capitulos.has(capitulo)).map(({ id }) => id)).toEqual([]);
  });

  it('cada entrada aparece en algún capítulo', () => {
    expect(revisarEntradas(terminos, textos)).toEqual(SIN_SUBRAYADO.map((entrada) => `no aparece en el texto: ${entrada}`));
  });

  it('incluye «en cuña» en el diccionario', () => {
    expect(diccionario.some(({ formas }) => expresionDeFormas(formas).test('en cuña'))).toBe(true);
  });

  it('reconoce los conceptos en las viñetas sin alterar su texto', () => {
    const partir = partidorDeConceptos(terminos);
    const puntos = resumenes.flatMap(({ secciones }) => secciones.flatMap(({ puntos }) => puntos));
    for (const punto of puntos) expect(partir(punto).map(({ texto }) => texto).join('')).toBe(punto);
    const mayoria = puntos.find((punto) => punto.includes('mayoría sana de peones'))!;
    expect(partir(mayoria)).toEqual(expect.arrayContaining([
      expect.objectContaining({ texto: 'mayoría sana de peones', termino: expect.objectContaining({ id: 'mayoria-de-peones' }) }),
      expect.objectContaining({ texto: 'peón pasado', termino: expect.objectContaining({ id: 'peon-pasado' }) }),
    ]));
  });
});
