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
    title: 'Nimzovich – Aficionado',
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

  // Capítulo 3. La séptima y octava filas
  'lucha-por-h7': {
    title: 'Diagrama 28. Juegan negras. Lucha por la casilla "h7"',
    pdfPage: 35,
    startFen: 'r6k/2RR4/1r6/p7/1p6/nP4NP/6P1/7K b - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Rh6', 'Nf5', 'Rh5', 'g4', 'Rxh3+', 'Kg2', 'Rxb3', 'Rh7+', 'Kg8', 'Rcg7+', 'Kf8', 'Rh8#'] }],
  },
  'ataque-revolucionario': {
    title: 'Diagrama 29. Ataque revolucionario sobre "h7"',
    pdfPage: 35,
    startFen: 'r1r2bk1/2R3p1/7p/8/pp2N3/4Q3/6PK/8 w - - 0 1',
    lines: [
      { title: '1. ♘g3', moves: ['Ng3', 'a3', 'Nf5', 'a2', 'Qe5', 'a1=Q'] },
      { title: '1. ♘f6+ gxf6', moves: ['Nf6+', 'gxf6', 'Qe6+', 'Kh8', 'Qd7'] },
      // El impreso da 2...gxf6, que no saca al rey del jaque de 2.Dxh6+. La captura es 2...gxh6.
      { title: '1. ♘f6+ ♔h8', moves: ['Nf6+', 'Kh8', 'Qxh6+', 'gxh6', 'Rh7#'] },
    ],
  },
  'conquista-de-h7': {
    title: 'Diagrama 30. Conquista del objetivo ("h7")',
    pdfPage: 36,
    startFen: 'rr4k1/2R3pp/5p2/7Q/6P1/pq1P4/6PK/2R5 w - - 0 1',
    lines: [
      { title: '2… ♔h8', moves: ['Rxg7+', 'Kxg7', 'Rc7+', 'Kh8', 'Qxh7#'] },
      { title: '2… ♔f8', moves: ['Rxg7+', 'Kxg7', 'Rc7+', 'Kf8', 'Qh6+', 'Ke8', 'Qe3+', 'Kf8', 'Qe7+', 'Kg8', 'Qg7#'] },
    ],
  },
  'tomar-el-caballo-con-jaque': {
    title: 'Diagrama 30a',
    pdfPage: 36,
    startFen: 'r4rk1/5p2/5p2/5P1Q/3P4/4P3/8/5K1n w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Qg4+', 'Kh7', 'Qh3+', 'Kg7', 'Qg2+', 'Kh6', 'Qxh1+'] }],
  },
  'conquista-de-e7': {
    title: 'Diagrama 31. Conquista de la casilla "e7". Las blancas dan mate en cuatro',
    pdfPage: 36,
    startFen: 'r4kr1/1R5p/6b1/2p5/4p3/1P6/1P6/1K2Q3 w - - 0 1',
    lines: [
      { title: '1. ♕f1+', moves: ['Qf1+', 'Ke8', 'Qb5+', 'Kf8', 'Qxc5+', 'Ke8', 'Qe7#'] },
      { title: '1. ♕f2+?', moves: ['Qf2+', 'Ke8', 'Qxc5', 'e3+'] },
    ],
  },
  'primer-caso-especial': {
    title: 'Diagrama 32. Ejemplo del primer caso especial',
    pdfPage: 37,
    startFen: '7k/R5p1/4r3/1P6/8/1Q5b/3r4/7K w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Qxh3+', 'Rh6', 'Qxh6+', 'gxh6', 'b6'] }],
  },
  'tarrasch-lasker': {
    title: 'Diagrama 32a. Tarrasch – Lasker, Berlín 1918. Juegan negras',
    pdfPage: 37,
    startFen: '8/p2R2p1/5p1p/r6P/3Pk3/6P1/5K2/8 b - - 0 1',
    lines: [
      { title: '2. ♔f1?', moves: ['Ra2+', 'Kf1', 'a5', 'Rxg7', 'a4', 'Rg6', 'a3', 'Rxf6', 'Rb2'] },
      { title: '2. ♔e1!', moves: ['Ra2+', 'Ke1', 'a5', 'Kd1', 'a4', 'Kc1', 'a3', 'Kb1'] },
    ],
  },
  'romper-el-contacto': {
    title: 'Diagrama 34',
    pdfPage: 39,
    startFen: 'rr4k1/2RR4/5p2/3ppP2/2b5/7N/6PK/8 w - - 0 1',
    lines: [
      // El impreso da 3.Tdg7+, pero después de 1.Tg7+ y 2.Th7 la torre de "d7" ya está en "h7": vuelve a "g7" la de "c7".
      { title: '4… fxg5', moves: ['Rg7+', 'Kf8', 'Rh7', 'Kg8', 'Rcg7+', 'Kf8', 'Ng5', 'fxg5', 'f6'] },
      { title: '4… d4', moves: ['Rg7+', 'Kf8', 'Rh7', 'Kg8', 'Rcg7+', 'Kf8', 'Ng5', 'd4', 'Ne6+', 'Bxe6', 'fxe6', 'Re8', 'e7+', 'Rxe7', 'Rxe7'] },
    ],
  },
  'ganar-un-tiempo': {
    title: 'Diagrama 35',
    pdfPage: 40,
    startFen: 'r6k/nppp1RR1/8/4p3/8/8/p6K/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Rh7+', 'Kg8', 'Rfg7+', 'Kf8', 'Rxd7', 'Kg8', 'Rdg7+', 'Kf8', 'Rxc7', 'Kg8', 'Rcg7+', 'Kf8', 'Rxb7', 'Kg8', 'Rbg7+', 'Kf8', 'Rxa7', 'Rxa7', 'Rxa7'] },
      { title: '8. ♖xa7?', moves: ['Rh7+', 'Kg8', 'Rfg7+', 'Kf8', 'Rxd7', 'Kg8', 'Rdg7+', 'Kf8', 'Rxc7', 'Kg8', 'Rcg7+', 'Kf8', 'Rxb7', 'Kg8', 'Rxa7', 'a1=Q'] },
    ],
  },
  'nimzovich-bernstein': {
    title: 'Diagrama 36. Nimzovich – Bernstein, Vilnius 1912',
    pdfPage: 40,
    startFen: 'k6r/5p2/PR2p2P/4Pb2/1p6/4BK2/8/8 b - - 0 50',
    lines: [
      { title: 'Línea del libro', moves: ['Rf8', 'Rxb4', 'f6', 'Bc5', 'Rc8', 'exf6', 'Rxc5', 'f7', 'Rc8', 'Rb7', 'Bd3', 'Re7', 'Bb5', 'Kf4', 'Rh8', 'h7', 'Ba4', 'Ke5', 'Bb5', 'Kf6', 'e5', 'Kg7'] },
      { title: '52… ♖f7', moves: ['Rf8', 'Rxb4', 'f6', 'Bc5', 'Rf7', 'Rb7', 'Rxb7', 'axb7+', 'Kxb7', 'exf6'] },
      { title: '57. ♖e8', moves: ['Rf8', 'Rxb4', 'f6', 'Bc5', 'Rc8', 'exf6', 'Rxc5', 'f7', 'Rc8', 'Rb7', 'Bd3', 'Re7', 'Bb5', 'Re8', 'Bxe8', 'f8=Q', 'Bc6+'] },
    ],
  },
  'nimzovich-eliasstamm': {
    title: 'Diagrama 37. Nimzovich – Eliasstamm, Riga 1910',
    pdfPage: 41,
    startFen: '2q3r1/2r2knR/1Qpbp1pR/P2p1pP1/2pP1P2/2P1P3/1P3K2/2B5 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['a6', 'Qa8', 'b3', 'Rb8', 'Ba3', 'Rxb6', 'Bxd6', 'Rc8', 'Rxg7+', 'Kxg7', 'Be5+'] },
      { title: '4… ♕xa6', moves: ['a6', 'Qa8', 'b3', 'Rb8', 'Ba3', 'Rxb6', 'Bxd6', 'Qxa6', 'Be5', 'Ke8', 'Rh8+', 'Kd7', 'R6h7', 'Qa2+', 'Kg3', 'c5', 'Rxg7+', 'Kc6', 'Rxc7', 'Kb5', 'Rxc5+', 'Ka6', 'Ra8+'] },
      { title: '4… ♕g8 5. ♗xc7 ♖xa6', moves: ['a6', 'Qa8', 'b3', 'Rb8', 'Ba3', 'Rxb6', 'Bxd6', 'Qg8', 'Bxc7', 'Rxa6', 'bxc4'] },
      { title: '4… ♕g8 5. ♗xc7 cxb3', moves: ['a6', 'Qa8', 'b3', 'Rb8', 'Ba3', 'Rxb6', 'Bxd6', 'Qg8', 'Bxc7', 'cxb3', 'Bxb6', 'b2', 'Rxg7+', 'Qxg7', 'Rh1'] },
    ],
  },
  'movilidad-de-la-pieza-pantalla': {
    title: 'Diagrama 105',
    pdfPage: 114,
    startFen: '8/1k6/1p4p1/p2R3p/P7/4q3/1N4B1/r5BK w - - 0 1',
    lines: [
      { title: '1. ♖xa5+', moves: ['Rxa5+'] },
      { title: '1. ♖xh5+', moves: ['Rxh5+'] },
      { title: '1. ♖e5+', moves: ['Re5+'] },
      { title: '1. ♖d3+', moves: ['Rd3+'] },
      { title: '1. ♖d1+ ♔a7', moves: ['Rd1+', 'Ka7', 'Bxe3'] },
    ],
  },
  'molino-cambio-de-casilla': {
    title: 'Derecha',
    pdfPage: 114,
    startFen: '6k1/5p2/7Q/5B2/8/8/8/K7 w - - 0 1',
    lines: [
      { title: '2. ♗e4+', moves: ['Bh7+', 'Kh8', 'Be4+', 'Kg8'] },
      { title: '2. ♗b1+', moves: ['Bh7+', 'Kh8', 'Bb1+', 'Kg8', 'Bh7+', 'Kh8'] },
    ],
  },
  'molino-carniceria': {
    title: 'Diagrama 107. Carnicería, sacrificio conciliador y mate',
    pdfPage: 114,
    startFen: '4r1k1/5p2/R5BQ/5p2/4p3/3n4/b1n4K/br6 w - - 0 1',
    lines: [{
      title: 'Línea del libro',
      moves: ['Bh7+', 'Kh8', 'Bxf5+', 'Kg8', 'Bh7+', 'Kh8', 'Bxe4+', 'Kg8', 'Bh7+', 'Kh8', 'Bxd3+', 'Kg8', 'Bh7+', 'Kh8', 'Bxc2+', 'Kg8', 'Bh7+', 'Kh8', 'Bxb1+', 'Kg8', 'Rg6+', 'fxg6', 'Bxa2+'],
    }],
  },
  'molino-desviar-el-alfil': {
    title: 'Diagrama 108. Juegan blancas y ganan',
    pdfPage: 115,
    startFen: 'q5k1/5p2/7Q/r2b1B2/8/8/r2R3K/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Bh7+', 'Kh8', 'Bc2+', 'Kg8', 'Rg2+', 'Bxg2', 'Bh7+', 'Kh8', 'Bg6+', 'Kg8', 'Qh7+', 'Kf8', 'Qxf7#'] }],
  },
  'torre-lasker': {
    title: 'Diagrama 109. Torre – Lasker, Moscú 1925',
    pdfPage: 115,
    startFen: 'r3rnk1/pb3ppp/3pp3/q5BQ/3P4/N2R4/PP3PPP/4R1K1 w - - 0 21',
    lines: [
      { title: 'Línea del libro', moves: ['b4', 'Qf5', 'Rg3', 'h6', 'Nc4', 'Qd5', 'Ne3', 'Qb5', 'Bf6', 'Qxh5', 'Rxg7+', 'Kh8', 'Rxf7+', 'Kg8', 'Rg7+', 'Kh8', 'Rxb7+', 'Kg8', 'Rg7+', 'Kh8', 'Rg5+', 'Kh7', 'Rxh5', 'Kg6', 'Rh3', 'Kxf6', 'Rxh6+'] },
      { title: '21… ♕xb4', moves: ['b4', 'Qxb4', 'Rb1'] },
    ],
  },
  'doble-descubierto': {
    title: 'Diagrama 110. Doble descubierto',
    pdfPage: 116,
    startFen: '5rk1/5p2/6pQ/8/7B/5q2/8/6KR w - - 0 1',
    lines: [
      { title: '1. ♕h8+!', moves: ['Qh8+', 'Kxh8', 'Bf6+', 'Kg8', 'Rh8#'] },
      { title: '2… ♕xh1', moves: ['Qh7+', 'Kxh7', 'Bf6+', 'Qxh1+'] },
      { title: '2… ♕h5', moves: ['Qh7+', 'Kxh7', 'Bf6+', 'Qh5'] },
    ],
  },
  'doble-descubierto-mate-en-tres': {
    title: 'Las blancas dan mate en tres',
    pdfPage: 116,
    startFen: '4rrk1/5p1p/5Qp1/4N3/8/8/1B6/K7 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Qh8+', 'Kxh8', 'Nxf7+', 'Kg8', 'Nh6#'] }],
  },
  'bardeleben-nisnievich': {
    title: 'Diagrama 111. von Bardeleben – Nisnievich. Juegan negras y ganan',
    pdfPage: 116,
    startFen: '7k/2R3p1/7p/2q4n/4B3/P6P/1P3rP1/1Q4K1 b - - 0 1',
    lines: [
      { title: '1… ♖f1+!', moves: ['Rf1+', 'Kxf1', 'Ng3+', 'Ke1', 'Qe3+', 'Kd1', 'Qe2+', 'Kc1', 'Qe1+', 'Kc2', 'Qxe4+', 'Kc1', 'Ne2+'] },
      { title: '1… ♕xc7', moves: ['Qxc7'] },
      {
        title: '♖b8+?',
        startFen: '7k/1R4p1/7p/2q4n/4B3/P6P/1P3rP1/1Q4K1 w - - 0 1',
        moves: ['Rb8+', 'Rf8+'],
      },
    ],
  },
  'reti-tartakower': {
    title: 'Réti – Tartakower',
    pdfPage: 116,
    lines: [
      { title: 'Línea del libro', moves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nf6', 'Qd3', 'e5', 'dxe5', 'Qa5+', 'Bd2', 'Qxe5', 'O-O-O', 'Nxe4', 'Qd8+', 'Kxd8', 'Bg5+', 'Kc7', 'Bd8#'] },
      { title: '5… ♘xe4', moves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nf6', 'Qd3', 'Nxe4', 'Qxe4', 'Nd7'] },
      { title: '8… ♗e7', moves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nf6', 'Qd3', 'e5', 'dxe5', 'Qa5+', 'Bd2', 'Qxe5', 'O-O-O', 'Be7'] },
    ],
  },
  'nimzovich-ryckhoff': {
    title: 'Nimzovich – Ryckhoff',
    pdfPage: 117,
    lines: [
      { title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'd6', 'd4', 'Nxe4', 'd5', 'a6', 'Bd3', 'Nf6', 'dxc6', 'e4', 'Re1', 'd5', 'Be2', 'exf3', 'cxb7', 'Bxb7', 'Bb5#'] },
      { title: '10… exd3', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'd6', 'd4', 'Nxe4', 'd5', 'a6', 'Bd3', 'Ne7', 'Bxe4', 'f5', 'Bd3', 'e4', 'Re1', 'exd3', 'Qxd3'] },
      { title: '10… exf3', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'd6', 'd4', 'Nxe4', 'd5', 'a6', 'Bd3', 'Ne7', 'Bxe4', 'f5', 'Bd3', 'e4', 'Re1', 'exf3', 'Qxf3'] },
      { title: '11… fxe2', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'd6', 'd4', 'Nxe4', 'd5', 'a6', 'Bd3', 'Nf6', 'dxc6', 'e4', 'Re1', 'd5', 'Be2', 'exf3', 'cxb7', 'fxe2', 'bxa8=Q'] },
    ],
  },
};
