import { atributosSvg, nodosDePieza, type NombrePieza, type Pieza } from '../components/game/piezasLucide';

interface HastNode {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const BLANCAS = '♔♕♖♗♘♙';
const NEGRAS = '♚♛♜♝♞♟';
const LETRAS = 'RDTAC';
const NOMBRES: readonly NombrePieza[] = ['rey', 'dama', 'torre', 'alfil', 'caballo', 'peon'];
const FIGURAS = BLANCAS + NEGRAS;
const OMITIR = new Set(['code', 'pre', 'script', 'style', 'svg']);

// Como en Grau, las casillas sueltas también se resaltan. Los puntos suspensivos van con la jugada.
const INICIO = String.raw`(?<![\p{L}\p{N}_])`;
const PUNTOS = String.raw`(?:…|\.{3})`;
const NUMERO = String.raw`${INICIO}(?<![.,])(?<numero>\d{1,3})(?:(?<punto>\.)(?<espacio>\s*)|(?<puntosNegras>(?:\.\s+|\s*)${PUNTOS},?\s*))`;
const PIEZA = `[${LETRAS}${FIGURAS}]`;
const CORONACION = `[DTAC${BLANCAS.slice(1, -1)}${NEGRAS.slice(1, -1)}]`;
// El libro también corona sin «=»: «f8♕». Entonces solo vale una figura Unicode pegada a una casilla de la fila 8 o 1.
const FIGURA_DE_CORONACION = `[${BLANCAS.slice(1, -1)}${NEGRAS.slice(1, -1)}]`;
const JUGADA = String.raw`(?<jugada>(?:[O0][-–][O0](?:[-–][O0])?|${PIEZA}?(?:[a-h][1-8]?|[1-8])?x?(?:[a-h][18]${FIGURA_DE_CORONACION}|[a-h][1-8](?:=${CORONACION})?))(?:\+{1,2}|#)?[!?]{0,2})(?![\p{L}\p{N}_])`;
// El libro escribe «2. ♘(♗)xd4» cuando una jugada puede hacerla una pieza o la otra: es una sola jugada con dos lecturas.
const JUGADA_AMBIGUA = String.raw`(?<ambigua>(?<primera>${PIEZA})\((?<segunda>${PIEZA})\)(?<destino>x?[a-h][1-8](?:\+{1,2}|#)?[!?]{0,2}))(?![\p{L}\p{N}_])`;
const NOTACION = new RegExp(String.raw`(?:${NUMERO}|(?<puntosSueltos>${PUNTOS}\s*)|${INICIO})(?:${JUGADA_AMBIGUA}|${JUGADA})|[${FIGURAS}]`, 'gu');
const FIGURA_EN_JUGADA = new RegExp(`(^${PIEZA}|(?<==)${CORONACION}|(?<=[a-h][18])${FIGURA_DE_CORONACION})`, 'u');

function icono(pieza: Pieza): HastNode {
  return {
    type: 'element',
    tagName: 'svg',
    properties: atributosSvg(pieza),
    children: nodosDePieza(pieza).map(([tagName, attrs, detalle]) => ({
      type: 'element',
      tagName,
      properties: detalle ? { ...attrs, className: 'pieza-detalle' } : attrs,
      children: [],
    })),
  };
}

function iconoDeSigno(signo: string): HastNode {
  const negra = NEGRAS.includes(signo);
  const alfabeto = negra ? NEGRAS : BLANCAS.includes(signo) ? BLANCAS : LETRAS;
  const nombre = NOMBRES[alfabeto.indexOf(signo)]!;
  return icono({ nombre, negra });
}

const texto = (value: string): HastNode => ({ type: 'text', value });
const span = (className: string[], children: HastNode[]): HastNode => ({
  type: 'element', tagName: 'span', properties: { className }, children,
});

// Cada jugada lleva uno de varios trazos de resaltador, en orden, para que no se repita el mismo dibujo.
const TRAZOS = 5;

function marcarJugadas(value: string, trazo: () => string): HastNode[] {
  const nodos: HastNode[] = [];
  let desde = 0;
  for (const coincidencia of value.matchAll(NOTACION)) {
    const [original] = coincidencia;
    const { numero, punto, espacio, puntosNegras, puntosSueltos, jugada, ambigua, primera, segunda, destino } = coincidencia.groups!;
    if (coincidencia.index > desde) nodos.push(texto(value.slice(desde, coincidencia.index)));
    desde = coincidencia.index + original.length;

    if (!jugada && !ambigua) {
      nodos.push(iconoDeSigno(original));
      continue;
    }

    if (numero) {
      const clases = punto ? ['nj'] : ['nj', 'nj-puntos'];
      nodos.push(span(clases, [texto(numero + (punto ?? ''))]));
      if (espacio) nodos.push(texto(espacio));
    }
    if (ambigua) {
      // Las dos piezas van en la misma jugada; la segunda, entre paréntesis, es la alternativa (`jg-alt`).
      const prefijo = puntosNegras ?? puntosSueltos;
      nodos.push(span(['jg', 'jg-ambigua', trazo()], [
        ...(prefijo ? [texto(prefijo)] : []),
        span(['jg-fig'], [iconoDeSigno(primera!)]),
        span(['jg-alt'], [texto('('), span(['jg-fig'], [iconoDeSigno(segunda!)]), texto(')')]),
        texto(destino!),
      ]));
      continue;
    }
    const partes = jugada!.split(FIGURA_EN_JUGADA).flatMap((parte, indice) => {
      if (!parte) return [];
      return [indice % 2 ? span(['jg-fig'], [iconoDeSigno(parte)]) : texto(parte)];
    });
    const prefijo = puntosNegras ?? puntosSueltos;
    if (prefijo) partes.unshift(texto(prefijo));
    nodos.push(span(['jg', trazo()], partes));
  }
  if (desde < value.length) nodos.push(texto(value.slice(desde)));
  return nodos;
}

function reemplazarFiguras(node: HastNode, trazo: () => string): void {
  if (!node.children || (node.tagName && OMITIR.has(node.tagName))) return;
  node.children = node.children.flatMap((child) => {
    if (child.type === 'text' && child.value) return marcarJugadas(child.value, trazo);
    reemplazarFiguras(child, trazo);
    return [child];
  });
}

export default function rehypeFigurinas() {
  return (arbol: HastNode) => {
    let jugadas = 0;
    reemplazarFiguras(arbol, () => `jg-trazo-${(jugadas++ % TRAZOS) + 1}`);
  };
}
