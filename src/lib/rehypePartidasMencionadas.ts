import { partidasMencionadas, type PartidaMencionada } from '../data/partidasMencionadas';
import type { Nodo } from './rehypeNotasDePartida';

const texto = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(texto).join(''));
const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** La frase como patrón: comillas de cualquier tipo, espacios de cualquier ancho. */
export function patronDe(frase: string): RegExp {
  return new RegExp(
    frase
      .split(/\s+/)
      .map((palabra) => escapar(palabra).replace(/["“”«»]/g, '["“”«»]'))
      .join('\\s+'),
  );
}

/**
 * Envuelve en un `span.pos-texto` cada tramo registrado en `partidasMencionadas` (ver ese archivo). Corre después de
 * `rehypeJugadasDePartida` y antes de `rehypeCasillasCitadas` y `rehypeZonasCitadas`, que toman la posición del span.
 * El tramo tiene que empezar y terminar en un texto o en el borde de un elemento hijo del párrafo.
 */
export function marcarMencion(bloque: Nodo, mencion: PartidaMencionada): boolean {
  const hijos = bloque.children ?? [];
  const largos = hijos.map(texto);
  const coincidencia = patronDe(mencion.frase).exec(largos.join(''));
  if (!coincidencia) return false;
  const desde = coincidencia.index;
  const hasta = desde + coincidencia[0].length;
  // Corta los textos en los bordes del tramo; un elemento solo vale entero.
  const antes: Nodo[] = [];
  const dentro: Nodo[] = [];
  const despues: Nodo[] = [];
  let posicion = 0;
  for (const [i, hijo] of hijos.entries()) {
    const inicio = posicion;
    const fin = (posicion += largos[i]!.length);
    if (fin <= desde) {
      antes.push(hijo);
      continue;
    }
    if (inicio >= hasta) {
      despues.push(hijo);
      continue;
    }
    if (hijo.type !== 'text') {
      if (inicio < desde || fin > hasta) return false;
      dentro.push(hijo);
      continue;
    }
    const valor = hijo.value ?? '';
    const a = Math.max(desde - inicio, 0);
    const b = Math.min(hasta - inicio, valor.length);
    if (a > 0) antes.push({ type: 'text', value: valor.slice(0, a) });
    dentro.push({ type: 'text', value: valor.slice(a, b) });
    if (b < valor.length) despues.push({ type: 'text', value: valor.slice(b) });
  }
  bloque.children = [
    ...antes,
    {
      type: 'element',
      tagName: 'span',
      properties: { className: ['pos-texto'], dataPartida: mencion.partida, dataLinea: mencion.linea ?? 0, dataPly: mencion.ply },
      children: dentro,
    },
    ...despues,
  ];
  return true;
}

function recorrer(nodo: Nodo, pendientes: PartidaMencionada[]) {
  if (!pendientes.length) return;
  if (nodo.tagName === 'p' || nodo.tagName === 'li') {
    for (const mencion of [...pendientes]) {
      if (marcarMencion(nodo, mencion)) pendientes.splice(pendientes.indexOf(mencion), 1);
    }
    return;
  }
  for (const hijo of nodo.children ?? []) recorrer(hijo, pendientes);
}

export default function rehypePartidasMencionadas() {
  return (arbol: Nodo, archivo: { path?: string; history?: string[] }) => {
    const ruta = archivo.path ?? archivo.history?.at(-1) ?? '';
    const pendientes = partidasMencionadas.filter((mencion) => new RegExp(`[\\\\/]${mencion.capitulo}\\.mdx?$`).test(ruta));
    recorrer(arbol, pendientes);
    if (pendientes.length) {
      throw new Error(`partidasMencionadas: no se encontró ${pendientes.map((m) => `«${m.frase}» (${m.capitulo})`).join(', ')}`);
    }
  };
}
