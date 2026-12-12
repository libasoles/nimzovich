import { numerosMencionados } from './mencionesDeDiagramas';
import type { Nodo } from './rehypeNotasDePartida';
import { columna, diagonal, fila, ORDINALES } from './zonasDelTablero';

/**
 * Zonas del tablero que la prosa nombra: una columna («la columna "d"», «las columnas "c" y "d"»), una fila («la séptima
 * fila», «la séptima y octava filas»), una diagonal («la diagonal "a1-h8"», «diagonal (de "g2" a "d5")») o una casilla
 * suelta («la casilla "d5"»). Cada mención pasa a ser un <button class="zona-citada" data-casillas="…"> que, al tocarlo (o
 * al oírlo en la lectura en voz alta), ilumina esas casillas un momento en el tablero fijo (ver TableroFijo).
 *
 * Corre después de rehypeCasillasCitadas: las casillas que ya son una mención «pieza en "casilla"», o el destino de una
 * jugada enlazada, son botones y no se tocan. Una zona dentro de una posición descrita (`span.pos-texto`) lleva su posición;
 * las demás, si el párrafo menciona un diagrama («En el diagrama 30 tenemos otro ejemplo…»), se iluminan sobre ese diagrama
 * (`data-diagrama`: el primero que nombra el párrafo) y, si no, sobre lo que muestre el tablero fijo (o sobre un tablero vacío si está cerrado). El texto no cambia:
 * solo se agrupan los nodos de la mención bajo el botón.
 */

// Cada casilla del libro es un <span class="jg">; en el texto lineal va entre marcas, para que una mención solo pueda
// cubrir casillas enteras (nunca un trozo de «a1-h8» de un texto plano) y para que cualquier otro elemento corte la búsqueda.
const ABRE_CASILLA = '';
const CIERRA_CASILLA = '';
const OTRO_ELEMENTO = '￼';
const CASILLA = `${ABRE_CASILLA}([a-h][1-8])${CIERRA_CASILLA}`;
const ABRE = '[“"«]';
const CIERRA = '[”"»]';
const GUION = '[-–]';
const ENLACE = String.raw`(?:,\s*y\s+|,\s*|\s+y\s+|\s+e\s+|\s+o\s+|\s+u\s+)`;
const COLOR = String.raw`(?:(?:blancas?|negras?)\s+)?`;
const LETRA = `${ABRE}([a-h])${CIERRA}`;
const ORDINAL = `(?:${ORDINALES.map((o) => o.replace('é', '[eé]')).join('|')})`;

const DIAGONAL_CON_COMILLAS = new RegExp(String.raw`(?:diagonal(?:es)?\s+${COLOR})?${ABRE}${CASILLA}${GUION}${CASILLA}${CIERRA}`, 'giu');
const DIAGONAL_SIN_COMILLAS = new RegExp(String.raw`diagonal(?:es)?\s+${COLOR}${CASILLA}${GUION}${CASILLA}`, 'giu');
const DIAGONAL_DE_A = new RegExp(String.raw`(?<=diagonal(?:es)?\s*\()de\s+${ABRE}${CASILLA}${CIERRA}\s+a\s+${ABRE}${CASILLA}${CIERRA}`, 'giu');
const COLUMNAS = new RegExp(String.raw`(?<![\p{L}])columnas?\s+${LETRA}(?:${ENLACE}${LETRA})*`, 'giu');
// «el peón "f"», «los peones "g" y "h"»: la columna donde está el peón (solo con una posición a la vista: ver `buscar`).
const PEONES = new RegExp(String.raw`(?<![\p{L}])pe[oó]n(?:es)?\s+${LETRA}(?:${ENLACE}${LETRA})*`, 'giu');
// «f2-f4-f5», «g4-g5»: el avance de un peón por su columna, sin comillas ni figura (solo con una posición a la vista).
const AVANCE = new RegExp(String.raw`(?<![-–])${CASILLA}(?:${GUION}${CASILLA})+(?![-–])`, 'gu');
const FILAS = new RegExp(String.raw`(?<![\p{L}])${ORDINAL}(?:${ENLACE}${ORDINAL})*\s+filas?(?![\p{L}])`, 'giu');
const SUELTA = new RegExp(String.raw`${ABRE}${CASILLA}${CIERRA}`, 'gu');

type Tipo = 'diagonal' | 'columna' | 'fila' | 'casilla';

interface Mencion {
  desde: number;
  hasta: number;
  tipo: Tipo;
  casillas: string[];
  etiqueta: string;
}

interface Segmento {
  nodo: Nodo;
  desde: number;
  hasta: number;
}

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
// Una casilla con la figura de una pieza («♖a2») es una jugada de pieza, no una casilla suelta.
const esCasilla = (nodo: Nodo): boolean =>
  nodo.type === 'element' && nodo.tagName === 'span' && clases(nodo).includes('jg') && /^[a-h][1-8]$/u.test(texto(nodo))
  && !(nodo.children ?? []).some((hijo) => clases(hijo).includes('jg-fig'));

/** Los hijos como un solo texto: lo escrito, las casillas entre marcas y una marca por cada otro elemento. */
function linealizar(hijos: readonly Nodo[]): { lineal: string; segmentos: Segmento[] } {
  let lineal = '';
  const segmentos: Segmento[] = [];
  for (const nodo of hijos) {
    const trozo = nodo.type === 'text' ? nodo.value ?? '' : esCasilla(nodo) ? `${ABRE_CASILLA}${texto(nodo)}${CIERRA_CASILLA}` : OTRO_ELEMENTO;
    segmentos.push({ nodo, desde: lineal.length, hasta: lineal.length + trozo.length });
    lineal += trozo;
  }
  return { lineal, segmentos };
}

const quitarMarcas = (s: string) => s.replace(/[]/gu, '');
const lista = (letras: readonly string[]) => (letras.length > 1 ? `${letras.slice(0, -1).join(', ')} y ${letras.at(-1)}` : letras[0]);

function buscar(lineal: string, conPosicion: boolean): Mencion[] {
  const halladas: Mencion[] = [];
  const agregar = (m: RegExpMatchArray, tipo: Tipo, casillas: string[], etiqueta: string) => {
    if (!casillas.length) return;
    const desde = m.index!;
    const hasta = desde + m[0].length;
    // La primera que llega se queda con el lugar: las diagonales, antes que las casillas sueltas que contienen.
    if (halladas.some((h) => desde < h.hasta && hasta > h.desde)) return;
    halladas.push({ desde, hasta, tipo, casillas, etiqueta });
  };

  for (const patron of [DIAGONAL_CON_COMILLAS, DIAGONAL_SIN_COMILLAS, DIAGONAL_DE_A]) {
    for (const m of lineal.matchAll(patron)) {
      const [, desde, hasta] = m as unknown as [string, string, string];
      agregar(m, 'diagonal', diagonal(desde, hasta), `la diagonal ${desde}-${hasta}`);
    }
  }
  for (const m of lineal.matchAll(COLUMNAS)) {
    const letras = [...m[0].matchAll(new RegExp(LETRA, 'gu'))].map((l) => l[1]!.toLowerCase());
    agregar(m, 'columna', letras.flatMap(columna), letras.length > 1 ? `las columnas ${lista(letras)}` : `la columna ${letras[0]}`);
  }
  for (const m of conPosicion ? lineal.matchAll(PEONES) : []) {
    const letras = [...m[0].matchAll(new RegExp(LETRA, 'gu'))].map((l) => l[1]!.toLowerCase());
    agregar(m, 'columna', letras.flatMap(columna), letras.length > 1 ? `los peones ${lista(letras)}` : `el peón ${letras[0]}`);
  }
  for (const m of conPosicion ? lineal.matchAll(AVANCE) : []) {
    const casillas = [...m[0].matchAll(new RegExp(CASILLA, 'gu'))].map((c) => c[1]!);
    if (new Set(casillas.map((c) => c[0])).size !== 1) continue;
    agregar(m, 'casilla', [...new Set(casillas)], `el avance ${casillas.join('-')}`);
  }
  for (const m of lineal.matchAll(FILAS)) {
    const numeros = [...m[0].matchAll(new RegExp(ORDINAL, 'giu'))].map((o) => ORDINALES.findIndex((n) => n.normalize('NFD').replace(/\p{M}/gu, '') === o[0].toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')) + 1);
    agregar(m, 'fila', numeros.flatMap(fila), numeros.length > 1 ? `las filas ${lista(numeros.map(String))}` : `la fila ${numeros[0]}`);
  }
  for (const m of lineal.matchAll(SUELTA)) {
    const casilla = m[1]!;
    agregar(m, 'casilla', [casilla], `la casilla ${casilla}`);
  }
  return halladas.sort((a, b) => a.desde - b.desde);
}

function boton(mencion: Mencion, posicion: Posicion | undefined, diagrama: string | undefined, hijos: Nodo[]): Nodo {
  return {
    type: 'element',
    tagName: 'button',
    properties: {
      type: 'button',
      className: ['zona-citada'],
      dataZona: mencion.tipo,
      dataCasillas: mencion.casillas.join(' '),
      ariaLabel: `${quitarMarcas(hijos.map(texto).join(''))}: ver ${mencion.etiqueta} en el tablero`,
      ...(posicion ? { dataPartida: posicion.partida, dataLinea: posicion.linea, dataPly: posicion.ply } : diagrama ? { dataDiagrama: diagrama } : {}),
    },
    children: hijos,
  };
}

function marcar(padre: Nodo, posicion: Posicion | undefined, diagrama: string | undefined) {
  const hijos = padre.children ?? [];
  const { lineal, segmentos } = linealizar(hijos);
  const menciones = buscar(lineal, !!(posicion || diagrama));
  if (!menciones.length) return;

  const salida: Nodo[] = [];
  let actual: { mencion: Mencion; hijos: Nodo[] } | undefined;
  const cerrar = () => {
    if (actual) salida.push(boton(actual.mencion, posicion, diagrama, actual.hijos));
    actual = undefined;
  };

  for (const segmento of segmentos) {
    // Los cortes de texto: los bordes de cada mención dentro de este segmento.
    const cortes = new Set([segmento.desde, segmento.hasta]);
    for (const m of menciones) {
      for (const borde of [m.desde, m.hasta]) if (borde > segmento.desde && borde < segmento.hasta) cortes.add(borde);
    }
    const puntos = [...cortes].sort((a, b) => a - b);
    for (let i = 0; i + 1 < puntos.length; i++) {
      const [desde, hasta] = [puntos[i]!, puntos[i + 1]!];
      const trozo: Nodo = segmento.nodo.type === 'text'
        ? { type: 'text', value: segmento.nodo.value!.slice(desde - segmento.desde, hasta - segmento.desde) }
        : segmento.nodo;
      const mencion = menciones.find((m) => desde >= m.desde && hasta <= m.hasta);
      if (!mencion) {
        cerrar();
        salida.push(trozo);
      } else {
        if (actual && actual.mencion !== mencion) cerrar();
        (actual ??= { mencion, hijos: [] }).hijos.push(trozo);
      }
    }
  }
  cerrar();
  padre.children = salida.filter((hijo) => !(hijo.type === 'text' && hijo.value === ''));
}

const OMITIR = new Set(['a', 'button', 'code', 'pre', 'script', 'style', 'svg', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

function recorrer(nodo: Nodo, posicion: Posicion | undefined, diagrama: string | undefined) {
  if (nodo.tagName && OMITIR.has(nodo.tagName)) return;
  if (nodo.type === 'element' && clases(nodo).includes('pos-texto') && nodo.properties?.dataPartida !== undefined) {
    posicion = { partida: nodo.properties.dataPartida, linea: nodo.properties.dataLinea, ply: nodo.properties.dataPly };
  }
  if (nodo.type === 'element') marcar(nodo, posicion, diagrama);
  for (const hijo of nodo.children ?? []) {
    if (hijo.type === 'element') recorrer(hijo, posicion, diagrama);
  }
}

export default function rehypeZonasCitadas() {
  return (arbol: Nodo) => {
    for (const hijo of arbol.children ?? []) {
      if (hijo.type === 'element') recorrer(hijo, undefined, numerosMencionados(texto(hijo))[0]);
    }
  };
}
