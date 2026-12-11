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
  /** Solo se atiende si el tablero fijo ya está abierto: la lectura de «véase diagrama N» no lo abre, lo actualiza. */
  soloSiAbierto?: boolean;
  /** Título para una posición que no es un ejemplo de ejemplos.ts (el pie del diagrama). */
  titulo?: string;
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
  if (pedido.fijar || (pedido.soloSiAbierto && estado().fijada)) estado().fijada = pedido;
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
  const { partida, linea, ply } = boton.dataset;
  if (!partida || linea === undefined || ply === undefined) return undefined;
  return { partida, linea: Number(linea), ply: Number(ply), ...(fijar ? { fijar } : {}) };
}
