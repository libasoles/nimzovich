import type { Nodo } from './rehypeNotasDePartida';

/**
 * Casillas citadas con una pieza en una posición que la prosa describe («añadiendo una torre blanca en "d1", retirando el
 * peón de "h2"»): cada mención «pieza + en/de + "casilla"» pasa a ser un <button class="casilla-citada"> que, al tocarlo (o al
 * oírlo en la lectura en voz alta), abre el tablero fijo en esa posición y hace pulsar la casilla.
 *
 * Corre después de rehypeFigurinas y rehypeJugadasDePartida: la casilla ya es un <span class="jg"> (rehypeFigurinas) y la
 * posición, un <span class="pos-texto" data-partida data-linea data-ply> (rehypeJugadasDePartida). Fuera de una posición
 * registrada la mención queda como texto, y una casilla que es destino de una jugada enlazada (un botón) no se toca.
 * El texto no cambia: solo se agrupan los nodos de la mención bajo el botón.
 */

const PIEZA = '(?:alfil(?:es)?|caballos?|torres?|damas?|reyes|rey|peón|peones|pieza)';
const COLOR = '(?:\\s+(?:blancos?|blancas?|negros?|negras?))?';
const ABRE = '[“"«]';
const CIERRA = '[”"»]';
const CABEZA = new RegExp(`(?<![\\p{L}])(${PIEZA}${COLOR}\\s+(?:en|de)\\s+${ABRE})$`, 'iu');
const PLURAL = /^(?:alfiles|caballos|torres|damas|reyes|peones)\b/iu;
/** Lo que queda entre dos casillas de una enumeración, sin la comilla de cierre de la primera. */
const ENLACE = new RegExp(`^\\s+y\\s+${ABRE}$`, 'u');
const CASILLA = /^[a-h][1-8]$/u;

interface Posicion {
  partida: unknown;
  linea: unknown;
  ply: unknown;
}

const clases = (nodo: Nodo): string[] => {
  const valor = nodo.properties?.className;
  return Array.isArray(valor) ? valor.map(String) : typeof valor === 'string' ? valor.split(' ') : [];
};
const texto = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(texto).join(''));
const esTexto = (nodo: Nodo | undefined): nodo is Nodo & { value: string } => nodo?.type === 'text' && typeof nodo.value === 'string';
const esCasilla = (nodo: Nodo | undefined): nodo is Nodo =>
  nodo?.type === 'element' && nodo.tagName === 'span' && clases(nodo).includes('jg') && CASILLA.test(texto(nodo));

function boton(posicion: Posicion, casilla: string, etiqueta: string, hijos: Nodo[]): Nodo {
  return {
    type: 'element',
    tagName: 'button',
    properties: {
      type: 'button',
      className: ['casilla-citada'],
      dataPartida: posicion.partida,
      dataLinea: posicion.linea,
      dataPly: posicion.ply,
      dataCasilla: casilla,
      ariaLabel: `${etiqueta}: ver la casilla en el tablero`,
    },
    children: hijos,
  };
}

function marcar(padre: Nodo, posicion: Posicion) {
  const entrada = [...(padre.children ?? [])];
  const salida: Nodo[] = [];
  /** La mención anterior era plural: «torres en "f1" y "d2"» marca las dos casillas. */
  let plural = false;

  for (let i = 0; i < entrada.length; i++) {
    const nodo = entrada[i]!;
    const previa = salida[salida.length - 1];
    const siguiente = entrada[i + 1];
    let marcada = false;
    if (esCasilla(nodo) && esTexto(previa) && esTexto(siguiente) && new RegExp(CIERRA, 'u').test(siguiente.value[0] ?? '')) {
      const cabeza = CABEZA.exec(previa.value);
      const casilla = texto(nodo);
      let desde = -1;
      let etiqueta = '';
      if (cabeza) {
        desde = cabeza.index;
        etiqueta = `${cabeza[1]!.slice(0, -1)}“${casilla}”`;
        plural = PLURAL.test(cabeza[1]!);
      } else if (plural && ENLACE.test(previa.value)) {
        desde = previa.value.length - 1;
        etiqueta = `“${casilla}”`;
      }
      if (desde >= 0) {
        const antes = previa.value.slice(0, desde);
        const cabecera = previa.value.slice(desde);
        salida.pop();
        if (antes) salida.push({ type: 'text', value: antes });
        // La comilla de cierre va dentro del botón; el resto del texto sigue después.
        salida.push(boton(posicion, casilla, etiqueta, [{ type: 'text', value: cabecera }, nodo, { type: 'text', value: siguiente.value[0]! }]));
        entrada[i + 1] = { type: 'text', value: siguiente.value.slice(1) };
        marcada = true;
      }
    }
    if (marcada) continue;
    // Solo el texto que une casillas («" y "») mantiene viva la enumeración.
    if (!(plural && esTexto(nodo) && ENLACE.test(nodo.value))) plural = false;
    salida.push(nodo);
  }

  padre.children = salida.filter((hijo) => !(esTexto(hijo) && hijo.value === ''));
}

function recorrer(nodo: Nodo, posicion: Posicion | undefined) {
  if (nodo.tagName === 'button' || nodo.tagName === 'a') return;
  if (nodo.type === 'element' && clases(nodo).includes('pos-texto') && nodo.properties?.dataPartida !== undefined) {
    posicion = { partida: nodo.properties.dataPartida, linea: nodo.properties.dataLinea, ply: nodo.properties.dataPly };
  }
  if (posicion) marcar(nodo, posicion);
  for (const hijo of nodo.children ?? []) {
    if (hijo.type === 'element') recorrer(hijo, posicion);
  }
}

/** Alcance: del capítulo 3 en adelante. La introducción y los capítulos 1 y 2 (en `src/content/capitulos`) quedan fuera. */
export const FUERA_DE_ALCANCE = /[\\/](?:introduccion|el-centro-y-el-desarrollo|las-columnas-abiertas)\.mdx?$/;

export default function rehypeCasillasCitadas() {
  return (arbol: Nodo, archivo?: { path?: string }) => {
    if (archivo?.path && FUERA_DE_ALCANCE.test(archivo.path)) return;
    recorrer(arbol, undefined);
  };
}
