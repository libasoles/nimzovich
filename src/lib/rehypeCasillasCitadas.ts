import { ejemplos } from '../data/ejemplos';
import { idDeEjemploDeDiagrama, numerosMencionados } from './mencionesDeDiagramas';
import type { Nodo } from './rehypeNotasDePartida';

/**
 * Casillas citadas con una pieza en una posición que la prosa describe («añadiendo una torre blanca en "d1", retirando el
 * peón de "h2"»): cada mención «pieza + en/de + "casilla"» pasa a ser un <button class="casilla-citada"> que, al tocarlo (o al
 * oírlo en la lectura en voz alta), abre el tablero fijo en esa posición y hace pulsar la casilla.
 *
 * Corre después de rehypeFigurinas y rehypeJugadasDePartida: la casilla ya es un <span class="jg"> (rehypeFigurinas). La
 * posición sale, en este orden, de (1) el <span class="pos-texto" data-partida data-linea data-ply> que envuelve la mención
 * (rehypeJugadasDePartida) o (2) la posición registrada del apartado que contiene esa pieza en esa casilla (ver
 * resolverPorContenido). Sin posición la mención queda como texto, y una casilla que es destino de una jugada enlazada (un
 * botón) no se toca. El texto no cambia: solo se agrupan los nodos de la mención bajo el botón.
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
const TITULO = /^h[2-6]$/;

interface Posicion {
  partida: unknown;
  linea: unknown;
  ply: unknown;
}

/** La posición de una mención: el texto de la pieza («un alfil en "», sin artículo) y la casilla. */
type Resolver = (pieza: string | undefined, casilla: string) => Posicion | undefined;

const clases = (nodo: Nodo): string[] => {
  const valor = nodo.properties?.className;
  return Array.isArray(valor) ? valor.map(String) : typeof valor === 'string' ? valor.split(' ') : [];
};
const texto = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(texto).join(''));
const esTexto = (nodo: Nodo | undefined): nodo is Nodo & { value: string } => nodo?.type === 'text' && typeof nodo.value === 'string';
const esCasilla = (nodo: Nodo | undefined): nodo is Nodo =>
  nodo?.type === 'element' && nodo.tagName === 'span' && clases(nodo).includes('jg') && CASILLA.test(texto(nodo));

/** Las piezas cuyo alcance se muestra al tocar la mención: las que dominan una línea o un salto, no el rey ni el peón. */
const CON_ALCANCE = /^(?:alfil|caballo|torre|dama)/iu;

function boton(posicion: Posicion, casilla: string, etiqueta: string, hijos: Nodo[], conAlcance: boolean): Nodo {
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
      ...(conAlcance ? { dataAlcance: 'true' } : {}),
      ariaLabel: `${etiqueta}: ver la casilla en el tablero`,
    },
    children: hijos,
  };
}

/** Una pieza con su casilla en la lista de una posición descrita («♖b7»): `span.jg` con el ícono y la casilla como texto. */
function piezaConCasilla(nodo: Nodo | undefined): { casilla: string; etiqueta: string } | undefined {
  if (nodo?.type !== 'element' || nodo.tagName !== 'span' || !clases(nodo).includes('jg')) return undefined;
  const [icono, ...resto] = nodo.children ?? [];
  if (icono?.type !== 'element' || !clases(icono).includes('jg-fig') || !resto.every(esTexto)) return undefined;
  const casilla = texto({ type: 'element', children: resto });
  const etiqueta = String(icono.children?.[0]?.properties?.ariaLabel ?? '');
  return CASILLA.test(casilla) && etiqueta ? { casilla, etiqueta } : undefined;
}

function marcar(padre: Nodo, resolver: Resolver, enPosicion: boolean) {
  const entrada = [...(padre.children ?? [])];
  const salida: Nodo[] = [];
  /** La mención anterior era plural: «torres en "f1" y "d2"» marca las dos casillas. */
  let plural = false;
  let pieza: string | undefined;

  for (let i = 0; i < entrada.length; i++) {
    const nodo = entrada[i]!;
    const previa = salida[salida.length - 1];
    const siguiente = entrada[i + 1];
    let marcada = false;
    // La lista de una posición descrita («Blancas: ♔h2, ♖b7, ♘f6»): cada pieza con su casilla es una mención.
    const enLista = enPosicion ? piezaConCasilla(nodo) : undefined;
    const posicionDePieza = enLista ? resolver(undefined, enLista.casilla) : undefined;
    if (enLista && posicionDePieza) {
      salida.push(boton(posicionDePieza, enLista.casilla, enLista.etiqueta, [nodo], CON_ALCANCE.test(enLista.etiqueta)));
      plural = false;
      continue;
    }
    if (esCasilla(nodo) && esTexto(previa) && esTexto(siguiente) && new RegExp(CIERRA, 'u').test(siguiente.value[0] ?? '')) {
      const cabeza = CABEZA.exec(previa.value);
      const casilla = texto(nodo);
      let desde = -1;
      let etiqueta = '';
      if (cabeza) {
        pieza = cabeza[1]!;
        desde = cabeza.index;
        etiqueta = `${cabeza[1]!.slice(0, -1)}“${casilla}”`;
        plural = PLURAL.test(cabeza[1]!);
      } else if (plural && ENLACE.test(previa.value)) {
        desde = previa.value.length - 1;
        etiqueta = `“${casilla}”`;
      }
      const posicion = desde >= 0 ? resolver(pieza, casilla) : undefined;
      if (posicion) {
        const antes = previa.value.slice(0, desde);
        const cabecera = previa.value.slice(desde);
        salida.pop();
        if (antes) salida.push({ type: 'text', value: antes });
        // La comilla de cierre va dentro del botón; el resto del texto sigue después.
        salida.push(boton(posicion, casilla, etiqueta, [{ type: 'text', value: cabecera }, nodo, { type: 'text', value: siguiente.value[0]! }], CON_ALCANCE.test(pieza ?? '')));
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

function recorrer(nodo: Nodo, resolver: Resolver | undefined, enPosicion = false) {
  if (nodo.tagName === 'button' || nodo.tagName === 'a') return;
  if (nodo.type === 'element' && clases(nodo).includes('pos-texto') && nodo.properties?.dataPartida !== undefined) {
    const posicion = { partida: nodo.properties.dataPartida, linea: nodo.properties.dataLinea, ply: nodo.properties.dataPly };
    resolver = () => posicion;
    enPosicion = true;
  }
  if (resolver) marcar(nodo, resolver, enPosicion);
  for (const hijo of nodo.children ?? []) {
    if (hijo.type === 'element') recorrer(hijo, resolver, enPosicion);
  }
}

const TIPOS: Record<string, string> = { alfil: 'b', caballo: 'n', torre: 'r', dama: 'q', rey: 'k', peón: 'p' };

/** La pieza que nombra una mención («una torre blanca en "»): letra de FEN en minúscula y, si el texto da el color, cuál. */
function piezaDe(mencion: string | undefined): { tipo: string; color?: 'w' | 'b' } | undefined {
  const m = /^(alfil|caballo|torre|dama|rey|peón)(?:es|s)?(?:\s+(blanc|negr))?/iu.exec(mencion ?? '');
  const raiz = m?.[1]?.toLowerCase();
  if (!raiz) return undefined;
  return { tipo: TIPOS[raiz]!, ...(m![2] ? { color: m![2].toLowerCase() === 'blanc' ? ('w' as const) : ('b' as const) } : {}) };
}

/** Lo que hay en una casilla de un FEN: la letra de la pieza (mayúscula si es blanca) o undefined. */
function enCasilla(fen: string, casilla: string): string | undefined {
  const fila = fen.split(' ')[0]!.split('/')[8 - Number(casilla[1])]!;
  let columna = 0;
  for (const c of fila) {
    if (/\d/.test(c)) columna += Number(c);
    else if (columna++ === casilla.charCodeAt(0) - 97) return c;
  }
  return undefined;
}

interface Candidata {
  /** Lugar del marcador o del bloque que menciona el diagrama, para elegir la más cercana. */
  lugar: number;
  partida: string;
  linea: number;
  fen: string;
}

function candidatasDe(id: string, lugar: number): Candidata[] {
  const ejemplo = ejemplos[id];
  if (!ejemplo) return [];
  return ejemplo.lines.flatMap((linea, indice) => {
    const fen = linea.startFen ?? ejemplo.startFen;
    return fen ? [{ lugar, partida: id, linea: indice, fen }] : [];
  });
}

/**
 * Resuelve por contenido la posición de una mención sin `pos-texto` («supongamos que las blancas tuviesen un alfil en "g3"»):
 * entre las posiciones registradas del apartado (los <PosicionDelTexto/>, antes o después del bloque, y los diagramas que
 * el bloque menciona), la más cercana cuyo FEN inicial tenga esa pieza (tipo y color si se nombra) en esa casilla, siempre
 * que otra posición del apartado no la tenga: la mención añade la pieza. Sin coincidencia clara no hay posición y la
 * mención queda como texto.
 */
function resolverPorContenido(candidatas: readonly Candidata[], lugar: number): Resolver {
  return (mencion, casilla) => {
    const pieza = piezaDe(mencion);
    if (!pieza) return undefined;
    const tiene = (c: Candidata) => {
      const letra = enCasilla(c.fen, casilla);
      if (!letra || letra.toLowerCase() !== pieza.tipo) return false;
      return !pieza.color || (letra === letra.toUpperCase()) === (pieza.color === 'w');
    };
    const con = candidatas.filter(tiene);
    if (!con.length || con.length === candidatas.length) return undefined;
    const mejor = con.reduce((a, b) => (Math.abs(b.lugar - lugar) < Math.abs(a.lugar - lugar) ? b : a));
    return { partida: mejor.partida, linea: mejor.linea, ply: 0 };
  };
}

/** Alcance: del capítulo 3 en adelante. La introducción y los capítulos 1 y 2 (en `src/content/capitulos`) quedan fuera. */
export const FUERA_DE_ALCANCE = /[\\/](?:introduccion|el-centro-y-el-desarrollo|las-columnas-abiertas)\.mdx?$/;

export default function rehypeCasillasCitadas() {
  return (arbol: Nodo, archivo?: { path?: string }) => {
    if (archivo?.path && FUERA_DE_ALCANCE.test(archivo.path)) return;
    const bloques = arbol.children ?? [];
    let inicio = 0;
    const cerrar = (fin: number) => {
      const marcadores: Candidata[] = [];
      for (let i = inicio; i < fin; i++) {
        const nodo = bloques[i]!;
        const id = nodo.name === 'PosicionDelTexto' ? nodo.attributes?.find((a) => a.name === 'id')?.value : undefined;
        if (typeof id === 'string') marcadores.push(...candidatasDe(id, i));
      }
      for (let i = inicio; i < fin; i++) {
        const nodo = bloques[i]!;
        if (nodo.type !== 'element') continue;
        // Con las posiciones del apartado van las de los diagramas que el propio bloque menciona.
        const mencionadas = numerosMencionados(texto(nodo)).flatMap((numero) => {
          const id = idDeEjemploDeDiagrama(numero);
          return id ? candidatasDe(id, i) : [];
        });
        const todas = [...marcadores, ...mencionadas];
        recorrer(nodo, todas.length > 1 ? resolverPorContenido(todas, i) : undefined);
      }
      inicio = fin + 1;
    };
    bloques.forEach((nodo, i) => {
      if (nodo.tagName && TITULO.test(nodo.tagName)) cerrar(i);
    });
    cerrar(bloques.length);
  };
}
