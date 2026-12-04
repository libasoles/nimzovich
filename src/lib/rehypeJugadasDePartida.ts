import { ejemplos } from '../data/ejemplos';
import { replayGame, type GameMove } from '../components/game/replayGame';
import { sanDelLibro, type Nodo } from './rehypeNotasDePartida';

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

/** Recorre un bloque en orden y devuelve cada jugada con su número y color, deducidos de los números impresos. */
function jugadasDe(bloque: Nodo): { nodo: Nodo; numero: number; color: 'white' | 'black'; san: string }[] {
  const salida: ReturnType<typeof jugadasDe> = [];
  let numero = 0;
  let color: 'white' | 'black' = 'white';
  const visitar = (nodo: Nodo) => {
    if (tiene(nodo, 'nj')) {
      numero = Number.parseInt(texto(nodo), 10);
      color = tiene(nodo, 'nj-puntos') ? 'black' : 'white';
      return;
    }
    if (tiene(nodo, 'jg')) {
      if (/^\s*(?:…|\.{3})/.test(texto(nodo))) color = 'black';
      if (numero) salida.push({ nodo, numero, color, san: sanDeJugada(nodo) });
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
      if (partidas.length) {
        for (let i = inicio; i < fin; i++) {
          if (!idDePartida(hijos[i]!)) enlazar(hijos[i]!, i, partidas);
        }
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
    jugada.nodo.tagName = 'button';
    jugada.nodo.properties = {
      ...jugada.nodo.properties,
      type: 'button',
      className: [...clases(jugada.nodo), 'jg-partida'],
      dataPartida: elegido.partida.id,
      dataLinea: elegido.linea,
      dataPly: elegido.ply,
    };
  }
}
