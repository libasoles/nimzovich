import { createHash } from 'node:crypto';
import { numeroDeLista, paraLocucion, soloJugadas } from './locucion';

interface Node {
  type: string;
  tagName?: string;
  value?: string;
  children?: Node[];
  properties?: Record<string, unknown>;
}

function texto(node: Node): string {
  if (node.type === 'text') return node.value ?? '';
  if (node.tagName === 'br') return ' ';
  if (node.tagName === 'ol' || node.tagName === 'ul') return '';
  const partes = node.children?.map(texto) ?? [];
  return partes.join(node.tagName === 'li' && node.children?.some(({ tagName }) => tagName === 'p') ? ' ' : '');
}

function huella(contenido: string): string {
  return createHash('sha256').update(contenido).digest('hex').slice(0, 20);
}

function normalizado(node: Node): string {
  return texto(node).replace(/\s+/g, ' ').trim();
}

/** Sustituciones a mano: huella del texto visible → { escrito: hablado }. */
export type Locuciones = Record<string, Record<string, string>>;

function hablar(original: string, locuciones: Locuciones): string {
  const ajustes = locuciones[huella(original)];
  let contenido = original;
  for (const [escrito, hablado] of Object.entries(ajustes ?? {})) {
    contenido = contenido.replaceAll(escrito, hablado);
  }
  return paraLocucion(contenido);
}

function asignar(node: Node, lectura: string): void {
  node.properties ??= {};
  node.properties.dataLecturaId = huella(lectura);
  node.properties.dataLecturaTexto = lectura;
}

function conPunto(frase: string): string {
  return /[.!?…:;]$/.test(frase) ? frase : frase + '.';
}

// Una lista numerada se lee entera con un solo audio: cada ítem con su número,
// tenga las palabras que tenga.
function leerLista(lista: Node, locuciones: Locuciones): string {
  const ordenada = lista.tagName === 'ol';
  const paso = lista.properties?.reversed ? -1 : 1;
  const items = lista.children?.filter(({ tagName }) => tagName === 'li') ?? [];
  let numero = Number(lista.properties?.start ?? (paso === 1 ? 1 : items.length));
  const frases: string[] = [];
  for (const item of items) {
    if (item.properties?.value !== undefined) numero = Number(item.properties.value);
    const hablado = hablar(normalizado(item), locuciones);
    if (hablado) frases.push((ordenada ? numeroDeLista(numero) : '') + conPunto(hablado));
    for (const anidada of item.children ?? []) {
      if (anidada.tagName !== 'ol' && anidada.tagName !== 'ul') continue;
      const interior = leerLista(anidada, locuciones);
      if (interior) frases.push(interior);
    }
    numero += paso;
  }
  return frases.join(' ');
}

function marcar(node: Node, locuciones: Locuciones): void {
  if (node.tagName === 'p') {
    const original = normalizado(node);
    // Un renglón de jugadas se lee aunque sea corto («4. ♘f3»).
    if (original.split(' ').length < 4 && !soloJugadas(original)) return;
    const hablado = hablar(original, locuciones);
    if (hablado) asignar(node, hablado);
    return;
  }
  if (node.tagName === 'ol') {
    const lectura = leerLista(node, locuciones);
    if (lectura) asignar(node, lectura);
    return;
  }
  node.children?.forEach((hijo) => marcar(hijo, locuciones));
}

export interface OpcionesRehypeLectura {
  locuciones?: Locuciones;
}

/** Marca cada párrafo y lista que se lee con `data-lectura-id` (huella) y `data-lectura-texto` (lo que dice la voz). */
export default function rehypeLectura({ locuciones = {} }: OpcionesRehypeLectura = {}) {
  return (arbol: Node) => marcar(arbol, locuciones);
}
