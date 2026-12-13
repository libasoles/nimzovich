import { defineConfig } from 'astro/config';
import { rehypeHeadingIds, unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { opcionesCasillasCitadas, opcionesFigurinas, opcionesZonasCitadas, rehypeCasillasCitadas, rehypeFigurinas, rehypeZonasCitadas } from './src/lib/libroAjedrez.ts';
import rehypeDiagramas from './src/lib/rehypeDiagramas.ts';
import { rehypeLectura } from 'lectura-libro/nucleo';
import locuciones from './src/data/locuciones.json' with { type: 'json' };
import rehypeAnclas from './src/lib/rehypeAnclas.ts';
import { rehypeLexico } from 'lexico-libro';
import { terminos } from './src/lib/lexico.ts';
import rehypeNotasDePartida from './src/lib/rehypeNotasDePartida.ts';
import rehypeJugadasDePartida from './src/lib/rehypeJugadasDePartida.ts';
import rehypePartidasMencionadas from './src/lib/rehypePartidasMencionadas.ts';
import rehypeResaltado from './src/lib/rehypeResaltado.ts';
import remarkChessParagraphs from './src/lib/remarkChessParagraphs.ts';
import { pwa } from './src/pwa/integracion.ts';
// Los paquetes compartidos (chess-book-tools) son código fuente: Vite los compila dentro del libro.
const paquetes = ['widgets-libro-ajedrez', 'rehype-libro-ajedrez', 'lectura-libro', 'tablero-libro', 'lexico-libro'];

export default defineConfig({
  output: 'static',
  ...(process.env.GITHUB_PAGES === 'true' && {
    site: 'https://libasoles.github.io',
    base: '/nimzovich',
  }),
  markdown: {
    processor: unified({
      remarkPlugins: [remarkChessParagraphs],
      rehypePlugins: [rehypeNotasDePartida, [rehypeLectura, { locuciones }], rehypeResaltado, [rehypeFigurinas, opcionesFigurinas], rehypeJugadasDePartida, rehypePartidasMencionadas, [rehypeCasillasCitadas, opcionesCasillasCitadas], [rehypeZonasCitadas, opcionesZonasCitadas], rehypeDiagramas, [rehypeLexico, { terminos }], rehypeHeadingIds, rehypeAnclas],
    }),
  },
  integrations: [react(), mdx(), pwa()],
  server: { host: '127.0.0.1' },
  devToolbar: { enabled: false },
  vite: {
    resolve: { dedupe: ['react', 'react-dom', 'chessground', 'chessops'] },
    ssr: { noExternal: paquetes },
    optimizeDeps: { exclude: paquetes.filter((nombre) => nombre !== 'rehype-libro-ajedrez') },
  },
});
