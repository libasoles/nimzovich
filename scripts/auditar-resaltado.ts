/**
 * Auditoría del resaltado de casillas. Recorre el libro ya construido (`dist`) y lista cada casilla suelta que sigue sin
 * poder tocarse: un `<span class="jg">` cuyo texto es una casilla («d3») o una jugada de peón de las negras («…g7»), con o
 * sin ícono de pieza, fuera de un botón. Se exceptúan solo las jugadas numeradas de una partida sin enlazar («17. c7 c5»),
 * que no son casillas citadas. Sale con código 1 si queda alguna, para que un faltante no pase inadvertido.
 *
 * Uso: `pnpm build && pnpm audit:resaltado` (reglas en docs/diseno.md, «Zonas citadas»).
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const CASILLA = /^(?:…|\.{3})?[a-h][1-8]$/u;
const OMITIR = new Set(['svg', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'script', 'style']);
const VACIAS = new Set(['br', 'img', 'path', 'circle', 'line', 'rect', 'input', 'meta', 'link']);

function paginas(dir: string): string[] {
  return readdirSync(dir).flatMap((nombre) => {
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) return nombre === '_astro' || nombre === 'audio' ? [] : paginas(ruta);
    return nombre === 'index.html' && ruta.split('/').length > 3 ? [ruta] : [];
  });
}

interface Marco {
  tag: string;
  clases: string[];
  texto: string;
  figura: boolean;
  esJg: boolean;
}

function auditar(html: string): { contexto: string; casilla: string }[] {
  const faltantes: { contexto: string; casilla: string }[] = [];
  const marcos: Marco[] = [];
  /** Lo último que pasó antes, sin contar espacios: el número de una jugada ('nj') u otro elemento. */
  let recientes: string[] = [];
  let plano = '';
  for (const trozo of html.split(/(<[^>]+>)/u)) {
    if (!trozo) continue;
    const etiqueta = /^<(\/?)([a-zA-Z0-9-]+)([^>]*)>$/u.exec(trozo);
    if (!etiqueta) {
      for (const marco of marcos) marco.texto += trozo;
      plano = (plano + trozo).slice(-80);
      // El texto de una jugada o de su número no corta la secuencia; el texto corriente sí.
      if (trozo.trim() && !marcos.some((m) => m.esJg || m.clases.includes('nj') || m.tag === 'button')) recientes = [];
      continue;
    }
    const [, cierra, tag, atributos] = etiqueta as unknown as [string, string, string, string];
    if (atributos.endsWith('/') || VACIAS.has(tag)) continue;
    if (!cierra) {
      const clases = (/class="([^"]*)"/u.exec(atributos)?.[1] ?? '').split(/\s+/u);
      if (clases.includes('jg-fig')) marcos.filter((m) => m.esJg).forEach((m) => { m.figura = true; });
      marcos.push({ tag, clases, texto: '', figura: false, esJg: tag === 'span' && clases.includes('jg') });
      continue;
    }
    const indice = marcos.map((m) => m.tag).lastIndexOf(tag);
    if (indice < 0) continue;
    const marco = marcos[indice]!;
    marcos.length = indice;
    // Los elementos dentro de una jugada (el ícono de la pieza) no cuentan como elementos del párrafo.
    if (!marcos.some((m) => m.esJg || m.tag === 'button' || m.clases.includes('nj'))) recientes.push(marco.clases.includes('nj') ? 'nj' : 'otro');
    recientes = recientes.slice(-3);
    const dentro = marcos.some((m) => m.tag === 'button' || OMITIR.has(m.tag)) || OMITIR.has(marco.tag);
    if (!marco.esJg || dentro || !CASILLA.test(marco.texto.trim())) continue;
    // Una jugada numerada de una partida sin enlazar: «17. c7 c5», «14… f5».
    const previos = recientes.slice(0, -1);
    if (previos.at(-1) === 'nj' || (previos.at(-2) === 'nj' && previos.at(-1) === 'otro')) continue;
    faltantes.push({ casilla: marco.texto.trim(), contexto: plano.replace(/\s+/gu, ' ').slice(-70) });
  }
  return faltantes;
}

const raiz = process.argv[2] ?? 'dist';
let total = 0;
for (const pagina of paginas(raiz)) {
  const faltantes = auditar(readFileSync(pagina, 'utf8'));
  total += faltantes.length;
  for (const f of faltantes) console.log(`${pagina.replace(`${raiz}/`, '').replace('/index.html', '')}: …${f.contexto}`);
}
console.log(total ? `\n${total} casilla(s) suelta(s) sin resaltar.` : 'Todas las casillas sueltas están resaltadas.');
process.exit(total ? 1 : 0);
