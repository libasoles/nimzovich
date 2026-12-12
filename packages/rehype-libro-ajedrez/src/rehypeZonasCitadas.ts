import { configEspanol, type ConfigLibro } from './config';
import { columna, diagonal, fila, origenQueLlega } from './geometria';
import { crearMenciones } from './menciones';
import type { Nodo } from './nodo';

/** Una frase del libro que describe una zona sin nombrarla con una casilla o una columna («domina una diagonal que lleva hasta el rey enemigo»). */
export interface ResalteDelTexto {
  frase: string;
  tipo: 'diagonal' | 'columna' | 'fila' | 'casilla';
  casillas: string[];
  etiqueta: string;
}

export interface OpcionesZonasCitadas {
  config?: ConfigLibro;
  /** El FEN inicial del diagrama N del libro, si está registrado: con él se calculan las flechas de «bloqueado con ♘d4 o ♗d4». */
  fenDeDiagrama?: (numero: string) => string | undefined;
  /** Frases que describen una zona (ver `ResalteDelTexto`). */
  resaltes?: readonly ResalteDelTexto[];
}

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
/** Los patrones de una configuración: todo lo que depende del idioma y de la tipografía del libro. */
function crearPatrones(config: ConfigLibro) {
  const { vocabulario: v, tipografia: t } = config;
  const CASILLA = `${ABRE_CASILLA}([a-h][1-8])${CIERRA_CASILLA}`;
  const ABRE = `[${t.apertura}]`;
  const CIERRA = `[${t.cierre}]`;
  const GUION = `[${t.guiones}]`;
  const ENLACE = v.enlace;
  const COLOR = String.raw`(?:(?:${v.colores})\s+)?`;
  const LETRA = `${ABRE}([a-h])${CIERRA}`;
  const ORDINAL = `(?:${v.ordinales.map((o) => o.replace('é', '[eé]')).join('|')})`;

  const DIAGONAL_CON_COMILLAS = new RegExp(String.raw`(?:${v.diagonal}\s+${COLOR})?${ABRE}${CASILLA}${GUION}${CASILLA}${CIERRA}`, 'giu');
  const DIAGONAL_SIN_COMILLAS = new RegExp(String.raw`${v.diagonal}\s+${COLOR}${CASILLA}${GUION}${CASILLA}`, 'giu');
  const DIAGONAL_DE_A = new RegExp(String.raw`(?<=${v.diagonal}\s*\()${v.de}\s+${ABRE}${CASILLA}${CIERRA}\s+${v.a}\s+${ABRE}${CASILLA}${CIERRA}`, 'giu');
  const COLUMNAS = new RegExp(String.raw`(?<![\p{L}])${v.columna}\s+${LETRA}(?:${ENLACE}${LETRA})*`, 'giu');
  // «el peón "f"», «los peones "g" y "h"»: la columna donde está el peón (solo con una posición a la vista: ver `buscar`).
  const PEONES = new RegExp(String.raw`(?<![\p{L}])${v.peon}\s+${LETRA}(?:${ENLACE}${LETRA})*`, 'giu');
  // «f2-f4-f5», «g4-g5», «g3-e4»: el avance de un peón o la ruta de una pieza, sin comillas ni figura (solo con una posición a la vista).
  const AVANCE = new RegExp(String.raw`(?<!${GUION})${CASILLA}(?:${GUION}${CASILLA})+(?!${GUION})`, 'gu');
  // Una casilla del libro sin comillas («tanto el avance d3 como d4», «con a4 y b3»), salvo las jugadas numeradas de una partida sin enlazar («17. c7 c5») (cada una de esas jugadas se ilumina en el tablero de su partida, no aquí).
  const SIN_COMILLAS = new RegExp(String.raw`(?<!${NUMERO_DE_JUGADA}\s*(?:${OTRO_ELEMENTO}|${CASILLA})\s*)(?<!${NUMERO_DE_JUGADA}\s*)${CASILLA}`, 'gu');
  const FILAS = new RegExp(String.raw`(?<![\p{L}])${ORDINAL}(?:${ENLACE}${ORDINAL})*\s+${v.fila}(?![\p{L}])`, 'giu');
  // Una casilla de destino que sigue a «caballo» («un caballo desde «c5»», «el caballo hasta «e6»»): hasta dos palabras en medio y la preposición pegada a la casilla, sin puntuación. «caballo de «d7»» o «caballo en «e6»» dicen dónde está, no adónde llega.
  const CABALLO_ANTES = new RegExp(String.raw`(?<![\p{L}])${v.caballo}\s+(?:\p{L}+\s+){0,2}(?:${v.destino})\s+(?:${v.casilla}\s+)?$`, 'iu');
  // «puede ser bloqueado con ♘d4 o ♗d4»: las piezas con su casilla que siguen a «bloquear con/por», unidas por «o», «y» o comas.
  const BLOQUEO_ANTES = new RegExp(String.raw`(?<![\p{L}])${v.proponer}\s+$`, 'iu');
  const UNION_DE_PIEZAS = new RegExp(String.raw`^\s*${v.unionDePiezas}\s*$`, 'iu');
  const SUELTA = new RegExp(String.raw`${ABRE}${CASILLA}${CIERRA}`, 'gu');
  return { ORDINAL, DIAGONAL_CON_COMILLAS, DIAGONAL_SIN_COMILLAS, DIAGONAL_DE_A, COLUMNAS, PEONES, AVANCE, SIN_COMILLAS, FILAS, CABALLO_ANTES, BLOQUEO_ANTES, UNION_DE_PIEZAS, SUELTA, CASILLA, LETRA };
}
type Patrones = ReturnType<typeof crearPatrones>;

/** Lo que las funciones del plugin necesitan de la configuración y de las opciones. */
interface Contexto {
  config: ConfigLibro;
  p: Patrones;
  numerosMencionados: (texto: string) => string[];
  fenDeDiagrama: ((numero: string) => string | undefined) | undefined;
  resaltes: readonly ResalteDelTexto[];
}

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

/** El patrón de una frase registrada sobre el texto lineal: las casillas van entre marcas, las comillas son de cualquier tipo. */
function patronDeFrase(frase: string, { apertura, cierre }: ConfigLibro['tipografia']): RegExp {
  const comillas = `[${apertura}${cierre}]`;
  const trozos = frase.split(new RegExp(`(\\s+|[a-h][1-8]|${comillas})`, 'u')).filter(Boolean).map((trozo) => {
    if (/^\s+$/u.test(trozo)) return String.raw`\s+`;
    if (/^[a-h][1-8]$/.test(trozo)) return `${ABRE_CASILLA}${trozo}${CIERRA_CASILLA}`;
    if (new RegExp(`^${comillas}$`, 'u').test(trozo)) return comillas;
    return trozo.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`);
  });
  return new RegExp(trozos.join(''), 'iu');
}

function buscar({ config, p, resaltes }: Contexto, lineal: string, hayPosicion: (desde: number) => boolean): Mencion[] {
  const { textos } = config;
  const { ordinales } = config.vocabulario;
  const sinAcentos = (palabra: string) => palabra.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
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
  for (const resalte of resaltes) {
    const m = patronDeFrase(resalte.frase, config.tipografia).exec(lineal);
    if (m) agregar(m, resalte.tipo, resalte.casillas, resalte.etiqueta, true);
  }
  for (const patron of [p.DIAGONAL_CON_COMILLAS, p.DIAGONAL_SIN_COMILLAS, p.DIAGONAL_DE_A]) {
    for (const m of lineal.matchAll(patron)) {
      const [, desde, hasta] = m as unknown as [string, string, string];
      agregar(m, 'diagonal', diagonal(desde, hasta), textos.laDiagonal(desde, hasta));
    }
  }
  for (const m of lineal.matchAll(p.COLUMNAS)) {
    const letras = [...m[0].matchAll(new RegExp(p.LETRA, 'gu'))].map((l) => l[1]!.toLowerCase());
    agregar(m, 'columna', letras.flatMap(columna), letras.length > 1 ? textos.lasColumnas(letras) : textos.laColumna(letras[0]!));
  }
  for (const m of lineal.matchAll(p.PEONES)) {
    const letras = [...m[0].matchAll(new RegExp(p.LETRA, 'gu'))].map((l) => l[1]!.toLowerCase());
    agregar(m, 'columna', letras.flatMap(columna), letras.length > 1 ? textos.losPeones(letras) : textos.elPeon(letras[0]!), true, true);
  }
  for (const m of lineal.matchAll(p.AVANCE)) {
    const casillas = [...m[0].matchAll(new RegExp(p.CASILLA, 'gu'))].map((c) => c[1]!);
    const enColumna = new Set(casillas.map((c) => c[0])).size === 1;
    agregar(m, 'casilla', [...new Set(casillas)], enColumna ? textos.elAvance(casillas) : textos.laRuta(casillas), true);
  }
  for (const m of lineal.matchAll(p.FILAS)) {
    const numeros = [...m[0].matchAll(new RegExp(p.ORDINAL, 'giu'))].map((o) => ordinales.findIndex((n) => sinAcentos(n) === sinAcentos(o[0])) + 1);
    agregar(m, 'fila', numeros.flatMap(fila), numeros.length > 1 ? textos.lasFilas(numeros) : textos.laFila(numeros[0]!));
  }
  for (const m of lineal.matchAll(p.SUELTA)) {
    const casilla = m[1]!;
    agregar(m, 'casilla', [casilla], textos.laCasilla(casilla));
    // «un caballo desde "c5"», «un caballo en la casilla "c5"»: el caballo es lo último que se nombra antes de la casilla.
    if (p.CABALLO_ANTES.test(lineal.slice(0, m.index))) halladas.find((h) => h.desde === m.index)!.caballo = true;
  }
  for (const m of lineal.matchAll(p.SIN_COMILLAS)) agregar(m, 'casilla', [m.at(-1)!], textos.laCasilla(m.at(-1)!), true);
  return halladas.sort((a, b) => a.desde - b.desde);
}

function boton({ config }: Contexto, mencion: Mencion, posicion: Posicion | undefined, diagrama: string | undefined, hijos: Nodo[], previa?: Posicion): Nodo {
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
      ariaLabel: config.textos.verZona(quitarMarcas(hijos.map(texto).join('')), mencion.etiqueta),
      ...(posicion ? { dataPartida: posicion.partida, dataLinea: posicion.linea, dataPly: posicion.ply } : diagrama ? { dataDiagrama: diagrama } : {}),
    },
    children: hijos,
  };
}

/** La pieza de una casilla con ícono («♘d4») como letra de FEN, si es de las que se pueden mostrar con una flecha. */
function tipoDePieza({ config }: Contexto, nodo: Nodo): string | undefined {
  const etiqueta = String(nodo.children?.[0]?.children?.[0]?.properties?.ariaLabel ?? '');
  return config.vocabulario.tipos[etiqueta.split(' ')[0]?.toLowerCase() ?? ''];
}

/**
 * «Puede ser bloqueado con ♘d4 o ♗d4»: sobre el diagrama que el párrafo menciona, cada pieza propuesta llega a su casilla
 * desde una sola casilla del diagrama. Todas las menciones de la serie llevan todas las flechas.
 */
function proponerJugadas(contexto: Contexto, menciones: Mencion[], segmentos: readonly Segmento[], lineal: string, diagrama: string | undefined) {
  const { p } = contexto;
  const fen = diagrama ? contexto.fenDeDiagrama?.(diagrama) : undefined;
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
    const tipo = nodo && mencion.tipo === 'casilla' && mencion.casillas.length === 1 ? tipoDePieza(contexto, nodo) : undefined;
    const enSerie = serie.length > 0 && p.UNION_DE_PIEZAS.test(lineal.slice(fin, mencion.desde));
    if (!tipo || !(enSerie || p.BLOQUEO_ANTES.test(lineal.slice(0, mencion.desde)))) {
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

function marcar(contexto: Contexto, padre: Nodo, posicion: Posicion | undefined, diagrama: string | undefined, anterior?: Posicion) {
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
  const menciones = buscar(contexto, lineal, (desde) => !!(posicion || diagrama || previaEn(desde)));
  if (!menciones.length) return;
  proponerJugadas(contexto, menciones, segmentos, lineal, diagrama);

  const salida: Nodo[] = [];
  let actual: { mencion: Mencion; hijos: Nodo[] } | undefined;
  const cerrar = () => {
    if (actual) salida.push(boton(contexto, actual.mencion, posicion, diagrama, actual.hijos, actual.mencion.previa || actual.mencion.caballo ? previaEn(actual.mencion.desde) : undefined));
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

function recorrer(contexto: Contexto, nodo: Nodo, posicion: Posicion | undefined, diagrama: string | undefined, anterior?: Posicion) {
  if (nodo.tagName && OMITIR.has(nodo.tagName)) return;
  if (nodo.type === 'element' && clases(nodo).includes('pos-texto') && nodo.properties?.dataPartida !== undefined) {
    posicion = { partida: nodo.properties.dataPartida, linea: nodo.properties.dataLinea, ply: nodo.properties.dataPly };
  }
  if (nodo.type === 'element') marcar(contexto, nodo, posicion, diagrama, anterior);
  for (const hijo of nodo.children ?? []) {
    if (hijo.type === 'element') recorrer(contexto, hijo, posicion, diagrama, anterior);
  }
}

export default function rehypeZonasCitadas(opciones: OpcionesZonasCitadas = {}) {
  const config = opciones.config ?? configEspanol;
  const contexto: Contexto = {
    config,
    p: crearPatrones(config),
    numerosMencionados: crearMenciones(config).numerosMencionados,
    fenDeDiagrama: opciones.fenDeDiagrama,
    resaltes: opciones.resaltes ?? [],
  };
  return (arbol: Nodo) => {
    // La última jugada enlazada del elemento anterior (el encabezado «12. ♗e3 g6!» de la nota que sigue).
    let anterior: Posicion | undefined;
    for (const hijo of arbol.children ?? []) {
      if (hijo.type !== 'element') continue;
      recorrer(contexto, hijo, undefined, contexto.numerosMencionados(texto(hijo))[0], anterior);
      anterior = ultimaJugada(hijo);
    }
  };
}
