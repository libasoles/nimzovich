import { useEffect, useMemo, useRef, useState } from 'react';
import type { Key } from 'chessground/types';
import { ejemplos, type Ejemplo } from '../../data/ejemplos';
import { fenDePosicion, jugadasDeProsa, TITULO_DE_PROSA } from '../../lib/partidaDeProsa';
import { alIrA, irA, ultimaFijada, type IrA } from '../../lib/partidaEnlazada';
import { Board } from '../board/Board';
import { Icon } from '../ui/Icon';
import { Figurinas } from './Figurinas';
import { Jugada } from './Jugada';
import { clampPly, jugarDesde, replayGame, type GameMove } from './replayGame';
import styles from './TableroFijo.module.css';

/**
 * El tablero de una partida fijado al pie de la pantalla. Aparece al tocar una jugada de la prosa enlazada a una
 * <PartidaDelLibro> (o cuando la lectura en voz alta llega a una) y sigue cada jugada que se toca u oye.
 * No es modal: la página se sigue leyendo y scrolleando; la altura del tablero se reserva al pie del documento.
 */
/** Clave de `descartadas` para todas las menciones de diagramas: desfijar una vale para las siguientes. */
const MENCIONES = 'mencion-de-diagrama';
/** Tamaño elegido del tablero (compacto o expandido), global al sitio: se abre en el último que se usó. */
const CLAVE_EXPANDIDO = 'nimzovich:tablero-fijo-expandido';

function leerExpandido(): boolean {
  try {
    return localStorage.getItem(CLAVE_EXPANDIDO) === '1';
  } catch {
    return false;
  }
}

function guardarExpandido(valor: boolean) {
  try {
    localStorage.setItem(CLAVE_EXPANDIDO, valor ? '1' : '0');
  } catch {
    // Sin storage: el cambio vale solo en esta página.
  }
}

export function TableroFijo() {
  const [pedido, setPedido] = useState<IrA | undefined>(() => ultimaFijada());
  /** Partidas que el lector desfijó mientras las seguía el audio: el audio ya no las vuelve a fijar. */
  const descartadas = useRef(new Set<string>());
  const panel = useRef<HTMLElement>(null);
  /** Tablero agrandado: ocupa todo el ancho en móvil y es algo mayor en escritorio; solo deja las flechas y la jugada. */
  const [expandido, setExpandido] = useState(() => (typeof localStorage === 'undefined' ? false : leerExpandido()));
  /** Lo que el lector probó sobre el tablero: desde la posición del libro, sus jugadas y las posiciones que dejaron. */
  const [libre, setLibre] = useState<Libre>();
  // Tocar otra jugada de la prosa (o avanzar el audio) vuelve al libro.
  useEffect(() => setLibre(undefined), [pedido]);
  /** La casilla citada que pulsa una vez (~1,2 s) al tocar u oír «alfil en "g3"»; `n` reinicia la animación. */
  const [pulso, setPulso] = useState<{ casilla: Key; n: number }>();
  const pulsos = useRef(0);
  useEffect(() => {
    if (!pedido?.casilla) return setPulso(undefined);
    setPulso({ casilla: pedido.casilla as Key, n: ++pulsos.current });
    const fin = setTimeout(() => setPulso(undefined), 1300);
    return () => clearTimeout(fin);
  }, [pedido]);

  useEffect(() => alIrA((nuevo) => {
    // «Véase diagrama N», leído en voz alta: el tablero pasa a ese diagrama y se abre si estaba cerrado, salvo que el
    // lector lo haya desfijado mientras seguía el audio.
    if (nuevo.mencion && descartadas.current.has(MENCIONES)) return;
    if (nuevo.fijar === 'toque') {
      descartadas.current.delete(nuevo.partida);
      descartadas.current.delete(MENCIONES);
    }
    if (nuevo.fijar === 'audio' && descartadas.current.has(nuevo.partida)) return;
    setPedido((actual) => (nuevo.fijar || actual?.partida === nuevo.partida ? nuevo : actual));
  }), []);

  // Reserva al pie la altura del tablero, para que el final del capítulo y lo que se centra no queden debajo.
  useEffect(() => {
    const raiz = document.documentElement;
    const elemento = panel.current;
    if (!pedido || !elemento) {
      raiz.style.removeProperty('--tablero-fijo-alto');
      return;
    }
    // Desde el borde superior del panel hasta el pie de la ventana: en escritorio flota con un margen.
    const medir = () => raiz.style.setProperty('--tablero-fijo-alto', `${Math.ceil(window.innerHeight - elemento.getBoundingClientRect().top)}px`);
    const observer = new ResizeObserver(medir);
    observer.observe(elemento);
    addEventListener('resize', medir);
    medir();
    return () => {
      observer.disconnect();
      removeEventListener('resize', medir);
    };
  }, [!!pedido, expandido]);

  useEffect(() => () => {
    document.documentElement.style.removeProperty('--tablero-fijo-alto');
  }, []);

  useEffect(() => {
    if (!pedido) return;
    const cerrarConEsc = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape' && !evento.defaultPrevented && !document.querySelector(':popover-open')) desfijar();
    };
    document.addEventListener('keydown', cerrarConEsc);
    return () => document.removeEventListener('keydown', cerrarConEsc);
  });

  const ejemplo = useMemo(
    () => (pedido ? ejemplos[pedido.partida] ?? ejemploDeProsa(pedido.partida) ?? ejemploDePosicion(pedido.partida, pedido.titulo) : undefined),
    [pedido?.partida],
  );
  const linea = ejemplo?.lines[pedido!.linea];
  const partida = useMemo(
    () => {
      if (!ejemplo || !linea) return undefined;
      try {
        return replayGame(linea.moves, linea.startFen ?? ejemplo.startFen);
      } catch {
        // Un diagrama del libro con una posición que no se puede armar: el tablero fijo no lo muestra.
        return undefined;
      }
    },
    [ejemplo, linea],
  );
  if (!pedido || !ejemplo || !partida) return null;

  const { fens, moves } = partida;
  const total = moves.length;
  const ply = clampPly(pedido.ply, total);
  const actual = moves[ply - 1];

  function desfijar() {
    if (pedido?.fijar === 'audio') descartadas.current.add(pedido.mencion ? MENCIONES : pedido.partida);
    setPedido(undefined);
  }
  const ir = (destino: number) => irA({ partida: pedido.partida, linea: pedido.linea, ply: clampPly(destino, total), ...(pedido.titulo ? { titulo: pedido.titulo } : {}), ...(pedido.mencion ? { mencion: true, fijar: 'audio' as const } : {}) });

  const flechas = linea!.flechas?.[ply]?.map(({ from, to, color }) => [from, to, color] as [Key, Key, ('celeste' | 'verde')?]);
  const posicion = libre ? libre.fens[libre.indice]! : fens[ply]!;
  const ultima: GameMove | undefined = libre ? libre.jugadas[libre.indice - 1] : actual;
  function probar(from: Key, to: Key) {
    const hecha = jugarDesde(posicion, from, to);
    if (!hecha) return;
    const previa = libre ?? { fens: [fens[ply]!], jugadas: [], indice: 0 };
    setLibre({
      fens: [...previa.fens.slice(0, previa.indice + 1), hecha.fen],
      jugadas: [...previa.jugadas.slice(0, previa.indice), hecha.move],
      indice: previa.indice + 1,
    });
  }
  const anterior = () => {
    if (!libre) return ir(ply - 1);
    setLibre(libre.indice > 0 ? { ...libre, indice: libre.indice - 1 } : undefined);
  };
  const siguiente = () => {
    if (!libre) return ir(ply + 1);
    if (libre.indice < libre.jugadas.length) setLibre({ ...libre, indice: libre.indice + 1 });
  };

  return (
    <section ref={panel} className={`${styles.panel} ${expandido ? styles.expandido : ''}`} aria-label={`Tablero fijo: ${libre ? 'Juego libre' : ejemplo.title}`}>
      <div className={styles.contenido}>
        <div className={styles.tablero}>
          <Board fen={posicion} onMove={probar} arrows={libre ? undefined : flechas} pulso={libre ? undefined : pulso} {...(ultima ? { lastMove: [ultima.from, ultima.to] as const } : {})} />
        </div>
        <div className={styles.lateral}>
          <div className={styles.cabecera}>
            {/* Flotan en la esquina: solo le quitan ancho al primer renglón del título. */}
            <div className={styles.acciones}>
              <button type="button" className={styles.accion} onClick={desfijar} aria-label="Desfijar el tablero" title="Desfijar">
                <Icon name="pinOff" size={22} />
              </button>
              <button
                type="button"
                className={styles.accion}
                onClick={() => {
                  guardarExpandido(!expandido);
                  setExpandido(!expandido);
                }}
                aria-label={expandido ? 'Reducir el tablero' : 'Agrandar el tablero'}
                aria-pressed={expandido}
                title={expandido ? 'Reducir' : 'Agrandar'}
              >
                <Icon name={expandido ? 'compact' : 'expand'} size={22} />
              </button>
            </div>
            <p className={styles.jugada} {...(expandido ? {} : { 'aria-live': 'polite' as const })}>
              {ultima ? (
                <>
                  {/* El número, chico y en gris, separado de la jugada; solo la jugada se subraya. */}
                  <span className={styles.numero}>{ultima.moveNumber}{ultima.color === 'black' ? '…' : '.'}</span>
                  <span className={styles.san}><Jugada move={ultima} showNumber={false} /></span>
                </>
              ) : 'Posición inicial'}
            </p>
          </div>
          {/* Las flechas, siempre al pie de la columna, a la altura del borde inferior del tablero. */}
          <div className={styles.pasos} role="group" aria-label="Controles del tablero fijo">
            <button type="button" className={styles.paso} onClick={anterior} disabled={!libre && ply === 0} aria-label="Jugada anterior"><Icon name="chevronLeft" size={24} /></button>
            {expandido && (
              <p className={styles.jugadaPaso} aria-live="polite">
                {ultima ? (
                  <>
                    <span className={styles.numero}>{ultima.moveNumber}{ultima.color === 'black' ? '…' : '.'}</span>
                    <span className={styles.san}><Jugada move={ultima} showNumber={false} /></span>
                  </>
                ) : 'Posición inicial'}
              </p>
            )}
            <button type="button" className={styles.paso} onClick={siguiente} disabled={libre ? libre.indice === libre.jugadas.length : ply === total} aria-label="Jugada siguiente"><Icon name="chevronRight" size={24} /></button>
          </div>
        </div>
      </div>
      {/* El título va en su propio renglón al pie, para no competir por el ancho con los iconos. */}
      {!expandido && (
        <div className={styles.pie}>
          <p className={styles.titulo}><Figurinas>{libre ? 'Juego libre' : ejemplo.title}</Figurinas></p>
          {!libre && ejemplo.lines.length > 1 && <p className={styles.linea}><Figurinas>{linea!.title}</Figurinas></p>}
        </div>
      )}
    </section>
  );
}

interface Libre {
  /** fens[0] es la posición del libro desde la que se empezó a probar; fens[n], la que deja la jugada n. */
  fens: string[];
  jugadas: GameMove[];
  indice: number;
}

/** Una partida del texto (ver partidaDeProsa.ts) como ejemplo de una sola línea. */
function ejemploDeProsa(id: string): Ejemplo | undefined {
  const moves = jugadasDeProsa(id);
  return moves ? { title: TITULO_DE_PROSA, pdfPage: 0, lines: [{ title: TITULO_DE_PROSA, moves }] } : undefined;
}

/** Un diagrama del libro que no tiene partida (ver partidaDeProsa.ts): el tablero lo muestra sin jugadas. */
function ejemploDePosicion(id: string, titulo = 'Diagrama'): Ejemplo | undefined {
  const fen = fenDePosicion(id);
  return fen ? { title: titulo, pdfPage: 0, startFen: fen, lines: [{ title: titulo, moves: [] }] } : undefined;
}
