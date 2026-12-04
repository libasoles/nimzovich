import { createHash } from 'node:crypto';

interface Node {
  type: string;
  tagName?: string;
  value?: string;
  children?: Node[];
  properties?: Record<string, unknown>;
}

const piezas = {
  '♔': 'rey', '♕': 'dama', '♖': 'torre', '♗': 'alfil', '♘': 'caballo',
  '♚': 'rey', '♛': 'dama', '♜': 'torre', '♝': 'alfil', '♞': 'caballo',
};
const columnas = { a: 'a', b: 'be', c: 'ce', d: 'de', e: 'e', f: 'efe', g: 'ge', h: 'hache' };

function texto(node: Node): string {
  if (node.type === 'text') return node.value ?? '';
  if (node.tagName === 'br') return ' ';
  return node.children?.map(texto).join('') ?? '';
}

function paraLocucion(contenido: string): string {
  return contenido
    .replace(
      /(?<![\p{L}\p{N}])(\d+)(\.{3}|…|\.)(?=\s*(?:[♔♕♖♗♘♚♛♜♝♞]|[a-h][a-h1-8x]|[O0]-[O0]))/gu,
      (_, numero: string, puntos: string) => `jugada ${numero}${puntos === '.' ? '' : ' de negras'}, `,
    )
    .replace(/(?<!\w)(?:O-O-O|0-0-0)(?!\w)/g, 'enroque largo')
    .replace(/(?<!\w)(?:O-O|0-0)(?!\w)/g, 'enroque corto')
    .replace(
      /(?<![\p{L}\p{N}])([♔♕♖♗♘♚♛♜♝♞])?([a-h][1-8]?|[1-8])?(x)?([a-h])([1-8])(?:=?([♔♕♖♗♘♚♛♜♝♞]))?([+#])?[!?]*(?![\p{L}\p{N}])/gu,
      (_, pieza: keyof typeof piezas | undefined, origen: string | undefined, captura: string | undefined,
        columna: keyof typeof columnas, fila: string, promocion: keyof typeof piezas | undefined,
        jaque: string | undefined) => {
        const desde = origen?.replace(/[a-h]/g, (letra) => columnas[letra as keyof typeof columnas] + ' ').trim();
        return [
          pieza && piezas[pieza],
          desde && (pieza ? `de ${desde}` : desde),
          captura && 'por',
          columnas[columna], fila,
          promocion && `corona y pide ${piezas[promocion]}`,
          jaque === '+' && 'jaque',
          jaque === '#' && 'mate',
        ].filter(Boolean).join(' ');
      },
    )
    .replace(/[♔♕♖♗♘♚♛♜♝♞]/g, (pieza) => piezas[pieza as keyof typeof piezas] + ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function marcar(node: Node): void {
  if (node.tagName === 'p') {
    const lectura = paraLocucion(texto(node));
    if (!lectura) return;
    node.properties ??= {};
    node.properties.dataLecturaId = createHash('sha256').update(lectura).digest('hex').slice(0, 20);
    node.properties.dataLecturaTexto = lectura;
    return;
  }
  node.children?.forEach(marcar);
}

export default function rehypeLectura() {
  return marcar;
}
