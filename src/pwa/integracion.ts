import type { AstroIntegration } from 'astro';
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Carpetas del build que no se precachean (los audios pesan más de 100 MB). */
const EXCLUIR = ['audio/'];

async function archivos(dir: string): Promise<string[]> {
  const entradas = await readdir(dir, { withFileTypes: true, recursive: true });
  return entradas
    .filter((e) => e.isFile())
    .map((e) => relative(dir, join(e.parentPath, e.name)).split(sep).join('/'))
    .sort();
}

/** `capitulo/index.html` → `capitulo/`, como lo pide el navegador. */
export function rutaPublica(base: string, archivo: string): string {
  return base + archivo.replace(/(^|\/)index\.html$/, '$1');
}

/**
 * Escribe `sw.js` en la raíz del build con la lista de páginas y assets para leer sin conexión.
 * La versión es el hash de esos archivos: si cambia algo, el navegador instala el service worker nuevo.
 */
export function pwa(): AstroIntegration {
  let base = '/';
  return {
    name: 'nimzovich-pwa',
    hooks: {
      'astro:config:done': ({ config }) => {
        base = config.base.endsWith('/') ? config.base : `${config.base}/`;
      },
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const lista = (await archivos(raiz)).filter(
          (f) => f !== 'sw.js' && !f.endsWith('.DS_Store') && !EXCLUIR.some((x) => f.startsWith(x)),
        );
        const hash = createHash('sha256');
        for (const f of lista) hash.update(f).update(await readFile(join(raiz, f)));
        const precache = lista.map((f) => rutaPublica(base, f));
        const plantilla = await readFile(new URL('./sw.js', import.meta.url), 'utf8');
        const sw = plantilla
          .replace('__VERSION__', hash.digest('hex').slice(0, 12))
          .replace('__BASE__', base)
          .replace('__PRECACHE__', JSON.stringify(precache));
        await writeFile(join(raiz, 'sw.js'), sw);
        logger.info(`sw.js con ${precache.length} archivos para leer sin conexión`);
      },
    },
  };
}
