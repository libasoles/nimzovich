import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import { describe, expect, it } from 'vitest';
import remarkChessParagraphs from './remarkChessParagraphs';
import rehypeFigurinas from './rehypeFigurinas';

const markdown = await createMarkdownProcessor({
  remarkPlugins: [remarkChessParagraphs],
  rehypePlugins: [rehypeFigurinas],
});

describe('resaltado de las jugadas en la prosa', () => {
  it('separa los números y resalta las variantes con y sin número', async () => {
    const { code } = await markdown.render('24. ♘e2++ y 24... cxd5, o ...O-O. La torre de a1.');

    expect(code).toContain('<p><span class="nj">24.</span> <span class="jg">');
    expect(code).toMatch(/aria-label="Caballo blanco".*<\/svg><\/span>e2\+\+<\/span>/);
    expect(code).toContain('<span class="nj nj-puntos">24</span><span class="jg">… cxd5</span>');
    expect(code).toContain('<span class="jg">…O-O</span>.');
    expect(code).toContain('<span class="jg">a1</span>.');
  });

  it('conserva las listas de prosa y resalta una coronación en cursiva', async () => {
    const { code } = await markdown.render('1. Primer principio\n2. *Si 7… g1=C+, hay jaque.*');

    expect(code).toContain('<ol>');
    expect(code).toContain('<li>Primer principio</li>');
    expect(code).toContain('<em>Si <span class="nj nj-puntos">7</span><span class="jg">… g1=');
    expect(code).toContain('aria-label="Caballo blanco"');
  });
});
