export interface Linea {
  title: string;
  moves: readonly string[];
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
};
