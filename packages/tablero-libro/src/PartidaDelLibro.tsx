import { useEffect, useId, useMemo, useRef, useState } from 'react';
import type { Ejemplo } from './tipos';
import { alIrA, irA, ultimaPosicion, type IrA } from './partidaEnlazada';
import { pausaAlTocar, type OpcionesPausaAlTocar } from 'lectura-libro';
import { OPCIONES_TOQUE_TABLERO } from './opcionesToque';
import styles from './PartidaDelLibro.module.css';
import { Board, Figurinas, type GameMove, Icon, Jugada, clampPly, replayGame } from 'widgets-libro-ajedrez';
import 'widgets-libro-ajedrez/boardTheme.css';

const AUTOPLAY_MS = 1400;

/** Clave del comentario vigente: el de la última línea de jugadas comentada hasta esta media jugada. */
function claveEn(notas: Readonly<Record<number, string>>, ply: number): string | undefined {
  const plies = Object.keys(notas).map(Number).filter((key) => key <= ply);
  return plies.length ? notas[Math.max(...plies)] : undefined;
}

/** Copia un bloque ya renderizado del capítulo, sin su botón de audio ni sus marcas. */
function copiar(origen: Element): Element {
  const copia = origen.cloneNode(true) as Element;
  copia.querySelectorAll('.escuchar-parrafo, .guia-lectura').forEach((elemento) => elemento.remove());
  copia.querySelectorAll('[id]').forEach((elemento) => elemento.removeAttribute('id'));
  for (const { name } of Array.from(copia.attributes)) {
    if (name === 'id' || name.startsWith('data-nota') || name.startsWith('data-lectura')) copia.removeAttribute(name);
  }
  return copia;
}

/**
 * En escritorio ancho, el comentario del libro a la jugada actual aparece en el margen derecho; sin comentario,
 * no aparece nada. No repite la línea de jugadas: son las que ya se ven en el tablero y en la planilla.
 * El texto no se duplica en los datos: se copia de los párrafos del capítulo que marca rehypeNotasDePartida.
 */
function Comentario({ clave }: { clave: string | undefined }) {
  const cuerpo = useRef<HTMLDivElement>(null);
  const texto = useRef<HTMLDivElement>(null);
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
    if (!elemento || !texto.current) return;
    const parrafos = clave ? Array.from(document.querySelectorAll(`[data-nota="${clave}"]`), copiar) : [];
    texto.current.replaceChildren(...parrafos);
    elemento.scrollTop = 0;
    setVacio(parrafos.length === 0);
    const observer = new ResizeObserver(medir);
    observer.observe(elemento);
    medir();
    return () => observer.disconnect();
  }, [clave]);

  return (
    <aside className={styles.comentario} aria-label="Comentario del libro" aria-live="polite" hidden={vacio}>
      <div ref={cuerpo} id={cuerpoId} className={styles.comentarioTexto} onScroll={medir}>
        {/* Flota a la derecha: solo le quita ancho al primer renglón. */}
        <span className={styles.comentarioIcono}><Icon name="comment" size={26} /></span>
        <div ref={texto} />
      </div>
      {desborda && (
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

export function PartidaDelLibro({ id, ejemplo, notas, lineaInicial = 0, opcionesToque = OPCIONES_TOQUE_TABLERO }: {
  id: string;
  /** El ejemplo registrado con ese id (el libro lo busca en su catálogo: así no viaja entero a la isla). */
  ejemplo: Ejemplo | undefined;
  opcionesToque?: OpcionesPausaAlTocar;
  /** Índice de la variante inicial en `lines`, desde cero. */
  lineaInicial?: number;
  /** JSON que agrega rehypeNotasDePartida: por línea, la media jugada donde empieza cada comentario. */
  notas?: string;
}) {
  if (!ejemplo) throw new Error(`Ejemplo desconocido: ${id}`);

  const initialPly = ejemplo.diagramPly ?? 0;
  const [lineIndex, setLineIndex] = useState(() => ejemplo.lines[lineaInicial] ? lineaInicial : 0);
  const [ply, setPly] = useState(() => clampPly(initialPly, ejemplo.lines[lineIndex]!.moves.length));
  const [playing, setPlaying] = useState(false);
  const line = ejemplo.lines[lineIndex]!;
  const { fens, moves } = useMemo(() => replayGame(line.moves, line.startFen ?? ejemplo.startFen), [line, ejemplo.startFen]);
  const current = moves[ply - 1];
  const notasDeLinea = useMemo(
    () => (notas ? (JSON.parse(notas) as Record<number, Record<number, string>>)[lineIndex] : undefined),
    [notas, lineIndex],
  );
  const total = moves.length;
  const goTo = (target: number, linea = lineIndex) => {
    setPlaying(false);
    // Avisa al tablero fijo, que la sigue si muestra esta partida.
    irA({ partida: id, linea, ply: clampPly(target, ejemplo.lines[linea]!.moves.length) });
  };

  // Las jugadas de la prosa (y el tablero fijo) mueven también este tablero. Si alguna lo movió antes de que se
  // hidratara (client:visible), arranca ahí.
  useEffect(() => {
    const seguir = (pedido: IrA | undefined) => {
      if (pedido?.partida !== id) return;
      setPlaying(false);
      setLineIndex(pedido.linea);
      setPly(pedido.ply);
    };
    seguir(ultimaPosicion(id));
    return alIrA(seguir);
  }, [id]);

  useEffect(() => {
    if (!playing || ply >= total) return;
    const timer = setTimeout(() => {
      setPly(ply + 1);
      if (ply + 1 === total) setPlaying(false);
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [playing, ply, total]);

  const botonPlay = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!playing) return;
    return pausaAlTocar(() => setPlaying(false), (tocado) => !!botonPlay.current?.contains(tocado), () => setPlaying(true), opcionesToque);
  }, [playing]);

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
              ref={botonPlay}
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
                goTo(initialPly, Number(event.currentTarget.value));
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
      <figcaption className={`${styles.caption} ${styles.pie}`}><Figurinas>{ejemplo.title}</Figurinas></figcaption>
    </figure>
  );
}
