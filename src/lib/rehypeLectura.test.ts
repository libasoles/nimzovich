import { describe, expect, it } from 'vitest';
import rehypeLectura from './rehypeLectura';

const texto = (value: string) => ({ type: 'text', value });
const item = (value: string) => ({ type: 'element', tagName: 'li', properties: {}, children: [texto(value)] });

describe('rehypeLectura', () => {
  it('lee una lista numerada entera con un solo audio, aunque los ítems sean cortos', () => {
    const lista = {
      type: 'element',
      tagName: 'ol',
      properties: {} as Record<string, unknown>,
      children: [item('El centro'), texto('\n'), item('Juego en las columnas abiertas'), item('La clavada')],
    };
    rehypeLectura()({ type: 'root', children: [lista] });

    expect(lista.properties.dataLecturaTexto).toBe(
      'Uno. El centro. Dos. Juego en las columnas abiertas. Tres. La clavada.',
    );
    expect(lista.properties.dataLecturaId).toMatch(/^[0-9a-f]{20}$/);
    for (const hijo of lista.children) expect('properties' in hijo && hijo.properties).not.toHaveProperty('dataLecturaId');
  });

  it('lee un renglón de solo jugadas aunque tenga menos de cuatro palabras', () => {
    const jugada = { type: 'element', tagName: 'p', properties: {} as Record<string, unknown>, children: [texto('4. ♘f3')] };
    const corto = { type: 'element', tagName: 'p', properties: {} as Record<string, unknown>, children: [texto('Ver diagrama 4')] };
    rehypeLectura()({ type: 'root', children: [jugada, corto] });

    expect(jugada.properties.dataLecturaTexto).toBe('caballo efe tres');
    expect(corto.properties).not.toHaveProperty('dataLecturaId');
  });
});
