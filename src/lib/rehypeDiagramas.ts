import { basename } from 'node:path';
import { ejemplos } from '../data/ejemplos';
import { diagramasDelLibro } from './diagramas';
import { MENCION, OTRO } from './mencionesDeDiagramas';
import { diagramasCorregidos } from '../data/diagramasCorregidos';
import { patronDe } from './rehypePartidasMencionadas';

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

// «Ver diagrama siguiente»: apunta a la primera figura numerada que viene después en el capítulo.
const SIGUIENTE = /(?<![\p{L}\p{N}])diagrama siguiente(?![\p{L}\p{N}])/giu;
const PIE = /Diagrama (\d+[a-z]?|[IVXL]+)(?:\.|$|")/;

const texto = (value: string): Nodo => ({ type: 'text', value });
const referencia = (numero: string, contenido: string): Nodo => ({
  type: 'element',
  tagName: 'button',
  properties: { type: 'button', className: ['ref-diagrama'], dataDiagrama: numero, ariaHaspopup: 'dialog', ariaExpanded: 'false', ariaControls: 'visor-de-diagramas' },
  children: [texto(contenido)],
});

/** Número impreso en una figura del capítulo, incluida una partida con epígrafe de diagrama. */
function numeroDeDiagrama(nodo: Nodo): string | undefined {
  if (nodo.name === 'PartidaDelLibro' || nodo.name === 'DiagramaDelLibro') {
    const id = nodo.attributes?.find((atributo) => atributo.name === 'id')?.value;
    return typeof id === 'string' ? ejemplos[id]?.title.match(PIE)?.[1] : undefined;
  }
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

const textoDe = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(textoDe).join(''));

/** Las menciones con una errata de numeración (`diagramasCorregidos.ts`) abren el diagrama al que se refiere el texto. */
export function corregirErratas(arbol: Nodo, capitulo: string, erratas = diagramasCorregidos): void {
  const pendientes = erratas.filter((errata) => errata.capitulo === capitulo);
  const recorrer = (nodo: Nodo) => {
    if (nodo.tagName === 'p' || nodo.tagName === 'li') {
      for (const errata of [...pendientes]) {
        if (!patronDe(errata.frase).test(textoDe(nodo))) continue;
        const boton = buscarBoton(nodo, errata.impreso);
        if (!boton) continue;
        boton.properties!.dataDiagrama = errata.diagrama;
        pendientes.splice(pendientes.indexOf(errata), 1);
      }
      return;
    }
    nodo.children?.forEach(recorrer);
  };
  recorrer(arbol);
  if (pendientes.length) {
    throw new Error(`diagramasCorregidos: no se encontró ${pendientes.map((e) => `«${e.frase}» (${e.capitulo})`).join(', ')}`);
  }
}

function buscarBoton(nodo: Nodo, numero: string): Nodo | undefined {
  if (nodo.tagName === 'button' && (nodo.properties?.className as string[] | undefined)?.includes('ref-diagrama') && nodo.properties?.dataDiagrama === numero) return nodo;
  for (const hijo of nodo.children ?? []) {
    const encontrado = buscarBoton(hijo, numero);
    if (encontrado) return encontrado;
  }
  return undefined;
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
    corregirErratas(arbol, capitulo || '');
    // Sin diagrama a continuación, la mención vuelve a ser texto plano.
    for (const boton of pendientes) {
      const contenido = boton.children![0]!.value!;
      for (const clave of Object.keys(boton)) delete (boton as unknown as Record<string, unknown>)[clave];
      Object.assign(boton, texto(contenido));
    }
  };
}
