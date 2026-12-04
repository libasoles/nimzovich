import { createHash } from 'node:crypto';
import { numeroDeLista, paraLocucion } from './locucion';
import locuciones from '../data/locuciones.json';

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

function asignar(node: Node, numero?: number): void {
  const original = texto(node).replace(/\s+/g, ' ').trim();
  if (original.split(' ').length < 4) return;
  const ajustes = (locuciones as Record<string, Record<string, string>>)[huella(original)];
  let contenido = original;
  for (const [escrito, hablado] of Object.entries(ajustes ?? {})) {
    contenido = contenido.replaceAll(escrito, hablado);
  }

  const hablado = paraLocucion(contenido);
  if (!hablado) return;
  const lectura = (numero === undefined ? '' : numeroDeLista(numero)) + hablado;
  node.properties ??= {};
  node.properties.dataLecturaId = huella(lectura);
  node.properties.dataLecturaTexto = lectura;
}

function marcar(node: Node): void {
  if (node.tagName === 'p') {
    asignar(node);
    return;
  }
  if (node.tagName === 'ol') {
    const paso = node.properties?.reversed ? -1 : 1;
    let numero = Number(node.properties?.start ?? (paso === 1 ? 1 : node.children?.filter(({ tagName }) => tagName === 'li').length));
    for (const item of node.children ?? []) {
      if (item.tagName !== 'li') continue;
      if (item.properties?.value !== undefined) numero = Number(item.properties.value);
      asignar(item, numero);
      item.children?.filter(({ tagName }) => tagName === 'ol' || tagName === 'ul').forEach(marcar);
      numero += paso;
    }
    return;
  }
  node.children?.forEach(marcar);
}

export default function rehypeLectura() {
  return marcar;
}
