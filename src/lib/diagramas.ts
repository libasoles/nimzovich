import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ESQUEMAS, type ModoEsquema } from '../components/board/esquemas';
import { ejemplos } from '../data/ejemplos';
import type { BoardProps } from '../../packages/widgets-libro-ajedrez/src/index';
import { replayGame } from '../../packages/widgets-libro-ajedrez/src/nucleo';

/** Lo necesario para mostrar un diagrama del libro fuera de su lugar (al tocar «diagrama N»). */
export interface DiagramaDelIndice {
  caption: string;
  fen?: string;
  esquema?: ModoEsquema;
  dividerAfterFile?: BoardProps['dividerAfterFile'];
  squareNumbers?: BoardProps['squareNumbers'];
  /** El ejemplo de ejemplos.ts que parte de este diagrama, para que el tablero fijo lo siga jugada a jugada. */
  partida?: { id: string; ply: number };
}

const CAPITULOS = join(process.cwd(), 'src/content/capitulos');
// «Diagrama 15. Epígrafe» o, si el libro no tiene epígrafe, solo «Diagrama 30a».
// Los artículos vuelven a empezar su numeración con romanos.
const NUMERO = /^Diagrama (\d+[a-z]?|[IVXL]+)(?:\.|$)/;

function atributo(etiqueta: string, nombre: string): string | undefined {
  const valor = etiqueta.match(new RegExp(String.raw`\b${nombre}=(?:"([^"]*)"|\{'((?:[^'\\]|\\.)*)'\}|\{"((?:[^"\\]|\\.)*)"\})`));
  return valor ? (valor[1] ?? valor[2]?.replace(/\\(.)/g, '$1') ?? valor[3]?.replace(/\\(.)/g, '$1')) : undefined;
}

function agregar(indice: Map<string, DiagramaDelIndice>, diagrama: DiagramaDelIndice): void {
  const numero = diagrama.caption.match(NUMERO)?.[1];
  if (numero && !indice.has(numero)) indice.set(numero, diagrama);
}

interface IndiceDiagramas {
  generales: Map<string, DiagramaDelIndice>;
  romanos: Map<string, Map<string, DiagramaDelIndice>>;
}

let cache: IndiceDiagramas | undefined;

/**
 * Todos los diagramas numerados del libro, por número («2», «15a»): los esquemas, los ejemplos de
 * `ejemplos.ts` (en la posición con que abren) y los `<Diagram>` escritos en los capítulos.
 */
function leerDiagramas(): IndiceDiagramas {
  const indice = new Map<string, DiagramaDelIndice>();
  const romanos = new Map<string, Map<string, DiagramaDelIndice>>();

  for (const [esquema, caption] of Object.entries(ESQUEMAS) as [ModoEsquema, string][]) {
    agregar(indice, { caption, esquema });
  }

  for (const [id, ejemplo] of Object.entries(ejemplos)) {
    if (ejemplo.diagramFen) {
      agregar(indice, { caption: ejemplo.title, fen: ejemplo.diagramFen });
      continue;
    }
    const linea = ejemplo.lines[0];
    if (!linea || !NUMERO.test(ejemplo.title)) continue;
    const fen = replayGame(linea.moves, linea.startFen ?? ejemplo.startFen).fens[ejemplo.diagramPly ?? 0];
    if (fen) agregar(indice, { caption: ejemplo.title, fen, partida: { id, ply: ejemplo.diagramPly ?? 0 } });
  }

  for (const archivo of readdirSync(CAPITULOS).filter((nombre) => nombre.endsWith('.mdx'))) {
    const fuente = readFileSync(join(CAPITULOS, archivo), 'utf8');
    const romanosDelCapitulo = new Map<string, DiagramaDelIndice>();
    for (const [etiqueta] of fuente.matchAll(/<Diagram\s[^>]*?\/>/g)) {
      const fen = atributo(etiqueta, 'fen');
      const caption = atributo(etiqueta, 'caption');
      const dividerAfterFile = atributo(etiqueta, 'dividerAfterFile');
      const squareNumbers = atributo(etiqueta, 'squareNumbers');
      if (fen && caption) {
        const numero = caption.match(NUMERO)?.[1];
        const destino = numero && /^[IVXL]+$/.test(numero) ? romanosDelCapitulo : indice;
        agregar(destino, {
          caption,
          fen,
          ...(squareNumbers && { squareNumbers }),
          ...(/^[a-g]$/.test(dividerAfterFile ?? '') && {
            dividerAfterFile: dividerAfterFile as BoardProps['dividerAfterFile'],
          }),
        });
      }
    }
    if (romanosDelCapitulo.size) romanos.set(archivo.slice(0, -4), romanosDelCapitulo);
  }

  return { generales: indice, romanos };
}

export function diagramasDelLibro(capitulo = 'la-revolucion-ajedrecistica'): ReadonlyMap<string, DiagramaDelIndice> {
  cache ??= leerDiagramas();
  const diagramas = [...cache.generales, ...(cache.romanos.get(capitulo) ?? [])];
  return new Map(diagramas.sort(([a], [b]) => a.localeCompare(b, 'es', { numeric: true })));
}
