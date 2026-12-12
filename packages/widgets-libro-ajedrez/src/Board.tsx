import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { Config } from 'chessground/config';
import type { DrawBrushes, DrawShape } from 'chessground/draw';
import type { Key } from 'chessground/types';
import { useEffect, useRef } from 'react';
import { playableMoves } from './playableMoves';
import { describePosition } from './describePosition';

export type MarkerKind = 'ok' | 'no' | 'hint';

export interface Marker {
  square: Key;
  kind: MarkerKind;
}

export interface BoardProps {
  /** Position, as a full FEN or just the piece-placement field. */
  fen: string;
  orientation?: 'white' | 'black';
  /** Columna a cuyo lado se separan dos posiciones impresas en un mismo tablero. */
  dividerAfterFile?: (typeof FILES)[number] | undefined;
  /** ✓ ✕ ? drawn over squares. */
  markers?: readonly Marker[];
  /** Numeración impresa en casillas, por ejemplo "c5:1 d5:2". */
  squareNumbers?: string | undefined;
  /** Flechas celestes de una casilla a otra, por ejemplo las jugadas que el libro deja libres. */
  arrows?: readonly (readonly [Key, Key, ('celeste' | 'verde')?])[] | undefined;
  /** Squares tinted as highlights. */
  highlights?: readonly Key[];
  /** Overrides the label generated from the position. */
  label?: string;
  /** Describes a position for screen readers; the default is Spanish (`describePosition`). */
  describir?: (fen: string) => string;
  /** Clase del contenedor del tablero: la del tema que el libro importa (`grau-board` con `boardTheme.css`). */
  clase?: string;
  /** Casillas que pulsan una vez (la prosa las cita) y, más suave, las que `alcance` suma; `n` cambia con cada pedido para reiniciar la animación. */
  pulso?: { casillas: readonly Key[]; alcance: readonly Key[]; n: number } | undefined;
  /** Last move played, tinted on the board. */
  lastMove?: readonly [Key, Key] | undefined;
  /** Makes the board playable for the side to move; `onMove` receives the squares played. */
  onMove?: (from: Key, to: Key) => void;
  /** Lets readers rearrange either color in an illustrative diagram. */
  freeMovement?: boolean;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;

/** Coordenadas dentro de las casillas (rango en la columna izquierda, columna abajo), con el color de cada casilla. */
function Coords({ orientation }: { orientation: 'white' | 'black' }) {
  const white = orientation === 'white';
  const ranks = white ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
  const files = white ? FILES : [...FILES].reverse();
  const leftFile = white ? 0 : 7;
  const bottomRank = white ? 1 : 8;
  // a1 es oscura: una casilla es oscura si archivo + fila (desde 0) es par.
  const tone = (file: number, rank: number) => ((file + rank - 1) % 2 === 0 ? 'dk' : 'lt');
  return (
    <div className="board-coords" aria-hidden="true">
      <div className="board-coords-ranks">
        {ranks.map((r) => (
          <span key={r} className={tone(leftFile, r)}>
            {r}
          </span>
        ))}
      </div>
      <div className="board-coords-files">
        {files.map((f) => (
          <span key={f} className={tone(FILES.indexOf(f), bottomRank)}>
            {f}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Celeste del resaltador de las frases destacadas, un poco más firme para que se lea como trazo sobre el tablero. */
const CELESTE = { key: 'celeste', color: '#4fa8d8', opacity: 0.85, lineWidth: 10 };
/** La jugada que el libro elige, frente a las alternativas celestes. */
const VERDE = { key: 'verde', color: '#3f9b5c', opacity: 0.9, lineWidth: 10 };

/** Las diagonales recorren casillas de un solo color; sobre las oscuras (pizarra azul) la flecha va en blanco. */
const BLANCA = { key: 'blanca', color: '#ffffff', opacity: 0.95, lineWidth: 10 };

function brushDeFlecha(orig: Key, dest: Key, brush: 'celeste' | 'verde'): string {
  const dx = Math.abs(orig.charCodeAt(0) - dest.charCodeAt(0));
  const dy = Math.abs(Number(orig[1]) - Number(dest[1]));
  const oscura = (orig.charCodeAt(0) - 97 + Number(orig[1]) - 1) % 2 === 0;
  return dx === dy && dx > 0 && oscura ? 'blanca' : brush;
}

const GLYPHS: Record<MarkerKind, string> = { ok: '✓', no: '✕', hint: '?' };

function markerShape({ square, kind }: Marker): DrawShape {
  return {
    orig: square,
    customSvg: {
      center: 'orig',
      html: `<svg viewBox="0 0 100 100" class="marker-${kind}"><rect class="marker-fill" x="0" y="0" width="100" height="100"/><rect class="marker-ring" x="2.4" y="2.4" width="95.2" height="95.2"/><text class="marker-glyph" x="50" y="53">${GLYPHS[kind]}</text></svg>`,
    },
  };
}

/** The only integration point with chessground: static, legal moves, or free exploration. */
const NONE: readonly never[] = [];

/** Piece slide duration; also applies to read-only boards (e.g. game replay). */
export const ANIMATION_MS = 350;

export function Board({ fen, orientation = 'white', dividerAfterFile, squareNumbers = '', markers = NONE, arrows = NONE, highlights = NONE, label, describir = describePosition, clase = 'grau-board', lastMove, pulso, onMove, freeMovement = false }: BoardProps) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<Api | null>(null);

  const onMoveRef = useRef(onMove);
  onMoveRef.current = onMove;

  const config = (): Config => {
    const playable = onMove && !freeMovement ? playableMoves(fen) : null;
    const interactive = freeMovement || !!playable;
    const custom = new Map<Key, string>(highlights.map((sq) => [sq, 'highlight']));
    // Chessground marca origen y destino con la misma clase; el origen lleva además la trama.
    if (lastMove) {
      const from = lastMove[0];
      // a1 es oscura: las casillas oscuras tienen columna y fila de igual paridad.
      const dark = (from.charCodeAt(0) - 97 + Number(from[1]) - 1) % 2 === 0;
      custom.set(from, [custom.get(from), 'last-from', dark ? 'last-from-dark' : ''].filter(Boolean).join(' '));
    }
    if (pulso) {
      const par = pulso.n % 2 ? 'a' : 'b';
      // a1 es oscura; el pulso lleva el tono de su casilla (durazno sobre la arena, más intenso sobre la pizarra).
      const oscura = (casilla: Key) => ((casilla.charCodeAt(0) - 97 + Number(casilla[1]) - 1) % 2 === 0 ? 'pulso-oscura' : '');
      for (const casilla of pulso.alcance) custom.set(casilla, [custom.get(casilla), `alcance-${par}`, oscura(casilla)].filter(Boolean).join(' '));
      for (const casilla of pulso.casillas) custom.set(casilla, [custom.get(casilla), `pulso-${par}`, oscura(casilla)].filter(Boolean).join(' '));
    }
    return {
      fen,
      orientation,
      coordinates: false,
      viewOnly: !interactive,
      animation: { enabled: true, duration: ANIMATION_MS },
      lastMove: lastMove ? [...lastMove] : [],
      turnColor: playable?.color ?? 'white',
      movable: {
        free: freeMovement,
        color: freeMovement ? 'both' : playable?.color ?? 'white',
        dests: playable?.dests ?? new Map(),
        showDests: true,
        events: { after: (from, to) => onMoveRef.current?.(from, to) },
      },
      draggable: { enabled: interactive },
      selectable: { enabled: interactive },
      highlight: { lastMove: !!lastMove, check: false, custom },
      drawable: { enabled: false, visible: true, autoShapes: [...markers.map(markerShape), ...arrows.map(([orig, dest, brush = 'celeste']): DrawShape => ({ orig, dest, brush: brushDeFlecha(orig, dest, brush) }))], brushes: { celeste: CELESTE, verde: VERDE, blanca: BLANCA } as unknown as DrawBrushes },
    };
  };

  useEffect(() => {
    if (!host.current) return;
    api.current = Chessground(host.current, config());
    // Chessground redondea el tablero hacia abajo a casillas de píxeles físicos enteros; el borde,
    // las coordenadas y el divisor se ajustan a ese tamaño real (ver boardTheme.css).
    const root = host.current;
    const frame = root.parentElement;
    const observer = new ResizeObserver(() => sync());
    const sync = () => {
      const container = root.querySelector('cg-container');
      if (frame && container) frame.style.setProperty('--cg-size', `${container.getBoundingClientRect().width}px`);
    };
    const observar = () => {
      observer.disconnect();
      const container = root.querySelector('cg-container');
      if (container) observer.observe(container);
      sync();
    };
    observar();
    // Al volver a la pestaña (o desde el historial), Chrome a veces no repinta el tablero: se rehace.
    // redrawAll reemplaza cg-container, así que se vuelve a observar el nuevo.
    const repintar = () => {
      if (document.visibilityState !== 'visible' || !api.current) return;
      api.current.redrawAll();
      observar();
    };
    document.addEventListener('visibilitychange', repintar);
    window.addEventListener('pageshow', repintar);
    return () => {
      document.removeEventListener('visibilitychange', repintar);
      window.removeEventListener('pageshow', repintar);
      observer.disconnect();
      api.current?.destroy();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    api.current?.set(config());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, orientation, markers, arrows.flat().join(), highlights, lastMove, pulso?.casillas.join(), pulso?.alcance.join(), pulso?.n, !!onMove, freeMovement]);

  const fileBoundary = dividerAfterFile === undefined ? undefined : FILES.indexOf(dividerAfterFile) + 1;
  const dividerPosition = fileBoundary === undefined ? undefined : (orientation === 'white' ? fileBoundary : 8 - fileBoundary) * 12.5;

  const numbers = Array.from(squareNumbers.matchAll(/(?:^|\s)([a-h])([1-8]):(\d+)(?=\s|$)/g));
  const positionLabel = describir(fen);
  const numbersLabel = numbers.map(([, file, rank, number]) => `${file}${rank} (${number})`).join(', ');

  return (
    <div className={clase} role="img" aria-label={label ?? (numbersLabel ? `${positionLabel} Numeración de casillas: ${numbersLabel}.` : positionLabel)}>
      <div ref={host} aria-hidden="true" />
      <div className="board-overlay" aria-hidden="true">
        {dividerPosition !== undefined && <span className="board-divider" style={{ left: `${dividerPosition}%` }} />}
        {numbers.map(([, file, rank, number]) => {
          const column = file!.charCodeAt(0) - 'a'.charCodeAt(0);
          const row = Number(rank) - 1;
          const white = orientation === 'white';
          const left = ((white ? column : 7 - column) + 0.5) * 12.5;
          const top = ((white ? 7 - row : row) + 0.5) * 12.5;
          return <span key={`${file}${rank}`} className="board-square-number" style={{ left: `${left}%`, top: `${top}%` }}>{number}</span>;
        })}
        <Coords orientation={orientation} />
      </div>
    </div>
  );
}
