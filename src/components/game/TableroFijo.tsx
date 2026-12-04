import { useEffect, useMemo, useRef, useState } from 'react';
import { ejemplos, type Ejemplo } from '../../data/ejemplos';
import { jugadasDeProsa, TITULO_DE_PROSA } from '../../lib/partidaDeProsa';
import { alIrA, irA, ultimaFijada, type IrA } from '../../lib/partidaEnlazada';
import { Board } from '../board/Board';
import { Icon } from '../ui/Icon';
import { Jugada } from './Jugada';
import { clampPly, replayGame } from './replayGame';
import styles from './TableroFijo.module.css';

/**
 * El tablero de una partida fijado al pie de la pantalla. Aparece al tocar una jugada de la prosa enlazada a una
 * <PartidaDelLibro> (o cuando la lectura en voz alta llega a una) y sigue cada jugada que se toca u oye.
 * No es modal: la página se sigue leyendo y scrolleando; la altura del tablero se reserva al pie del documento.
 */
export function TableroFijo() {
  const [pedido, setPedido] = useState<IrA | undefined>(() => ultimaFijada());
  /** Partidas que el lector desfijó mientras las seguía el audio: el audio ya no las vuelve a fijar. */
  const descartadas = useRef(new Set<string>());
  const panel = useRef<HTMLElement>(null);

  useEffect(() => alIrA((nuevo) => {
    if (nuevo.fijar === 'toque') descartadas.current.delete(nuevo.partida);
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
  }, [!!pedido]);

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
    () => (pedido ? ejemplos[pedido.partida] ?? ejemploDeProsa(pedido.partida) : undefined),
    [pedido?.partida],
  );
  const linea = ejemplo?.lines[pedido!.linea];
  const partida = useMemo(
    () => (ejemplo && linea ? replayGame(linea.moves, linea.startFen ?? ejemplo.startFen) : undefined),
    [ejemplo, linea],
  );
  if (!pedido || !ejemplo || !partida) return null;

  const { fens, moves } = partida;
  const total = moves.length;
  const ply = clampPly(pedido.ply, total);
  const actual = moves[ply - 1];

  function desfijar() {
    if (pedido?.fijar === 'audio') descartadas.current.add(pedido.partida);
    setPedido(undefined);
  }
  const ir = (destino: number) => irA({ partida: pedido.partida, linea: pedido.linea, ply: clampPly(destino, total) });

  return (
    <section ref={panel} className={styles.panel} aria-label={`Tablero fijo: ${ejemplo.title}`}>
      <div className={styles.contenido}>
        <div className={styles.tablero}>
          <Board fen={fens[ply]!} {...(actual ? { lastMove: [actual.from, actual.to] as const } : {})} />
        </div>
        <div className={styles.lateral}>
          <div className={styles.cabecera}>
            {/* Flota en la esquina: solo le quita ancho al primer renglón del título. */}
            <button type="button" className={styles.desfijar} onClick={desfijar} aria-label="Desfijar el tablero" title="Desfijar">
              <Icon name="pinOff" size={22} />
            </button>
            <p className={styles.titulo}>{ejemplo.title}</p>
            {ejemplo.lines.length > 1 && <p className={styles.linea}>{linea!.title}</p>}
            <p className={styles.jugada} aria-live="polite">
              {actual ? (
                <>
                  {/* El número, chico y en gris, separado de la jugada; solo la jugada se subraya. */}
                  <span className={styles.numero}>{actual.moveNumber}{actual.color === 'black' ? '…' : '.'}</span>
                  <span className={styles.san}><Jugada move={actual} showNumber={false} /></span>
                </>
              ) : 'Posición inicial'}
            </p>
          </div>
          {/* Las flechas, siempre al pie de la columna, a la altura del borde inferior del tablero. */}
          <div className={styles.pasos} role="group" aria-label="Controles del tablero fijo">
            <button type="button" className={styles.paso} onClick={() => ir(ply - 1)} disabled={ply === 0} aria-label="Jugada anterior">◀</button>
            <button type="button" className={styles.paso} onClick={() => ir(ply + 1)} disabled={ply === total} aria-label="Jugada siguiente">▶</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Una partida del texto (ver partidaDeProsa.ts) como ejemplo de una sola línea. */
function ejemploDeProsa(id: string): Ejemplo | undefined {
  const moves = jugadasDeProsa(id);
  return moves ? { title: TITULO_DE_PROSA, pdfPage: 0, lines: [{ title: TITULO_DE_PROSA, moves }] } : undefined;
}
