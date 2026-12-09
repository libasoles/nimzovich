import { basename } from 'node:path';
import { diagramasDelLibro } from './diagramas';

interface Nodo {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: Nodo[];
}

const OMITIR = new Set(['a', 'button', 'code', 'pre', 'script', 'style', 'svg', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
// «diagrama 15», «diagramas 3 y 4», «diagramas 14, 15 y 16», «diagramas 165-167» y «diagrama IV».
// Con la bandera `i` también calzan «diagrama v» o «diagrama i», pero no están en el índice.
const MENCION = /(?<![\p{L}\p{N}])(?<palabra>diagramas?\s+)(?<primero>\d+[a-z]?|[IVXL]+)(?<resto>(?:\s*(?:,|y|e|[-–])\s*(?:\d+[a-z]?|[IVXL]+))*)(?![\p{L}\p{N}])/giu;
const OTRO = /\d+[a-z]?|[IVXL]+/g;

const texto = (value: string): Nodo => ({ type: 'text', value });
const referencia = (numero: string, contenido: string): Nodo => ({
  type: 'element',
  tagName: 'button',
  properties: { type: 'button', className: ['ref-diagrama'], dataDiagrama: numero, ariaHaspopup: 'dialog', ariaExpanded: 'false', ariaControls: 'visor-de-diagramas' },
  children: [texto(contenido)],
});

export function marcarMenciones(value: string, existe: (numero: string) => boolean): Nodo[] {
  const nodos: Nodo[] = [];
  let desde = 0;
  const pendiente = (hasta: number) => {
    if (hasta > desde) nodos.push(texto(value.slice(desde, hasta)));
    desde = hasta;
  };

  for (const mencion of value.matchAll(MENCION)) {
    const { palabra, primero, resto } = mencion.groups!;
    const inicio = mencion.index;
    if (existe(primero!)) {
      pendiente(inicio);
      const fin = inicio + palabra!.length + primero!.length;
      nodos.push(referencia(primero!, value.slice(inicio, fin)));
      desde = fin;
    }
    const base = inicio + palabra!.length + primero!.length;
    for (const otro of resto!.matchAll(OTRO)) {
      if (!existe(otro[0])) continue;
      pendiente(base + otro.index);
      nodos.push(referencia(otro[0], otro[0]));
      desde = base + otro.index + otro[0].length;
    }
  }
  pendiente(value.length);
  return nodos;
}

/** Convierte las menciones «diagrama N» de la prosa en botones que abren ese diagrama. */
export default function rehypeDiagramas() {
  return (arbol: Nodo, archivo: { path?: string }) => {
    const capitulo = archivo.path && basename(archivo.path, '.mdx');
    const diagramas = diagramasDelLibro(capitulo);
    const existe = (numero: string) => diagramas.has(numero);
    const recorrer = (nodo: Nodo): void => {
      if (!nodo.children || (nodo.tagName && OMITIR.has(nodo.tagName))) return;
      nodo.children = nodo.children.flatMap((hijo) => {
        if (hijo.type === 'text' && hijo.value) return marcarMenciones(hijo.value, existe);
        recorrer(hijo);
        return [hijo];
      });
    };
    recorrer(arbol);
  };
}
