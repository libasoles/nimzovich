import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Chess } from "chessops/chess";
import { makeFen, parseFen } from "chessops/fen";
import { parseSquare } from "chessops/util";
import type { Move } from "chessops/types";
import type { Key } from "chessground/types";
import { orientationFromText } from "./orientationFromText";
import styles from "./Diagram.module.css";
import { Board, type BoardProps, Figurinas, Icon } from '../../../packages/widgets-libro-ajedrez/src/index';
import '../../../packages/widgets-libro-ajedrez/src/boardTheme.css';

export interface DiagramProps extends BoardProps {
  /** Caption shown under the board (e.g. «Diagrama 3»). */
  caption?: ReactNode;
  /** True when the position was transcribed from the book and not yet checked. */
  unverified?: boolean;
  /** Muestra el botón para fijar el tablero en pantalla (no tiene sentido en los índices). */
  pinnable?: boolean;
}

/** Posición resultante de jugar `from`→`to` (legal) sobre `fen`; null si no se puede calcular. */
function advance(fen: string, from: Key, to: Key): string | null {
  const setup = parseFen(fen.includes(" ") ? fen : `${fen} w - - 0 1`);
  if (setup.isErr) return null;
  const pos = Chess.fromSetup(setup.value);
  if (pos.isErr) return null;
  const f = parseSquare(from);
  let t = parseSquare(to);
  if (f === undefined || t === undefined) return null;
  const piece = pos.value.board.get(f);
  // Chessground informa el enroque como rey a dos casillas; chessops lo espera como rey sobre la torre.
  if (piece?.role === "king" && Math.abs((f & 7) - (t & 7)) === 2) {
    t = (t & 7) > (f & 7) ? (f & ~7) | 7 : f & ~7;
  }
  const promotion =
    piece?.role === "pawn" && (t >> 3 === 0 || t >> 3 === 7)
      ? ("queen" as const)
      : undefined;
  const move: Move = promotion
    ? { from: f, to: t, promotion }
    : { from: f, to: t };
  if (!pos.value.isLegal(move)) return null;
  pos.value.play(move);
  return makeFen(pos.value.toSetup());
}

/** Posición del libro. El juego libre requiere piezas de ambos colores. */
export function Diagram({
  caption,
  unverified = false,
  pinnable = true,
  freeMovement: _free,
  onMove,
  orientation,
  ...board
}: DiagramProps) {
  const [state, setState] = useState({ base: board.fen, fen: board.fen });
  const fen = state.base === board.fen ? state.fen : board.fen;
  const figureRef = useRef<HTMLElement>(null);
  const placeholderRef = useRef<HTMLDivElement>(null);
  // Se fija arriba o abajo del viewport según en qué mitad esté el tablero al pinearlo, y queda ahí
  // (position: fixed) hasta soltarlo, se scrollee hacia donde se scrollee. Un hueco del mismo alto
  // ocupa su lugar en el texto para que la lectura no salte.
  const [pin, setPin] = useState<{ side: "top" | "bottom"; height: number } | null>(null);
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);
  const togglePin = () => {
    if (pin) return setPin(null);
    const rect = figureRef.current?.getBoundingClientRect();
    if (!rect) return;
    const center = rect.top + rect.height / 2;
    setPin({ side: center > window.innerHeight / 2 ? "bottom" : "top", height: rect.height });
  };
  useLayoutEffect(() => {
    if (!pin) return setBox(null);
    const measure = () => {
      const r = placeholderRef.current?.getBoundingClientRect();
      if (r) setBox({ left: r.left, width: r.width });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pin]);
  const pinned = pin?.side ?? null;
  const pinnedStyle: CSSProperties | undefined =
    pin && box ? { left: box.left, width: box.width } : undefined;
  const setup = parseFen(board.fen);
  const canPlay = setup.isOk && Chess.fromSetup(setup.value).isOk;
  const moved = fen !== board.fen;
  const handleMove: NonNullable<BoardProps["onMove"]> = (from, to) => {
    const next = advance(fen, from, to);
    if (next) setState({ base: board.fen, fen: next });
    onMove?.(from, to);
  };
  return (
    <>
    {pin && (
      <div
        ref={placeholderRef}
        className={styles.placeholder}
        style={{ height: pin.height }}
        aria-hidden="true"
      />
    )}
    <figure
      ref={figureRef}
      className={styles.figure}
      data-unverified={unverified || undefined}
      data-pinned={canPlay ? pinned ?? undefined : undefined}
      style={pinnedStyle}
    >
      {canPlay && (
        <div className={styles.bar}>
          <span className={styles.mode}>Juego libre</span>
          <span className={styles.actions}>
            {pinnable && (
            <button
              type="button"
              className={styles.iconButton}
              title={pinned ? "Soltar tablero" : "Fijar tablero"}
              aria-label={pinned ? "Soltar tablero" : "Fijar tablero"}
              aria-pressed={pinned !== null}
              onClick={togglePin}
            >
              <Icon name={pinned ? "pinOff" : "pin"} size={18} />
            </button>
            )}
            {moved && (
              <button
                type="button"
                className={styles.iconButton}
                title="Restablecer posición"
                aria-label="Restablecer posición"
                onClick={() => setState({ base: board.fen, fen: board.fen })}
              >
                <Icon name="reset" size={18} />
              </button>
            )}
          </span>
        </div>
      )}
      <Board
        {...board}
        fen={fen}
        orientation={orientation ?? orientationFromText(caption) ?? "white"}
        {...(canPlay ? { onMove: handleMove } : {})}
      />
      {(caption || unverified) && (
        <figcaption className={styles.caption}>
          <Figurinas>{caption}</Figurinas>
          {unverified && <em> (posición por verificar)</em>}
        </figcaption>
      )}
    </figure>
    </>
  );
}
