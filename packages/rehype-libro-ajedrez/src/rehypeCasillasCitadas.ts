import { configEspanol, type ConfigLibro } from './config';
import { crearMenciones } from './menciones';
import type { Nodo } from './nodo';

/** Las posiciones que el libro registra: el plugin las consulta para saber dónde está una pieza que la prosa añade. */
export interface PosicionesRegistradas {
  /** El id de la posición registrada del diagrama N del libro, si la hay. */
  idDeDiagrama(numero: string): string | undefined;
  /** El FEN inicial de cada línea de una posición registrada, en el orden de sus líneas (vacío si no existe; `undefined` si una línea no lo tiene). */
  fensDe(id: string): (string | undefined)[];
}

export interface OpcionesCasillasCitadas {
  config?: ConfigLibro;
  posiciones: PosicionesRegistradas;
  /** El nombre del componente MDX que registra una posición en el apartado (no dibuja nada). */
  marcador?: string;
  /** Los archivos que quedan fuera de alcance (por su ruta). */
  excluir?: RegExp;
}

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

/** Los patrones de una configuración: todo lo que depende del idioma y de la tipografía del libro. */
function crearPatrones({ vocabulario: v, tipografia: t }: ConfigLibro) {
  const PIEZA = `(?:${v.piezas})`;
  const COLOR = `(?:\\s+(?:${v.colores}))?`;
  const ABRE = `[${t.apertura}]`;
  const CIERRA = `[${t.cierre}]`;
  const CABEZA = new RegExp(`(?<![\\p{L}])(${PIEZA}${COLOR}\\s+(?:${v.ubicacion})\\s+${ABRE})$`, 'iu');
  const PLURAL = new RegExp(`^(?:${v.piezasEnPlural})\\b`, 'iu');
  /** Lo que queda entre dos casillas de una enumeración, sin la comilla de cierre de la primera. */
  const ENLACE = new RegExp(`^${v.enlaceDeCasillas}${ABRE}$`, 'u');
  const CON_ALCANCE = new RegExp(`^(?:${v.conAlcance})`, 'iu');
  const PIEZA_NOMBRADA = new RegExp(`^(${Object.keys(v.tipos).join('|')})(?:es|s)?(?:\\s+(${v.raizBlanco}|${v.raizNegro}))?`, 'iu');
  return { CABEZA, PLURAL, ENLACE, CIERRA, CON_ALCANCE, PIEZA_NOMBRADA };
}
type Patrones = ReturnType<typeof crearPatrones>;

const CASILLA = /^[a-h][1-8]$/u;
const TITULO = /^h[2-6]$/;

interface Contexto {
  config: ConfigLibro;
  p: Patrones;
}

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

function boton({ config }: Contexto, posicion: Posicion, casilla: string, etiqueta: string, hijos: Nodo[], conAlcance: boolean): Nodo {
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
      ariaLabel: config.textos.verCasilla(etiqueta),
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

function marcar(contexto: Contexto, padre: Nodo, resolver: Resolver, enPosicion: boolean) {
  const { p } = contexto;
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
      salida.push(boton(contexto, posicionDePieza, enLista.casilla, enLista.etiqueta, [nodo], p.CON_ALCANCE.test(enLista.etiqueta)));
      plural = false;
      continue;
    }
    if (esCasilla(nodo) && esTexto(previa) && esTexto(siguiente) && new RegExp(p.CIERRA, 'u').test(siguiente.value[0] ?? '')) {
      const cabeza = p.CABEZA.exec(previa.value);
      const casilla = texto(nodo);
      let desde = -1;
      let etiqueta = '';
      if (cabeza) {
        pieza = cabeza[1]!;
        desde = cabeza.index;
        etiqueta = contexto.config.textos.casillaDePieza(cabeza[1]!, casilla);
        plural = p.PLURAL.test(cabeza[1]!);
      } else if (plural && p.ENLACE.test(previa.value)) {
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
        salida.push(boton(contexto, posicion, casilla, etiqueta, [{ type: 'text', value: cabecera }, nodo, { type: 'text', value: siguiente.value[0]! }], p.CON_ALCANCE.test(pieza ?? '')));
        entrada[i + 1] = { type: 'text', value: siguiente.value.slice(1) };
        marcada = true;
      }
    }
    if (marcada) continue;
    // Solo el texto que une casillas («" y "») mantiene viva la enumeración.
    if (!(plural && esTexto(nodo) && p.ENLACE.test(nodo.value))) plural = false;
    salida.push(nodo);
  }

  padre.children = salida.filter((hijo) => !(esTexto(hijo) && hijo.value === ''));
}

function recorrer(contexto: Contexto, nodo: Nodo, resolver: Resolver | undefined, enPosicion = false) {
  if (nodo.tagName === 'button' || nodo.tagName === 'a') return;
  if (nodo.type === 'element' && clases(nodo).includes('pos-texto') && nodo.properties?.dataPartida !== undefined) {
    const posicion = { partida: nodo.properties.dataPartida, linea: nodo.properties.dataLinea, ply: nodo.properties.dataPly };
    resolver = () => posicion;
    enPosicion = true;
  }
  if (resolver) marcar(contexto, nodo, resolver, enPosicion);
  for (const hijo of nodo.children ?? []) {
    if (hijo.type === 'element') recorrer(contexto, hijo, resolver, enPosicion);
  }
}

/** La pieza que nombra una mención («una torre blanca en "»): letra de FEN en minúscula y, si el texto da el color, cuál. */
function piezaDe({ config, p }: Contexto, mencion: string | undefined): { tipo: string; color?: 'w' | 'b' } | undefined {
  const m = p.PIEZA_NOMBRADA.exec(mencion ?? '');
  const raiz = m?.[1]?.toLowerCase();
  if (!raiz) return undefined;
  return { tipo: config.vocabulario.tipos[raiz]!, ...(m![2] ? { color: m![2].toLowerCase() === config.vocabulario.raizBlanco ? ('w' as const) : ('b' as const) } : {}) };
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

function candidatasDe(posiciones: PosicionesRegistradas, id: string, lugar: number): Candidata[] {
  return posiciones.fensDe(id).flatMap((fen, linea) => (fen ? [{ lugar, partida: id, linea, fen }] : []));
}

/**
 * Resuelve por contenido la posición de una mención sin `pos-texto` («supongamos que las blancas tuviesen un alfil en "g3"»):
 * entre las posiciones registradas del apartado (los <PosicionDelTexto/>, antes o después del bloque, y los diagramas que
 * el bloque menciona), la más cercana cuyo FEN inicial tenga esa pieza (tipo y color si se nombra) en esa casilla, siempre
 * que otra posición del apartado no la tenga: la mención añade la pieza. Sin coincidencia clara no hay posición y la
 * mención queda como texto.
 */
function resolverPorContenido(contexto: Contexto, candidatas: readonly Candidata[], lugar: number): Resolver {
  return (mencion, casilla) => {
    const pieza = piezaDe(contexto, mencion);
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

export default function rehypeCasillasCitadas(opciones: OpcionesCasillasCitadas) {
  const config = opciones.config ?? configEspanol;
  const contexto: Contexto = { config, p: crearPatrones(config) };
  const { numerosMencionados } = crearMenciones(config);
  const { posiciones, marcador = 'PosicionDelTexto', excluir } = opciones;
  return (arbol: Nodo, archivo?: { path?: string }) => {
    if (excluir && archivo?.path && excluir.test(archivo.path)) return;
    const bloques = arbol.children ?? [];
    let inicio = 0;
    const cerrar = (fin: number) => {
      const marcadores: Candidata[] = [];
      for (let i = inicio; i < fin; i++) {
        const nodo = bloques[i]!;
        const id = nodo.name === marcador ? nodo.attributes?.find((a) => a.name === 'id')?.value : undefined;
        if (typeof id === 'string') marcadores.push(...candidatasDe(posiciones, id, i));
      }
      for (let i = inicio; i < fin; i++) {
        const nodo = bloques[i]!;
        if (nodo.type !== 'element') continue;
        // Con las posiciones del apartado van las de los diagramas que el propio bloque menciona.
        const mencionadas = numerosMencionados(texto(nodo)).flatMap((numero) => {
          const id = posiciones.idDeDiagrama(numero);
          return id ? candidatasDe(posiciones, id, i) : [];
        });
        const todas = [...marcadores, ...mencionadas];
        recorrer(contexto, nodo, todas.length > 1 ? resolverPorContenido(contexto, todas, i) : undefined);
      }
      inicio = fin + 1;
    };
    bloques.forEach((nodo, i) => {
      if (nodo.tagName && TITULO.test(nodo.tagName)) cerrar(i);
    });
    cerrar(bloques.length);
  };
}
