import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ESQUEMAS, type ModoEsquema } from '../components/board/esquemas';
import { replayGame } from '../components/game/replayGame';
import { ejemplos } from '../data/ejemplos';
import type { BoardProps } from '../components/board/Board';

/** Lo necesario para mostrar un diagrama del libro fuera de su lugar (al tocar «diagrama N»). */
export interface DiagramaDelIndice {
  caption: string;
  fen?: string;
  esquema?: ModoEsquema;
  dividerAfterFile?: BoardProps['dividerAfterFile'];
}

const CAPITULOS = join(process.cwd(), 'src/content/capitulos');
// «Diagrama 15. Epígrafe» o, si el libro no tiene epígrafe, solo «Diagrama 30a». Los del apéndice
// van en números romanos: «Diagrama IV».
const NUMERO = /^Diagrama (\d+[a-z]?|[IVXL]+)(?:\.|$)/;

function atributo(etiqueta: string, nombre: string): string | undefined {
  const valor = etiqueta.match(new RegExp(String.raw`\b${nombre}=(?:"([^"]*)"|\{'((?:[^'\\]|\\.)*)'\}|\{"((?:[^"\\]|\\.)*)"\})`));
  return valor ? (valor[1] ?? valor[2]?.replace(/\\(.)/g, '$1') ?? valor[3]?.replace(/\\(.)/g, '$1')) : undefined;
}

function agregar(indice: Map<string, DiagramaDelIndice>, diagrama: DiagramaDelIndice): void {
  const numero = diagrama.caption.match(NUMERO)?.[1];
  if (numero && !indice.has(numero)) indice.set(numero, diagrama);
}

let cache: ReadonlyMap<string, DiagramaDelIndice> | undefined;

/**
 * Todos los diagramas numerados del libro, por número («2», «15a»): los esquemas, los ejemplos de
 * `ejemplos.ts` (en la posición con que abren) y los `<Diagram>` escritos en los capítulos.
 */
export function diagramasDelLibro(): ReadonlyMap<string, DiagramaDelIndice> {
  if (cache) return cache;
  const indice = new Map<string, DiagramaDelIndice>();

  for (const [esquema, caption] of Object.entries(ESQUEMAS) as [ModoEsquema, string][]) {
    agregar(indice, { caption, esquema });
  }

  for (const ejemplo of Object.values(ejemplos)) {
    if (ejemplo.diagramFen) {
      agregar(indice, { caption: ejemplo.title, fen: ejemplo.diagramFen });
      continue;
    }
    const linea = ejemplo.lines[0];
    if (!linea || !NUMERO.test(ejemplo.title)) continue;
    const fen = replayGame(linea.moves, linea.startFen ?? ejemplo.startFen).fens[ejemplo.diagramPly ?? 0];
    if (fen) agregar(indice, { caption: ejemplo.title, fen });
  }

  for (const archivo of readdirSync(CAPITULOS).filter((nombre) => nombre.endsWith('.mdx'))) {
    const fuente = readFileSync(join(CAPITULOS, archivo), 'utf8');
    for (const [etiqueta] of fuente.matchAll(/<Diagram\s[^>]*?\/>/g)) {
      const fen = atributo(etiqueta, 'fen');
      const caption = atributo(etiqueta, 'caption');
      const dividerAfterFile = atributo(etiqueta, 'dividerAfterFile');
      if (fen && caption) {
        agregar(indice, {
          caption,
          fen,
          ...(/^[a-g]$/.test(dividerAfterFile ?? '') && {
            dividerAfterFile: dividerAfterFile as BoardProps['dividerAfterFile'],
          }),
        });
      }
    }
  }

  cache = new Map([...indice].sort(([a], [b]) => a.localeCompare(b, 'es', { numeric: true })));
  return cache;
}
