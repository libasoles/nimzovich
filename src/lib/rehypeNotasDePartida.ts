import { ejemplos, type Ejemplo } from '../data/ejemplos';
import { replayGame } from '../components/game/replayGame';

export interface Nodo {
  type: string;
  value?: string;
  tagName?: string;
  name?: string | null;
  properties?: Record<string, unknown>;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: Nodo[];
}

/** Última jugada de una línea en negrita: «26... ♖b2!» → { numero: 26, color: 'black', san: 'Rb2' }. */
export interface Ancla {
  numero: number;
  color: 'white' | 'black';
  san: string;
}

/** Por cada línea de la partida, la media jugada y la clave del comentario que empieza ahí. */
export type NotasDePartida = Record<number, Record<number, string>>;

const FIGURAS: Record<string, string> = { '♔': 'K', '♚': 'K', '♕': 'Q', '♛': 'Q', '♖': 'R', '♜': 'R', '♗': 'B', '♝': 'B', '♘': 'N', '♞': 'N' };
const JUGADA = /^(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h](?:x[a-h])?[1-8](?:=?[QRBN])?|O-O(?:-O)?)$/;
const TITULO = /^h[2-6]$/;
// Las notas al pie (¹ …) no comentan la partida.
const NOTA_AL_PIE = /^[¹²³⁴⁵⁶⁷⁸⁹]/;

const texto = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(texto).join(''));

/** Pasa una jugada del libro a SAN comparable: figuras a letras, sin signos de evaluación ni de jaque. */
export function sanDelLibro(jugada: string): string {
  return jugada
    .replace(/[♔♚♕♛♖♜♗♝♘♞]/g, (figura) => FIGURAS[figura]!)
    .replace(/0(?=-)|(?<=-)0/g, 'O')
    .replace(/[+#!?=]|e\.p\./g, '');
}

/** La última jugada de una línea en negrita del libro, o nada si el texto no es una línea de jugadas. */
export function anclaDeLinea(linea: string): Ancla | undefined {
  if (!/^\s*\d+\s*[.…]/.test(linea)) return undefined;
  let numero = 0;
  let color: Ancla['color'] = 'white';
  let ultima: Ancla | undefined;
  for (const [, num, puntos, elipsis, palabra] of linea.matchAll(/(\d+)\s*(?:\.\s*(\.\.|…)?|(…))|(\S+)/g)) {
    if (num) {
      numero = Number(num);
      color = puntos || elipsis ? 'black' : 'white';
      continue;
    }
    const san = sanDelLibro(palabra!.replace(/[,;:.)]+$/, ''));
    if (!numero || !JUGADA.test(san)) continue;
    ultima = { numero, color, san };
    if (color === 'black') numero += 1;
    color = color === 'white' ? 'black' : 'white';
  }
  return ultima;
}

function lineaDeJugadas(nodo: Nodo): Ancla | undefined {
  if (nodo.tagName !== 'p') return undefined;
  const primero = nodo.children?.find((hijo) => hijo.type !== 'text' || hijo.value?.trim());
  return primero?.tagName === 'strong' ? anclaDeLinea(texto(primero)) : undefined;
}

function idDePartida(nodo: Nodo): string | undefined {
  if (nodo.type !== 'mdxJsxFlowElement' || nodo.name !== 'PartidaDelLibro') return undefined;
  const id = nodo.attributes?.find((atributo) => atributo.name === 'id')?.value;
  return typeof id === 'string' ? id : undefined;
}

/** Media jugada de cada ancla en cada línea del ejemplo, si la jugada coincide con la de la partida. */
export function notasDeEjemplo(ejemplo: Ejemplo, anclas: readonly (Ancla & { clave: string })[]): NotasDePartida {
  const notas: NotasDePartida = {};
  ejemplo.lines.forEach((linea, indice) => {
    const { moves } = replayGame(linea.moves, linea.startFen ?? ejemplo.startFen);
    const porLinea: Record<number, string> = {};
    for (const ancla of anclas) {
      const media = moves.findIndex((move) => move.moveNumber === ancla.numero && move.color === ancla.color);
      if (media >= 0 && sanDelLibro(moves[media]!.san) === ancla.san) porLinea[media + 1] = ancla.clave;
    }
    if (Object.keys(porLinea).length) notas[indice] = porLinea;
  });
  return notas;
}

/**
 * Los comentarios de una partida son los párrafos que siguen a cada línea de jugadas en negrita del mismo
 * apartado. Este plugin no cambia el texto: marca cada comentario con `data-nota` y su línea de jugadas con
 * `data-nota-jugadas`, y le pasa a cada <PartidaDelLibro> qué clave corresponde a cada media jugada.
 */
export default function rehypeNotasDePartida() {
  return (arbol: Nodo) => {
    let contador = 0;
    let anclas: (Ancla & { clave: string })[] = [];
    let partidas: Nodo[] = [];
    let actual: string | undefined;

    const cerrarApartado = () => {
      for (const partida of partidas) {
        const ejemplo = ejemplos[idDePartida(partida)!];
        if (!ejemplo) continue;
        const notas = notasDeEjemplo(ejemplo, anclas);
        if (Object.keys(notas).length) partida.attributes!.push({ type: 'mdxJsxAttribute', name: 'notas', value: JSON.stringify(notas) });
      }
      anclas = [];
      partidas = [];
      actual = undefined;
    };

    for (const nodo of arbol.children ?? []) {
      if (nodo.tagName && TITULO.test(nodo.tagName)) {
        cerrarApartado();
        continue;
      }
      if (idDePartida(nodo)) {
        partidas.push(nodo);
        continue;
      }
      const ancla = lineaDeJugadas(nodo);
      if (ancla) {
        actual = `n${++contador}`;
        anclas.push({ ...ancla, clave: actual });
        nodo.properties = { ...nodo.properties, dataNotaJugadas: actual };
      } else if (actual && ['p', 'ol', 'ul', 'blockquote'].includes(nodo.tagName ?? '') && !NOTA_AL_PIE.test(texto(nodo).trim())) {
        nodo.properties = { ...nodo.properties, dataNota: actual };
      }
    }
    cerrarApartado();
  };
}
