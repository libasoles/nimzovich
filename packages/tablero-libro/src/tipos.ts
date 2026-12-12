/** Lo que el tablero fijo y la partida del libro saben de un ejemplo: cada libro registra los suyos y se los pasa por props. */
/** Una flecha del tablero fijo, por ejemplo hacia las casillas que el rey tenía a su alcance. */
export interface Flecha {
  from: string;
  to: string;
  /** Celeste (por defecto) para las alternativas; verde para la jugada que el libro sigue. */
  color?: 'celeste' | 'verde';
}

export interface Linea {
  title: string;
  moves: readonly string[];
  startFen?: string;
  /** Flechas que se dibujan en la posición que deja cada media jugada (0 es la de partida). */
  flechas?: Readonly<Record<number, readonly Flecha[]>>;
}

export interface Ejemplo {
  title: string;
  pdfPage: number;
  startFen?: string;
  diagramPly?: number;
  /** FEN impreso de un diagrama parcial o compuesto. */
  diagramFen?: string;
  lines: readonly Linea[];
}
