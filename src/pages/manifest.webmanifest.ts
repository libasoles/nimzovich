import type { APIRoute } from 'astro';
import { sitePath } from '../lib/sitePath';

/** Manifest de la PWA. Se genera para que las rutas respeten la base (`/` o `/nimzovich/`). */
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      {
        name: 'Mi sistema — Nimzovich',
        short_name: 'Mi sistema',
        description: 'Mi sistema, de Aron Nimzovich, con tableros interactivos.',
        lang: 'es',
        id: sitePath('/'),
        start_url: sitePath('/'),
        scope: sitePath('/'),
        display: 'standalone',
        background_color: '#faf7f5',
        theme_color: '#1f1533',
        icons: [
          { src: sitePath('/icons/icono-192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: sitePath('/icons/icono-512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: sitePath('/icons/icono-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          { src: sitePath('/favicon.svg'), sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
        ],
      },
      null,
      2,
    ),
    { headers: { 'Content-Type': 'application/manifest+json' } },
  );
