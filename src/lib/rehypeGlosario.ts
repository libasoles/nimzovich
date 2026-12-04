import { partirConceptos, type Trozo } from './partirConceptos';

interface Nodo {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Nodo[];
}

// Ni enlaces, ni botones (menciones a diagramas, audio), ni títulos, ni pies de figura.
const OMITIR = new Set(['a', 'button', 'code', 'pre', 'script', 'style', 'svg', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

function comoNodo({ texto, termino }: Trozo): Nodo {
  const contenido: Nodo = { type: 'text', value: texto };
  if (!termino) return contenido;
  return {
    type: 'element',
    tagName: 'button',
    properties: {
      type: 'button',
      className: ['termino'],
      dataTermino: termino.tipo,
      dataEntrada: termino.id,
      dataNombre: termino.termino,
      dataDefinicion: termino.definicion,
      ariaExpanded: 'false',
      ariaControls: 'definicion-glosario',
    },
    children: [contenido],
  };
}

export function marcarConceptos(nodo: Nodo, partir: (texto: string) => Trozo[] = partirConceptos): void {
  if (!nodo.children || (nodo.tagName && OMITIR.has(nodo.tagName))) return;
  nodo.children = nodo.children.flatMap((hijo) => {
    if (hijo.type === 'text' && hijo.value) return partir(hijo.value).map(comoNodo);
    marcarConceptos(hijo, partir);
    return [hijo];
  });
}

/** Subraya los conceptos del glosario y las palabras del diccionario para que muestren su definición. */
export default function rehypeGlosario() {
  return (arbol: Nodo) => marcarConceptos(arbol);
}
