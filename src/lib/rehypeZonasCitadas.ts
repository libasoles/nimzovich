import { ejemplos } from '../data/ejemplos';
import { resaltesDelTexto } from '../data/resaltesDelTexto';
import { idDeEjemploDeDiagrama, numerosMencionados } from './mencionesDeDiagramas';
import type { Nodo } from './rehypeNotasDePartida';
import { columna, diagonal, fila, ORDINALES, origenQueLlega } from './zonasDelTablero';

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
// El número de una jugada («17.»): la casilla que le sigue es una jugada de la partida, no una casilla suelta.
const NUMERO_DE_JUGADA = '\uE010';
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
// «f2-f4-f5», «g4-g5», «g3-e4»: el avance de un peón o la ruta de una pieza, sin comillas ni figura (solo con una posición a la vista).
const AVANCE = new RegExp(String.raw`(?<![-–])${CASILLA}(?:${GUION}${CASILLA})+(?![-–])`, 'gu');
// Una casilla del libro sin comillas («tanto el avance d3 como d4», «con a4 y b3»), salvo las jugadas numeradas de una partida sin enlazar («17. c7 c5») (cada una de esas jugadas se ilumina en el tablero de su partida, no aquí).
const SIN_COMILLAS = new RegExp(String.raw`(?<!${NUMERO_DE_JUGADA}\s*(?:${OTRO_ELEMENTO}|${CASILLA})\s*)(?<!${NUMERO_DE_JUGADA}\s*)${CASILLA}`, 'gu');
const FILAS = new RegExp(String.raw`(?<![\p{L}])${ORDINAL}(?:${ENLACE}${ORDINAL})*\s+filas?(?![\p{L}])`, 'giu');
// Una casilla de destino que sigue a «caballo» («un caballo desde «c5»», «el caballo hasta «e6»»): hasta dos palabras en medio y la preposición pegada a la casilla, sin puntuación. «caballo de «d7»» o «caballo en «e6»» dicen dónde está, no adónde llega.
const CABALLO_ANTES = /(?<![\p{L}])caballos?\s+(?:\p{L}+\s+){0,2}(?:desde|hasta|hacia)\s+(?:la\s+casilla\s+)?$/iu;
// «puede ser bloqueado con ♘d4 o ♗d4»: las piezas con su casilla que siguen a «bloquear con/por», unidas por «o», «y» o comas.
const BLOQUEO_ANTES = /(?<![\p{L}])bloque\p{L}*\s+(?:con|por)\s+$/iu;
const UNION_DE_PIEZAS = /^\s*(?:,\s*y|,|y|e|o|u)\s*$/iu;
const TIPO_DE_PIEZA: Record<string, string> = { alfil: 'b', caballo: 'n', torre: 'r', dama: 'q' };
const SUELTA = new RegExp(String.raw`${ABRE}${CASILLA}${CIERRA}`, 'gu');

type Tipo = 'diagonal' | 'columna' | 'fila' | 'casilla';

interface Mencion {
  desde: number;
  hasta: number;
  tipo: Tipo;
  casillas: string[];
  etiqueta: string;
  /** Sin comillas ni palabra que la nombre: si la partida enlazó una jugada antes en el párrafo, se ilumina sobre esa posición. */
  previa?: boolean;
  /** Una casilla suelta que sigue a «caballo» («atacado por un caballo desde "c5"»): el tablero dibuja cómo llegaría un caballo. */
  caballo?: boolean;
  /** Las jugadas que la mención propone («bloqueado con ♘d4 o ♗d4»), de casilla a casilla: el tablero las dibuja unos segundos. */
  breves?: string[];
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
// Una casilla del libro: «d3», «♖a2» (el ícono de la pieza no tiene texto) o «…g7» (los puntos quedan dentro del botón y no cuentan en el texto lineal).
const esCasilla = (nodo: Nodo): boolean =>
  nodo.type === 'element' && nodo.tagName === 'span' && clases(nodo).includes('jg') && /^(?:…|\.{3})?[a-h][1-8]$/u.test(texto(nodo));

/** Los hijos como un solo texto: lo escrito, las casillas entre marcas y una marca por cada otro elemento. */
function linealizar(hijos: readonly Nodo[]): { lineal: string; segmentos: Segmento[] } {
  let lineal = '';
  const segmentos: Segmento[] = [];
  for (const nodo of hijos) {
    const trozo = nodo.type === 'text' ? nodo.value ?? '' : esCasilla(nodo) ? `${ABRE_CASILLA}${texto(nodo).replace(/^(?:…|\.{3})/u, '')}${CIERRA_CASILLA}` : clases(nodo).includes('nj') ? NUMERO_DE_JUGADA : OTRO_ELEMENTO;
    segmentos.push({ nodo, desde: lineal.length, hasta: lineal.length + trozo.length });
    lineal += trozo;
  }
  return { lineal, segmentos };
}

const quitarMarcas = (s: string) => s.replace(/[]/gu, '');
const lista = (letras: readonly string[]) => (letras.length > 1 ? `${letras.slice(0, -1).join(', ')} y ${letras.at(-1)}` : letras[0]);

/** El patrón de una frase registrada sobre el texto lineal: las casillas van entre marcas, las comillas son de cualquier tipo. */
function patronDeFrase(frase: string): RegExp {
  const trozos = frase.split(/(\s+|[a-h][1-8]|["“”«»])/u).filter(Boolean).map((trozo) => {
    if (/^\s+$/u.test(trozo)) return String.raw`\s+`;
    if (/^[a-h][1-8]$/.test(trozo)) return `${ABRE_CASILLA}${trozo}${CIERRA_CASILLA}`;
    if (/^["“”«»]$/u.test(trozo)) return '[“”"«»]';
    return trozo.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
  });
  return new RegExp(trozos.join(''), 'iu');
}

function buscar(lineal: string, hayPosicion: (desde: number) => boolean): Mencion[] {
  const halladas: Mencion[] = [];
  const agregar = (m: RegExpMatchArray, tipo: Tipo, casillas: string[], etiqueta: string, previa = false, conPosicion = false) => {
    if (!casillas.length) return;
    // Algunas menciones (el peón «f») solo valen con una posición a la vista; las demás, siempre (si no, sobre el tablero fijo).
    if (conPosicion && !hayPosicion(m.index!)) return;
    const desde = m.index!;
    const hasta = desde + m[0].length;
    // La primera que llega se queda con el lugar: las diagonales, antes que las casillas sueltas que contienen.
    if (halladas.some((h) => desde < h.hasta && hasta > h.desde)) return;
    halladas.push({ desde, hasta, tipo, casillas, etiqueta, ...(previa ? { previa } : {}) });
  };

  // Las frases que describen una zona sin nombrarla («domina una diagonal que lleva hasta el rey enemigo»): van primero.
  for (const resalte of resaltesDelTexto) {
    const m = patronDeFrase(resalte.frase).exec(lineal);
    if (m) agregar(m, resalte.tipo, resalte.casillas, resalte.etiqueta, true);
  }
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
  for (const m of lineal.matchAll(PEONES)) {
    const letras = [...m[0].matchAll(new RegExp(LETRA, 'gu'))].map((l) => l[1]!.toLowerCase());
    agregar(m, 'columna', letras.flatMap(columna), letras.length > 1 ? `los peones ${lista(letras)}` : `el peón ${letras[0]}`, true, true);
  }
  for (const m of lineal.matchAll(AVANCE)) {
    const casillas = [...m[0].matchAll(new RegExp(CASILLA, 'gu'))].map((c) => c[1]!);
    const enColumna = new Set(casillas.map((c) => c[0])).size === 1;
    agregar(m, 'casilla', [...new Set(casillas)], `${enColumna ? 'el avance' : 'la ruta'} ${casillas.join('-')}`, true);
  }
  for (const m of lineal.matchAll(FILAS)) {
    const numeros = [...m[0].matchAll(new RegExp(ORDINAL, 'giu'))].map((o) => ORDINALES.findIndex((n) => n.normalize('NFD').replace(/\p{M}/gu, '') === o[0].toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')) + 1);
    agregar(m, 'fila', numeros.flatMap(fila), numeros.length > 1 ? `las filas ${lista(numeros.map(String))}` : `la fila ${numeros[0]}`);
  }
  for (const m of lineal.matchAll(SUELTA)) {
    const casilla = m[1]!;
    agregar(m, 'casilla', [casilla], `la casilla ${casilla}`);
    // «un caballo desde "c5"», «un caballo en la casilla "c5"»: el caballo es lo último que se nombra antes de la casilla.
    if (CABALLO_ANTES.test(lineal.slice(0, m.index))) halladas.find((h) => h.desde === m.index)!.caballo = true;
  }
  for (const m of lineal.matchAll(SIN_COMILLAS)) agregar(m, 'casilla', [m.at(-1)!], `la casilla ${m.at(-1)}`, true);
  return halladas.sort((a, b) => a.desde - b.desde);
}

function boton(mencion: Mencion, posicion: Posicion | undefined, diagrama: string | undefined, hijos: Nodo[], previa?: Posicion): Nodo {
  // Una mención sin comillas se ilumina donde quedó la última jugada enlazada del párrafo, si no la fija una posición descrita.
  if ((mencion.previa || mencion.caballo) && !posicion) posicion = previa;
  return {
    type: 'element',
    tagName: 'button',
    properties: {
      type: 'button',
      className: ['zona-citada'],
      dataZona: mencion.tipo,
      dataCasillas: mencion.casillas.join(' '),
      ...(mencion.caballo ? { dataCaballo: 'true' } : {}),
      ...(mencion.breves?.length ? { dataFlechaBreve: mencion.breves.join(' ') } : {}),
      ariaLabel: `${quitarMarcas(hijos.map(texto).join(''))}: ver ${mencion.etiqueta} en el tablero`,
      ...(posicion ? { dataPartida: posicion.partida, dataLinea: posicion.linea, dataPly: posicion.ply } : diagrama ? { dataDiagrama: diagrama } : {}),
    },
    children: hijos,
  };
}

/** La pieza de una casilla con ícono («♘d4») como letra de FEN, si es de las que se pueden mostrar con una flecha. */
function tipoDePieza(nodo: Nodo): string | undefined {
  const etiqueta = String(nodo.children?.[0]?.children?.[0]?.properties?.ariaLabel ?? '');
  return TIPO_DE_PIEZA[etiqueta.split(' ')[0]?.toLowerCase() ?? ''];
}

/**
 * «Puede ser bloqueado con ♘d4 o ♗d4»: sobre el diagrama que el párrafo menciona, cada pieza propuesta llega a su casilla
 * desde una sola casilla del diagrama. Todas las menciones de la serie llevan todas las flechas.
 */
function proponerJugadas(menciones: Mencion[], segmentos: readonly Segmento[], lineal: string, diagrama: string | undefined) {
  const id = diagrama ? idDeEjemploDeDiagrama(diagrama) : undefined;
  const ejemplo = id ? ejemplos[id] : undefined;
  const fen = ejemplo ? ejemplo.lines[0]?.startFen ?? ejemplo.startFen : undefined;
  if (!fen) return;
  let serie: Mencion[] = [];
  const cerrarSerie = () => {
    const flechas = serie.flatMap((m) => m.breves ?? []);
    serie.forEach((m) => (m.breves = flechas));
    serie = [];
  };
  let fin = -1;
  for (const mencion of menciones) {
    const nodo = segmentos.find((s) => s.desde === mencion.desde && s.hasta === mencion.hasta)?.nodo;
    const tipo = nodo && mencion.tipo === 'casilla' && mencion.casillas.length === 1 ? tipoDePieza(nodo) : undefined;
    const enSerie = serie.length > 0 && UNION_DE_PIEZAS.test(lineal.slice(fin, mencion.desde));
    if (!tipo || !(enSerie || BLOQUEO_ANTES.test(lineal.slice(0, mencion.desde)))) {
      cerrarSerie();
      continue;
    }
    const destino = mencion.casillas[0]!;
    const origen = origenQueLlega(fen, tipo, destino);
    if (!origen) {
      cerrarSerie();
      continue;
    }
    mencion.breves = [`${origen}${destino}`];
    serie.push(mencion);
    fin = mencion.hasta;
  }
  cerrarSerie();
}

function marcar(padre: Nodo, posicion: Posicion | undefined, diagrama: string | undefined, anterior?: Posicion) {
  const hijos = padre.children ?? [];
  const { lineal, segmentos } = linealizar(hijos);
  // La posición de la última jugada enlazada («1. e4 e5») que precede a la mención en este párrafo.
  const previaEn = (desde: number): Posicion | undefined => {
    for (const segmento of [...segmentos].reverse()) {
      if (segmento.hasta > desde) continue;
      const { dataPartida, dataLinea, dataPly } = segmento.nodo.properties ?? {};
      if (segmento.nodo.tagName === 'button' && dataPartida !== undefined && clases(segmento.nodo).includes('jg-partida')) {
        return { partida: dataPartida, linea: dataLinea, ply: dataPly };
      }
    }
    // Una mención de caballo («atacado por un caballo desde "c5"») en la nota de una jugada: la de su encabezado, el párrafo anterior.
    return anterior;
  };
  const menciones = buscar(lineal, (desde) => !!(posicion || diagrama || previaEn(desde)));
  if (!menciones.length) return;
  proponerJugadas(menciones, segmentos, lineal, diagrama);

  const salida: Nodo[] = [];
  let actual: { mencion: Mencion; hijos: Nodo[] } | undefined;
  const cerrar = () => {
    if (actual) salida.push(boton(actual.mencion, posicion, diagrama, actual.hijos, actual.mencion.previa || actual.mencion.caballo ? previaEn(actual.mencion.desde) : undefined));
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

/** La posición de la última jugada enlazada (button.jg-partida) dentro de un nodo. */
function ultimaJugada(nodo: Nodo): Posicion | undefined {
  for (const hijo of [...(nodo.children ?? [])].reverse()) {
    const { dataPartida, dataLinea, dataPly } = hijo.properties ?? {};
    if (hijo.tagName === 'button' && dataPartida !== undefined && clases(hijo).includes('jg-partida')) return { partida: dataPartida, linea: dataLinea, ply: dataPly };
    const dentro = ultimaJugada(hijo);
    if (dentro) return dentro;
  }
  return undefined;
}

const OMITIR = new Set(['a', 'button', 'code', 'pre', 'script', 'style', 'svg', 'figcaption', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

function recorrer(nodo: Nodo, posicion: Posicion | undefined, diagrama: string | undefined, anterior?: Posicion) {
  if (nodo.tagName && OMITIR.has(nodo.tagName)) return;
  if (nodo.type === 'element' && clases(nodo).includes('pos-texto') && nodo.properties?.dataPartida !== undefined) {
    posicion = { partida: nodo.properties.dataPartida, linea: nodo.properties.dataLinea, ply: nodo.properties.dataPly };
  }
  if (nodo.type === 'element') marcar(nodo, posicion, diagrama, anterior);
  for (const hijo of nodo.children ?? []) {
    if (hijo.type === 'element') recorrer(hijo, posicion, diagrama, anterior);
  }
}

export default function rehypeZonasCitadas() {
  return (arbol: Nodo) => {
    // La última jugada enlazada del elemento anterior (el encabezado «12. ♗e3 g6!» de la nota que sigue).
    let anterior: Posicion | undefined;
    for (const hijo of arbol.children ?? []) {
      if (hijo.type !== 'element') continue;
      recorrer(hijo, undefined, numerosMencionados(texto(hijo))[0], anterior);
      anterior = ultimaJugada(hijo);
    }
  };
}
