import { atributosSvg, nodosDePieza, type NombrePieza, type Pieza } from '../components/game/piezasLucide';

interface HastNode {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const BLANCAS = '♔♕♖♗♘';
const NEGRAS = '♚♛♜♝♞';
const NOMBRES: readonly NombrePieza[] = ['rey', 'dama', 'torre', 'alfil', 'caballo'];
const FIGURAS = new RegExp(`([${BLANCAS}${NEGRAS}])`, 'u');
const OMITIR = new Set(['code', 'pre', 'script', 'style', 'svg']);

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

function reemplazarFiguras(node: HastNode): void {
  if (!node.children || (node.tagName && OMITIR.has(node.tagName))) return;
  node.children = node.children.flatMap((child) => {
    if (child.type !== 'text' || !child.value || !FIGURAS.test(child.value)) {
      reemplazarFiguras(child);
      return [child];
    }

    return child.value.split(FIGURAS).flatMap((value, index) => {
      if (!value) return [];
      if (index % 2 === 0) return [{ type: 'text', value }];
      const negra = NEGRAS.includes(value);
      const nombre = NOMBRES[(negra ? NEGRAS : BLANCAS).indexOf(value)];
      return [nombre ? icono({ nombre, negra }) : { type: 'text', value }];
    });
  });
}

export default function rehypeFigurinas() {
  return reemplazarFiguras;
}
