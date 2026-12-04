import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import rehypeFigurinas from './src/lib/rehypeFigurinas.ts';
import rehypeLectura from './src/lib/rehypeLectura.ts';

export default defineConfig({
  output: 'static',
  ...(process.env.GITHUB_PAGES === 'true' && {
    site: 'https://libasoles.github.io',
    base: '/nimzovich',
  }),
  markdown: { processor: unified({ rehypePlugins: [rehypeLectura, rehypeFigurinas] }) },
  integrations: [react(), mdx()],
  server: { host: '127.0.0.1' },
  devToolbar: { enabled: false },
});
