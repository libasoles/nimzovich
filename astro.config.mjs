import { defineConfig } from 'astro/config';
import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import rehypeFigurinas from './src/lib/rehypeFigurinas.ts';
import rehypeDiagramas from './src/lib/rehypeDiagramas.ts';
import rehypeLectura from './src/lib/rehypeLectura.ts';
import rehypeAnclas from './src/lib/rehypeAnclas.ts';
import rehypeGlosario from './src/lib/rehypeGlosario.ts';
import rehypeNotasDePartida from './src/lib/rehypeNotasDePartida.ts';
import rehypeJugadasDePartida from './src/lib/rehypeJugadasDePartida.ts';
import rehypeCasillasCitadas from './src/lib/rehypeCasillasCitadas.ts';
import rehypeZonasCitadas from './src/lib/rehypeZonasCitadas.ts';
import rehypeResaltado from './src/lib/rehypeResaltado.ts';
import remarkChessParagraphs from './src/lib/remarkChessParagraphs.ts';
import { pwa } from './src/pwa/integracion.ts';

export default defineConfig({
  output: 'static',
  ...(process.env.GITHUB_PAGES === 'true' && {
    site: 'https://libasoles.github.io',
    base: '/nimzovich',
  }),
  markdown: {
    processor: unified({
      remarkPlugins: [remarkChessParagraphs],
      rehypePlugins: [rehypeNotasDePartida, rehypeLectura, rehypeResaltado, rehypeFigurinas, rehypeJugadasDePartida, rehypeCasillasCitadas, rehypeZonasCitadas, rehypeDiagramas, rehypeGlosario, rehypeHeadingIds, rehypeAnclas],
    }),
  },
  integrations: [react(), mdx(), pwa()],
  server: { host: '127.0.0.1' },
  devToolbar: { enabled: false },
});
