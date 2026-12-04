import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { describe, expect, it } from 'vitest';
import rehypeResaltado from './rehypeResaltado';

const markdown = await createMarkdownProcessor({ rehypePlugins: [rehypeResaltado] });
const render = async (texto: string) => (await markdown.render(texto)).code;

describe('resaltado de las itálicas largas', () => {
  it('resalta las itálicas de más de cuatro palabras y alterna los trazos', async () => {
    const code = await render(
      'Dijo *una frase de cinco palabras* y *otra frase también bastante larga* y *otra más con muchas palabras* y *la cuarta frase destacada del texto*.',
    );
    expect(code).toContain('<em class="resaltado resaltado-1">una frase');
    expect(code).toContain('<em class="resaltado resaltado-2">otra frase');
    expect(code).toContain('<em class="resaltado resaltado-3">otra más');
    expect(code).toContain('<em class="resaltado resaltado-1">la cuarta');
  });

  it('deja sin resaltar las itálicas cortas, los títulos, las notas al pie y las obras', async () => {
    const code = await render(
      [
        'Una *itálica de cuatro palabras* nada más.',
        '## 2. El molino. *Una pieza de largo alcance puede desplazarse*',
        '¹ *Una nota al pie bastante larga en itálica.* N.d.T.',
        '*1. Otra nota al pie, toda en itálica. N.d.T.*',
        'El autor de *La partida de ajedrez hipermoderna* lo dijo.',
      ].join('\n\n'),
    );
    expect(code).not.toContain('resaltado');
  });
});
