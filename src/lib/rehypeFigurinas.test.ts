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

    expect(code).toContain('<p><span class="nj">24.</span> <span class="jg jg-trazo-1">');
    expect(code).toMatch(/aria-label="Caballo blanco".*<\/svg><\/span>e2\+\+<\/span>/);
    expect(code).toContain('<span class="nj nj-puntos">24</span><span class="jg jg-trazo-2">… cxd5</span>');
    expect(code).toContain('<span class="jg jg-trazo-3">…O-O</span>.');
    expect(code).toContain('<span class="jg jg-trazo-4">a1</span>.');
  });

  it('alterna cinco trazos de resaltador y vuelve a empezar en cada documento', async () => {
    const { code } = await markdown.render('a1 b2 c3 d4 e5 f6');
    const trazos = [...code.matchAll(/class="jg (jg-trazo-\d)"/g)].map(([, trazo]) => trazo);

    expect(trazos).toEqual(['jg-trazo-1', 'jg-trazo-2', 'jg-trazo-3', 'jg-trazo-4', 'jg-trazo-5', 'jg-trazo-1']);
  });

  it('conserva las listas de prosa y resalta una coronación en cursiva', async () => {
    const { code } = await markdown.render('1. Primer principio\n2. *Si 7… g1=C+, hay jaque.*');

    expect(code).toContain('<ol>');
    expect(code).toContain('<li>Primer principio</li>');
    expect(code).toContain('<em>Si <span class="nj nj-puntos">7</span><span class="jg jg-trazo-1">… g1=');
    expect(code).toContain('aria-label="Caballo blanco"');
  });

  it('dibuja el peón con el icono de Lucide, blanco y negro', async () => {
    const { code } = await markdown.render('Blancas: ♖g1, ♗e3, ♙h2. Negras: ♟h7.');

    expect(code).toContain('aria-label="Peón blanco"');
    expect(code).toContain('aria-label="Peón negro"');
    expect(code).not.toMatch(/[♙♟]/);
  });
});
