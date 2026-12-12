/**
 * Une las jugadas de la prosa (button.jg-partida, ver rehypeJugadasDePartida) con los tableros de las partidas.
 * Un pedido «ir a» viaja como evento del documento; lo escuchan la partida del texto y el tablero fijo.
 */

export interface IrA {
  /** Id del ejemplo en ejemplos.ts. */
  partida: string;
  linea: number;
  ply: number;
  /** Tocar una jugada o la lectura en voz alta fijan el tablero al pie de la pantalla. */
  fijar?: 'toque' | 'audio';
  /** Viene de una mención «diagrama N» que la lectura en voz alta acaba de nombrar: abre el tablero fijo si estaba cerrado. */
  mencion?: boolean;
  /** Título para una posición que no es un ejemplo de ejemplos.ts (el pie del diagrama). */
  titulo?: string;
  /** Casillas que la prosa cita («alfil en "g3"», «columna "d"», «séptima fila»): el tablero fijo las hace pulsar una vez. */
  casillas?: string[];
  /** La casilla citada tiene un alfil, torre, dama o caballo: además pulsan, más suave, las casillas que domina. */
  alcance?: boolean;
  /** Una jugada que el texto nombra como hipótesis: el tablero la dibuja como flecha sobre la posición, sin jugarla. */
  flecha?: [string, string, ('celeste' | 'verde')?][];
  /** La casilla citada es adonde llegaría un caballo («atacado por un caballo desde "c5"»): el tablero dibuja su camino un momento. */
  caballo?: boolean;
  /** Jugadas que la prosa propone («bloqueado con ♘d4 o ♗d4»): el tablero dibuja una flecha por jugada unos segundos. */
  breves?: [string, string][];
}

/** Pedido de iluminar casillas sobre lo que el tablero fijo muestre ahora (la zona citada no trae una posición propia). */
export interface Resaltar {
  casillas: string[];
  /** Si el tablero fijo está cerrado: abrirlo (con un tablero vacío) o dejar pasar el pedido. */
  abrir: boolean;
  caballo?: boolean;
  breves?: [string, string][];
}

/** Las flechas breves de una mención (`data-flecha-breve="b3d4 f2d4"`), de casilla a casilla. */
export function brevesDe(boton: HTMLElement): [string, string][] | undefined {
  const flechas = (boton.dataset.flechaBreve ?? '').split(' ').filter((f) => /^[a-h][1-8][a-h][1-8]$/.test(f));
  return flechas.length ? flechas.map((f) => [f.slice(0, 2), f.slice(2, 4)] as [string, string]) : undefined;
}

const EVENTO_RESALTAR = 'tablero:resaltar';

export function resaltarCasillas(pedido: Resaltar): void {
  document.dispatchEvent(new CustomEvent<Resaltar>(EVENTO_RESALTAR, { detail: pedido }));
}

export function alResaltar(escuchar: (pedido: Resaltar) => void): () => void {
  const manejar = (evento: Event) => escuchar((evento as CustomEvent<Resaltar>).detail);
  document.addEventListener(EVENTO_RESALTAR, manejar);
  return () => document.removeEventListener(EVENTO_RESALTAR, manejar);
}

const EVENTO = 'partida:ir';

/**
 * Última posición pedida para cada partida, para la que se hidrata después del pedido (client:visible).
 * Vive en window porque el script de la página y las islas pueden cargar copias distintas de este módulo.
 */
const estado = () => {
  const global = globalThis as { __partidasEnlazadas?: { ultimas: Map<string, IrA>; fijada?: IrA } };
  return (global.__partidasEnlazadas ??= { ultimas: new Map() });
};
const ultimas = () => estado().ultimas;

export function irA(pedido: IrA): void {
  ultimas().set(pedido.partida, pedido);
  if (pedido.fijar) estado().fijada = pedido;
  document.dispatchEvent(new CustomEvent<IrA>(EVENTO, { detail: pedido }));
}

/** El último pedido que fijó un tablero, para el tablero fijo si se hidrata después. */
export function ultimaFijada(): IrA | undefined {
  return estado().fijada;
}

export function ultimaPosicion(partida: string): IrA | undefined {
  return ultimas().get(partida);
}

export function alIrA(escuchar: (pedido: IrA) => void): () => void {
  const manejar = (evento: Event) => escuchar((evento as CustomEvent<IrA>).detail);
  document.addEventListener(EVENTO, manejar);
  return () => document.removeEventListener(EVENTO, manejar);
}

/** Lee el destino de un button.jg-partida. */
export function pedidoDe(boton: Element, fijar: IrA['fijar']): IrA | undefined {
  if (!(boton instanceof HTMLElement)) return undefined;
  const { partida, linea, ply, casilla, casillas, alcance, flecha, caballo } = boton.dataset;
  const breves = brevesDe(boton);
  if (!partida || linea === undefined || ply === undefined) return undefined;
  const citadas = casillas ?? casilla;
  return {
    partida,
    linea: Number(linea),
    ply: Number(ply),
    ...(fijar ? { fijar } : {}),
    ...(citadas ? { casillas: citadas.split(' ') } : {}),
    ...(alcance ? { alcance: true } : {}),
    ...(caballo ? { caballo: true } : {}),
    ...(breves ? { breves } : {}),
    ...(flecha ? { flecha: flecha.split(' ').filter((f) => /^[a-h][1-8][a-h][1-8](?::verde)?$/.test(f)).map((f) => [f.slice(0, 2), f.slice(2, 4), ...(f.endsWith(':verde') ? ['verde' as const] : [])] as [string, string, 'verde'?]) } : {}),
  };
}
