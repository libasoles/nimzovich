import { basename } from 'node:path';
import { diagramasDelLibro } from './diagramas';

interface Nodo {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: Nodo[];
  name?: string;
  attributes?: { name?: string; value?: unknown }[];
}

const OMITIR = new Set(['a', 'button', 'code', 'pre', 'script', 'style', 'svg', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
// «diagrama 15», «diagramas 3 y 4», «diagramas 14, 15 y 16», «diagramas 165-167» y «diagrama IV».
// Con la bandera `i` también calzan «diagrama v» o «diagrama i», pero no están en el índice.
const MENCION = /(?<![\p{L}\p{N}])(?<palabra>diagramas?\s+)(?<primero>\d+[a-z]?|[IVXL]+)(?<resto>(?:\s*(?:,|y|e|[-–])\s*(?:\d+[a-z]?|[IVXL]+))*)(?![\p{L}\p{N}])/giu;
const OTRO = /\d+[a-z]?|[IVXL]+/g;

// «Ver diagrama siguiente»: apunta al primer `<Diagram>` que viene después en el capítulo.
const SIGUIENTE = /(?<![\p{L}\p{N}])diagrama siguiente(?![\p{L}\p{N}])/giu;
const PIE = /Diagrama (\d+[a-z]?|[IVXL]+)(?:\.|$|")/;

const texto = (value: string): Nodo => ({ type: 'text', value });
const referencia = (numero: string, contenido: string): Nodo => ({
  type: 'element',
  tagName: 'button',
  properties: { type: 'button', className: ['ref-diagrama'], dataDiagrama: numero, ariaHaspopup: 'dialog', ariaExpanded: 'false', ariaControls: 'visor-de-diagramas' },
  children: [texto(contenido)],
});

/** Número del diagrama que escribe un `<Diagram caption=…/>` de MDX, si es uno. */
function numeroDeDiagrama(nodo: Nodo): string | undefined {
  if (nodo.name !== 'Diagram') return undefined;
  const caption = nodo.attributes?.find((atributo) => atributo.name === 'caption')?.value;
  const crudo = typeof caption === 'string' ? caption : (caption as { value?: string } | undefined)?.value;
  return crudo?.replace(/^\{?['"]/, '').match(PIE)?.[1];
}

/** Reemplaza «diagrama siguiente» por botones sin número; `alCrear` recibe cada uno para completarlo después. */
function marcarSiguientes(value: string, alCrear: (boton: Nodo) => void): Nodo[] | undefined {
  const nodos: Nodo[] = [];
  let desde = 0;
  for (const mencion of value.matchAll(SIGUIENTE)) {
    if (mencion.index > desde) nodos.push(texto(value.slice(desde, mencion.index)));
    const boton = referencia('', mencion[0]);
    alCrear(boton);
    nodos.push(boton);
    desde = mencion.index + mencion[0].length;
  }
  if (!nodos.length) return undefined;
  if (desde < value.length) nodos.push(texto(value.slice(desde)));
  return nodos;
}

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
    const pendientes: Nodo[] = [];
    const recorrer = (nodo: Nodo): void => {
      if (!nodo.children || (nodo.tagName && OMITIR.has(nodo.tagName))) return;
      nodo.children = nodo.children.flatMap((hijo) => {
        if (hijo.type === 'text' && hijo.value) {
          return marcarSiguientes(hijo.value, (boton) => pendientes.push(boton)) ?? marcarMenciones(hijo.value, existe);
        }
        const numero = numeroDeDiagrama(hijo);
        if (numero && existe(numero)) {
          for (const boton of pendientes.splice(0)) boton.properties!.dataDiagrama = numero;
        }
        recorrer(hijo);
        return [hijo];
      });
    };
    recorrer(arbol);
    // Sin diagrama a continuación, la mención vuelve a ser texto plano.
    for (const boton of pendientes) {
      const contenido = boton.children![0]!.value!;
      for (const clave of Object.keys(boton)) delete (boton as unknown as Record<string, unknown>)[clave];
      Object.assign(boton, texto(contenido));
    }
  };
}
