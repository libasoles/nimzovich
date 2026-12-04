export interface Linea {
  title: string;
  moves: readonly string[];
  startFen?: string;
}

export interface Ejemplo {
  title: string;
  pdfPage: number;
  startFen?: string;
  diagramPly?: number;
  lines: readonly Linea[];
}

export const ejemplos: Readonly<Record<string, Ejemplo>> = {
  'desarrollo-sin-peones': {
    title: 'Desarrollo sin avance de peones',
    pdfPage: 13,
    lines: [{ title: 'Línea del libro', moves: ['Nf3', 'Nc6', 'e3', 'e5', 'Nc3', 'Nf6', 'Bc4', 'd5', 'Bb3', 'd4'] }],
  },
  'nimzovich-aficionado': {
    title: 'Nimzovich – Aficionado',
    pdfPage: 13,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/P7/1PPPPPPP/1NBQKBNR w Kkq - 0 1',
    lines: [{
      title: 'Línea del libro',
      moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd4', 'exd4', 'cxd4', 'Bb6', 'd5', 'Ne7', 'e5', 'Ne4', 'd6', 'cxd6', 'exd6', 'Nxf2', 'Qb3', 'Nxh1', 'Bxf7+', 'Kf8', 'Bg5'],
    }],
  },
  'ganancia-de-tiempo': {
    title: 'Diagrama 3. Típica ganancia de tiempo',
    pdfPage: 14,
    diagramPly: 5,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3'] }],
  },
  'diagrama-4': {
    title: 'Diagrama 4. Juegan blancas',
    pdfPage: 15,
    diagramPly: 2,
    lines: [{ title: 'Posición del libro', moves: ['e4', 'd5'] }],
  },
  'el-cambio': {
    title: 'El cambio como medio para ganar tiempo',
    pdfPage: 15,
    diagramPly: 5,
    lines: [
      { title: '3… Dxd5', moves: ['d4', 'd5', 'c4', 'Nf6', 'cxd5', 'Qxd5', 'Nc3'] },
      { title: '3… Cxd5', moves: ['d4', 'd5', 'c4', 'Nf6', 'cxd5', 'Nxd5', 'e4'] },
    ],
  },
  'liquidacion': {
    title: 'Diagrama 5. ¿Cómo liquidan las negras?',
    pdfPage: 16,
    diagramPly: 11,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Bb4', 'Bd2', 'Bxc3', 'Bxc3', 'exd4', 'Nxd4', 'Nf6'] }],
  },
  'aliviar-la-tension': {
    title: 'Diagrama 6. Juegan negras. Deben liquidar para aliviar la tensión, pero ¿cómo?',
    pdfPage: 16,
    diagramPly: 7,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'd5', 'Bb5', 'dxe4', 'Nxe5', 'Bd7', 'Bxc6', 'Bxc6', 'O-O', 'Bd6', 'Nxc6', 'bxc6', 'Nc3', 'f5'] }],
  },
  'puesto-central': {
    title: 'Diagrama 7. ¿Adónde deben jugar las negras el caballo?',
    pdfPage: 18,
    diagramPly: 7,
    lines: [
      { title: '5… d5', moves: ['e4', 'e5', 'd4', 'exd4', 'c3', 'Nf6', 'e5', 'Ne4', 'Bd3', 'd5', 'cxd4', 'Nc6', 'Nf3', 'Bg4'] },
      { title: '5… Cc5?', moves: ['e4', 'e5', 'd4', 'exd4', 'c3', 'Nf6', 'e5', 'Ne4', 'Bd3', 'Nc5', 'cxd4', 'Nxd3', 'Qxd3'] },
    ],
  },
  'caballo-a-la-banda': {
    title: 'Diagrama 8. ¿Adónde debe jugar el caballo negro?',
    pdfPage: 18,
    diagramPly: 7,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'e5', 'f4', 'exf4', 'Nf3', 'Nf6', 'e5', 'Nh5', 'd4', 'd5'] }],
  },
  'conservar-el-centro': {
    title: 'Diagrama 9. Juegan negras',
    pdfPage: 19,
    diagramPly: 7,
    lines: [
      { title: '4… d6', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Be7', 'd4', 'd6', 'dxe5', 'dxe5'] },
      { title: '4… Af6?', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Be7', 'd4', 'Bf6', 'dxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'f4'] },
    ],
  },
  'avance-del-peon-e': {
    title: 'Diagrama 10. La lucha en torno al peón de e4 y su eventual avance a e5',
    pdfPage: 20,
    diagramPly: 20,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'd6', 'Be2', 'Nf6', 'Nc3', 'Be7', 'O-O', 'O-O', 'f4', 'Re8', 'Be3', 'Bf8', 'Bf3', 'Bd7'] }],
  },
  'lee-nimzovich': {
    title: 'Diagrama 11. Lee – Nimzovich, Ostende 1907',
    pdfPage: 20,
    diagramPly: 13,
    lines: [{
      title: 'Línea del libro',
      // La línea de la página imprime 8.cxd5. El enunciado y la posición confirman 8.cxd4.
      moves: ['d4', 'Nf6', 'Nf3', 'd6', 'Nbd2', 'Nbd7', 'e4', 'e5', 'c3', 'Be7', 'Bc4', 'O-O', 'O-O', 'exd4', 'cxd4', 'd5', 'Bd3', 'dxe4', 'Nxe4', 'Nxe4', 'Bxe4', 'Nf6', 'Bd3', 'Nd5', 'a3', 'Bf6'],
    }],
  },
  'nimzovich-yates': {
    title: 'Nimzovich – Yates, Baden-Baden 1925',
    pdfPage: 21,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'Nc6', 'Nf3', 'Nf6', 'Nc3', 'd5', 'exd5', 'Nxd5', 'd4', 'Bf5', 'a3', 'g6', 'Bc4', 'Nb6', 'Ba2', 'Bg7', 'Be3', 'e5', 'Qe2', 'O-O', 'dxe5', 'Bg4'] }],
  },
  'gambito-central': {
    title: 'Diagrama 12. Juegan negras',
    pdfPage: 21,
    diagramPly: 5,
    lines: [
      { title: '3… Cc6', moves: ['e4', 'e5', 'd4', 'exd4', 'c3', 'Nc6', 'cxd4', 'd5'] },
      { title: '3… c6', moves: ['e4', 'e5', 'd4', 'exd4', 'c3', 'c6', 'cxd4', 'd5'] },
    ],
  },
  'dos-caballos': {
    title: 'Defensa de los dos Caballos',
    pdfPage: 22,
    diagramPly: 7,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6', 'c3', 'Nxe4'] }],
  },
  'eliminar-un-peon-central': {
    title: 'Diagrama 13. La captura del peón central',
    pdfPage: 22,
    diagramPly: 6,
    lines: [{ title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Bc5', 'Nxe5', 'Nxe5', 'd4'] }],
  },
  'diagrama-15': {
    title: 'Diagrama 15. Si las negras juegan …♗xe3, abrirán la columna "f" para las blancas',
    pdfPage: 24,
    startFen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NPBN2/PPP2PPP/R2QK2R b KQkq - 0 1',
    diagramPly: 0,
    lines: [{ title: '…♗xe3', moves: ['Bxe3', 'fxe3'] }],
  },
  'thomas-alekhine': {
    title: 'Diagrama 15a. Juegan blancas',
    pdfPage: 24,
    startFen: 'r4rk1/pb2ppbp/1pq3p1/2pn4/3n1P2/3PNN2/PPP3PP/R1BBQR1K w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Nxd4', 'cxd4', 'Nxd5', 'Qxd5', 'Bf3', 'Qd7', 'Bxb7', 'Qxb7', 'c4', 'dxc3'] }],
  },
  'diagrama-16': {
    title: 'Diagrama 16. El objetivo de ataque es la casilla "h6"',
    pdfPage: 25,
    startFen: 'r1bqk2r/ppp2ppp/2np1n2/2b1p3/2B1P3/2NPBN2/PPP2PPP/R2QK2R b KQkq - 0 1',
    diagramPly: 5,
    lines: [{ title: 'Línea del libro', moves: ['Bb6', 'Qd2', 'O-O', 'O-O-O', 'h6'] }],
  },
  'diagrama-17': {
    title: 'Diagrama 17. Catástrofe en la columna "h"',
    pdfPage: 25,
    startFen: '1q5k/1p4p1/2p3P1/8/8/8/1P6/1KQ5 w - - 0 1',
    lines: [
      { title: 'Dama negra en b8', moves: ['Qh1+', 'Kg8', 'Qh7+', 'Kf8', 'Qh8+', 'Ke7', 'Qxb8'] },
      {
        title: 'Dama negra en d7',
        startFen: '7k/1p1q2p1/2p3P1/8/8/8/1P6/1KQ5 w - - 0 1',
        moves: ['Qh1+', 'Kg8', 'Qh7+', 'Kf8', 'Qh8+', 'Ke7', 'Qxg7+', 'Ke6', 'Qxd7+', 'Kxd7', 'g7'],
      },
    ],
  },
  'diagrama-19': {
    title: 'Diagrama 19. Columna "h". Ataque gradual (progresivo) contra "h6"',
    pdfPage: 27,
    startFen: 'rr4k1/8/7p/ppbPp1p1/4P1P1/6N1/PP1R4/1K2R3 w - - 0 1',
    lines: [{
      title: 'Línea del libro',
      moves: ['Rh2', 'Kh7', 'Reh1', 'Bf8', 'Nf5', 'Rb6', 'd6', 'Bxd6', 'Rxh6+', 'Kg8', 'Rh8+', 'Kf7', 'R1h7+', 'Kf6', 'Rg7'],
    }],
  },
  'diagrama-21': {
    title: 'Diagrama 21. ¿Cómo actúan, en este ejemplo, los ataques evolutivo y revolucionario?',
    pdfPage: 28,
    startFen: 'r1r3k1/pp3p1p/4nBpR/8/8/2P2P2/1P3KP1/R7 w - - 0 1',
    lines: [
      { title: 'Ataque evolutivo', moves: ['Rah1', 'Nf8', 'Be7'] },
      { title: 'Ataque revolucionario', moves: ['Rxh7', 'Kxh7', 'Rh1+', 'Kg8', 'Rh8#'] },
    ],
  },
  'diagrama-24': {
    title: 'Diagrama 24. Las blancas establecen un puesto avanzado en la columna "d"',
    pdfPage: 30,
    startFen: 'r4rk1/ppp2ppp/3p2n1/8/4P3/2N5/PPP2PPP/2KRR3 w - - 0 1',
    lines: [
      { title: '1… c6', moves: ['Nd5', 'c6', 'Nc3'] },
      // Ambas torres pueden ir a c8. Se usa la de a8 para reproducir la jugada impresa.
      { title: '1… ♖c8', moves: ['Nd5', 'Rac8'] },
      { title: 'Peón blanco en d3', startFen: 'r4rk1/ppp2ppp/3p2n1/8/4P3/2NP4/PPP2PPP/2KRR3 w - - 0 1', moves: ['Nd5', 'c6', 'Nc3'] },
      { title: 'Peón blanco en e3', startFen: 'r4rk1/ppp2ppp/3p2n1/8/8/2N1P3/PPP2PPP/2KRR3 w - - 0 1', moves: ['Nd5', 'c6', 'Nc3', 'd5'] },
    ],
  },
  'diagrama-25': {
    title: 'Diagrama 25. La ocupación del puesto avanzado debe hacerse con ♖g6, y no con ♘g6',
    pdfPage: 31,
    startFen: '3k2rr/ppp5/3p1p1p/4pP1P/3pP2N/3P3P/PPP5/2KR2R1 w - - 0 1',
    lines: [
      { title: '1. ♖g6!', moves: ['Rg6', 'Rxg6', 'hxg6', 'Rg8', 'Rg1'] },
      { title: '1. ♖g2?', moves: ['Rg2', 'Rxg2', 'Nxg2', 'Rg8'] },
      { title: '1. ♖g4?', moves: ['Rg4', 'Rxg4', 'hxg4', 'Rg8', 'Ng6'] },
    ],
  },
  'nimzovich-aficionado-columnas': {
    title: 'Diagrama 26. Nimzovich – Aficionado',
    pdfPage: 32,
    // El impreso sitúa el peón en e4. Se parte de e3 para poder reproducir 8.e4.
    startFen: 'r6r/pppbk1p1/2p2pP1/5P2/8/4P3/PPP1N3/2KR3R w - - 0 1',
    lines: [
      {
        title: 'Línea del libro',
        moves: ['Nf4', 'Rag8', 'Rh7', 'Be8', 'Rdh1', 'Rxh7', 'gxh7', 'Rh8', 'Ng6+', 'Bxg6', 'fxg6', 'Ke6', 'Rh5', 'b6', 'e4', 'c5', 'a4', 'a5', 'b3', 'c6', 'Kd2', 'Kd6', 'Ke3', 'Ke6', 'Kf4', 'Kd6', 'Kf5', 'Ke7', 'e5', 'fxe5', 'Kxe5', 'Kd7', 'Rf5'],
      },
      { title: '4. ♖xh7', moves: ['Nf4', 'Rag8', 'Rh7', 'Be8', 'Rdh1', 'Rxh7', 'Rxh7', 'Kf8', 'Nh5'] },
    ],
  },
};
