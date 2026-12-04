import { ejemplos } from '../data/ejemplos';
import { replayGame, type GameMove } from '../components/game/replayGame';
import { sanDelLibro, type Nodo } from './rehypeNotasDePartida';
import { idDeProsa } from './partidaDeProsa';

const TITULO = /^h[2-6]$/;
const PIEZAS: Record<string, string> = { Rey: 'K', Dama: 'Q', Torre: 'R', Alfil: 'B', Caballo: 'N' };

const clases = (nodo: Nodo): string[] => {
  const valor = nodo.properties?.className;
  return Array.isArray(valor) ? valor.map(String) : typeof valor === 'string' ? valor.split(' ') : [];
};
const tiene = (nodo: Nodo, clase: string) => clases(nodo).includes(clase);
const texto = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(texto).join(''));

/** La jugada tal como la marcó rehypeFigurinas, con las figuras (iconos) devueltas a letras. */
function sanDeJugada(jugada: Nodo): string {
  const partes = (jugada.children ?? []).map((hijo) => {
    if (hijo.type === 'text') return hijo.value ?? '';
    const icono = tiene(hijo, 'jg-fig') ? hijo.children?.find((n) => n.tagName === 'svg') : undefined;
    const etiqueta = String(icono?.properties?.ariaLabel ?? '').split(' ')[0]!;
    return PIEZAS[etiqueta] ?? texto(hijo);
  });
  return sanDelLibro(partes.join('').replace(/^(?:…|\.{3})\s*/, '').replace(/\s+/g, ''));
}

interface Partida {
  id: string;
  /** Posición del bloque en el árbol, para preferir la partida más cercana. */
  posicion: number;
  lineas: GameMove[][];
}

function idDePartida(nodo: Nodo): string | undefined {
  if (nodo.type !== 'mdxJsxFlowElement' || nodo.name !== 'PartidaDelLibro') return undefined;
  const id = nodo.attributes?.find((atributo) => atributo.name === 'id')?.value;
  return typeof id === 'string' && ejemplos[id] ? id : undefined;
}

function partidaDe(id: string, posicion: number): Partida {
  const ejemplo = ejemplos[id]!;
  return { id, posicion, lineas: ejemplo.lines.map((linea) => replayGame(linea.moves, linea.startFen ?? ejemplo.startFen).moves) };
}

interface Enlace {
  partida: Partida;
  linea: number;
  /** Media jugada después de la jugada (1 es la primera). */
  ply: number;
}

/**
 * Recorre un bloque en orden y devuelve cada jugada con su número y color, deducidos de los números impresos.
 * `numerada` dice si el número va impreso justo antes de la jugada; `pegada`, si entre la jugada anterior (o su número)
 * y esta no hay más que espacios o comas.
 */
function jugadasDe(bloque: Nodo): { nodo: Nodo; numero: number; color: 'white' | 'black'; san: string; numerada: boolean; pegada: boolean }[] {
  const salida: ReturnType<typeof jugadasDe> = [];
  let numero = 0;
  let color: 'white' | 'black' = 'white';
  let numerada = false;
  let pegada = false;
  const visitar = (nodo: Nodo) => {
    if (nodo.type === 'text') {
      if (!/^[\s,;]*$/.test(nodo.value ?? '')) pegada = false;
      return;
    }
    if (tiene(nodo, 'nj')) {
      pegada = true;
      numero = Number.parseInt(texto(nodo), 10);
      color = tiene(nodo, 'nj-puntos') ? 'black' : 'white';
      numerada = true;
      return;
    }
    if (tiene(nodo, 'jg')) {
      if (/^\s*(?:…|\.{3})/.test(texto(nodo))) color = 'black';
      if (numero) salida.push({ nodo, numero, color, san: sanDeJugada(nodo), numerada, pegada });
      numerada = false;
      pegada = true;
      if (color === 'black' && numero) numero += 1;
      color = color === 'white' ? 'black' : 'white';
      return;
    }
    if (nodo.tagName === 'svg' || nodo.tagName === 'button') return;
    nodo.children?.forEach(visitar);
  };
  visitar(bloque);
  return salida;
}

/**
 * Las jugadas de la prosa que también se juegan en una <PartidaDelLibro> del mismo apartado se vuelven botones:
 * al tocarlas (o al oírlas), el tablero de esa partida va a esa jugada. El texto no cambia: el <span class="jg">
 * que dejó rehypeFigurinas pasa a ser un <button class="jg jg-partida"> con la partida, la línea y la media jugada.
 * Una jugada se enlaza solo si coincide en número, color y jugada con alguna línea de la partida.
 */
export default function rehypeJugadasDePartida() {
  return (arbol: Nodo) => {
    const hijos = arbol.children ?? [];
    let inicio = 0;
    const cerrar = (fin: number) => {
      const partidas: Partida[] = [];
      for (let i = inicio; i < fin; i++) {
        const id = idDePartida(hijos[i]!);
        if (id) partidas.push(partidaDe(id, i));
      }
      for (let i = inicio; i < fin; i++) {
        if (idDePartida(hijos[i]!)) continue;
        if (partidas.length) enlazar(hijos[i]!, i, partidas);
        enlazarProsa(hijos[i]!);
      }
      inicio = fin + 1;
    };
    hijos.forEach((nodo, i) => {
      if (nodo.tagName && TITULO.test(nodo.tagName)) cerrar(i);
    });
    cerrar(hijos.length);
  };
}

function enlazar(bloque: Nodo, posicion: number, partidas: readonly Partida[]) {
  let anterior: Enlace | undefined;
  for (const jugada of jugadasDe(bloque)) {
    const candidatos: Enlace[] = [];
    for (const partida of partidas) {
      partida.lineas.forEach((moves, linea) => {
        const indice = moves.findIndex((move) => move.moveNumber === jugada.numero && move.color === jugada.color);
        if (indice >= 0 && sanDelLibro(moves[indice]!.san) === jugada.san) candidatos.push({ partida, linea, ply: indice + 1 });
      });
    }
    if (!candidatos.length) {
      anterior = undefined;
      continue;
    }
    // Se sigue en la línea de la jugada anterior; si no, la partida más cercana y su primera línea.
    const elegido = candidatos.find((c) => anterior && c.partida === anterior.partida && c.linea === anterior.linea)
      ?? candidatos.sort((a, b) => Math.abs(a.partida.posicion - posicion) - Math.abs(b.partida.posicion - posicion) || a.linea - b.linea)[0]!;
    anterior = elegido;
    volverBoton(jugada.nodo, elegido.partida.id, elegido.linea, elegido.ply);
  }
}

function volverBoton(nodo: Nodo, partida: string, linea: number, ply: number) {
  nodo.tagName = 'button';
  nodo.properties = {
    ...nodo.properties,
    type: 'button',
    className: [...clases(nodo).filter((clase) => clase !== 'jg-partida'), 'jg-partida'],
    dataPartida: partida,
    dataLinea: linea,
    dataPly: ply,
  };
}

/** Cuántas jugadas de la secuencia son legales desde la posición inicial, hasta la primera que no lo es. */
function legales(sans: readonly string[]): number {
  for (let n = sans.length; n > 0; n--) {
    try {
      replayGame(sans.slice(0, n));
      return n;
    } catch {
      // Se prueba con una jugada menos.
    }
  }
  return 0;
}

/** Si todas las jugadas ya llevan, en orden, a la misma línea de una partida. */
function enlazadaEntera(jugadas: readonly { nodo: Nodo }[]): boolean {
  const props = jugadas.map((jugada) => jugada.nodo.properties ?? {});
  return jugadas.every((jugada, i) => jugada.nodo.tagName === 'button'
    && props[i]!.dataPartida === props[0]!.dataPartida
    && props[i]!.dataLinea === props[0]!.dataLinea
    && props[i]!.dataPly === i + 1);
}

/**
 * Las secuencias de la prosa que empiezan en «1.» y no se juegan enteras en una partida del apartado forman su propia
 * partida del texto (ver partidaDeProsa.ts), aunque sus primeras jugadas coincidan con la partida: así el tablero
 * muestra lo que describe la prosa. La secuencia sigue mientras cada jugada continúe a la anterior en número y color;
 * si más adelante el bloque repite una de sus jugadas sueltas («(9. d5)»), esa también lleva al tablero.
 */
function enlazarProsa(bloque: Nodo) {
  const jugadas = jugadasDe(bloque);
  const secuencias: { id: string; jugadas: typeof jugadas }[] = [];
  let i = 0;
  while (i < jugadas.length) {
    const primera = jugadas[i]!;
    if (primera.numero !== 1 || primera.color !== 'white') {
      i++;
      continue;
    }
    const tramo = [primera];
    while (i + tramo.length < jugadas.length) {
      const previa = tramo[tramo.length - 1]!;
      const siguiente = jugadas[i + tramo.length]!;
      const numero = previa.color === 'black' ? previa.numero + 1 : previa.numero;
      const color = previa.color === 'white' ? 'black' : 'white';
      if (siguiente.numero !== numero || siguiente.color !== color) break;
      // Una jugada blanca sin su número impreso («tanto el avance d3 como d4») ya no es parte de la secuencia.
      if (color === 'white' && !siguiente.numerada) break;
      // Ni una negra sin número separada de la blanca («1. h4, seguido de h5»).
      if (color === 'black' && !siguiente.numerada && !siguiente.pegada) break;
      tramo.push(siguiente);
    }
    const largo = enlazadaEntera(tramo) ? tramo.length : legales(tramo.map((jugada) => jugada.san));
    if (largo >= 2 && !enlazadaEntera(tramo.slice(0, largo))) {
      const validas = tramo.slice(0, largo);
      const id = idDeProsa(validas.map((jugada) => jugada.san));
      secuencias.push({ id, jugadas: validas });
      validas.forEach((jugada, ply) => volverBoton(jugada.nodo, id, 0, ply + 1));
    }
    i += Math.max(largo, 1);
  }
  // Las repeticiones sueltas de una jugada de la secuencia, más adelante en el mismo bloque.
  const enSecuencia = new Set(secuencias.flatMap((secuencia) => secuencia.jugadas));
  for (const jugada of jugadas) {
    if (enSecuencia.has(jugada)) continue;
    if (jugada.nodo.tagName === 'button') continue;
    for (const secuencia of secuencias) {
      const ply = secuencia.jugadas.findIndex((j) => j.numero === jugada.numero && j.color === jugada.color && j.san === jugada.san);
      if (ply >= 0) {
        volverBoton(jugada.nodo, secuencia.id, 0, ply + 1);
        break;
      }
    }
  }
}
