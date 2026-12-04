import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ejemplos } from '../../data/ejemplos';
import { Board } from '../board/Board';
import diagram from '../board/Diagram.module.css';
import { Icon } from '../ui/Icon';
import { Jugada } from './Jugada';
import { clampPly, replayGame, type GameMove } from './replayGame';
import styles from './PartidaDelLibro.module.css';

const AUTOPLAY_MS = 1400;

/** Clave del comentario vigente: el de la última línea de jugadas comentada hasta esta media jugada. */
function claveEn(notas: Readonly<Record<number, string>>, ply: number): string | undefined {
  const plies = Object.keys(notas).map(Number).filter((key) => key <= ply);
  return plies.length ? notas[Math.max(...plies)] : undefined;
}

/** Copia un bloque ya renderizado del capítulo, sin su botón de audio ni sus marcas. */
function copiar(origen: Element): Element {
  const copia = origen.cloneNode(true) as Element;
  copia.querySelectorAll('.escuchar-parrafo').forEach((boton) => boton.remove());
  copia.querySelectorAll('[id]').forEach((elemento) => elemento.removeAttribute('id'));
  for (const { name } of Array.from(copia.attributes)) {
    if (name === 'id' || name.startsWith('data-nota') || name.startsWith('data-lectura')) copia.removeAttribute(name);
  }
  return copia;
}

/**
 * En escritorio ancho, el comentario del libro a la jugada actual aparece en el margen derecho.
 * El texto no se duplica en los datos: se copia de los párrafos del capítulo que marca rehypeNotasDePartida.
 */
function Comentario({ clave }: { clave: string | undefined }) {
  const jugadas = useRef<HTMLDivElement>(null);
  const cuerpo = useRef<HTMLDivElement>(null);
  const cuerpoId = useId();
  const [vacio, setVacio] = useState(true);
  const [desborda, setDesborda] = useState(false);
  const [puedeBajar, setPuedeBajar] = useState(false);
  const medir = () => {
    const elemento = cuerpo.current;
    setDesborda(!!elemento && elemento.scrollHeight > elemento.clientHeight + 1);
    setPuedeBajar(!!elemento && elemento.scrollTop + elemento.clientHeight < elemento.scrollHeight - 1);
  };

  useEffect(() => {
    const elemento = cuerpo.current;
    if (!elemento) return;
    const linea = clave && document.querySelector(`[data-nota-jugadas="${clave}"] > strong`);
    jugadas.current?.replaceChildren(...(linea ? [copiar(linea)] : []));
    const parrafos = clave ? Array.from(document.querySelectorAll(`[data-nota="${clave}"]`), copiar) : [];
    elemento.replaceChildren(...parrafos);
    elemento.scrollTop = 0;
    setVacio(parrafos.length === 0);
    const observer = new ResizeObserver(medir);
    observer.observe(elemento);
    medir();
    return () => observer.disconnect();
  }, [clave]);

  return (
    <aside className={styles.comentario} aria-label="Comentario del libro" aria-live="polite">
      <header className={styles.comentarioEncabezado}>
        <Icon name="comment" size={22} />
        <div ref={jugadas} className={styles.comentarioJugadas} />
      </header>
      {vacio && <p className={styles.sinComentario}>Sin comentarios</p>}
      <div ref={cuerpo} id={cuerpoId} className={styles.comentarioTexto} onScroll={medir} hidden={vacio} />
      {desborda && !vacio && (
        <button
          type="button"
          className={styles.scrollMore}
          aria-label="Ver más comentario"
          aria-controls={cuerpoId}
          disabled={!puedeBajar}
          onClick={() => cuerpo.current?.scrollBy({
            top: cuerpo.current.clientHeight * 0.75,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          })}
        >
          <Icon name="chevronDown" size={24} />
        </button>
      )}
    </aside>
  );
}

function Planilla({ moves, ply, goTo }: {
  moves: readonly GameMove[];
  ply: number;
  goTo: (ply: number) => void;
}) {
  const list = useRef<HTMLOListElement>(null);
  const listId = useId();
  const [canScroll, setCanScroll] = useState(false);
  const updateScroll = () => {
    const element = list.current;
    setCanScroll(!!element && element.scrollTop + element.clientHeight < element.scrollHeight - 1);
  };

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const observer = new ResizeObserver(updateScroll);
    observer.observe(element);
    updateScroll();
    return () => observer.disconnect();
  }, [moves]);

  const rows: { moveNumber: number; plies: number[] }[] = [];
  moves.forEach((move, index) => {
    const row = rows[rows.length - 1];
    if (move.color === 'white' || !row) rows.push({ moveNumber: move.moveNumber, plies: [index] });
    else row.plies.push(index);
  });

  return (
    <div className={styles.movesPanel}>
      <ol ref={list} id={listId} className={styles.moves} aria-label="Jugadas" onScroll={updateScroll}>
        {rows.map(({ moveNumber, plies }) => (
          <li key={moveNumber} className={styles.moveRow}>
            <span className={styles.moveNumber}>{moveNumber}.</span>
            {moves[plies[0]!]!.color === 'black' && (
              <span className={styles.ellipsis} aria-label="Sin jugada de las blancas">…</span>
            )}
            {plies.map((index) => (
              <button
                key={index}
                type="button"
                className={styles.move}
                aria-current={ply === index + 1 ? 'step' : undefined}
                onClick={() => goTo(index + 1)}
              >
                <Jugada move={moves[index]!} showNumber={false} />
              </button>
            ))}
          </li>
        ))}
      </ol>
      <button
        type="button"
        className={styles.scrollMore}
        aria-label="Ver más jugadas"
        aria-controls={listId}
        disabled={!canScroll}
        onClick={() => {
          const element = list.current;
          element?.scrollBy({
            top: element.clientHeight * 0.75,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
          });
        }}
      >
        <Icon name="chevronDown" size={24} />
      </button>
    </div>
  );
}

export function PartidaDelLibro({ id, notas }: {
  id: string;
  /** JSON que agrega rehypeNotasDePartida: por línea, la media jugada donde empieza cada comentario. */
  notas?: string;
}) {
  const ejemplo = ejemplos[id];
  if (!ejemplo) throw new Error(`Ejemplo desconocido: ${id}`);

  const initialPly = ejemplo.diagramPly ?? 0;
  const [lineIndex, setLineIndex] = useState(0);
  const [ply, setPly] = useState(initialPly);
  const [playing, setPlaying] = useState(false);
  const line = ejemplo.lines[lineIndex]!;
  const { fens, moves } = useMemo(() => replayGame(line.moves, line.startFen ?? ejemplo.startFen), [line, ejemplo.startFen]);
  const current = moves[ply - 1];
  const notasDeLinea = useMemo(
    () => (notas ? (JSON.parse(notas) as Record<number, Record<number, string>>)[lineIndex] : undefined),
    [notas, lineIndex],
  );
  const total = moves.length;
  const goTo = (target: number) => {
    setPlaying(false);
    setPly(clampPly(target, total));
  };

  useEffect(() => {
    if (!playing || ply >= total) return;
    const timer = setTimeout(() => {
      setPly(ply + 1);
      if (ply + 1 === total) setPlaying(false);
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [playing, ply, total]);

  const togglePlay = () => {
    if (playing) {
      setPlaying(false);
    } else if (total > 0) {
      if (ply === total) setPly(0);
      setPlaying(true);
    }
  };

  return (
    <figure className={styles.figure}>
      <div
        className={styles.root}
        role="group"
        aria-label="Tablero y jugadas"
        tabIndex={0}
        onKeyDown={(event) => {
          const offset = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
          if (offset && !(event.target instanceof HTMLSelectElement)) {
            event.preventDefault();
            goTo(ply + offset);
          }
        }}
      >
        <div className={styles.boardColumn}>
          <Board fen={fens[ply]!} {...(current ? { lastMove: [current.from, current.to] as const } : {})} />
          <div className={styles.controls} role="group" aria-label="Controles de la partida">
            <button
              type="button"
              className={`${styles.button} ${styles.primary}`}
              onClick={togglePlay}
              aria-pressed={playing}
              disabled={total === 0}
            >
              {playing ? 'Pausar' : ply === total && total > 0 ? 'Repetir' : 'Reproducir'}
            </button>
            <div className={styles.stepper}>
              <button type="button" className={styles.button} onClick={() => goTo(0)} disabled={ply === 0} aria-label="Inicio">⏮</button>
              <button type="button" className={styles.button} onClick={() => goTo(ply - 1)} disabled={ply === 0} aria-label="Jugada anterior">◀</button>
              <button type="button" className={styles.button} onClick={() => goTo(ply + 1)} disabled={ply === total} aria-label="Jugada siguiente">▶</button>
              <button type="button" className={styles.button} onClick={() => goTo(total)} disabled={ply === total} aria-label="Final">⏭</button>
            </div>
          </div>
          {ejemplo.lines.length > 1 && (
            <label className={styles.variant}>
              Variante
              <select value={lineIndex} onChange={(event) => {
                setLineIndex(Number(event.currentTarget.value));
                goTo(initialPly);
              }}>
                {ejemplo.lines.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
              </select>
            </label>
          )}
        </div>
        <Planilla moves={moves} ply={ply} goTo={goTo} />
        <span className={styles.status} aria-live="polite">
          {current ? <Jugada move={current} /> : 'Posición inicial'}
        </span>
      </div>
      {notasDeLinea && <Comentario clave={claveEn(notasDeLinea, ply)} />}
      <figcaption className={diagram.caption}>{ejemplo.title}</figcaption>
    </figure>
  );
}
