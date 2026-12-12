import { describe, expect, it } from 'vitest';
import { configEspanol, type ConfigLibro } from './config';
import { crearMenciones } from './menciones';

describe('crearMenciones', () => {
  it('con la configuración por defecto lee números, letras y romanos', () => {
    const { numerosMencionados } = crearMenciones(configEspanol);
    expect(numerosMencionados('los diagramas 3 y 4, y luego el diagrama 15a')).toEqual(['3', '4', '15a']);
    expect(numerosMencionados('el diagrama IV')).toEqual(['IV']);
    expect(numerosMencionados('sin menciones')).toEqual([]);
  });

  it('un libro con identificadores como «A3» los configura y no confunde una casilla con una mención', () => {
    const curso: ConfigLibro = {
      ...configEspanol,
      vocabulario: { ...configEspanol.vocabulario, diagrama: '[Dd]iagramas?', identificadorDeDiagrama: String.raw`[A-Z]\d+[a-z]?`, diagramaDistingueMayusculas: true },
    };
    const { numerosMencionados } = crearMenciones(curso);
    expect(numerosMencionados('Véase el diagrama A3, y también los diagramas A4 y A35a, y los diagramas A2-A4.')).toEqual(['A3', 'A4', 'A35a', 'A2', 'A4']);
    expect(numerosMencionados('el diagrama a1 es una casilla y el 15 no existe')).toEqual([]);
  });
});
