import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { ejemplos } from '../src/data/ejemplos';
import { chapterSchema } from '../src/lib/content';
import { indice } from '../src/lib/indice';
import { replayGame } from '../packages/widgets-libro-ajedrez/src/nucleo';

const directory = 'src/content/capitulos';
const files = readdirSync(directory).filter((file) => file.endsWith('.mdx'));
const problems: string[] = [];
const usedExamples = new Set<string>();

if (files.length === 0) problems.push('La colección de capítulos está vacía.');

for (const file of files) {
  const id = file.slice(0, -4);
  const source = readFileSync(join(directory, file), 'utf8');
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const result = chapterSchema.safeParse(frontmatter && parse(frontmatter[1]!));
  if (!result.success) {
    problems.push(`${file}: ${result.error.message}`);
    continue;
  }

  const chapter = result.data;
  const entry = indice.find((item) => item.id === id);
  if (!entry || chapter.title !== entry.title || chapter.part !== entry.part || chapter.order !== entry.order) {
    problems.push(`${file}: el capítulo y el índice deben coincidir.`);
  }

  const elements = [...source.matchAll(/<(?:(?:Partida|Diagrama)DelLibro\s+client:\w+|PosicionDelTexto)\s+id="([^"]+)"/g)]
    .map((match) => match[1]!);
  const declared = new Set(chapter.examples);
  if (declared.size !== chapter.examples.length || !elements.every((example) => declared.has(example))) {
    problems.push(`${file}: las referencias a ejemplos deben estar declaradas una vez en el frontmatter.`);
  }
  for (const example of declared) {
    const data = ejemplos[example];
    usedExamples.add(example);
    if (!data || !elements.includes(example)) {
      problems.push(`${file}: referencia inexistente o sin visor: ${example}.`);
    } else if (data.pdfPage < chapter.pdfPages[0] || data.pdfPage > chapter.pdfPages[1]) {
      problems.push(`${file}: la página del ejemplo ${example} está fuera del rango.`);
    }
  }
}

for (const [id, example] of Object.entries(ejemplos)) {
  if (!usedExamples.has(id)) problems.push(`Ejemplo sin capítulo: ${id}.`);
  if (example.lines.length === 0) problems.push(`Ejemplo sin jugadas: ${id}.`);
  for (const line of example.lines) {
    try {
      const { fens } = replayGame(line.moves, line.startFen ?? example.startFen);
      if (example.diagramPly !== undefined && !fens[example.diagramPly]) {
        problems.push(`${id}: la posición del diagrama está fuera de la línea ${line.title}.`);
      }
    } catch (error) {
      problems.push(`${id} (${line.title}): ${String(error)}`);
    }
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Contenido válido: ${files.length} capítulo(s), ${usedExamples.size} ejemplo(s).`);
}
