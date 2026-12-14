import type { Ejemplo, Flecha, Linea } from 'tablero-libro/nucleo';
export type { Ejemplo, Flecha, Linea };

const avanceDelPeonC = ['c5', 'Kc7', 'Kd5', 'Kd7', 'c6+', 'Kc7', 'Kc5', 'Kc8', 'Kd6', 'Kd8', 'c7+', 'Kc8', 'Kc6'];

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
  'diagrama-22': {
    title: 'Diagrama 22. El ejemplo más simple de avance restringido en una columna, seguido del traslado de la torre a otra columna: 1. ♖f5xb5-b7',
    pdfPage: 29,
    startFen: '1b3r2/5pk1/8/1p6/1P6/1B6/P5K1/5R2 w - - 0 1',
    diagramPly: 0,
    lines: [
      // El libro no da la respuesta negra: la línea salta a «Txb5» y «Tb7» con `w:`.
      { title: '1. ♖f5', moves: ['Rf5', 'w:Rxb5', 'w:Rb7'] },
      { title: '1. ♖xf7+', moves: ['Rxf7+'] },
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
  // Diagrama 27 (juegan negras): el libro nombra «...♖c8» (Ta8-c8) sin número, como primera jugada desde esta posición.
  'diagrama-27': {
    title: 'Diagrama 27. La séptima fila',
    pdfPage: 35,
    startFen: 'r5k1/p1pR2pp/1p6/8/8/8/PPP3PP/2K5 b - - 0 1',
    lines: [{ title: '...♖c8', moves: ['Rc8'] }],
  },
  // «Después de ...♖c8 (…) un alfil en "f1" (en lugar de "g3"), en cuyo caso, con ♗a6 se desplazaría la pieza defensora»:
  // la posición tras ...♖c8 con un alfil blanco añadido en f1. El libro no la dibuja.
  'esquema-diagrama-27-alfil-f1': {
    title: 'Posición esquemática',
    pdfPage: 35,
    startFen: '2r3k1/p1pR2pp/1p6/8/8/8/PPP3PP/2K2B2 w - - 0 1',
    lines: [{ title: '♗a6', moves: ['Ba6'] }],
  },
  // «Supongamos que las blancas tuviesen un alfil en "g3" y las negras un caballo en "g6", entonces se habría logrado el
  // propósito»: la misma posición tras ...♖c8 con esas dos piezas añadidas. El libro no juega nada desde ella.
  'esquema-diagrama-27-alfil-g3': {
    title: 'Posición esquemática',
    pdfPage: 35,
    startFen: '2r3k1/p1pR2pp/1p4n1/8/8/6B1/PPP3PP/2K5 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'lucha-por-h7': {
    title: 'Diagrama 28. Juegan negras. Lucha por la casilla "h7"',
    pdfPage: 35,
    startFen: 'r6k/2RR4/1r6/p7/1p6/nP4NP/6P1/7K b - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Rh6', 'Nf5', 'Rh5', 'g4', 'Rxh3+', 'Kg2', 'Rxb3', 'Rh7+', 'Kg8', 'Rcg7+', 'Kf8', 'Rh8#'] }],
  },
  'ataque-revolucionario': {
    title: 'Diagrama 29. Ataque revolucionario sobre "h7"',
    pdfPage: 35,
    startFen: 'rr3bk1/2R3p1/7p/8/pp2N3/4Q3/6PK/8 w - - 0 1',
    lines: [
      { title: '1. ♘g3', moves: ['Ng3', 'a3', 'Nf5', 'a2', 'Qe5', 'a1=Q'] },
      { title: '1. ♘f6+ gxf6', moves: ['Nf6+', 'gxf6', 'Qe6+', 'Kh8', 'Qd7'] },
      // El impreso da 2...gxf6, que no saca al rey del jaque de 2.Dxh6+. La captura es 2...gxh6.
      { title: '1. ♘f6+ ♔h8', moves: ['Nf6+', 'Kh8', 'Qxh6+', 'gxh6', 'Rh7#'] },
    ],
  },
  // «Sería más fácil de no existir el peón blanco de "g4"»: el diagrama 30 (rr4k1/2R3pp/5p2/7Q/6P1/pq1P4/6PK/2R5) sin ese peón.
  // El impreso da 1. ♕g4 g6 2. ♕h5 h5 3. ♕xf6, que no se puede jugar: con la dama en "h5" el peón negro no llega a "h5". La
  // única continuación que lleva la dama a "f6" es 2. ♕h4 h5 3. ♕xf6.
  'esquema-diagrama-30-sin-g4': {
    title: 'Posición esquemática',
    pdfPage: 36,
    startFen: 'rr4k1/2R3pp/5p2/7Q/8/pq1P4/6PK/2R5 w - - 0 1',
    lines: [{ title: '1. ♕g4', moves: ['Qg4', 'g6', 'Qh4', 'h5', 'Qxf6'] }],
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
      // «1. ♕h4 … por 1… e3+ y 2… ♖a1++»: el libro omite 2. ♔c1, la única jugada legal tras el jaque del alfil.
      { title: '1. ♕h4?', moves: ['Qh4', 'e3+', 'Kc1', 'Ra1#'] },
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
      // El libro deja libre la jugada del rey («1. ♖d1+ ♔~ 2. ♗xe3»): se elige «a7». Tras 1. ♖d1+ puede ir también a «a6», «b8»,
      // «c7» y «c8»: flechas celestes a esas y verde a la elegida.
      {
        title: '1. ♖d1+ ♔a7',
        moves: ['Rd1+', 'Ka7', 'Bxe3'],
        flechas: { 1: [{ from: 'b7', to: 'a6' }, { from: 'b7', to: 'b8' }, { from: 'b7', to: 'c7' }, { from: 'b7', to: 'c8' }, { from: 'b7', to: 'a7', color: 'verde' }] },
      },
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

  // Capítulo 6. Los elementos estratégicos en el final
  'esquema-centralizacion-rey-1': {
    title: 'Posición esquemática',
    pdfPage: 87,
    // «Primer ejemplo: ♔g1 (blancas) – ♖e8 (negras). Sólo se indican los principales actores. El rey juega ♔f2».
    startFen: '4r3/8/8/8/8/8/8/6K1 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Kf2'] }],
  },
  'esquema-centralizacion-rey-2': {
    title: 'Posición esquemática',
    pdfPage: 88,
    // «Segundo ejemplo: ♔g1, ♖d2, ♙b2, ♙f4, ♙g3, ♙h2 (blancas) – ♔g8, ♖b3, ♙b7, ♙g7, ♙h7 (negras)». Las maniobras
    // ♔f2-e2 y ♔d2-c2 no se juegan: el libro omite las respuestas negras y ♔d2 pisaría la torre de "d2".
    startFen: '6k1/1p4pp/8/8/5P2/1r4P1/1P1R3P/6K1 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'rubinstein-nimzovich-karlsbad': {
    title: 'Diagrama 75. Rubinstein – Nimzovich, Karlsbad 1907. Lucha de los reyes por las casillas centrales',
    pdfPage: 88,
    startFen: '5k2/5ppp/8/p7/4N3/6P1/b4PP1/6K1 w - - 0 33',
    lines: [
      { title: 'Línea del libro', moves: ['Nc3', 'Bc4', 'f4', 'Ke7', 'Kf2', 'Kd6', 'Ke3', 'Kc5', 'g4', 'Kb4', 'Kd4', 'Bb3', 'g5', 'a4', 'Nb1', 'Be6', 'g3', 'Kb3', 'Nc3', 'a3', 'Kd3', 'g6', 'Kd4', 'Kc2'] },
      { title: '33. ♔f1', moves: ['Kf1', 'Bc4+', 'Ke1', 'Bd5'] },
    ],
  },
  'el-refugio': {
    title: 'Diagrama 77. El refugio',
    pdfPage: 89,
    startFen: 'R7/6k1/P7/2K5/8/8/8/r7 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Kb6', 'Rb1+', 'Ka7', 'Rb2', 'Rb8', 'Ra2', 'Rb6', 'Ra1', 'Kb7', 'Rh1', 'a7'] },
      { title: '1. a7?', moves: ['a7', 'Ra2', 'Kb6'] },
    ],
  },
  'refugio-en-d6': {
    title: '♔e5, ♖g1, ♙d5 (blancas) – ♔d8, ♖a2 (negras)',
    pdfPage: 89,
    startFen: '3k4/8/8/3PK3/8/8/r7/6R1 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Ke6', 'Re2+', 'Kd6'] },
      { title: '1. d6', moves: ['d6'] },
    ],
  },
  'construccion-del-puente': {
    title: 'Diagrama 78. Construcción del puente',
    pdfPage: 90,
    startFen: '6K1/3k2P1/8/8/8/8/4R3/7r w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Re4', 'Rg1', 'Kf7', 'Rf1+', 'Kg6', 'Rg1+', 'Kf6', 'Rf1+', 'Kg5', 'Rg1+', 'Rg4'] },
      { title: '1. ♔f7', moves: ['Kf7'] },
      { title: '4… ♖g2', moves: ['Re4', 'Rg1', 'Kf7', 'Rf1+', 'Kg6', 'Rg1+', 'Kf6', 'Rg2', 'Re5'] },
      { title: '1. ♖e5', moves: ['Re5', 'Kd6', 'Kf7', 'Rf1+', 'Ke8', 'Rg1', 'Re7', 'Ra1', 'Rd7+'] },
      { title: '3. ♔g6', moves: ['Re5', 'Kd6', 'Kf7', 'Rf1+', 'Kg6', 'Kxe5', 'g8=Q', 'Rg1+'] },
      { title: '4… ♖g2 (tras 1. ♖e5)', moves: ['Re5', 'Kd6', 'Kf7', 'Rf1+', 'Ke8', 'Rg1', 'Re7', 'Rg2', 'Kf8', 'Rg1', 'Rf7'] },
    ],
  },
  'la-torre-en-sexta': {
    title: 'Diagrama 79a.',
    pdfPage: 91,
    startFen: '8/r5kp/pR4p1/P4p2/5K2/6P1/5P1P/8 w - - 0 1',
    lines: [
      { title: '1. h4', moves: ['h4'] },
    ],
  },
  'torre-activa-sacrificio': {
    title: '♔g1, ♖c5, ♙a4, ♙g2, ♙h2 (blancas) – ♔g8, ♖b7, ♙a5, ♙h7, ♙g7 (negras)',
    pdfPage: 91,
    startFen: '6k1/1r4pp/8/p1R5/P7/8/6PP/6K1 b - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Rb2', 'Rxa5', 'Ra2'] },
      { title: '1… ♖a7', moves: ['Ra7'] },
    ],
  },
  'la-formula-de-tarrasch': {
    title: 'Diagrama 80. Si juegan blancas, deben optar por la jugada de torre más agresiva. Si juegan negras, deben hallar la posición más prometedora para su torre',
    pdfPage: 91,
    startFen: '3r4/5pk1/8/8/P7/2R3P1/6K1/8 w - - 0 1',
    lines: [
      { title: '1. ♖a3', moves: ['Ra3'] },
      { title: '1… ♖d2+', startFen: '3r4/5pk1/8/8/P7/2R3P1/6K1/8 b - - 0 1', moves: ['Rd2+', 'Kf3', 'Ra2'] },
      { title: '1… ♖a8?', startFen: '3r4/5pk1/8/8/P7/2R3P1/6K1/8 b - - 0 1', moves: ['Ra8', 'Ra3'] },
    ],
  },
  'el-alfil-defensor': {
    title: 'Diagrama 81.',
    pdfPage: 92,
    startFen: '2KB4/1P6/2k5/8/8/8/7b/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Bh4', 'Kb5', 'Bf2', 'Ka6', 'Bc5', 'Bg3', 'Be7', 'Kb6', 'Bd8+', 'Kc6', 'Bh4', 'Bh2', 'Bf2', 'Bf4', 'Ba7', 'Bh2', 'Bb8', 'Bg1', 'Bf4', 'Ba7', 'Be3'] },
      { title: '3. ♗h4', moves: ['Bh4', 'Kb5', 'Bf2', 'Ka6', 'Bh4'] },
    ],
  },
  'nimzovich-jacobsen': {
    title: 'Diagrama 82. Nimzovich – Jacobsen, Copenhague 1923. "Materialización" de la quinta fila',
    pdfPage: 93,
    startFen: '8/1r3p1p/3kb1p1/2R4P/3N2P1/1pK1PP2/1P6/8 w - - 0 42',
    lines: [
      { title: 'Línea del libro', moves: ['Rc6+', 'Kd7', 'hxg6', 'hxg6', 'Nxe6', 'fxe6', 'Rc5'] },
      { title: '44… ♔xc6', moves: ['Rc6+', 'Kd7', 'hxg6', 'hxg6', 'Nxe6', 'Kxc6', 'Nd8+'] },
    ],
  },
  'nimzovich-spielmann': {
    title: 'Diagrama 83. Nimzovich – Spielmann, San Sebastián 1912',
    pdfPage: 96,
    startFen: 'r1b1k2r/1p2q2p/p1n2p2/3pp2P/P2N3b/2PB4/5PPB/R2Q1RK1 w kq - 0 20',
    lines: [
      { title: 'Línea del libro', moves: ['Bf5', 'Nxd4', 'Bxc8', 'Rxc8', 'cxd4', 'O-O', 'dxe5', 'fxe5', 'Qxd5+', 'Qf7', 'Qxf7+', 'Rxf7', 'Bxe5', 'Rf5', 'f4', 'Rxh5', 'Rab1', 'Be7', 'Kf2', 'b6', 'Kf3', 'Rh6', 'Rfd1', 'Rc4', 'Rd7', 'Kf7', 'a5', 'b5', 'Re1', 'Rcc6', 'Bd4', 'Rhe6', 'Rh1', 'h6', 'Rb7', 'Red6', 'Be5', 'Re6', 'Ke4', 'Rc4+', 'Kf5', 'Rc5', 'Rd1', 'b4', 'Rd8', 'Rxa5', 'Rf8+', 'Kxf8', 'Kxe6'] },
    ],
  },
  'thomas-nimzovich': {
    title: 'Diagrama 84. Thomas – Nimzovich, Marienbad 1925',
    pdfPage: 96,
    startFen: '2b2rk1/pr4pp/1p2pn2/4B3/2B1pR2/P7/1PP3PP/3R2K1 b - - 0 20',
    lines: [
      { title: 'Línea del libro', moves: ['Kf7', 'Re1', 'Ke7', 'Bc3', 'Nd5', 'Rxf8', 'Kxf8', 'Be5', 'b5', 'Bb3', 'Nf6', 'Kf1', 'Ke7', 'Bxf6+', 'gxf6', 'Rxe4', 'e5', 'Rh4', 'Bf5', 'Ke2', 'Bg6', 'Bd5', 'Rb8', 'c3', 'f5', 'Bb3', 'Kf6', 'Bc2', 'a5', 'Rh3', 'e4', 'Rh4', 'b4', 'axb4', 'axb4', 'Rf4', 'Ke5', 'Rf1', 'b3', 'Bd1', 'f4', 'Ke1', 'Bf7', 'g3', 'f3', 'Bxf3', 'exf3', 'Rxf3'] },
      { title: '21. g4', moves: ['Kf7', 'g4'] },
    ],
  },
  'post-alekhine': {
    title: 'Diagrama 86. Post – Alekhine, Mannheim 1914',
    pdfPage: 97,
    startFen: '4r3/2p5/pb2k2p/1p3pp1/1N6/2P2KP1/PP1R3P/8 b - - 0 40',
    lines: [
      { title: 'Línea del libro', moves: ['g4+', 'Kg2', 'Kf7', 'Nxa6', 'Re1', 'h4', 'Kg6', 'Nb4', 'f4', 'gxf4', 'Rg1+', 'Kh2', 'g3+', 'Kh3', 'Bf2', 'Kg4', 'Rh1', 'f5+', 'Kf6', 'Nd5+', 'Ke5', 'Kf3', 'Kxf5', 'Nxc7', 'Rxh4', 'Nxb5', 'Rf4+', 'Kg2', 'h5', 'Rd8', 'h4', 'Rf8+', 'Kg5', 'Rg8+', 'Kh5', 'Rh8+', 'Kg6', 'Re8', 'Bc5', 'Re2', 'Kf5', 'b4', 'Bb6', 'Kh3', 'Rf2', 'Nd6+', 'Kf4', 'Re4+', 'Kf3', 'Kxh4', 'Bd8+', 'Kh5', 'Rh2+', 'Kg6', 'g2'] },
      { title: '41. ♔f4?', moves: ['g4+', 'Kf4', 'Kf6'] },
      { title: '57. ♖xf4?', moves: ['g4+', 'Kg2', 'Kf7', 'Nxa6', 'Re1', 'h4', 'Kg6', 'Nb4', 'f4', 'gxf4', 'Rg1+', 'Kh2', 'g3+', 'Kh3', 'Bf2', 'Kg4', 'Rh1', 'f5+', 'Kf6', 'Nd5+', 'Ke5', 'Kf3', 'Kxf5', 'Nxc7', 'Rxh4', 'Nxb5', 'Rf4+', 'Kg2', 'h5', 'Rd8', 'h4', 'Rf8+', 'Kg5', 'Rxf4', 'Kxf4'] },
    ],
  },
  'cohn-nimzovich': {
    title: 'Diagrama 87. E. Cohn – Nimzovich, Munich 1906',
    pdfPage: 97,
    startFen: '8/p4k1p/1pp5/2p3Q1/8/4PK2/PPq4P/8 w - - 0 39',
    lines: [
      { title: 'Línea del libro', moves: ['Qe5', 'Qd1+', 'Kf2', 'Qd5', 'Qf4+', 'Kg6', 'Ke1', 'Qf5', 'Qg3+', 'Kh5', 'Qg7', 'Qe4', 'Qf7+', 'Kg4', 'Qg7+', 'Qg6', 'Qd7+', 'Kf3', 'Qh3+', 'Ke4', 'Ke2', 'Ke5', 'Kd2', 'c4', 'Qf1', 'Qe4', 'Qe2', 'Kd6', 'Qf1', 'Ke7', 'Qe2', 'b5', 'Qf1', 'a5', 'Qg1', 'Qe5', 'Kc2', 'b4', 'Qf2', 'Qe4+', 'Kc1', 'a4', 'Qg3', 'b3', 'axb3', 'cxb3', 'Qc7+', 'Ke6', 'Qc8+', 'Kd5', 'Qd7+', 'Kc4', 'Qf7+', 'Kd3'] },
      { title: '46. ♕d7+', moves: ['Qe5', 'Qd1+', 'Kf2', 'Qd5', 'Qf4+', 'Kg6', 'Ke1', 'Qf5', 'Qg3+', 'Kh5', 'Qg7', 'Qe4', 'Qf7+', 'Kg4', 'Qd7+', 'Kh4'] },
    ],
  },
  // Capítulo 4. Diagrama 48 (juegan negras): «Así, por ejemplo, 1... d4 2. ♘(♗)xd4 …». La segunda jugada la puede hacer el caballo o el
  // alfil: no se juega, el botón la muestra con una flecha por pieza (ver `enlazarAmbiguas`). El diagrama también se dibuja en el capítulo.
  'diagrama-48': {
    title: 'Diagrama 48. El problema del bloqueo',
    pdfPage: 59,
    startFen: '3r3k/1b6/5n2/3p4/8/1N6/5B2/6K1 b - - 0 1',
    lines: [{ title: '1... d4', moves: ['d4'] }],
  },
  'te-kolste-nimzovich': {
    title: 'Diagrama 49. té Kolsté – Nimzovich Baden-Baden 1925 Las negras sacrifican un candidato y una pieza trasera se activa. ¿Cómo se consigue?',
    pdfPage: 60,
    startFen: '3r1rk1/1p2n1qp/p1p4n/3pPpp1/1QPP4/5BP1/PP2N2P/R4RK1 b - - 0 19',
    lines: [
      { title: 'Línea del libro', moves: ['f4', 'gxf4', 'g4', 'Bg2', 'Nhf5', 'Qb3', 'dxc4', 'Qxc4+', 'Kh8', 'Qc3', 'h5', 'Rad1', 'h4', 'Rd3', 'Nd5', 'Qd2', 'Rg8', 'Bxd5', 'cxd5', 'Kh1', 'g3'] },
    ],
  },
  'alekhine-treybal': {
    title: 'Diagrama 50. Alekhine – Treybal Baden-Baden 1925',
    pdfPage: 60,
    startFen: '2rrbk2/p3np1p/Npp1p1p1/3nN3/3P1PP1/1B2PK2/PP5P/2RR4 w - - 0 27',
    lines: [
      { title: 'Línea del libro', moves: ['e4', 'f6', 'exd5', 'fxe5', 'd6', 'e4+', 'Kxe4', 'Rxd6', 'Ke5', 'Rcd8', 'Bxe6'] },
      { title: '29… ♖xd6', moves: ['e4', 'f6', 'exd5', 'fxe5', 'd6', 'Rxd6', 'fxe5'] },
    ],
  },
  'leonhardt-nimzovich': {
    title: 'Diagrama 51. La fuerza expansiva de los peones móviles se pone de relieve',
    pdfPage: 61,
    diagramPly: 56,
    lines: [
      { title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'd6', 'd4', 'Nf6', 'Nc3', 'exd4', 'Nxd4', 'Be7', 'Be2', 'O-O', 'O-O', 'Nc6', 'Nxc6', 'bxc6', 'b3', 'd5', 'e5', 'Ne8', 'f4', 'f5', 'Be3', 'g6', 'Na4', 'Ng7', 'Qd2', 'Qd7', 'Qa5', 'Ne6', 'Rad1', 'Rd8', 'Nc5', 'Bxc5', 'Bxc5', 'Bb7', 'Rf3', 'Kf7', 'Rh3', 'Kg7', 'Rf1', 'Re8', 'Rhf3', 'Rad8', 'Rd1', 'a6', 'b4', 'Kh8', 'Qa3', 'Rg8', 'Qc3', 'Rg7', 'Kh1', 'Rdg8', 'Be3', 'c5', 'Rg3', 'd4', 'Qa3', 'g5', 'Bc4', 'gxf4', 'Bxe6', 'Bxg2+', 'Kg1', 'Qxe6', 'Bxf4', 'Bb7', 'bxc5', 'Qd5', 'c6', 'Bxc6', 'Kf2', 'Rxg3', 'hxg3', 'Qg2+', 'Ke1', 'Bf3', 'Qxa6', 'Qg1+'] },
      { title: '29. bxc5', moves: ['e4', 'e5', 'Nf3', 'd6', 'd4', 'Nf6', 'Nc3', 'exd4', 'Nxd4', 'Be7', 'Be2', 'O-O', 'O-O', 'Nc6', 'Nxc6', 'bxc6', 'b3', 'd5', 'e5', 'Ne8', 'f4', 'f5', 'Be3', 'g6', 'Na4', 'Ng7', 'Qd2', 'Qd7', 'Qa5', 'Ne6', 'Rad1', 'Rd8', 'Nc5', 'Bxc5', 'Bxc5', 'Bb7', 'Rf3', 'Kf7', 'Rh3', 'Kg7', 'Rf1', 'Re8', 'Rhf3', 'Rad8', 'Rd1', 'a6', 'b4', 'Kh8', 'Qa3', 'Rg8', 'Qc3', 'Rg7', 'Kh1', 'Rdg8', 'Be3', 'c5', 'bxc5', 'd4', 'Rxd4', 'Nxd4', 'Bxd4', 'Bxf3', 'Bxf3'] },
    ],
  },
  'leonhardt-nimzovich-invasion': {
    title: 'Diagrama 52. Tras la última jugada de las blancas, ¿cómo prosiguen las negras con su plan de invasión?',
    pdfPage: 62,
    startFen: '6rk/1bpq2rp/p3B3/2p1Pp2/1P1p1p2/Q3B1R1/P1P3PP/3R3K b - - 0 32',
    lines: [
      { title: 'Línea del libro', moves: ['Bxg2+', 'Kg1', 'Qxe6', 'Bxf4', 'Bb7', 'bxc5', 'Qd5', 'c6', 'Bxc6', 'Kf2', 'Rxg3', 'hxg3', 'Qg2+', 'Ke1', 'Bf3', 'Qxa6', 'Qg1+'] },
      { title: '33. ♔xg2', moves: ['Bxg2+', 'Kxg2', 'Qc6+', 'Kf1', 'fxg3', 'Bxg8', 'gxh2'] },
    ],
  },
  'torre-bloqueadora': {
    title: 'Diagrama 54. Juegan negras. ¿Es la torre de "c6" una buena bloqueadora?',
    pdfPage: 65,
    startFen: '8/2k5/2r5/2P5/1K1Qb3/8/8/8 b - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Bg6', 'Kb5', 'Be8', 'Qe5+', 'Kd7', 'Qxe8+', 'Kxe8', 'Kxc6'] },
    ],
  },
  'bloqueador-sostenido': {
    title: 'Diagrama 54a. Juegan negras. ¿Puede el bloqueador sostenerse?',
    pdfPage: 65,
    startFen: '8/2k5/2r5/2P5/1K1Qb1p1/6P1/8/8 b - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Bf3'] },
    ],
  },
  'relevo-del-alfil': {
    title: 'Diagrama 55. De una de mis partidas. El bloqueador (♗a8) será reemplazado por la torre',
    pdfPage: 67,
    startFen: 'b5k1/P7/K3p3/4Pr2/8/8/8/1R6 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Rb8+', 'Rf8', 'Rxa8', 'Rxa8', 'Kb7', 'Rf8', 'a8=Q', 'Rxa8', 'Kxa8', 'Kg7', 'Kb7', 'Kg6', 'Kc6', 'Kg5', 'Kd7', 'Kf5', 'Kd6'] },
      { title: '2. ♔b6?', moves: ['Rb8+', 'Rf8', 'Kb6', 'Bd5', 'Kc7', 'Kf7', 'Rxf8+', 'Kxf8', 'Kb8', 'Kf7', 'a8=Q', 'Bxa8', 'Kxa8', 'Kg6'] },
    ],
  },
  'relevo-de-la-torre': {
    title: 'Diagrama 56. Changez les bloqueurs!',
    pdfPage: 67,
    startFen: '8/5r2/8/4RbP1/k4P2/6K1/8/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Rxf5', 'Rxf5', 'Kg4', 'Rf8', 'g6', 'Kb5', 'f5', 'Kc6', 'g7', 'Rg8', 'f6', 'Kd6', 'Kf5'] },
    ],
  },
  'nimzovich-von-gottschall': {
    title: 'Diagrama 56a',
    pdfPage: 68,
    diagramPly: 51,
    lines: [
      { title: 'Línea del libro', moves: ['Nf3', 'e6', 'd4', 'd5', 'e3', 'Nf6', 'b3', 'Nbd7', 'Bd3', 'c6', 'O-O', 'Bd6', 'Bb2', 'Qe7', 'c4', 'b6', 'Nc3', 'Bb7', 'Rc1', 'Rc8', 'cxd5', 'exd5', 'e4', 'dxe4', 'Nxe4', 'Nxe4', 'Bxe4', 'O-O', 'd5', 'c5', 'Re1', 'Qd8', 'Bb1', 'Re8', 'Qd3', 'Nf8', 'Rxe8', 'Qxe8', 'Nh4', 'f6', 'Nf5', 'Rd8', 'Bxf6', 'Bxh2+', 'Kxh2', 'gxf6', 'Qg3+', 'Ng6', 'f4', 'Kh8', 'Re1', 'Qf8', 'd6', 'Rd7', 'Qc3', 'Rxd6', 'Nxd6', 'Qxd6', 'Bxg6', 'hxg6', 'Re8+', 'Kg7', 'Qg3', 'Bc6', 'Re3', 'Bd7', 'f5', 'Qxg3+', 'Kxg3', 'Bxf5', 'Re7+', 'Kh6', 'Rxa7', 'Bb1', 'Ra6', 'b5', 'a4', 'bxa4', 'bxa4', 'Kg5', 'Rb6', 'Be4', 'a5', 'f5', 'a6', 'c4', 'a7', 'c3', 'Rb3', 'f4+', 'Kf2', 'c2', 'Rc3'] },
      { title: '26… ♕g8', moves: ['Nf3', 'e6', 'd4', 'd5', 'e3', 'Nf6', 'b3', 'Nbd7', 'Bd3', 'c6', 'O-O', 'Bd6', 'Bb2', 'Qe7', 'c4', 'b6', 'Nc3', 'Bb7', 'Rc1', 'Rc8', 'cxd5', 'exd5', 'e4', 'dxe4', 'Nxe4', 'Nxe4', 'Bxe4', 'O-O', 'd5', 'c5', 'Re1', 'Qd8', 'Bb1', 'Re8', 'Qd3', 'Nf8', 'Rxe8', 'Qxe8', 'Nh4', 'f6', 'Nf5', 'Rd8', 'Bxf6', 'Bxh2+', 'Kxh2', 'gxf6', 'Qg3+', 'Ng6', 'f4', 'Kh8', 'Re1', 'Qg8', 'Ne7', 'Nxe7', 'Rxe7', 'Qxg3+', 'Kxg3', 'Rg8+', 'Kf2', 'Rg7', 'd6', 'Rxe7', 'dxe7', 'Bc6', 'Be4', 'Be8', 'f5', 'Kg7', 'Bd5', 'Kh6', 'Kf3', 'Kg5', 'Ke4'] },
    ],
  },
  'peones-unidos-estocolmo': {
    title: 'Diagrama 59a',
    pdfPage: 73,
    startFen: '8/k6p/6p1/PPK1Bp2/5P1P/8/4b3/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['a6', 'Bd3', 'Bd4', 'Bf1', 'Kb4+', 'Ka8', 'Ka5', 'Be2', 'b6'] },
      { title: '1. b6+?', moves: ['b6+', 'Kb7', 'Kd6'] },
    ],
  },
  'perlis-nimzovich': {
    title: 'Diagrama 60. Perlis – Nimzovich Karlsbad 1911',
    pdfPage: 73,
    startFen: '7R/8/3kp3/P4pp1/1PP4p/3KP3/8/r7 b - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['g4', 'Rxh4', 'g3'] },
    ],
  },
  'peon-pasado-alejado': {
    title: 'Diagrama 62. El peón libre "alejado", cuya captura aleja al rey negro del centro del tablero',
    pdfPage: 74,
    startFen: '8/8/5pk1/3p4/3P2KP/8/8/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['h5+', 'Kh6', 'Kf5', 'Kxh5', 'Kxf6'] },
    ],
  },
  'nimzovich-rubinstein-breslau': {
    title: 'Diagrama 64. Nimzovich – Rubinstein Breslau 1925',
    pdfPage: 77,
    startFen: '3r4/6p1/2k2b1p/1pp2p1P/P4B2/2P3P1/2K2P2/4R3 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Re6+', 'Kd5', 'Rxf6', 'gxf6', 'axb5', 'c4', 'Bxh6', 'Rh8', 'Bg7', 'Rxh5', 'Bxf6', 'Kc5', 'Kd2', 'Kxb5', 'Ke3', 'Kc5', 'Kf4', 'Kd5', 'f3'] },
    ],
  },
  'ataque-frontal-a-los-peones': {
    title: 'Diagrama 64a. Disposición del rey blanco para atacar frontalmente los peones aislados Juegan negras y ganan',
    pdfPage: 77,
    startFen: '8/8/5B2/1Pk2p1r/2p5/2P3P1/3K1P2/8 b - - 0 7',
    lines: [
      { title: 'Línea del libro', moves: ['Rh6', 'Bd4+', 'Kxb5', 'Ke3', 'Re6+', 'Kf4', 'Re4+'] },
    ],
  },
  'hansen-nimzovich': {
    title: 'Diagrama 65. Hansen – Nimzovich Simultáneas, Randers (Dinamarca)',
    pdfPage: 78,
    startFen: '8/8/2pk4/3p2p1/1p1P2P1/3K4/P1P5/8 b - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Kc7', 'c3', 'Kb6', 'cxb4', 'Kb5', 'Kc3', 'Ka4'] },
      { title: '2. c4', moves: ['Kc7', 'c4', 'Kb6', 'cxd5', 'cxd5', 'Kc2', 'Ka5'] },
    ],
  },
  'tarrasch-berger-final': {
    title: 'Diagrama 66. Tarrasch – Berger Breslau 1889',
    pdfPage: 78,
    startFen: '5k2/5ppp/3p4/p7/3pP3/1P3P2/P5PP/7K w - - 0 37',
    lines: [
      { title: 'Línea del libro', moves: ['Kg1', 'Ke7', 'Kf2', 'd5', 'e5', 'Ke6', 'Ke2', 'Kxe5', 'Kd3', 'h5', 'a3', 'h4', 'b4', 'axb4', 'axb4', 'Kd6', 'Kxd4', 'Kc6', 'b5+', 'Kxb5', 'Kxd5', 'Kb4'] },
      { title: '39. exd5', moves: ['Kg1', 'Ke7', 'Kf2', 'd5', 'exd5', 'Kd6', 'Ke2', 'Kxd5', 'a3', 'Kc5', 'f4'] },
    ],
  },
  'nimzovich-alapin': {
    title: 'Diagrama 67. Nimzovich – Alapin San Petersburgo 1914',
    pdfPage: 78,
    startFen: '2r1r1k1/1q4pp/4p1n1/pPP1Qp2/3N4/8/2P2PPP/1R2R1K1 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['c6', 'Qb6', 'Qe3', 'f4', 'Qe4', 'Rcd8', 'Nf3', 'Rd6', 'h4', 'Qc5', 'Ne5', 'Rd4', 'Qe2', 'Nxh4', 'b6', 'Rb4', 'Rxb4', 'axb4', 'b7', 'Qc3', 'Qe4', 'Nf5', 'Nd7'] },
      { title: '1… ♖xc6', moves: ['c6', 'Rxc6', 'bxc6', 'Qxb1', 'Rxb1', 'Nxe5', 'c7', 'Nd7', 'Nc6'] },
    ],
  },
  'nimzovich-aficionado-nuremberg': {
    title: 'Diagrama 68. Nimzovich – Aficionado Nüremberg 1904 El triunfo del peón "e"',
    pdfPage: 79,
    startFen: 'r2br3/1p4kp/1Pp2pp1/p1P1Pb2/8/4QBPq/1B1R3P/5RK1 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['g4', 'Bxg4', 'exf6+', 'Kf7', 'Bd5+', 'cxd5', 'Qxe8+', 'Kxe8', 'f7+', 'Kf8', 'Bg7+', 'Kxg7', 'f8=Q#'] },
    ],
  },
  'nimzovich-nilsson': {
    title: 'Diagrama 69. Nimzovich – A. Nilsson Torneo Nórdico de maestros, 1924',
    pdfPage: 79,
    startFen: 'r7/r2k2pp/p7/1pPp4/1P1Pp3/4P3/R4KPP/R7 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Ra5', 'Kc6', 'Kg3', 'Kb7', 'Rf1', 'Kc6', 'Rf5', 'Re7', 'h4', 'Raa7', 'h5', 'Re6', 'Rf8', 'g6', 'h6', 'g5', 'Rb8', 'Kc7', 'Rbxb5', 'Rxh6', 'Ra4', 'Rf6', 'Rba5', 'Kc8', 'Kg4', 'h6', 'Ra2', 'Raf7', 'Rxa6'] },
    ],
  },
  'nimzovich-behting': {
    title: 'Diagrama 70. ¿Es realmente efectivo el bloqueo ♘e3?',
    pdfPage: 80,
    diagramPly: 10,
    lines: [
      { title: 'Línea del libro', moves: ['e4', 'e5', 'Nf3', 'f5', 'Nxe5', 'Qf6', 'd4', 'd6', 'Nc4', 'fxe4', 'Ne3', 'c6', 'Bc4', 'd5', 'Bb3', 'Be6', 'c4', 'Qf7', 'Qe2', 'Nf6', 'O-O', 'Bb4', 'Bd2', 'Bxd2', 'Nxd2', 'O-O', 'f4', 'dxc4', 'Ndxc4', 'Qe7', 'f5', 'Bd5', 'Nxd5', 'cxd5', 'Ne3', 'Qd7', 'Nxd5', 'Nxd5', 'Qxe4', 'Rd8', 'f6', 'gxf6', 'Rf5', 'Kh8', 'Rxd5', 'Re8', 'Rxd7', 'Rxe4', 'Rd8+', 'Kg7', 'Rg8+', 'Kh6', 'Rf1'] },
      { title: '6. ♘c3', moves: ['e4', 'e5', 'Nf3', 'f5', 'Nxe5', 'Qf6', 'd4', 'd6', 'Nc4', 'fxe4', 'Nc3', 'Qg6', 'f3', 'exf3', 'Qxf3', 'Nf6', 'Bd3', 'Qg4', 'Qe3+', 'Be7', 'O-O', 'Nc6', 'd5', 'Nb4', 'Rf4', 'Qd7', 'Nb6', 'axb6', 'Rxb4'] },
    ],
  },
  'nimzovich-von-freymann': {
    title: 'Nimzovich – von Freymann',
    pdfPage: 81,
    lines: [
      { title: 'Línea del libro', moves: ['e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'cxd4', 'Nxd4', 'Nc6', 'Nxc6', 'bxc6', 'Bd3', 'Qc7', 'Bf4', 'g5', 'Bg3', 'Bg7', 'Qe2', 'Ne7', 'O-O', 'h5', 'h3', 'Nf5', 'Bh2', 'g4', 'Re1', 'Kf8', 'Nc3', 'Qe7', 'Bxf5', 'exf5', 'Qe3', 'Rh6', 'Ne2', 'c5', 'Nf4', 'd4', 'Qd3', 'Qd7', 'Qe4', 'Qe6', 'hxg4', 'Ba6', 'Qd5', 'Qxd5', 'Nxd5', 'Bc4', 'Nf6', 'hxg4', 'Bf4', 'Rg6', 'Nd7+'] },
    ],
  },
  // Capítulo 7. La clavada.
  'clavada-88': {
    title: "Diagrama 88. La torre de \"h4\" clava el peón de \"h6\" (clavada relativa). El alfil de \"g1\" clava el caballo de \"c5\" (clavada absoluta). La torre de \"h7\" y el rey de \"a7\" son las piezas tapadas",
    pdfPage: 100,
    startFen: "8/k6r/7p/2n5/7R/8/8/4K1B1 b - - 0 1",
    diagramFen: "8/k6r/7p/2n5/7R/8/8/6B1 b - - 0 1",
    lines: [
      {
        title: "Línea del libro",
        moves: ["h5"],
      },
    ],
  },
  'clavada-89': {
    title: "Diagrama 89. Izquierda: 1. ♕xa6+ y ganan\nDerecha: 1. ♕xg3+ y ganan",
    pdfPage: 100,
    diagramFen: "k5q1/1p6/p7/Q2Bp1k1/5b2/4BQp1/8/8 w - - 0 1",
    lines: [
      {
        title: "Izquierda",
        startFen: "k7/1p6/p7/Q2B4/8/8/8/3K4 w - - 0 1",
        moves: ["Qxa6+"],
      },
      {
        title: "Derecha",
        startFen: "6q1/8/8/4p1k1/5b2/4BQp1/8/3K4 w - - 0 1",
        moves: ["Qxg3+"],
      },
    ],
  },
  'clavada-90': {
    title: "Diagrama 90. Dos ejemplos elementales para ganar una pieza clavada mediante el ataque de un peón",
    pdfPage: 101,
    diagramFen: "1k5k/1rr3p1/1p1Q4/bP5n/8/R7/6P1/5R2 w - - 0 1",
    lines: [
      {
        title: "Izquierda",
        startFen: "1k6/1rr5/1p1Q4/bP6/8/R7/8/3K4 w - - 0 1",
        moves: ["Rxa5", "bxa5", "b6"],
      },
      {
        title: "Derecha",
        startFen: "7k/6p1/8/7n/8/8/6P1/3K1R2 w - - 0 1",
        moves: ["Rh1", "g6", "g4"],
      },
    ],
  },
  'clavada-92': {
    title: "Diagrama 92. La combinación de cambio\nDerecha: primer tema\nIzquierda: segundo tema",
    pdfPage: 101,
    diagramFen: "kr3bk1/1nb2ppp/p1B5/1R3P1N/3p4/8/8/3R2R1 w - - 0 1",
    lines: [
      {
        title: "Derecha",
        startFen: "5bk1/5ppp/8/5P1N/8/8/8/3K2R1 w - - 0 1",
        moves: ["Nxg7", "Bxg7", "f6"],
      },
      {
        title: "1. f6 g6",
        startFen: "5bk1/5ppp/8/5P1N/8/8/8/3K2R1 w - - 0 1",
        moves: ["f6", "g6"],
      },
      {
        title: "Izquierda",
        startFen: "kr6/1nb5/p1B5/1R6/3p4/8/8/3R3K w - - 0 1",
        moves: ["Rxb7", "Rxb7", "Rb1"],
      },
      {
        title: "1. Tb2",
        startFen: "kr6/1nb5/p1B5/1R6/3p4/8/8/3R3K w - - 0 1",
        moves: ["Rb2", "Ka7", "Rdb1", "Nd6"],
      },
    ],
  },
  'clavada-93': {
    title: "Diagrama 93. El segundo tema",
    pdfPage: 102,
    diagramPly: 24,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "d6", "d4", "Bg4", "dxe5", "Bxf3", "Qxf3", "dxe5", "Bc4", "Nf6",
          "Qb3", "Qe7", "Nc3", "c6", "Bg5", "b5", "Nxb5", "cxb5", "Bxb5+", "Nbd7", "O-O-O", "Rd8",
          "Rxd7", "Rxd7", "Rd1", "Qe6", "Bxd7+", "Nxd7", "Qb8+", "Nxb8", "Rd8#",
        ],
      },
      {
        title: "15. Axf6",
        moves: [
          "e4", "e5", "Nf3", "d6", "d4", "Bg4", "dxe5", "Bxf3", "Qxf3", "dxe5", "Bc4", "Nf6",
          "Qb3", "Qe7", "Nc3", "c6", "Bg5", "b5", "Nxb5", "cxb5", "Bxb5+", "Nbd7", "O-O-O", "Rd8",
          "Rxd7", "Rxd7", "Rd1", "Qe6", "Bxf6",
        ],
      },
    ],
  },
  'clavada-94': {
    title: "Diagrama 94. En esta combinación confluyen los dos temas",
    pdfPage: 103,
    startFen: "8/p4rk1/5b2/P7/8/1P3R2/1B6/7K w - - 0 1",
    lines: [
      {
        title: "Línea del libro",
        moves: ["Rxf6", "Rxf6", "b4", "Kf7", "Bxf6", "Kxf6", "b5"],
      },
      {
        title: "1. Axf6+",
        moves: ["Bxf6+", "Rxf6", "Rxf6", "Kxf6", "b4", "Ke5"],
      },
    ],
  },
  'clavada-95': {
    title: "Diagrama 95",
    pdfPage: 103,
    startFen: "8/8/4pk2/3rbpp1/8/2B5/4R1P1/7K w - - 0 1",
    lines: [
      {
        title: "Línea del libro",
        moves: ["Rxe5", "Rxe5", "g3", "g4"],
      },
      {
        title: "2… Rg6",
        moves: ["Rxe5", "Rxe5", "g3", "Kg6", "Bxe5", "Kh5"],
      },
      {
        title: "2… f4",
        moves: ["Rxe5", "Rxe5", "g3", "f4", "g4"],
      },
    ],
  },
  'clavada-96': {
    title: "Diagrama 96. Después de la sexta jugada blanca, surge el problema de la desclavada",
    pdfPage: 104,
    diagramPly: 11,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3",
        ],
      },
      {
        title: "6… Ag4",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "Bg4"],
      },
      {
        title: "6… Cd4",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "Nd4"],
      },
      {
        title: "6… Ca5",
        moves: ["e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "Na5"],
      },
      {
        title: "6… 0-0",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "O-O",
          "Nd5", "Be6", "Nxf6+", "gxf6", "Bh6", "Re8", "Nh4", "Kh8",
        ],
      },
      {
        title: "8. Axf6",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "O-O",
          "Nd5", "Be6", "Bxf6", "gxf6", "Nh4",
        ],
      },
      {
        title: "8. Dd2",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "O-O",
          "Nd5", "Be6", "Qd2", "Bxd5", "Bxd5", "h6", "Bh4", "g5", "Bxc6", "bxc6", "Nxg5",
        ],
      },
      {
        title: "6… Ae6",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "Be6",
          "Bb5", "h6", "Bh4", "Bb4", "d4", "Bd7", "O-O", "Bxc3", "bxc3", "g5", "Bg3", "Nxe4",
          "Bxc6", "Bxc6", "dxe5", "dxe5", "Bxe5", "Qxd1", "Raxd1", "f6", "Bd4", "Kf7", "Nd2", "Rhe8",
        ],
      },
      {
        title: "11. Axf6",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "Be6",
          "Bb5", "h6", "Bh4", "Bb4", "d4", "Bd7", "O-O", "Bxc3", "Bxf6",
        ],
      },
      {
        title: "15. Cxe5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "Be6",
          "Bb5", "h6", "Bh4", "Bb4", "d4", "Bd7", "O-O", "Bxc3", "bxc3", "g5", "Bg3", "Nxe4",
          "Bxc6", "Bxc6", "dxe5", "dxe5", "Nxe5",
        ],
      },
    ],
  },
  'clavada-escocesa': {
    title: "Apertura Escocesa",
    pdfPage: 104,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "d4", "exd4", "Nxd4", "Nf6", "Nc3", "Bb4", "Nxc6", "bxc6",
          "Bd3", "d5", "exd5", "cxd5", "O-O", "O-O", "Bg5", "c6", "Ne2", "h6", "Bh4", "g5",
          "Bg3",
        ],
      },
    ],
  },
  'clavada-cohn': {
    title: "E. Cohn – Nimzovich, Karlsbad 1907",
    pdfPage: 104,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nc3", "Bc5", "Nf3", "d6", "d4", "exd4", "Nxd4", "Nf6", "Be2", "O-O",
          "O-O", "Re8", "Bg5", "h6", "Bh4", "g5", "Bg3", "Nxe4", "Nxe4", "Rxe4", "Nb3", "Bb6",
          "Bd3", "Bg4", "Qd2", "Re8",
        ],
      },
      {
        title: "8. Af3",
        moves: [
          "e4", "e5", "Nc3", "Bc5", "Nf3", "d6", "d4", "exd4", "Nxd4", "Nf6", "Be2", "O-O",
          "O-O", "Re8", "Bf3",
        ],
      },
    ],
  },
  'clavada-97': {
    title: "Diagrama 97. El interrogante y sus consecuencias",
    pdfPage: 105,
    diagramPly: 15,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nd4",
        ],
      },
      {
        title: "8… a6",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "a6", "Nd5", "Be6", "c3", "Bxd5", "exd5", "Ne7", "d4", "exd4",
          "Nxd4", "Nfxd5", "O-O",
        ],
      },
      {
        title: "9… Tg8",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Rg8",
        ],
      },
      {
        title: "9… Cd7",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nd7",
        ],
      },
      {
        title: "10. Cd5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "Nd5",
        ],
      },
      {
        title: "10… Cxg3 12. Txh6",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nxg3", "fxg3", "Nd4", "Rxh6", "Rxh6",
          "gxh6", "Bxf3", "gxf3", "Qg5",
        ],
      },
      {
        title: "10… Cxg3 12. Cd5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Bc4", "Bc5", "Nc3", "Nf6", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nxg3", "fxg3", "Nd4", "Nd5", "Bxf3",
          "gxf3", "Qxg5", "g4", "c6", "Rh5", "cxd5",
        ],
      },
    ],
  },
  'clavada-metger': {
    title: "Defensa Metger",
    pdfPage: 106,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bb5", "Bb4", "O-O", "O-O", "d3", "d6",
          "Bg5", "Bxc3", "bxc3", "Qe7", "Re1", "Nd8", "d4", "Ne6", "Bc1", "c5",
        ],
      },
      {
        title: "11… c6",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bb5", "Bb4", "O-O", "O-O", "d3", "d6",
          "Bg5", "Bxc3", "bxc3", "Qe7", "Re1", "Nd8", "d4", "Ne6", "Bc1", "c6",
        ],
      },
    ],
  },
  'clavada-petrov': {
    title: "Defensa Petrov",
    pdfPage: 106,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "Nf6", "Nxe5", "d6", "Nf3", "Nxe4", "d4", "Be7", "Bd3", "Nf6",
          "O-O", "Bg4", "Re1",
        ],
      },
    ],
  },
  'clavada-98': {
    title: "Diagrama 98. Desclavada, ocupando una de las casillas del corredor, con 1… ♘b6 ó 1… ♘b4",
    pdfPage: 107,
    startFen: "8/1k6/p7/1npn4/8/8/8/1R5K b - - 0 1",
    diagramFen: "8/1k6/p7/1npn4/8/8/8/1R6 b - - 0 1",
    lines: [
      {
        title: "Línea del libro",
        moves: ["Nb6"],
      },
      {
        title: "1… Cb4",
        moves: ["Nb4"],
      },
      {
        title: "1… Rc6",
        moves: ["Kc6"],
      },
      {
        title: "1… Rc7",
        moves: ["Kc7"],
      },
    ],
  },
  'clavada-99': {
    title: "Diagrama 99. Coalición militar de las piezas amenazadas",
    pdfPage: 107,
    startFen: "1r5k/3b4/1r6/1p6/1R6/P7/R1B4K/8 w - - 0 1",
    diagramFen: "1r6/3b4/1r6/1p6/1R6/P7/R1B5/8 w - - 0 1",
    lines: [
      {
        title: "Línea del libro",
        moves: ["Rab2", "R6b7", "Bd3", "Bc6", "a4"],
      },
    ],
  },
  'clavada-100': {
    title: "Diagrama 100. Las negras se desclavan",
    pdfPage: 107,
    startFen: "N6k/1R6/1b6/1r5p/8/P7/8/7K b - - 0 1",
    diagramFen: "N7/1R6/1b6/1r5p/8/P7/8/7K b - - 0 1",
    lines: [
      {
        title: "Línea del libro",
        moves: ["Rb1+", "Kg2", "Rb2+"],
      },
    ],
  },
  'clavada-101': {
    title: "Diagrama 101. Nimzovich – Vidmar, Karlsbad 1911",
    pdfPage: 108,
    startFen: "1rr3k1/p1p2ppp/3p4/1b5N/8/2P2Q2/1qP2PPP/3RR1K1 w - - 0 22",
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "Re4", "Bc6", "Nf6+", "gxf6", "Rg4+", "Kf8", "Qxf6", "Bd7", "Rg7", "Be6", "Rxh7", "Ke8",
          "Re1", "Kd7", "Qxe6+",
        ],
      },
      {
        title: "22. Tb1",
        moves: ["Rb1", "Re8"],
      },
      {
        title: "23… Rh8",
        moves: ["Re4", "Bc6", "Nf6+", "Kh8", "Rh4", "Qxc2", "Nxh7"],
      },
      {
        title: "26. Tf4 Ae6",
        moves: ["Re4", "Bc6", "Nf6+", "gxf6", "Rg4+", "Kf8", "Qxf6", "Bd7", "Rf4", "Be6", "Qxe6"],
      },
      {
        title: "26. Tf4 Ae8",
        moves: ["Re4", "Bc6", "Nf6+", "gxf6", "Rg4+", "Kf8", "Qxf6", "Bd7", "Rf4", "Be8", "Re1"],
      },
      {
        title: "26. Tf4 Rg8",
        moves: [
          "Re4", "Bc6", "Nf6+", "gxf6", "Rg4+", "Kf8", "Qxf6", "Bd7", "Rf4", "Kg8", "Qxf7+", "Kh8",
          "Qf6+", "Kg8", "Rf3",
        ],
      },
    ],
  },
  'clavada-leonhardt': {
    title: "Nimzovich – Leonhardt, San Sebastián 1911",
    pdfPage: 108,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bb5", "Bb4", "O-O", "O-O", "Bxc6", "dxc6",
          "d3", "Bg4", "h3", "Bh5", "Bg5", "Qd6", "Bxf6", "Qxf6", "g4", "Bg6", "Kg2", "Rad8",
          "Qe2", "Bxc3", "bxc3", "c5", "Nd2", "Qe7", "Nc4", "b6", "Ne3", "f6", "Rg1", "Qd7",
          "Kh2", "Kh8", "Rg3", "Qb5", "Qe1", "Qa4", "Qc1", "Rd7", "h4", "Bf7", "c4", "Be6",
          "Qb2", "a5", "Rag1", "Qc6", "R1g2", "Qd6", "Qc1", "Qd4", "Nd5", "Rxd5", "c3", "Qxd3",
          "exd5", "Qxc4", "dxe6", "Qxe6", "Qc2", "c4", "Qf5", "Qxf5", "gxf5",
        ],
      },
      {
        title: "9. g4",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bb5", "Bb4", "O-O", "O-O", "Bxc6", "dxc6",
          "d3", "Bg4", "h3", "Bh5", "g4", "Nxg4", "hxg4", "Bxg4",
        ],
      },
      {
        title: "31. cxd5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bb5", "Bb4", "O-O", "O-O", "Bxc6", "dxc6",
          "d3", "Bg4", "h3", "Bh5", "Bg5", "Qd6", "Bxf6", "Qxf6", "g4", "Bg6", "Kg2", "Rad8",
          "Qe2", "Bxc3", "bxc3", "c5", "Nd2", "Qe7", "Nc4", "b6", "Ne3", "f6", "Rg1", "Qd7",
          "Kh2", "Kh8", "Rg3", "Qb5", "Qe1", "Qa4", "Qc1", "Rd7", "h4", "Bf7", "c4", "Be6",
          "Qb2", "a5", "Rag1", "Qc6", "R1g2", "Qd6", "Qc1", "Qd4", "Nd5", "Rxd5", "c3", "Qxd3",
          "cxd5",
        ],
      },
    ],
  },
  'clavada-fluss': {
    title: "Nimzovich – Fluss, Correspondencia 1913",
    pdfPage: 109,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nd4", "Bxe5", "Bxf3", "gxf3", "dxe5",
          "Rxh5", "Rg8", "f4", "exf4", "Qg4", "Nxc2+", "Kd2", "Nxa1", "Bxf7+",
        ],
      },
      {
        title: "7. Ae3",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Be3",
        ],
      },
      {
        title: "7… Ae6",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "Be6",
        ],
      },
      {
        title: "10. Cd5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "Nd5", "Nd4", "c3",
        ],
      },
      {
        title: "10… Cxg3 12. Cd5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nxg3", "fxg3", "Nd4", "Nd5", "Bxf3",
          "gxf3", "Qxg5", "g4", "c6", "Rh5", "cxd5",
        ],
      },
      {
        title: "10… Cxg3 12. Axf7+",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nxg3", "fxg3", "Nd4", "Bxf7+", "Kxf7",
          "Nxe5+", "dxe5", "Qxg4", "Qxg5", "Qd7+", "Kg6",
        ],
      },
      {
        title: "11… dxe5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nd4", "Bxe5", "dxe5", "Bxf7+", "Kxf7",
          "Nxe5+", "Kg8", "Qxg4",
        ],
      },
      {
        title: "15… Txg5",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nd4", "Bxe5", "Bxf3", "gxf3", "dxe5",
          "Rxh5", "Rg8", "f4", "exf4", "Qg4", "Rxg5", "Qxf4",
        ],
      },
      {
        title: "19… Rf8",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nd4", "Bxe5", "Bxf3", "gxf3", "dxe5",
          "Rxh5", "Rg8", "f4", "exf4", "Qg4", "Nxc2+", "Kd2", "Nxa1", "Bxf7+", "Kxf7", "Qf5+", "Ke8",
          "Qe6+", "Kf8", "g6",
        ],
      },
      {
        title: "22… Dxh7",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nd4", "Bxe5", "Bxf3", "gxf3", "dxe5",
          "Rxh5", "Rg8", "f4", "exf4", "Qg4", "Nxc2+", "Kd2", "Nxa1", "Bxf7+", "Kxf7", "Qf5+", "Ke8",
          "Qe6+", "Qe7", "Qxg8+", "Qf8", "Qh7", "Qe7", "g6", "Qxh7", "gxh7", "Bd4", "Nb5",
        ],
      },
      {
        title: "22… Ad4",
        moves: [
          "e4", "e5", "Nf3", "Nc6", "Nc3", "Nf6", "Bc4", "Bc5", "d3", "d6", "Bg5", "h6",
          "Bh4", "g5", "Bg3", "Bg4", "h4", "Nh5", "hxg5", "Nd4", "Bxe5", "Bxf3", "gxf3", "dxe5",
          "Rxh5", "Rg8", "f4", "exf4", "Qg4", "Nxc2+", "Kd2", "Nxa1", "Bxf7+", "Kxf7", "Qf5+", "Ke8",
          "Qe6+", "Qe7", "Qxg8+", "Qf8", "Qh7", "Qe7", "g6", "Bd4", "Nb5", "Qb4+", "Kd1",
        ],
      },
    ],
  },
  'clavada-rubinstein': {
    title: "Rubinstein – Nimzovich, Marienbad 1925",
    pdfPage: 110,
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "d4", "Nf6", "Nf3", "b6", "g3", "c5", "Bg2", "Bb7", "dxc5", "bxc5", "c4", "g6",
          "b3", "Bg7", "Bb2", "O-O", "O-O", "Nc6", "Nc3", "a5", "Qd2", "d6", "Ne1", "Qd7",
          "Nc2", "Nb4", "Ne3", "Bxg2", "Kxg2", "Qb7+", "f3", "Bh6", "Ncd1", "a4", "bxa4", "Rfe8",
          "Bxf6", "exf6", "Kf2", "f5", "Qxd6", "Bg7", "Rb1", "Bd4", "Kg2", "Bxe3", "Nxe3", "Rxe3",
          "Qxc5", "Rxe2+", "Rf2", "Rxf2+", "Qxf2", "Rxa4", "a3", "Rxa3", "Qe2", "Ra8", "c5", "Qa6",
          "Qxa6", "Nxa6", "Ra1", "Nc7", "Rxa8+", "Nxa8",
        ],
      },
      {
        title: "12. Cd5",
        moves: [
          "d4", "Nf6", "Nf3", "b6", "g3", "c5", "Bg2", "Bb7", "dxc5", "bxc5", "c4", "g6",
          "b3", "Bg7", "Bb2", "O-O", "O-O", "Nc6", "Nc3", "a5", "Qd2", "d6", "Nd5", "Nxd5",
          "Bxg7", "Kxg7", "cxd5",
        ],
      },
      {
        title: "16. Rg1",
        moves: [
          "d4", "Nf6", "Nf3", "b6", "g3", "c5", "Bg2", "Bb7", "dxc5", "bxc5", "c4", "g6",
          "b3", "Bg7", "Bb2", "O-O", "O-O", "Nc6", "Nc3", "a5", "Qd2", "d6", "Ne1", "Qd7",
          "Nc2", "Nb4", "Ne3", "Bxg2", "Kxg2", "Qb7+", "Kg1", "Ne4", "Nxe4", "Qxe4",
        ],
      },
      {
        title: "19. a3",
        moves: [
          "d4", "Nf6", "Nf3", "b6", "g3", "c5", "Bg2", "Bb7", "dxc5", "bxc5", "c4", "g6",
          "b3", "Bg7", "Bb2", "O-O", "O-O", "Nc6", "Nc3", "a5", "Qd2", "d6", "Ne1", "Qd7",
          "Nc2", "Nb4", "Ne3", "Bxg2", "Kxg2", "Qb7+", "f3", "Bh6", "Ncd1", "a4", "bxa4", "Rfe8",
          "a3", "Nc6", "Bxf6", "exf6", "Qd3", "f5", "Nd5", "Bg7", "Ra2",
        ],
      },
      {
        title: "23. Tb3",
        moves: [
          "d4", "Nf6", "Nf3", "b6", "g3", "c5", "Bg2", "Bb7", "dxc5", "bxc5", "c4", "g6",
          "b3", "Bg7", "Bb2", "O-O", "O-O", "Nc6", "Nc3", "a5", "Qd2", "d6", "Ne1", "Qd7",
          "Nc2", "Nb4", "Ne3", "Bxg2", "Kxg2", "Qb7+", "f3", "Bh6", "Ncd1", "a4", "bxa4", "Rfe8",
          "Bxf6", "exf6", "Kf2", "f5", "Qxd6", "Bg7", "Rb1", "Bd4", "Rb3", "Re6", "Qf4", "Qe7",
          "Kg2", "Re8",
        ],
      },
      {
        title: "27. Rxf2",
        moves: [
          "d4", "Nf6", "Nf3", "b6", "g3", "c5", "Bg2", "Bb7", "dxc5", "bxc5", "c4", "g6",
          "b3", "Bg7", "Bb2", "O-O", "O-O", "Nc6", "Nc3", "a5", "Qd2", "d6", "Ne1", "Qd7",
          "Nc2", "Nb4", "Ne3", "Bxg2", "Kxg2", "Qb7+", "f3", "Bh6", "Ncd1", "a4", "bxa4", "Rfe8",
          "Bxf6", "exf6", "Kf2", "f5", "Qxd6", "Bg7", "Rb1", "Bd4", "Kg2", "Bxe3", "Nxe3", "Rxe3",
          "Qxc5", "Rxe2+", "Rf2", "Rxf2+", "Kxf2", "Nd3+",
        ],
      },
    ],
  },
  'clavada-103': {
    title: "Diagrama 103",
    pdfPage: 111,
    startFen: "r5k1/1q3p1p/6p1/5p2/PnP5/5PP1/P4QKP/1R6 b - - 0 27",
    lines: [
      {
        title: "Línea del libro",
        moves: [
          "Rxa4", "a3", "Rxa3", "Qe2", "Ra8", "c5", "Qa6", "Qxa6", "Nxa6", "Ra1", "Nc7", "Rxa8+",
          "Nxa8",
        ],
      },
      {
        title: "27… De7",
        moves: ["Qe7"],
      },
      {
        title: "28. Db2 Dc8",
        moves: ["Rxa4", "Qb2", "Qc8"],
      },
      {
        title: "28. Db2 Dc7",
        moves: ["Rxa4", "Qb2", "Qc7", "Re1"],
      },
      {
        title: "28. Db2 Dc6",
        moves: ["Rxa4", "Qb2", "Qc6", "Rd1"],
      },
      {
        title: "28. Db2 Txa2",
        moves: ["Rxa4", "Qb2", "Rxa2", "Qxa2"],
      },
    ],
  },

  // Capítulo 9. La cadena de peones
  'cadena-ruptura': {
    title: '3… c5',
    pdfPage: 122,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 5,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'dxc5', 'Bxc5', 'Nc3', 'f6', 'exf6', 'Nxf6', 'Nf3', 'Nc6', 'Bd3', 'e5',
      ] },
      { title: '6. ♘f3', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'dxc5', 'Bxc5', 'Nc3', 'f6', 'Nf3',
      ] },
    ],
  },
  'cadena-cambio-de-bloqueador': {
    title: 'La maniobra de cambio',
    pdfPage: 123,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 5,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nc3', 'cxd4', 'Qxd4', 'Nc6', 'Bb5', 'Bd7', 'Bxc6', 'bxc6',
      ] },
      { title: '4. c3', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be3', 'cxd4', 'Bxd4', 'Nxd4', 'Qxd4', 'Ne7', 'Nf3', 'Nc6',
        'Qf4', 'f6', 'Bb5', 'a6', 'Bxc6+', 'bxc6', 'O-O', 'fxe5', 'Nxe5',
      ] },
      { title: '4. c3 ♘c6', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Be3', 'Qb6',
      ] },
    ],
  },
  'cadena-117': {
    title: 'Diagrama 117. La cuestión esencial para las blancas es el control de las casillas "d4" y "e5". ¿Qué jugada es mejor: ♘d2 o ♕c2?',
    pdfPage: 124,
    startFen: 'r3k2r/pp1bb1pp/1q2pn2/3pB3/1P6/2PB4/P4PPP/RN1Q1RK1 w kq - 0 1',
    lines: [
      { title: 'Línea del libro', moves: [
        'Nd2', 'O-O', 'Nf3',
      ] },
      { title: '1. ♕c2', moves: [
        'Qc2', 'O-O', 'Bxf6', 'Rxf6', 'Bxh7+', 'Kh8', 'Bg6', 'e5',
      ] },
      { title: '1. ♕c2 O-O', moves: [
        'Qc2', 'O-O', 'Bxf6', 'Rxf6', 'Bxh7+', 'Kh8', 'Bd3', 'e5',
      ] },
    ],
  },
  'cadena-118': {
    title: 'Diagrama 118. ¿Qué es más conveniente para mantener el bloqueo de los peones "e6" y "d5", 15. ♗d4 ♕c7 16. ♕e2, o 15. ♕e2 directamente?',
    pdfPage: 124,
    startFen: 'r4rk1/pp1b2pp/1q1bpn2/3pB3/1P6/2PB1N2/P4PPP/R2Q1RK1 w - - 0 15',
    lines: [
      { title: 'Línea del libro', moves: [
        'Qe2', 'Rac8', 'Bd4', 'Qc7', 'Ne5',
      ] },
      { title: '15… ♗xe5', moves: [
        'Qe2', 'Bxe5', 'Nxe5', 'Rac8', 'c4',
      ] },
      { title: '15. ♗d4', moves: [
        'Bd4', 'Qc7', 'Qe2', 'Ng4', 'h3', 'e5',
      ] },
    ],
  },
  'cadena-salve': {
    title: 'Diagrama 119',
    pdfPage: 125,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 11,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'Bd7', 'dxc5', 'Bxc5', 'O-O', 'f6',
        'b4', 'Be7', 'Bf4', 'fxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Nf6', 'Nd2', 'O-O', 'Nf3', 'Bd6', 'Qe2', 'Rac8', 'Bd4', 'Qc7',
        'Ne5', 'Be8', 'Rae1', 'Bxe5', 'Bxe5', 'Qc6', 'Bd4', 'Bd7', 'Qc2', 'Rf7', 'Re3', 'b6', 'Rg3', 'Kh8', 'Bxh7', 'e5',
        'Bg6', 'Re7', 'Re1', 'Qd6', 'Be3', 'd4', 'Bg5', 'Rxc3', 'Rxc3', 'dxc3', 'Qxc3', 'Kg8', 'a3', 'Kf8', 'Bh4', 'Be8',
        'Bf5', 'Qd4', 'Qxd4', 'exd4', 'Rxe7', 'Kxe7', 'Bd3', 'Kd6', 'Bxf6', 'gxf6', 'h4',
      ] },
      { title: '6… cxd4', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4',
      ] },
      { title: '9. ♕e2', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'Bd7', 'dxc5', 'Bxc5', 'O-O', 'f6',
        'Qe2', 'fxe5', 'Nxe5', 'Nxe5', 'Qxe5', 'Nf6',
      ] },
      { title: '12… ♗f6', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'Bd7', 'dxc5', 'Bxc5', 'O-O', 'f6',
        'b4', 'Be7', 'Bf4', 'fxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Bf6', 'Qh5+', 'g6', 'Bxg6+', 'hxg6', 'Qxg6+', 'Ke7', 'Bxf6+', 'Nxf6',
        'Qg7+',
      ] },
      { title: '14… ♗b5', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'Bd7', 'dxc5', 'Bxc5', 'O-O', 'f6',
        'b4', 'Be7', 'Bf4', 'fxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Nf6', 'Nd2', 'O-O', 'Nf3', 'Bb5', 'Bd4', 'Qa6', 'Bxb5', 'Qxb5',
        'Ng5',
      ] },
      { title: '13. ♕c2', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'Bd7', 'dxc5', 'Bxc5', 'O-O', 'f6',
        'b4', 'Be7', 'Bf4', 'fxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Nf6', 'Qc2', 'O-O',
      ] },
      { title: '15… ♗xe5', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'Bd7', 'dxc5', 'Bxc5', 'O-O', 'f6',
        'b4', 'Be7', 'Bf4', 'fxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Nf6', 'Nd2', 'O-O', 'Nf3', 'Bd6', 'Qe2', 'Bxe5', 'Nxe5', 'Rac8',
        'c4',
      ] },
      { title: '24… ♘xh7', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'Bd7', 'dxc5', 'Bxc5', 'O-O', 'f6',
        'b4', 'Be7', 'Bf4', 'fxe5', 'Nxe5', 'Nxe5', 'Bxe5', 'Nf6', 'Nd2', 'O-O', 'Nf3', 'Bd6', 'Qe2', 'Rac8', 'Bd4', 'Qc7',
        'Ne5', 'Be8', 'Rae1', 'Bxe5', 'Bxe5', 'Qc6', 'Bd4', 'Bd7', 'Qc2', 'Rf7', 'Re3', 'b6', 'Rg3', 'Kh8', 'Bxh7', 'Nxh7',
        'Qg6',
      ] },
    ],
  },
  'cadena-120': {
    title: 'Diagrama 120. La base blanca ("d4") está sometida a presión. Asedio típico de la base desprotegida',
    pdfPage: 127,
    startFen: 'r3kb1r/pp1b1ppp/1qn1p3/3pPn2/3P4/1P3N2/PB2BPPP/RN1QK2R b KQkq - 0 10',
    lines: [
      { title: 'Línea del libro', moves: [
        'Bb4+', 'Kf1', 'Be7',
      ] },
      { title: '11. ♘c3', moves: [
        'Bb4+', 'Nc3',
      ] },
      { title: '11. ♘bd2', moves: [
        'Bb4+', 'Nbd2',
      ] },
      { title: '11… h5', moves: [
        'Bb4+', 'Kf1', 'h5',
      ] },
      { title: '12. g4', moves: [
        'Bb4+', 'Kf1', 'Be7', 'g4', 'Nh4',
      ] },
    ],
  },
  'cadena-base-d6': {
    title: 'La base de la cadena negra es el peón "d6"',
    pdfPage: 128,
    // Peón negro en «b6», como dicen el impreso (PDF 128) y el diagrama 110b de Hays; el impreso trae «♗e5» por «♙e5» (errata).
    startFen: '1k3r2/p1p3pp/1p1p1p1n/2PPpP2/1P2P3/7P/PN1K2P1/2R5 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: [
        'cxd6', 'cxd6', 'Rc6', 'Nf7', 'Nc4', 'Rd8', 'a4',
      ] },
      { title: '3… ♖c8', moves: [
        'cxd6', 'cxd6', 'Rc6', 'Nf7', 'Nc4', 'Rc8', 'b5', 'Rxc6', 'dxc6',
      ] },
    ],
  },
  'cadena-120a': {
    title: 'Diagrama 120a. Juegan negras. ¿Deben mantener la presión sobre "d4"? ¿O deben tratar de explotar la situación expuesta del rey blanco en "f1"?',
    pdfPage: 128,
    startFen: 'r3k2r/pp1b1ppp/1qn1p3/3pPn2/1b1P4/1P3N2/PB2BPPP/RN1Q1K1R b kq - 0 11',
    lines: [
      { title: 'Línea del libro', moves: [
        'O-O', 'g4', 'Nh6', 'Rg1', 'f6', 'exf6', 'Rxf6', 'g5', 'Rxf3', 'Bxf3', 'Nf5', 'Rg4', 'Be8', 'Qe2', 'Ncxd4', 'Rxd4',
        'Nxd4', 'Qe5', 'Bb5+', 'Kg2', 'Nf5', 'Bxd5', 'exd5', 'Qxf5', 'Rf8', 'Qxd5+', 'Rf7', 'Qd4', 'Bc5',
      ] },
      { title: '12. ♗d3', moves: [
        'O-O', 'Bd3', 'f6', 'Bxf5', 'exf5',
      ] },
      { title: '16. gxh6', moves: [
        'O-O', 'g4', 'Nh6', 'Rg1', 'f6', 'exf6', 'Rxf6', 'g5', 'Rxf3', 'gxh6', 'Rf7',
      ] },
      { title: '17… ♖f8', moves: [
        'O-O', 'g4', 'Nh6', 'Rg1', 'f6', 'exf6', 'Rxf6', 'g5', 'Rxf3', 'Bxf3', 'Nf5', 'Rg4', 'Rf8',
      ] },
      { title: '22. ♘c3', moves: [
        'O-O', 'g4', 'Nh6', 'Rg1', 'f6', 'exf6', 'Rxf6', 'g5', 'Rxf3', 'Bxf3', 'Nf5', 'Rg4', 'Be8', 'Qe2', 'Ncxd4', 'Rxd4',
        'Nxd4', 'Qe5', 'Bb5+', 'Kg2', 'Nf5', 'Nc3', 'Bxc3', 'Bxc3', 'd4',
      ] },
      { title: '11… ♗e7', moves: [
        'Be7', 'g3',
      ] },
    ],
  },
  'cadena-121': {
    title: 'Diagrama 121. Posición resultante del desplazamiento ♔f1. A pesar de su ventaja material, las blancas no están bien',
    pdfPage: 129,
    startFen: 'r5k1/pp1b2pp/1qn1p3/3p1nP1/1b1P2R1/1P3B2/PB3P1P/RN1Q1K2 b - - 0 17',
    lines: [
      { title: 'Línea del libro', moves: [
        'Be8', 'Qe2', 'Ncxd4', 'Rxd4', 'Nxd4', 'Qe5', 'Bb5+', 'Kg2', 'Nf5', 'Bxd5', 'exd5', 'Qxf5', 'Rf8', 'Qxd5+', 'Rf7', 'Qd4',
        'Bc5',
      ] },
      { title: '17… ♖f8', moves: [
        'Rf8',
      ] },
      { title: '22. ♘c3', moves: [
        'Be8', 'Qe2', 'Ncxd4', 'Rxd4', 'Nxd4', 'Qe5', 'Bb5+', 'Kg2', 'Nf5', 'Nc3', 'Bxc3', 'Bxc3', 'd4',
      ] },
    ],
  },
  'cadena-122': {
    title: 'Diagrama 122',
    pdfPage: 130,
    startFen: 'r4rk1/pppbn1pp/3p4/3Ppp2/2P1P3/2NB1P2/PP4PP/2R2RK1 b - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: [
        'f4',
      ] },
      { title: '1… fxe4', moves: [
        'fxe4', 'fxe4',
      ] },
      { title: '1… fxe4 ♘xe4', moves: [
        'fxe4', 'Nxe4',
      ] },
      { title: '1… fxe4 ♗xe4', moves: [
        'fxe4', 'Bxe4',
      ] },
    ],
  },
  'cadena-transferencia-c3': {
    title: '10… c4',
    pdfPage: 131,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 19,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'Nc6', 'd4', 'd5', 'e5', 'Bf5', 'f4', 'e6', 'Nf3', 'Nb4', 'Bb5+', 'c6', 'Ba4', 'b5', 'a3', 'Na6',
        'Bb3', 'c5', 'c3', 'c4', 'Bc2', 'Bxc2', 'Qxc2', 'Ne7',
      ] },
    ],
  },
  'cadena-paulsen-variantes': {
    title: 'Paulsen – Tarrasch',
    pdfPage: 133,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    lines: [
      { title: '15. ♘c3', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Nc3', 'Bxb5+', 'Nxb5', 'Nc2',
        'Rc1', 'Nce3+', 'fxe3', 'Nxe3+', 'Ke2', 'Nxd1', 'Rxc8+', 'Kd7', 'Rxh8', 'Nxb2', 'Rc1',
      ] },
      { title: '18. ♕d3', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Bxd7+', 'Kxd7', 'Nc3', 'Nc6',
        'Nb5', 'Na7', 'Qd3', 'Nxb5', 'axb5',
      ] },
      { title: '11… O-O', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'O-O', 'g4', 'Nh6', 'Rg1', 'f6', 'exf6', 'Rxf6', 'g5', 'Rxf3', 'Bxf3', 'Nf5',
        'Rg4', 'Be8',
      ] },
    ],
  },
  'cadena-paulsen': {
    title: 'Paulsen – Tarrasch',
    pdfPage: 133,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 51,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Bxd7+', 'Kxd7', 'Nc3', 'Nc6',
        'Nb5', 'Na7', 'Nxa7', 'Qxa7', 'Qd3', 'Qa6', 'Qxa6', 'bxa6', 'Kg2', 'Rc2', 'Bc1', 'Rb8', 'Rb1', 'Rc3', 'Bd2', 'Rcxb3',
        'Rxb3', 'Rxb3', 'Bxa5', 'Rb2', 'Bd2', 'Bb4', 'Bf4', 'h6', 'g4', 'Ne7', 'Ra1', 'Nc6', 'Bc1', 'Rc2', 'Ba3', 'Rc4',
        'Bb2', 'Bc3', 'Bxc3', 'Rxc3', 'Rb1', 'Kc7', 'g5', 'Rc4', 'gxh6', 'gxh6', 'a5', 'Ra4', 'Kg3', 'Rxa5', 'Kg4', 'Ra3',
        'Rd1', 'Rb3', 'h4', 'Ne7', 'Ne1', 'Nf5', 'Nd3', 'a5', 'Nc5', 'Rc3', 'Rb1', 'Nxd4', 'Na6+', 'Kd8', 'Rb8+', 'Rc8',
        'Rb7', 'Ke8', 'Nc7+', 'Kf8', 'Nb5', 'Nxb5', 'Rxb5', 'Ra8',
      ] },
      { title: '26… ♖a3', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Bxd7+', 'Kxd7', 'Nc3', 'Nc6',
        'Nb5', 'Na7', 'Nxa7', 'Qxa7', 'Qd3', 'Qa6', 'Qxa6', 'bxa6', 'Kg2', 'Rc2', 'Bc1', 'Rb8', 'Rb1', 'Rc3', 'Bd2', 'Rcxb3',
        'Rxb3', 'Rxb3', 'Bxa5', 'Ra3', 'Rc1',
      ] },
      { title: '27. ♖c1', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Bxd7+', 'Kxd7', 'Nc3', 'Nc6',
        'Nb5', 'Na7', 'Nxa7', 'Qxa7', 'Qd3', 'Qa6', 'Qxa6', 'bxa6', 'Kg2', 'Rc2', 'Bc1', 'Rb8', 'Rb1', 'Rc3', 'Bd2', 'Rcxb3',
        'Rxb3', 'Rxb3', 'Bxa5', 'Rb2', 'Rc1', 'Ne3+',
      ] },
      { title: '32… ♗xa3', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Bxd7+', 'Kxd7', 'Nc3', 'Nc6',
        'Nb5', 'Na7', 'Nxa7', 'Qxa7', 'Qd3', 'Qa6', 'Qxa6', 'bxa6', 'Kg2', 'Rc2', 'Bc1', 'Rb8', 'Rb1', 'Rc3', 'Bd2', 'Rcxb3',
        'Rxb3', 'Rxb3', 'Bxa5', 'Rb2', 'Bd2', 'Bb4', 'Bf4', 'h6', 'g4', 'Ne7', 'Ra1', 'Nc6', 'Bc1', 'Rc2', 'Ba3', 'Bxa3',
      ] },
    ],
  },
  'cadena-nimzovich-tarrasch-variantes': {
    title: 'Nimzovich – Tarrasch',
    pdfPage: 134,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    lines: [
      { title: '15… ♗xb5+', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Nc3', 'Bxb5+', 'Nxb5', 'Nc2',
      ] },
    ],
  },
  'cadena-nimzovich-tarrasch': {
    title: 'Nimzovich – Tarrasch',
    pdfPage: 134,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 56,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
        'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'Be7', 'g3', 'a5', 'a4', 'Rc8', 'Bb5', 'Nb4', 'Nc3', 'Na6', 'Kg2', 'Nc7',
        'Be2', 'Bb4', 'Na2', 'Na6', 'Bd3', 'Ne7', 'Rc1', 'Nc6', 'Nxb4', 'Naxb4', 'Bb1', 'h6', 'g4', 'Ne7', 'Rxc8+', 'Bxc8',
        'Ne1', 'Rf8', 'Nd3', 'f6', 'Nxb4', 'Qxb4', 'exf6', 'Rxf6', 'Bc1', 'Nc6', 'g5', 'hxg5', 'Bxg5', 'Rf8', 'Be3', 'Qe7',
        'Qg4', 'Qf6', 'Rg1', 'Rh8', 'Kh1', 'Rh4', 'Qg3', 'Rxd4', 'Bxd4', 'Nxd4', 'Qxg7', 'Qf3+', 'Qg2', 'Qxg2+', 'Rxg2', 'Nxb3',
        'h4',
      ] },
    ],
  },
  'cadena-becker-variantes': {
    title: 'Becker – Nimzovich',
    pdfPage: 135,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    lines: [
      { title: '7. ♘d2', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'Nd2', 'Ne7', 'Qg4', 'Nf5',
        'Bd3', 'Rg8', 'Qh3', 'h6',
      ] },
      { title: '11. ♕xg7', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Qxg7', 'Rg8',
      ] },
    ],
  },
  'cadena-becker': {
    title: 'Becker – Nimzovich',
    pdfPage: 135,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 25,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'Qxd5', 'Bc6',
        'Qd6+', 'Kc8', 'd5', 'Rh6', 'e6', 'Bxd5', 'Qxd5', 'Qxe6+', 'Qxe6+', 'Rxe6+', 'Kd2', 'Kb7', 'Rae1', 'Rh8', 'Rxe6', 'fxe6',
        'Re1', 'Rxh2+', 'Kd3', 'g3', 'Rg1', 'Rh3', 'Kd4', 'Kc6', 'Rg2', 'a5', 'c4', 'Rh2', 'Rxg3', 'Rxc2', 'Rxg7', 'Re2',
        'Bc1', 'Re4+', 'Kd3', 'b5', 'cxb5+', 'Kxb5', 'Be3', 'Kc6', 'Rf7', 'a4', 'Rf8', 'a3', 'Ra8', 'e5', 'Ra6+', 'Kb5',
        'Rb6+', 'Ka5', 'Rf6', 'a2', 'Bd2+', 'Kb5', 'Bc3', 'Rd4+', 'Ke2', 'Rxf4', 'Rf8', 'Kc4', 'Ba1', 'Re4+', 'Kd2', 'f4',
        'Rc8+', 'Kd5', 'Rd8+', 'Ke6', 'Re8+', 'Kf5', 'Rg8', 'f3',
      ] },
      { title: '12… ♘c6', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'Nc6', 'Bg5', 'f6',
      ] },
      { title: '12… ♘c6 a5', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'Nc6', 'a5', 'Nxa5', 'Bg5', 'f6', 'exf6', 'gxf6', 'Bh4', 'Nxh4',
        'Qg7',
      ] },
      { title: '12… ♘c6 a5 ♘xa5', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'Nc6', 'a5', 'Nxa5', 'Bg5', 'f6', 'exf6', 'gxf6', 'Bh4', 'Qe7',
      ] },
      { title: '18… ♗c6', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'Bc6', 'f5', 'f6',
      ] },
      { title: '19. gxh5', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'gxh5', 'Nf5',
      ] },
      { title: '19. h3', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'h3', 'hxg4', 'hxg4', 'Rxh1+', 'Qxh1',
      ] },
      { title: '20… dxc4', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'dxc4', 'Bd6+',
      ] },
      { title: '24. c4', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'c4', 'Qc6',
        'Qxd5', 'Qxd5', 'cxd5', 'Bb5',
      ] },
      { title: '24. c4 ♕c6', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'c4', 'Qc6',
        'cxd5', 'Qc3+',
      ] },
      { title: '25… ♔b7', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'Qxd5', 'Bc6',
        'Qd6+', 'Kb7', 'd5', 'Bb5',
      ] },
      { title: '27… ♖xe6+', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'Qxd5', 'Bc6',
        'Qd6+', 'Kc8', 'd5', 'Rh6', 'e6', 'Rxe6+', 'dxe6', 'Bxh1', 'O-O-O', 'Bf3', 'exf7', 'Qxf7', 'Qd8+', 'Kb7', 'Rd7+', 'Ka6',
      ] },
      { title: '27… ♖xe6+ dxe6', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'Qxd5', 'Bc6',
        'Qd6+', 'Kc8', 'd5', 'Rh6', 'e6', 'Rxe6+', 'dxe6', 'Bxh1', 'O-O-O', 'Be4', 'e7',
      ] },
      { title: '35. ♖xe6', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'Qxd5', 'Bc6',
        'Qd6+', 'Kc8', 'd5', 'Rh6', 'e6', 'Bxd5', 'Qxd5', 'Qxe6+', 'Qxe6+', 'Rxe6+', 'Kd2', 'Kb7', 'Rae1', 'Rh8', 'Rxe6', 'fxe6',
        'Re1', 'Rxh2+', 'Kd3', 'g3', 'Rxe6', 'g5', 'fxg5', 'g2',
      ] },
      { title: '35… g2', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'Qxd5', 'Bc6',
        'Qd6+', 'Kc8', 'd5', 'Rh6', 'e6', 'Bxd5', 'Qxd5', 'Qxe6+', 'Qxe6+', 'Rxe6+', 'Kd2', 'Kb7', 'Rae1', 'Rh8', 'Rxe6', 'fxe6',
        'Re1', 'Rxh2+', 'Kd3', 'g3', 'Rg1', 'g2',
      ] },
      { title: '53. ♔c2', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nc6', 'Nf3', 'Bb4', 'e5', 'Bxc3+', 'bxc3', 'Na5', 'a4', 'Ne7', 'Bd3', 'b6',
        'Nd2', 'c5', 'Qg4', 'c4', 'Be2', 'Nf5', 'Nf3', 'h6', 'Qh3', 'Kd7', 'g4', 'Ne7', 'Nd2', 'Qe8', 'f4', 'Kc7',
        'Ba3', 'Bd7', 'Qf3', 'h5', 'Nxc4', 'Nxc4', 'Bxc4', 'hxg4', 'Qg2', 'Nf5', 'Bd3', 'Bxa4', 'Bxf5', 'exf5', 'Qxd5', 'Bc6',
        'Qd6+', 'Kc8', 'd5', 'Rh6', 'e6', 'Bxd5', 'Qxd5', 'Qxe6+', 'Qxe6+', 'Rxe6+', 'Kd2', 'Kb7', 'Rae1', 'Rh8', 'Rxe6', 'fxe6',
        'Re1', 'Rxh2+', 'Kd3', 'g3', 'Rg1', 'Rh3', 'Kd4', 'Kc6', 'Rg2', 'a5', 'c4', 'Rh2', 'Rxg3', 'Rxc2', 'Rxg7', 'Re2',
        'Bc1', 'Re4+', 'Kd3', 'b5', 'cxb5+', 'Kxb5', 'Be3', 'Kc6', 'Rf7', 'a4', 'Rf8', 'a3', 'Ra8', 'e5', 'Ra6+', 'Kb5',
        'Rb6+', 'Ka5', 'Rf6', 'a2', 'Bd2+', 'Kb5', 'Bc3', 'Rd4+', 'Kc2', 'Rc4', 'Kb2', 'Rxc3', 'Rxf5',
      ] },
    ],
  },
  'cadena-opocensky': {
    title: 'Opocensky – Nimzovich',
    pdfPage: 137,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 22,
    lines: [
      { title: 'Línea del libro', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'cxd5', 'Rxc1', 'Rxc1', 'Nf6', 'Nh2', 'Kh8', 'Qe3', 'Nd7',
        'Nf3', 'Nf6', 'Nh2', 'Ng8', 'g5', 'f6', 'Nf3', 'fxg5', 'hxg5', 'Bc8', 'Rc6', 'Bd7', 'Bxa6', 'Bxc6', 'dxc6', 'Qc7',
        'b5', 'h6', 'gxh6', 'Ne6', 'a4', 'Bd8', 'Ba3', 'Qf7', 'Nxe5', 'dxe5', 'Bxf8', 'Qxf8', 'a5', 'Nxh6', 'axb6', 'Ng4',
        'c7', 'Nxe3', 'c8=Q', 'Qf3', 'fxe3', 'Qxg3+',
      ] },
      { title: '12. h3', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'h3', 'h6', 'Be3', 'g5', 'Nh2',
      ] },
      { title: '24. f4', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'cxd5', 'Rxc1', 'Rxc1', 'Nf6', 'Nh2', 'Kh8', 'f4', 'Ng8',
      ] },
      { title: '14. g4', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'g4', 'Nhf6',
      ] },
      { title: '18… cxd5', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'cxd5', 'exd5', 'f5', 'gxf5', 'gxf5', 'Kh1',
      ] },
      { title: '21. exd5', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'exd5', 'Nf6',
      ] },
      { title: '23. ♘g5', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'cxd5', 'Rxc1', 'Rxc1', 'Nf6', 'Ng5', 'Qd7', 'f3', 'Rc8',
      ] },
      { title: '24. f4 ♘g8', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'cxd5', 'Rxc1', 'Rxc1', 'Nf6', 'Nh2', 'Kh8', 'f4', 'Ng8',
      ] },
      { title: '31. ♖xb6', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'cxd5', 'Rxc1', 'Rxc1', 'Nf6', 'Nh2', 'Kh8', 'Qe3', 'Nd7',
        'Nf3', 'Nf6', 'Nh2', 'Ng8', 'g5', 'f6', 'Nf3', 'fxg5', 'hxg5', 'Bc8', 'Rc6', 'Bd7', 'Rxb6', 'Rxf3',
      ] },
      { title: '33… ♘e6', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'cxd5', 'Rxc1', 'Rxc1', 'Nf6', 'Nh2', 'Kh8', 'Qe3', 'Nd7',
        'Nf3', 'Nf6', 'Nh2', 'Ng8', 'g5', 'f6', 'Nf3', 'fxg5', 'hxg5', 'Bc8', 'Rc6', 'Bd7', 'Bxa6', 'Bxc6', 'dxc6', 'Qc7',
        'b5', 'Ne6', 'a4', 'Bd8', 'Ba3', 'Qf7', 'Bxd6', 'Qxf3', 'Bxe5+', 'Ng7', 'Qxf3', 'Rxf3', 'c7',
      ] },
      { title: '37. ♗xd6', moves: [
        'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'Qc2', 'b6', 'e4', 'Bb7', 'Bd3', 'Nc6', 'Nf3', 'Be7', 'a3', 'd6',
        'O-O', 'e5', 'd5', 'Nb8', 'b4', 'Nbd7', 'Bb2', 'O-O', 'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        'Qh6', 'Rc8', 'Rac1', 'a6', 'Rfd1', 'Rc7', 'h4', 'cxd5', 'cxd5', 'Rxc1', 'Rxc1', 'Nf6', 'Nh2', 'Kh8', 'Qe3', 'Nd7',
        'Nf3', 'Nf6', 'Nh2', 'Ng8', 'g5', 'f6', 'Nf3', 'fxg5', 'hxg5', 'Bc8', 'Rc6', 'Bd7', 'Bxa6', 'Bxc6', 'dxc6', 'Qc7',
        'b5', 'h6', 'gxh6', 'Ne6', 'a4', 'Bd8', 'Ba3', 'Qf7', 'Bxd6', 'Qxf3', 'Bxe5+', 'Kh7',
      ] },
    ],
  },
  'cadena-rubinstein': {
    title: 'Rubinstein – Duras',
    pdfPage: 139,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 43,
    lines: [
      { title: 'Línea del libro', moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O', 'Nf3', 'Re8', 'O-O', 'Nc6', 'Nd5', 'Bf8', 'd3', 'h6',
        'b3', 'd6', 'Bb2', 'Nxd5', 'cxd5', 'Ne7', 'e4', 'c5', 'dxc6', 'Nxc6', 'd4', 'Bg4', 'd5', 'Ne7', 'Qd3', 'Qd7',
        'Nd2', 'Bh3', 'a4', 'Bxg2', 'Kxg2', 'Reb8', 'Nc4', 'b5', 'axb5', 'Qxb5', 'Ra3', 'Ng6', 'Rfa1', 'a6', 'Bc1', 'Rb7',
        'Be3', 'f6', 'f3', 'Ne7', 'Qf1', 'Nc8', 'Nd2', 'Qb4', 'Qc4', 'Qxc4', 'Nxc4', 'Rab8', 'Nd2', 'Rc7', 'Rxa6', 'Rc2',
        'R6a2', 'Rxa2', 'Rxa2', 'Be7', 'Kf2', 'Kf7', 'Ke2', 'Ke8', 'Kd3', 'Kd7', 'Kc3', 'Bd8', 'Nc4', 'Bc7', 'g4', 'Bd8',
        'Ra6', 'Bc7', 'h4', 'Bd8', 'h5', 'Bc7', 'b4', 'Rb7', 'Ra8', 'Kd8', 'Kb3', 'Rb8', 'Rxb8', 'Bxb8', 'b5', 'Ne7',
        'b6', 'f5', 'gxf5', 'Ng8', 'Bf2', 'Nf6', 'Bh4',
      ] },
      { title: '22… ♘c8', moves: [
        'c4', 'e5', 'Nc3', 'Nf6', 'g3', 'Bb4', 'Bg2', 'O-O', 'Nf3', 'Re8', 'O-O', 'Nc6', 'Nd5', 'Bf8', 'd3', 'h6',
        'b3', 'd6', 'Bb2', 'Nxd5', 'cxd5', 'Ne7', 'e4', 'c5', 'dxc6', 'Nxc6', 'd4', 'Bg4', 'd5', 'Ne7', 'Qd3', 'Qd7',
        'Nd2', 'Bh3', 'a4', 'Bxg2', 'Kxg2', 'Reb8', 'Nc4', 'b5', 'axb5', 'Qxb5', 'Ra3', 'Nc8',
      ] },
    ],
  },
  'cadena-maroczy-variantes': {
    title: 'Maroczy – Süchting',
    pdfPage: 140,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    lines: [
      { title: '8… ♖e8', moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'e3', 'Be7', 'Nf3', 'O-O', 'Qc2', 'c6', 'a3', 'Re8',
      ] },
      { title: '8… h6', moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'e3', 'Be7', 'Nf3', 'O-O', 'Qc2', 'c6', 'a3', 'h6',
      ] },
      { title: '9… f6', moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'e3', 'Be7', 'Nf3', 'O-O', 'Qc2', 'c6', 'a3', 'Nh5',
        'h4', 'f6', 'Bd3',
      ] },
    ],
  },
  'cadena-maroczy': {
    title: 'Maroczy – Süchting',
    pdfPage: 140,
    startFen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
    diagramPly: 56,
    lines: [
      { title: 'Línea del libro', moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'e3', 'Be7', 'Nf3', 'O-O', 'Qc2', 'c6', 'a3', 'Nh5',
        'h4', 'f5', 'Be2', 'Ndf6', 'Ne5', 'Bd7', 'Qd1', 'Be8', 'c5', 'Qc7', 'b4', 'a5', 'g3', 'axb4', 'axb4', 'Rxa1',
        'Qxa1', 'Ne4', 'g4', 'Nxc3', 'Qxc3', 'Nf6', 'Bf4', 'Qc8', 'g5', 'Nd7', 'Nd3', 'Bf7', 'Kd2', 'Bd8', 'Ra1', 'Bc7',
        'Ra7', 'Re8', 'Bxc7', 'Qxc7', 'f4', 'Rb8', 'b5', 'Qc8', 'b6', 'Be8', 'Nc1', 'Nf8', 'Nb3', 'e5', 'dxe5', 'Ne6',
        'Bd3', 'g6', 'h5', 'Bf7', 'Na5', 'Nd8', 'e6', 'Qxe6', 'h6', 'd4', 'Qxd4', 'Qa2+', 'Ke1', 'Ne6', 'Qe5', 'Re8',
        'Nxb7', 'Qb3', 'Be2', 'Qb1+', 'Kf2', 'Qh1', 'Nd6', 'Qh4+', 'Kg2', 'Nxf4+', 'Qxf4', 'Bd5+', 'Bf3', 'Bxf3+',
      ] },
      { title: '28… cxb5', moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'e3', 'Be7', 'Nf3', 'O-O', 'Qc2', 'c6', 'a3', 'Nh5',
        'h4', 'f5', 'Be2', 'Ndf6', 'Ne5', 'Bd7', 'Qd1', 'Be8', 'c5', 'Qc7', 'b4', 'a5', 'g3', 'axb4', 'axb4', 'Rxa1',
        'Qxa1', 'Ne4', 'g4', 'Nxc3', 'Qxc3', 'Nf6', 'Bf4', 'Qc8', 'g5', 'Nd7', 'Nd3', 'Bf7', 'Kd2', 'Bd8', 'Ra1', 'Bc7',
        'Ra7', 'Re8', 'Bxc7', 'Qxc7', 'f4', 'Rb8', 'b5', 'cxb5', 'Nb4',
      ] },
      { title: '29. ♘b4', moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'e3', 'Be7', 'Nf3', 'O-O', 'Qc2', 'c6', 'a3', 'Nh5',
        'h4', 'f5', 'Be2', 'Ndf6', 'Ne5', 'Bd7', 'Qd1', 'Be8', 'c5', 'Qc7', 'b4', 'a5', 'g3', 'axb4', 'axb4', 'Rxa1',
        'Qxa1', 'Ne4', 'g4', 'Nxc3', 'Qxc3', 'Nf6', 'Bf4', 'Qc8', 'g5', 'Nd7', 'Nd3', 'Bf7', 'Kd2', 'Bd8', 'Ra1', 'Bc7',
        'Ra7', 'Re8', 'Bxc7', 'Qxc7', 'f4', 'Rb8', 'b5', 'Qc8', 'Nb4',
      ] },
    ],
  },
  // Capítulo 5. El cambio.
  'serie-de-cambios': {
    title: 'Diagrama 71',
    pdfPage: 84,
    startFen: '1br3k1/5pp1/2p4p/3p4/4P3/Pr3P1N/1P2R1Pn/2B1R2K w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['exd5', 'cxd5', 'Re8+', 'Rxe8', 'Rxe8+', 'Kh7', 'Rxb8', 'Rxb8', 'Kxh2'] },
    ],
  },
  'bernstein-perlis': {
    title: 'Diagrama 72. Bernstein – Perlis, San Petersburgo 1909',
    pdfPage: 85,
    startFen: '3r2k1/1p4p1/3q3p/3Pp3/1p2Q3/3R2KP/PP4P1/8 b - - 0 31',
    lines: [
      { title: 'Línea del libro', moves: ['Ra8', 'Rb3', 'Rxa2', 'Rxb4', 'Ra5', 'Rxb7', 'Rxd5', 'Rb8+', 'Qxb8', 'Qxd5+', 'Kh8', 'b3'] },
    ],
  },
  'rosselli-rubinstein': {
    title: 'Diagrama 73. Rosselli – Rubinstein, Baden-Baden 1925',
    pdfPage: 85,
    startFen: '4r2r/ppnk4/2pb1p2/3p2pp/3P4/2P1RNP1/PPR2PP1/2B3K1 b - - 0 21',
    lines: [
      { title: 'Línea del libro', moves: ['Rxe3', 'Bxe3', 'Ne8', 'Re2', 'Ng7', 'Bd2', 'Nf5', 'Re1', 'c5', 'dxc5', 'Bxc5', 'Kf1', 'h4', 'gxh4', 'g4', 'Nd4', 'Bxd4', 'cxd4', 'Rxh4', 'Bc3', 'Rh1+', 'Ke2', 'Rh2', 'Rg1', 'Nh4', 'g3', 'Nf5', 'b3', 'Ke6', 'Bb2', 'a6', 'Bc3', 'Nd6', 'Ke3', 'Ne4', 'Be1'] },
      { title: '55… f4!', startFen: '8/4r3/p5k1/Bp1p1p2/P2Pn1p1/1P1K2P1/5P2/5R2 b - - 0 55', moves: ['f4', 'gxf4', 'Rh7', 'Bd2', 'Nxd2', 'Kxd2', 'Rh3', 'f3', 'gxf3', 'Rf2', 'Kf5', 'Ke3', 'Kg4', 'b4', 'Rh1', 'f5', 'Re1+', 'Kd3', 'Re4'] },
      { title: '62. f5', startFen: '8/4r3/p5k1/Bp1p1p2/P2Pn1p1/1P1K2P1/5P2/5R2 b - - 0 55', moves: ['f4', 'gxf4', 'Rh7', 'Bd2', 'Nxd2', 'Kxd2', 'Rh3', 'f3', 'gxf3', 'Rf2', 'Kf5', 'Ke3', 'Kg4', 'f5', 'Kxf5', 'Rxf3+', 'Rxf3+', 'Kxf3', 'bxa4', 'bxa4', 'a5'] },
    ],
  },
  'nimzovich-druwa': {
    title: 'Diagrama 74. Nimzovich – Druwa, Riga 1919',
    pdfPage: 86,
    startFen: 'r2qk2r/ppp2p2/1nb1p2p/4P3/2PP4/b3BN2/P2NB1PP/4RRK1 w kq - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['d5', 'exd5', 'e6', 'fxe6', 'Ne5', 'Nxc4', 'Bh5+', 'Ke7', 'Nxc6+', 'bxc6', 'Rf7+', 'Kd6', 'Nxc4+', 'dxc4', 'Rd1+', 'Ke5', 'Bf4+', 'Ke4', 'Bf3#'] },
    ],
  },
  // Apéndice. Historia de la revolución ajedrecística entre 1911 y 1914.
  'revolucion-diagrama-i': {
    title: 'Diagrama I',
    pdfPage: 217,
    diagramPly: 6,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bd7',
      ] },
      { title: '4… ♘bd7', moves: [
        'e4', 'e6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nbd7',
      ] },
    ],
  },
  'revolucion-diagrama-ii': {
    title: 'Diagrama II',
    pdfPage: 218,
    diagramPly: 5,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5',
      ] },
    ],
  },
  'revolucion-diagrama-iv': {
    title: 'Diagrama IV',
    pdfPage: 220,
    diagramPly: 17,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'd6', 'c3', 'Bg4', 'd4',
        'Nd7', 'd5',
      ] },
    ],
  },
  'revolucion-diagrama-vi': {
    title: 'Diagrama VI',
    pdfPage: 221,
    diagramPly: 17,
    lines: [
      { title: 'Línea del libro', moves: [
        'd4', 'd5', 'c4', 'e6', 'Nc3', 'c5', 'cxd5', 'exd5', 'Nf3', 'Nc6', 'g3', 'Be6', 'Bg2', 'Be7', 'O-O',
        'Nf6', 'b3',
      ] },
    ],
  },
  'revolucion-diagrama-vii': {
    title: 'Diagrama VII',
    pdfPage: 222,
    diagramPly: 13,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'c6', 'd4', 'd5', 'e5', 'Bf5', 'Bd3', 'Bxd3', 'Qxd3', 'e6', 'Nf3', 'Qb6', 'O-O', 'Qa6',
      ] },
    ],
  },
  'gregory-nimzovich': {
    title: 'Gregory – Nimzovich',
    pdfPage: 223,
    lines: [
      { title: 'Línea del libro', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'Bg5', 'h6', 'Bxf6', 'Qxf6', 'e4', 'g6', 'Nc3', 'Qe7', 'Bc4', 'Bg7', 'O-O',
        'd6', 'Qd3', 'O-O', 'Rae1', 'a6', 'a4', 'b6', 'Ne2', 'c5', 'c3', 'Bd7', 'b3', 'Qe8', 'Qc2', 'b5',
        'axb5', 'axb5', 'Bd3', 'Qc8', 'dxc5', 'dxc5', 'e5', 'Nc6', 'Bxb5', 'Nxe5', 'Nxe5', 'Bxb5', 'Nf3', 'Qb7',
        'Nd2', 'Bc6', 'f3', 'Rfb8', 'Ng3', 'Qa7', 'Rf2', 'Bd5', 'Kf1', 'Qa2', 'Qxa2', 'Rxa2', 'c4', 'Bd4',
        'Rfe2', 'Bc6', 'Rd1', 'Rb2', 'Rc1', 'h5', 'Ke1', 'Ra8', 'Nh1', 'Raa2', 'Nf2', 'Rxd2', 'Rxd2', 'Rxd2',
        'Kxd2', 'Bxf2', 'Rb1', 'Kf8', 'b4', 'cxb4', 'Rxb4', 'Ke7', 'Rb8', 'Bd4', 'Rc8', 'Bd7', 'Ra8', 'e5',
        'Kc2', 'Bc6', 'Rc8', 'Ba4+', 'Kd3', 'Bd7', 'Rc7', 'Kd6', 'Rb7', 'Bg1', 'h3', 'h4', 'Rb8', 'Be6', 'Ra8',
        'Bb6', 'Rh8', 'Bf2', 'Ra8', 'Bf5+', 'Ke2', 'Bb6', 'Rh8', 'g5', 'Rg8', 'f6', 'Rf8', 'Ke7', 'Rb8', 'Bd4',
        'Rb5', 'Bg6', 'Ra5', 'Bf5', 'Ra6', 'Bc8', 'Rc6', 'Bd7', 'Ra6', 'Bc5', 'Kd3', 'Bf5+', 'Ke2', 'e4', 'Rc6',
        'Bd4', 'Ra6', 'Be6', 'Ra4', 'e3', 'Kd3', 'Bc5', 'Ra6', 'Bxc4+',
      ] },
      { title: '3. c4', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'c4', 'b6',
      ] },
      { title: '12. e5', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'Bg5', 'h6', 'Bxf6', 'Qxf6', 'e4', 'g6', 'Nc3', 'Qe7', 'Bc4', 'Bg7', 'O-O',
        'd6', 'Qd3', 'O-O', 'Rae1', 'a6', 'a4', 'b6', 'e5', 'd5',
      ] },
      { title: '12. d5', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'Bg5', 'h6', 'Bxf6', 'Qxf6', 'e4', 'g6', 'Nc3', 'Qe7', 'Bc4', 'Bg7', 'O-O',
        'd6', 'Qd3', 'O-O', 'Rae1', 'a6', 'a4', 'b6', 'd5', 'e5',
      ] },
      { title: '14. ♘d2', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'Bg5', 'h6', 'Bxf6', 'Qxf6', 'e4', 'g6', 'Nc3', 'Qe7', 'Bc4', 'Bg7', 'O-O',
        'd6', 'Qd3', 'O-O', 'Rae1', 'a6', 'a4', 'b6', 'Ne2', 'c5', 'c3', 'Bd7', 'Nd2', 'Bxa4', 'f4',
      ] },
      { title: '20. ♘g3', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'Bg5', 'h6', 'Bxf6', 'Qxf6', 'e4', 'g6', 'Nc3', 'Qe7', 'Bc4', 'Bg7', 'O-O',
        'd6', 'Qd3', 'O-O', 'Rae1', 'a6', 'a4', 'b6', 'Ne2', 'c5', 'c3', 'Bd7', 'b3', 'Qe8', 'Qc2', 'b5',
        'axb5', 'axb5', 'Bd3', 'Qc8', 'dxc5', 'dxc5', 'e5', 'Nc6', 'Ng3', 'b4', 'c4', 'Be8',
      ] },
      { title: '34. ♖b1', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'Bg5', 'h6', 'Bxf6', 'Qxf6', 'e4', 'g6', 'Nc3', 'Qe7', 'Bc4', 'Bg7', 'O-O',
        'd6', 'Qd3', 'O-O', 'Rae1', 'a6', 'a4', 'b6', 'Ne2', 'c5', 'c3', 'Bd7', 'b3', 'Qe8', 'Qc2', 'b5',
        'axb5', 'axb5', 'Bd3', 'Qc8', 'dxc5', 'dxc5', 'e5', 'Nc6', 'Bxb5', 'Nxe5', 'Nxe5', 'Bxb5', 'Nf3', 'Qb7',
        'Nd2', 'Bc6', 'f3', 'Rfb8', 'Ng3', 'Qa7', 'Rf2', 'Bd5', 'Kf1', 'Qa2', 'Qxa2', 'Rxa2', 'c4', 'Bd4',
        'Rfe2', 'Bc6', 'Rd1', 'Rb2', 'Rc1', 'h5', 'Ke1', 'Ra8', 'Rb1', 'Rxb1+',
      ] },
    ],
  },
  'bernstein-nimzovich': {
    title: 'Bernstein – Nimzovich',
    pdfPage: 225,
    lines: [
      { title: 'Línea del libro', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'c4', 'b6', 'Nc3', 'Bb7', 'e3', 'Bb4', 'Qb3', 'Qe7', 'a3', 'Bxc3+', 'Qxc3',
        'd6', 'b4', 'Nbd7', 'Bb2', 'a5', 'Be2', 'axb4', 'axb4', 'Rxa1+', 'Bxa1', 'O-O', 'O-O', 'Ne4', 'Qc2',
        'f5', 'Nd2', 'Nxd2', 'Qxd2', 'Ra8', 'Bc3', 'Qe8', 'd5', 'e5', 'f4', 'Bc8',
      ] },
      { title: '10… ♘e4', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'c4', 'b6', 'Nc3', 'Bb7', 'e3', 'Bb4', 'Qb3', 'Qe7', 'a3', 'Bxc3+', 'Qxc3',
        'd6', 'b4', 'Nbd7', 'Bb2', 'Ne4',
      ] },
      { title: '18… ♘f6', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'c4', 'b6', 'Nc3', 'Bb7', 'e3', 'Bb4', 'Qb3', 'Qe7', 'a3', 'Bxc3+', 'Qxc3',
        'd6', 'b4', 'Nbd7', 'Bb2', 'a5', 'Be2', 'axb4', 'axb4', 'Rxa1+', 'Bxa1', 'O-O', 'O-O', 'Ne4', 'Qc2',
        'f5', 'Nd2', 'Nxd2', 'Qxd2', 'Ra8', 'Bc3', 'Nf6',
      ] },
      { title: '19… exd5', moves: [
        'd4', 'Nf6', 'Nf3', 'e6', 'c4', 'b6', 'Nc3', 'Bb7', 'e3', 'Bb4', 'Qb3', 'Qe7', 'a3', 'Bxc3+', 'Qxc3',
        'd6', 'b4', 'Nbd7', 'Bb2', 'a5', 'Be2', 'axb4', 'axb4', 'Rxa1+', 'Bxa1', 'O-O', 'O-O', 'Ne4', 'Qc2',
        'f5', 'Nd2', 'Nxd2', 'Qxd2', 'Ra8', 'Bc3', 'Qe8', 'd5', 'exd5', 'Bf3',
      ] },
    ],
  },
  'spielmann-nimzovich': {
    title: 'Spielmann – Nimzovich',
    pdfPage: 225,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'c5', 'Nf3', 'Nf6', 'Nc3', 'd5', 'exd5', 'Nxd5', 'Bc4', 'e6', 'O-O', 'Be7', 'd4', 'Nxc3', 'bxc3',
        'O-O', 'Ne5', 'Qc7', 'Bd3', 'Nc6', 'Bf4', 'Bd6', 'Re1', 'cxd4', 'cxd4', 'Nb4', 'Bg3', 'Nxd3', 'Qxd3',
        'b6', 'c4', 'Ba6', 'Rac1', 'Rac8', 'Qb3', 'f6', 'Qa4', 'fxe5', 'dxe5', 'Ba3', 'Qxa3', 'Bxc4', 'Re4',
        'Qd7', 'h3', 'Bd5', 'Re2', 'Qb7', 'f4', 'Qf7', 'Rec2', 'Rxc2', 'Rxc2', 'Qg6', 'Qc3', 'Bxa2', 'Bh4',
        'Bd5', 'Be7', 'Re8', 'Bd6', 'Qe4', 'Qc7', 'h6', 'Rf2', 'Qe1+', 'Rf1', 'Qe3+', 'Rf2', 'a5', 'Be7',
        'Qe1+', 'Rf1', 'Qe3+', 'Rf2', 'Kh8', 'Bd8', 'Qe1+', 'Rf1', 'Qe3+', 'Rf2', 'Qe1+', 'Rf1', 'Qg3', 'Rf2',
        'Rf8', 'Qxb6', 'Rxf4', 'Be7', 'a4', 'Kf1', 'Qxg2+',
      ] },
      { title: '19. c5', moves: [
        'e4', 'c5', 'Nf3', 'Nf6', 'Nc3', 'd5', 'exd5', 'Nxd5', 'Bc4', 'e6', 'O-O', 'Be7', 'd4', 'Nxc3', 'bxc3',
        'O-O', 'Ne5', 'Qc7', 'Bd3', 'Nc6', 'Bf4', 'Bd6', 'Re1', 'cxd4', 'cxd4', 'Nb4', 'Bg3', 'Nxd3', 'Qxd3',
        'b6', 'c4', 'Ba6', 'Rac1', 'Rac8', 'Qb3', 'f6', 'c5', 'Bxe5', 'dxe5',
      ] },
      { title: '28. ♖c3', moves: [
        'e4', 'c5', 'Nf3', 'Nf6', 'Nc3', 'd5', 'exd5', 'Nxd5', 'Bc4', 'e6', 'O-O', 'Be7', 'd4', 'Nxc3', 'bxc3',
        'O-O', 'Ne5', 'Qc7', 'Bd3', 'Nc6', 'Bf4', 'Bd6', 'Re1', 'cxd4', 'cxd4', 'Nb4', 'Bg3', 'Nxd3', 'Qxd3',
        'b6', 'c4', 'Ba6', 'Rac1', 'Rac8', 'Qb3', 'f6', 'Qa4', 'fxe5', 'dxe5', 'Ba3', 'Qxa3', 'Bxc4', 'Re4',
        'Qd7', 'h3', 'Bd5', 'Re2', 'Qb7', 'f4', 'Qf7', 'Rec2', 'Rxc2', 'Rxc2', 'Qg6', 'Rc3', 'h5', 'h4', 'Rxf4',
      ] },
    ],
  },
  'schlechter-nimzovich': {
    title: 'Schlechter – Nimzovich',
    pdfPage: 225,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'c5', 'Nf3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'Qxd4', 'e6', 'Bc4', 'Nc6', 'Qe4', 'd6', 'exd6',
        'Nf6', 'Qh4', 'Bxd6', 'Nc3', 'Ne5',
      ] },
      { title: '4. c4', moves: [
        'e4', 'c5', 'Nf3', 'Nf6', 'e5', 'Nd5', 'c4',
      ] },
      { title: '8. ♗xd5', moves: [
        'e4', 'c5', 'Nf3', 'Nf6', 'e5', 'Nd5', 'd4', 'cxd4', 'Qxd4', 'e6', 'Bc4', 'Nc6', 'Qe4', 'd6', 'Bxd5',
        'exd5', 'Qxd5', 'dxe5',
      ] },
      { title: '1… ♘f6 (Alekhine)', moves: [
        'e4', 'Nf6', 'e5', 'Nd5', 'c4', 'Nb6', 'd4',
      ] },
    ],
  },
  'nimzovich-spielmann-1912': {
    title: 'Nimzovich – Spielmann',
    pdfPage: 226,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'Nc6', 'dxc5', 'Bxc5', 'Bd3', 'Nge7', 'Bf4', 'Qb6', 'O-O',
        'Qxb2', 'Nbd2', 'Qb6', 'Nb3', 'Ng6', 'Bg3', 'Be7', 'h4', 'Qb4', 'a4', 'a6', 'h5', 'Nh4', 'Nxh4', 'Bxh4',
        'c3', 'Qe7', 'Bh2', 'f5', 'exf6', 'gxf6', 'Nd4', 'e5', 'Bf5',
      ] },
    ],
  },
  'nimzovich-leonhardt': {
    title: 'Nimzovich – Leonhardt',
    pdfPage: 226,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'O-O', 'Nc6', 'a3', 'Nge7', 'b4',
        'Ng6', 'Re1', 'Be7', 'Bb2', 'a5',
      ] },
      { title: '4. ♕g4', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Qg4',
      ] },
      { title: '10… a6', moves: [
        'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'O-O', 'Nc6', 'a3', 'Nge7', 'b4',
        'Ng6', 'Re1', 'Be7', 'Bb2', 'a6',
      ] },
    ],
  },
  'nimzovich-brinckmann': {
    title: 'Diagrama 197',
    pdfPage: 226,
    startFen: 'r1r3k1/3nqp1p/1p2p1p1/p2pP2n/3P1P1P/P1BB4/1P1Q1P2/2K3RR b - - 0 19',
    lines: [
      { title: 'Línea del libro', moves: [
        'b5', 'Bxb5', 'Rab8', 'Be2', 'Nb6', 'Kd1', 'Nc4', 'Bxc4', 'Rxc4', 'Rg5', 'Ng7', 'h5', 'Nf5', 'hxg6',
        'fxg6',
      ] },
      { title: '21… ♘g7', moves: [
        'b5', 'Bxb5', 'Rab8', 'Be2', 'Ng7', 'h5', 'Nb6',
      ] },
      { title: '22. ♗xh5', moves: [
        'b5', 'Bxb5', 'Rab8', 'Be2', 'Nb6', 'Bxh5', 'Nc4', 'Qc2', 'Nxa3', 'Qd2',
      ] },
    ],
  },
  'jacobson-nimzovich': {
    title: 'Diagrama 198. Jacobson – Nimzovich, Copenhague 1923',
    pdfPage: 227,
    startFen: '2b1r1k1/5p2/3p2pp/p1pP4/2P5/5PP1/PN3KP1/5R2 b - - 0 34',
    lines: [
      { title: 'Línea del libro', moves: [
        'Bf5', 'Rc1', 'h5', 'Rc3', 'a4', 'Nd1', 'g5', 'Ne3', 'Bd7', 'Ke2', 'f5', 'Kd2', 'f4', 'gxf4', 'gxf4',
        'Nd1', 'Kf7', 'Nf2', 'Rg8',
      ] },
    ],
  },
  'nimzovich-spielmann-1904': {
    title: 'Nimzovich – Spielmann',
    pdfPage: 228,
    lines: [
      { title: 'Línea del libro', moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5', 'Be3', 'Qf6', 'Nb5', 'Bxe3', 'fxe3', 'Qh4+',
        'g3', 'Qd8', 'N1c3', 'a6', 'Nd4', 'Ne5', 'Bg2', 'd6', 'O-O', 'Bg4', 'Nf3', 'h5', 'Nxe5', 'Bxd1', 'Nxf7',
        'Qe7', 'Nxh8', 'Bg4', 'Rf7',
      ] },
      { title: '13… ♗xf3', moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5', 'Be3', 'Qf6', 'Nb5', 'Bxe3', 'fxe3', 'Qh4+',
        'g3', 'Qd8', 'N1c3', 'a6', 'Nd4', 'Ne5', 'Bg2', 'd6', 'O-O', 'Bg4', 'Nf3', 'Bxf3',
      ] },
      { title: '14… dxe5', moves: [
        'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Bc5', 'Be3', 'Qf6', 'Nb5', 'Bxe3', 'fxe3', 'Qh4+',
        'g3', 'Qd8', 'N1c3', 'a6', 'Nd4', 'Ne5', 'Bg2', 'd6', 'O-O', 'Bg4', 'Nf3', 'h5', 'Nxe5', 'dxe5',
      ] },
    ],
  },
  'nimzovich-olson': {
    title: 'Nimzovich – Olson',
    pdfPage: 228,
    lines: [
      { title: 'Línea del libro', moves: [
        'f4', 'c5', 'e4', 'Nc6', 'd3', 'g6', 'c4', 'Bg7', 'Nc3', 'b6', 'Nf3', 'Bb7', 'g4', 'e6', 'Bg2', 'Nge7',
        'Nb5', 'd6', 'O-O', 'a6', 'Na3', 'O-O', 'Qe2', 'Qd7', 'Be3', 'Nb4', 'Nc2', 'Bxb2', 'Rab1', 'Bc3',
        'Nxb4', 'Bxb4', 'Bc1', 'f6', 'Bb2', 'e5', 'g5', 'Nc6', 'gxf6', 'Qg4', 'fxe5', 'dxe5', 'Qe3', 'Qh5',
        'Ng5', 'Bc8', 'f7+', 'Kg7', 'Qf4', 'Kh6', 'Ne6+', 'exf4', 'Bg7#',
      ] },
      { title: '16… cxb4', moves: [
        'f4', 'c5', 'e4', 'Nc6', 'd3', 'g6', 'c4', 'Bg7', 'Nc3', 'b6', 'Nf3', 'Bb7', 'g4', 'e6', 'Bg2', 'Nge7',
        'Nb5', 'd6', 'O-O', 'a6', 'Na3', 'O-O', 'Qe2', 'Qd7', 'Be3', 'Nb4', 'Nc2', 'Bxb2', 'Rab1', 'Bc3',
        'Nxb4', 'cxb4', 'Bxb6',
      ] },
      { title: '19. f5', moves: [
        'f4', 'c5', 'e4', 'Nc6', 'd3', 'g6', 'c4', 'Bg7', 'Nc3', 'b6', 'Nf3', 'Bb7', 'g4', 'e6', 'Bg2', 'Nge7',
        'Nb5', 'd6', 'O-O', 'a6', 'Na3', 'O-O', 'Qe2', 'Qd7', 'Be3', 'Nb4', 'Nc2', 'Bxb2', 'Rab1', 'Bc3',
        'Nxb4', 'Bxb4', 'Bc1', 'f6', 'Bb2', 'e5', 'f5', 'g5', 'h4',
      ] },
      { title: '19… fxg5', moves: [
        'f4', 'c5', 'e4', 'Nc6', 'd3', 'g6', 'c4', 'Bg7', 'Nc3', 'b6', 'Nf3', 'Bb7', 'g4', 'e6', 'Bg2', 'Nge7',
        'Nb5', 'd6', 'O-O', 'a6', 'Na3', 'O-O', 'Qe2', 'Qd7', 'Be3', 'Nb4', 'Nc2', 'Bxb2', 'Rab1', 'Bc3',
        'Nxb4', 'Bxb4', 'Bc1', 'f6', 'Bb2', 'e5', 'g5', 'fxg5', 'Nxg5', 'Nc6', 'f5',
      ] },
    ],
  },
  'doblado-cohn': {
    title: 'Diagrama 145. Un plan activo es cambiar el peón "d6" por el de "e4", pero ¿cómo se logra esto?',
    pdfPage: 163,
    startFen: 'r2qr1k1/ppp2ppp/3p4/4n1b1/2P1PN2/4P3/PP1QB1PP/2R2RK1 b - - 0 16',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Qd7', 'Qe1', 'Ng6', 'Bd3', 'Bf6', 'Qf2', 'Be5', 'Rc2', 'Rf8', 'Kh1', 'b6', 'Qf3', 'Rae8', 'Rcf2', 'Nh8', 'Qh5',
          'c6', 'g4', 'f6', 'c5', 'Bxf4', 'Rxf4', 'dxc5', 'Bc4+', 'Nf7', 'g5', 'Re5', 'Rf5', 'Rxf5', 'exf5',
        ],
      },
      {
        title: '16… Cd7',
        moves: [
          'Nd7', 'Bf3', 'Nf6', 'Qc2', 'c6', 'Rcd1', 'Qe7',
        ],
      },
    ],
  },
  'doblado-haakanson': {
    title: 'Haakanson – Nimzovich',
    pdfPage: 164,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'Nf6', 'c4', 'e6', 'Nf3', 'b6', 'Bg5', 'h6', 'Bxf6', 'Qxf6', 'e4', 'Bb7', 'Nc3', 'Bb4', 'Qd3', 'Bxc3+',
          'bxc3', 'd6', 'Qe3', 'Nd7', 'Bd3', 'e5', 'O-O', 'O-O', 'a4', 'a5', 'Ne1', 'Rae8', 'f3', 'Qe6', 'Nc2', 'exd4',
          'cxd4', 'f5', 'd5', 'Qe5', 'Qd4', 'Nc5', 'Rad1', 'fxe4', 'fxe4', 'Nxd3', 'Rxd3', 'Qxe4',
        ],
      },
    ],
  },
  'doblado-janowski': {
    title: 'Diagrama 146. Juegan negras. ¿Cómo pueden provocar el avance del peón "d" blanco?',
    pdfPage: 164,
    diagramPly: 25,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'e3', 'b6', 'Bd3', 'Bb7', 'Nf3', 'Bxc3+', 'bxc3', 'd6', 'Qc2', 'Nbd7',
          'e4', 'e5', 'O-O', 'O-O', 'Bg5', 'h6', 'Bd2', 'Re8', 'Rae1', 'Nh7', 'h3', 'Nhf8', 'Nh2', 'Ne6', 'Be3', 'c5',
          'd5', 'Nf4', 'Be2', 'Nf8',
        ],
      },
      {
        title: '13… Cf8',
        moves: [
          'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'e3', 'b6', 'Bd3', 'Bb7', 'Nf3', 'Bxc3+', 'bxc3', 'd6', 'Qc2', 'Nbd7',
          'e4', 'e5', 'O-O', 'O-O', 'Bg5', 'h6', 'Bd2', 'Re8', 'Rae1', 'Nf8', 'h3', 'Ng6', 'Nh2', 'Re7', 'f4', 'exf4',
          'Bxf4', 'Qe8',
        ],
      },
    ],
  },
  'doblado-rosselli-147': {
    title: 'Diagrama 147. Juegan blancas, que se abstienen de infligir a su rival un complejo doblado (8. ♗xc6+ bxc6), pues comprenden la imposibilidad de forzar el avance del peón "d" contrario',
    pdfPage: 165,
    diagramPly: 14,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nf3', 'd5', 'b3', 'c5', 'e3', 'Nc6', 'Bb2', 'Bg4', 'h3', 'Bxf3', 'Qxf3', 'e5', 'Bb5', 'Qd6', 'e4', 'd4',
          'Na3', 'f6', 'Nc4', 'Qd7', 'Qh5+', 'g6', 'Qf3', 'Qc7', 'Qg4',
        ],
      },
      {
        title: '8. Axc6+',
        moves: [
          'Nf3', 'd5', 'b3', 'c5', 'e3', 'Nc6', 'Bb2', 'Bg4', 'h3', 'Bxf3', 'Qxf3', 'e5', 'Bb5', 'Qd6', 'Bxc6+', 'bxc6',
          'e4', 'Nf6',
        ],
      },
    ],
  },
  'doblado-nimzovich-samisch': {
    title: 'Nimzovich – Sämisch',
    pdfPage: 165,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'c4', 'e5', 'Nc3', 'Nf6', 'Nf3', 'Nc6', 'e4', 'Bb4', 'd3', 'd6', 'g3', 'Bg4', 'Be2', 'h6', 'Be3', 'Bxc3+',
          'bxc3', 'Qd7', 'Qc2', 'O-O', 'Qd2', 'Nh7', 'h3', 'Bxh3', 'Ng1', 'Bg4', 'f3', 'Be6', 'd4',
        ],
      },
    ],
  },
  'doblado-spielmann': {
    title: 'Diagrama 148. La posición blanca de ataque en el centro ha ayudado a disimular sus propias debilidades dinámicas ("c2" y "c3"). Su posición, por tanto, debe considerarse agazapada',
    pdfPage: 166,
    diagramPly: 19,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'Bb4', 'O-O', 'O-O', 'd3', 'd6', 'Bg5', 'Bxc3', 'bxc3', 'Qe7',
          'Re1', 'Nd8', 'd4', 'Ne6', 'Bc1', 'c6', 'Bf1', 'Rd8', 'g3', 'Qc7', 'Nh4', 'd5', 'f4', 'exf4', 'e5', 'Ne4',
          'gxf4', 'f5', 'exf6', 'Nxf6', 'f5', 'Nf8', 'Qf3', 'Qf7', 'Bd3', 'Bd7', 'Bf4', 'Re8', 'Be5', 'c5', 'Kh1', 'c4',
          'Be2', 'Bc6', 'Qf4', 'N8d7', 'Bf3', 'Re7', 'Re2', 'Rf8', 'Rg1', 'Qe8', 'Reg2', 'Rff7', 'Qh6', 'Kf8', 'Ng6+', 'hxg6',
          'Qh8+', 'Ng8', 'Bd6', 'Qd8', 'Rxg6', 'Ndf6', 'Rxf6', 'Rxf6', 'Rxg7',
        ],
      },
    ],
  },
  'doblado-perlis': {
    title: 'Diagrama 150. Las negras han aprovechado el potencial defensivo de su complejo de peones doblados. El teórico puesto avanzado de las blancas ("e5") no se puede usar',
    pdfPage: 167,
    diagramPly: 30,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'Bg5', 'dxe4', 'Nxe4', 'Be7', 'Bxf6', 'gxf6', 'Nf3', 'Nd7', 'Qd2', 'Rg8',
          'O-O-O', 'Nf8', 'c4', 'c6', 'g3', 'Qc7', 'Bg2', 'b6', 'Rhe1', 'Bb7', 'Kb1', 'O-O-O', 'Nc3', 'Kb8', 'Qe3', 'Ng6',
          'h4', 'f5', 'Ne5', 'f4', 'Qf3', 'Nxe5', 'dxe5', 'fxg3', 'fxg3', 'Bb4', 'a3', 'Bxc3', 'Qxc3', 'c5', 'Bxb7', 'Qxb7',
          'Rd6', 'Rxd6', 'exd6', 'Rd8', 'Rd1', 'Qe4+', 'Ka2', 'Rd7',
        ],
      },
    ],
  },
  'doblado-yates-olland': {
    title: 'Yates – Olland',
    pdfPage: 167,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'Bg5', 'dxe4', 'Bxf6', 'gxf6', 'Nxe4', 'f5', 'Nc3', 'Bg7', 'Nf3', 'O-O',
          'Bc4', 'b6', 'Qd3', 'Bb7', 'O-O-O', 'Nd7', 'Rhe1', 'Qf6', 'Kb1', 'Rad8', 'Qe3', 'c5', 'd5', 'e5', 'g4', 'fxg4',
          'Ng5', 'Bh6', 'Nce4', 'Qg6', 'f4', 'exf4', 'Qxf4',
        ],
      },
    ],
  },
  'doblado-teichmann': {
    title: 'Teichmann – Bernstein',
    pdfPage: 168,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'd6', 'd4', 'Bd7', 'O-O', 'Be7', 'Re1', 'exd4', 'Nxd4', 'O-O',
          'Bxc6', 'bxc6', 'b3', 'Re8', 'Bb2', 'Bf8', 'Qd3', 'g6', 'Rad1', 'Bg7', 'f3', 'Qb8', 'Bc1', 'Qb6', 'Na4', 'Qb7',
          'Nb2', 'c5', 'Ne2', 'Bb5', 'c4', 'Bc6', 'Nc3', 'Nd7', 'Be3', 'Nb6', 'Rb1', 'a5', 'Bf2',
        ],
      },
      {
        title: '23… Dc8',
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'd6', 'd4', 'Bd7', 'O-O', 'Be7', 'Re1', 'exd4', 'Nxd4', 'O-O',
          'Bxc6', 'bxc6', 'b3', 'Re8', 'Bb2', 'Bf8', 'Qd3', 'g6', 'Rad1', 'Bg7', 'f3', 'Qb8', 'Bc1', 'Qb6', 'Na4', 'Qb7',
          'Nb2', 'c5', 'Ne2', 'Bb5', 'c4', 'Bc6', 'Nc3', 'Nd7', 'Be3', 'Nb6', 'Rb1', 'a5', 'Bf2', 'Qc8', 'Nd5', 'Nxd5',
          'cxd5', 'Bd7', 'a3', 'a4',
        ],
      },
    ],
  },
  'doblado-billecard': {
    title: 'Billecard – Bernstein',
    pdfPage: 169,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Nc3', 'Nf6', 'Bb5', 'd6', 'd4', 'exd4', 'Nxd4', 'Bd7', 'O-O', 'Be7', 'Bxc6', 'bxc6',
          'b3', 'O-O', 'Bb2', 'd5', 'e5', 'Ne8', 'Qd2', 'c5', 'Nde2', 'c6', 'Rad1', 'Qc7', 'Nf4', 'Qb7', 'Na4', 'c4',
          'Bd4', 'cxb3', 'axb3', 'Nc7', 'Nd3', 'Ne6', 'Ndc5', 'Qc7', 'Nxd7', 'Qxd7', 'Qe3', 'Nxd4', 'Qxd4', 'Rab8', 'Nc5', 'Qf5',
          'Nd3',
        ],
      },
    ],
  },
  'doblado-diagrama-153': {
    title: 'Diagrama 153. Las blancas planean a2-a3, seguido de b4 y c5. Las negras se oponen a ese plan con ...♖a7 y ...♖fa8, a fin de atenuar sus efectos',
    pdfPage: 171,
    startFen: 'r4rk1/2pbqppp/1p1p1n2/p2Pp3/2P1P3/1PNN1P2/P1Q3PP/R4RK1 b - - 0 1',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Ra7', 'a3', 'Rfa8', 'Qb2', 'Qd8', 'b4', 'axb4', 'axb4', 'Qb8', 'Rfb1', 'Kf8', 'c5', 'bxc5', 'Rxa7', 'Rxa7', 'bxc5',
          'Qxb2', 'Rxb2', 'Ra3', 'Rc2', 'Bc8', 'c6', 'Ne8',
        ],
      },
    ],
  },
  'doblado-kupchik': {
    title: 'Diagrama 154. Las negras (Capablanca) inician una acción preventiva contra el avance g2-g4, y la culminan con gran virtuosismo',
    pdfPage: 171,
    startFen: '5rk1/pbq3pp/1p1bpr2/1B1p1p2/2pP1P2/2P1PR2/PP1BQ1PP/4R2K b - - 0 19',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'h5', 'Ref1', 'Rh6', 'Be1', 'g6', 'Bh4', 'Kf7', 'Qe1', 'a6', 'Ba4', 'b5', 'Bd1', 'Bc6', 'Rh3', 'a5', 'Bg5',
          'Rhh8', 'Qh4', 'b4', 'Qe1', 'Rb8', 'Rhf3', 'a4', 'R3f2', 'a3', 'b3', 'cxb3', 'Bxb3', 'Bb5', 'Rg1', 'Qxc3',
        ],
      },
    ],
  },
  'doblado-gottschall': {
    title: 'Diagrama 154a. von Gottschall – Nimzovich, Hannover 1926',
    pdfPage: 171,
    startFen: 'r7/1p3kp1/2b1pp2/2P4p/p2R1P2/P3B1PP/1P3K2/8 b - - 0 28',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Rh8', 'Rd1', 'Kg6', 'Rd4', 'Kf5', 'Bd2', 'Rf8', 'Be1', 'e5', 'fxe5', 'fxe5', 'Rh4', 'g5', 'Rb4', 'Ke6+', 'Ke2',
          'e4', 'Bf2', 'Rf3',
        ],
      },
    ],
  },
  'doblado-blackburne': {
    title: 'Blackburne – Nimzovich',
    pdfPage: 172,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e3', 'd6', 'f4', 'e5', 'fxe5', 'dxe5', 'Nc3', 'Bd6', 'e4', 'Be6', 'Nf3', 'f6', 'd3', 'Ne7', 'Be3', 'c5',
          'Qd2', 'Nbc6', 'Be2', 'Nd4', 'O-O', 'O-O', 'Nd1', 'Nec6', 'c3', 'Nxe2+', 'Qxe2', 'Re8', 'Nh4', 'Bf8', 'Nf5', 'Kh8',
          'g4', 'Qd7', 'Nf2', 'a5', 'a3', 'b5', 'Rad1', 'Rab8', 'Rd2', 'b4', 'axb4', 'axb4', 'c4', 'Ra8', 'Qf3', 'Ra2',
          'g5', 'g6', 'Ng4', 'gxf5', 'Nxf6', 'Nd4', 'Qf2', 'Qc6', 'Nxe8', 'Qxe8', 'Bxd4', 'exd4', 'exf5',
        ],
      },
    ],
  },
  'doblado-shoosmith': {
    title: 'Shoosmith – Nimzovich',
    pdfPage: 175,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'Nf6', 'c4', 'd6', 'Nf3', 'Nbd7', 'Nc3', 'e5', 'e4', 'Be7', 'Bd3', 'O-O', 'O-O', 'exd4', 'Nxd4', 'Re8',
          'b3', 'Ne5', 'Bc2', 'a6', 'Bb2', 'Bd7', 'h3', 'Bf8', 'f4', 'Ng6', 'Qf3', 'c6', 'Rae1', 'b5', 'Qd3', 'Qc7',
          'Kh1', 'Rad8', 'Bb1', 'b4', 'Nd1', 'Bc8', 'Qf3', 'Nd7', 'Nf5', 'Nc5', 'g4', 'Ne6', 'Qg3', 'Bb7', 'h4', 'd5',
          'e5', 'c5', 'cxd5', 'Rxd5', 'Kg1', 'Rd2', 'Nfe3', 'Qc6',
        ],
      },
    ],
  },
  'doblado-van-vliet': {
    title: 'Diagrama 158. Van Vliet – Nimzovich, Ostende 1907',
    pdfPage: 176,
    startFen: 'r4rk1/3q1pp1/2b2n1p/ppb1pP2/3pP1P1/PP1B3Q/1BPN3P/4RRK1 b - - 0 21',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nh7', 'Nf3', 'Qe7', 'Qg3', 'Rfe8', 'h4', 'f6', 'Ra1', 'Qb7', 'Rfe1', 'Kf7', 'Re2', 'Rh8', 'Kf2', 'Nf8', 'g5',
          'hxg5', 'hxg5', 'Nd7', 'gxf6', 'gxf6', 'Nh4', 'Rag8', 'Ng6', 'Rh5', 'Rg1', 'Rg5',
        ],
      },
    ],
  },
  'doblado-rubinstein': {
    title: 'Nimzovich – Rubinstein',
    pdfPage: 178,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'c4', 'c5', 'Nf3', 'Nf6', 'Nc3', 'd5', 'cxd5', 'Nxd5', 'e4', 'Nb4', 'Bc4', 'e6', 'O-O', 'N8c6', 'd3', 'Nd4',
          'Nxd4', 'cxd4', 'Ne2', 'a6', 'Ng3', 'Bd6', 'f4', 'O-O', 'Qf3', 'Kh8', 'Bd2', 'f5', 'Rae1', 'Nc6', 'Re2', 'Qc7',
          'exf5', 'exf5', 'Nh1', 'Bd7', 'Nf2', 'Rae8', 'Rfe1', 'Rxe2', 'Rxe2', 'Nd8', 'Nh3', 'Bc6', 'Qh5', 'g6', 'Qh4', 'Kg7',
          'Qf2', 'Bc5', 'b4', 'Bb6', 'Qh4', 'Re8', 'Re5', 'Nf7', 'Bxf7', 'Qxf7', 'Ng5', 'Qg8', 'Rxe8', 'Bxe8', 'Qe1', 'Bc6',
          'Qe7+', 'Kh8', 'b5', 'Qg7', 'Qxg7+', 'Kxg7', 'bxc6',
        ],
      },
    ],
  },
  'doblado-rosselli': {
    title: 'Nimzovich – Rosselli',
    pdfPage: 180,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nf3', 'd5', 'b3', 'c5', 'e3', 'Nc6', 'Bb2', 'Bg4', 'h3', 'Bxf3', 'Qxf3', 'e5', 'Bb5', 'Qd6', 'e4', 'd4',
          'Na3', 'f6', 'Nc4', 'Qd7', 'Qh5+', 'g6', 'Qf3', 'Qc7', 'Qg4', 'Kf7', 'f4', 'h5', 'Qf3', 'exf4', 'Bxc6', 'bxc6',
          'O-O', 'g5', 'c3', 'Rd8', 'Rae1', 'Ne7', 'e5', 'Nf5', 'cxd4', 'Nxd4', 'Qe4', 'Be7', 'h4', 'Qd7', 'exf6', 'Bxf6',
          'hxg5',
        ],
      },
    ],
  },
  'doblado-johner': {
    title: 'Johner – Nimzovich',
    pdfPage: 181,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'Nf6', 'c4', 'e6', 'Nc3', 'Bb4', 'e3', 'O-O', 'Bd3', 'c5', 'Nf3', 'Nc6', 'O-O', 'Bxc3', 'bxc3', 'd6',
          'Nd2', 'b6', 'Nb3', 'e5', 'f4', 'e4', 'Be2', 'Qd7', 'h3', 'Ne7', 'Qe1', 'h5', 'Bd2', 'Qf5', 'Kh2', 'Qh7',
          'a4', 'Nf5', 'g3', 'a5', 'Rg1', 'Nh6', 'Bf1', 'Bd7', 'Bc1', 'Rae8', 'd5', 'Kh8', 'Nd2', 'Rg8', 'Bg2', 'g5',
          'Nf1', 'Rg7', 'Ra2', 'Nf5', 'Bh1', 'Reg8', 'Qd1', 'gxf4', 'exf4', 'Bc8', 'Qb3', 'Ba6', 'Re2', 'Nh4', 'Re3', 'Bc8',
          'Qc2', 'Bxh3', 'Bxe4', 'Bf5', 'Bxf5', 'Nxf5', 'Re2', 'h4', 'Rgg2', 'hxg3+', 'Kg1', 'Qh3', 'Ne3', 'Nh4', 'Kf1', 'Re8',
        ],
      },
    ],
  },
  'distancia-riga': {
    title: 'Nimzovich – Aficionado, Riga 1910',
    pdfPage: 142,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'd6', 'Nc3', 'Nf6', 'Be2', 'Be7', 'Be3', 'Bd7', 'Qd2', 'a6',
          'f3', 'O-O', 'O-O-O', 'b5', 'Nd5', 'Nxd5', 'exd5', 'Nxd4', 'Bxd4',
        ],
      },
    ],
  },
  'distancia-diagrama-124': {
    title: 'Diagrama 124. Las blancas juegan b2-b4, permitiendo que su oponente realice el avance ...e6-e5. ¿Es una decisión correcta?',
    pdfPage: 144,
    startFen: 'r1b2rk1/1pq1bppp/p1n1pn2/2Pp4/3P4/P1NB1N2/1P3PPP/R1BQ1RK1 w - - 0 1',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'b4', 'e5', 'dxe5', 'Nxe5', 'Bf4', 'Nxf3+', 'Qxf3', 'Qd8', 'h3',
        ],
      },
    ],
  },
  'distancia-diagrama-125': {
    title: 'Diagrama 125',
    pdfPage: 144,
    diagramPly: 10,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Be7', 'd4', 'd6', 'd5', 'Nb8', 'Bd3', 'Nf6', 'c4', 'O-O', 'Nc3', 'Ne8',
          'Qe2', 'f5', 'exf5', 'Bxf5', 'Bxf5', 'Rxf5', 'Ne4',
        ],
      },
    ],
  },
  'distancia-giese': {
    title: 'Diagrama 126. Nimzovich – Giese. Juegan blancas. ¿Qué punto debe ser superprotegido?',
    pdfPage: 145,
    startFen: 'r3kbnr/pp1n1ppp/q1p1p3/3pP3/3P4/8/PPP1NPPP/RNBQ1RK1 w kq - 0 9',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nd2', 'Ne7', 'Nf3', 'Ng6', 'Re1', 'Bb4', 'c3', 'Ba5', 'Bf4', 'O-O', 'Bg3', 'Bc7', 'Ng5', 'Rfe8', 'Nf4', 'Nh8',
          'Qg4', 'Nf8', 'Re3', 'b6', 'Nh5', 'Nhg6', 'Rf3', 'Re7', 'Nf6+', 'Kh8',
        ],
      },
      {
        title: '22. Cfxh7',
        moves: [
          'Nd2', 'Ne7', 'Nf3', 'Ng6', 'Re1', 'Bb4', 'c3', 'Ba5', 'Bf4', 'O-O', 'Bg3', 'Bc7', 'Ng5', 'Rfe8', 'Nf4', 'Nh8',
          'Qg4', 'Nf8', 'Re3', 'b6', 'Nh5', 'Nhg6', 'Rf3', 'Re7', 'Nf6+', 'Kh8', 'Nfxh7', 'Nxh7', 'Nxf7+', 'Rxf7', 'Rxf7',
        ],
      },
    ],
  },
  'distancia-alekhine-128': {
    title: 'Diagrama 128. Nimzovich – Alekhine, Baden-Baden 1925. La última jugada fue 14... ♕c5-f5! Siguió 15. ♖ad1 ♖ae8. ¿Qué punto requiere superprotección?',
    pdfPage: 146,
    startFen: 'r4rk1/1pp1nppp/1bnp4/p4q2/2PP4/PPNQ2P1/1B2NPKP/R4R2 w - - 0 15',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Rad1', 'Rae8', 'Rd2', 'Qg5', 'Rfd1', 'Ba7', 'Nf4', 'Nf5', 'Nb5', 'Bb8',
        ],
      },
    ],
  },
  'distancia-michel-130': {
    title: 'Diagrama 130. Nimzovich – Michel, Semmering 1926. Las blancas optan por un avance general de peones y dejan a uno de ellos en casa, de niñera. ¿De qué modo?',
    pdfPage: 147,
    startFen: 'r2q1rk1/1p1b3p/p2bppp1/2p5/P1P5/2N1P2Q/1B1P1PPP/R4RK1 w - - 0 17',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'f4', 'Qe7', 'e4', 'Bc6', 'g4',
        ],
      },
    ],
  },
  'distancia-capablanca-martinez': {
    title: 'Capablanca – López Martínez',
    pdfPage: 148,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Bc4', 'Bc5', 'Nc3', 'Nf6', 'd3', 'Nc6', 'Bg5', 'h6', 'Bh4', 'g5', 'Bg3', 'h5', 'h4', 'g4',
          'Qd2', 'd6', 'Nge2', 'Qe7', 'O-O', 'a6', 'Nd5', 'Nxd5', 'exd5', 'Nd4', 'Nxd4', 'Bxd4', 'c3', 'Bb6', 'd4', 'f6',
        ],
      },
    ],
  },
  'distancia-filidor': {
    title: 'Línea del libro',
    pdfPage: 149,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Nf3', 'd6', 'd4', 'Nf6', 'dxe5', 'Nxe4', 'Bd3', 'Nc5', 'Bf4', 'Nxd3+', 'Qxd3', 'Nc6', 'O-O', 'Be7',
          'exd6', 'Bxd6', 'Bxd6', 'Qxd6', 'Qxd6', 'cxd6', 'Re1+', 'Be6', 'Ng5', 'Kd7', 'c3',
        ],
      },
      {
        title: '12. Cc3',
        moves: [
          'e4', 'e5', 'Nf3', 'd6', 'd4', 'Nf6', 'dxe5', 'Nxe4', 'Bd3', 'Nc5', 'Bf4', 'Nxd3+', 'Qxd3', 'Nc6', 'O-O', 'Be7',
          'exd6', 'Bxd6', 'Bxd6', 'Qxd6', 'Qxd6', 'cxd6', 'Nc3',
        ],
      },
    ],
  },
  'distancia-berndtsson': {
    title: 'K. Berndtsson – S. J. Bjurulf',
    pdfPage: 150,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'd5', 'Nf3', 'Nf6', 'Bf4', 'e6', 'e3', 'c5', 'c3', 'b6', 'Nbd2', 'Bd6', 'Ne5', 'Bxe5', 'dxe5', 'Nfd7',
          'Qg4', 'Rg8', 'Nf3', 'Nc6', 'Bd3', 'Nf8', 'Ng5', 'Qc7', 'Bxh7', 'Rh8', 'Bc2', 'Bb7', 'Nf3', 'g6', 'Bg5', 'Nxe5',
          'Nxe5', 'Qxe5', 'h4', 'b5', 'O-O', 'Nh7', 'Bf4', 'Qh5', 'Qxh5', 'gxh5', 'a4',
        ],
      },
      {
        title: '5… Cc6',
        moves: [
          'd4', 'd5', 'Nf3', 'Nf6', 'Bf4', 'e6', 'e3', 'c5', 'c3', 'Nc6', 'Nbd2', 'Be7', 'h3', 'Bd6', 'Ne5', 'Bxe5',
          'dxe5', 'Nd7', 'Nf3',
        ],
      },
    ],
  },
  'distancia-opocensky': {
    title: 'Diagrama 138. Las blancas cometen el error de desviar el caballo "c3" al flanco de rey',
    pdfPage: 152,
    startFen: 'r2q1rk1/pbpnbppp/1p1p1n2/3Pp3/1PP1P3/P1NB1N2/1BQ2PPP/R4RK1 w - - 0 13',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Ne2', 'Nh5', 'Qd2', 'g6', 'g4', 'Ng7', 'Ng3', 'c6',
        ],
      },
    ],
  },
  'distancia-alekhine-139': {
    title: 'Nimzovich – Alekhine, Semmering Baden 1926',
    pdfPage: 152,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'Nf6', 'Nc3', 'd5', 'e5', 'Nfd7', 'f4', 'e6', 'Nf3', 'c5', 'g3', 'Nc6', 'Bg2', 'Be7', 'O-O', 'O-O',
          'd3', 'Nb6', 'Ne2', 'd4', 'g4', 'f6', 'exf6', 'gxf6', 'Ng3', 'Nd5', 'Qe2', 'Bd6', 'Nh4', 'Nce7', 'Bd2', 'Qc7',
          'Qf2', 'c4', 'dxc4', 'Ne3',
        ],
      },
    ],
  },
  'distancia-yates': {
    title: 'Yates – Nimzovich, Semmering Baden 1926',
    pdfPage: 153,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nc3', 'Bb4', 'exd5', 'exd5', 'Bd3', 'Ne7', 'Nge2', 'O-O', 'O-O', 'Bg4', 'f3', 'Bh5',
          'Nf4', 'Bg6', 'Nce2', 'Bd6', 'Qe1', 'c5', 'dxc5', 'Bxc5+', 'Kh1', 'Nbc6', 'Bd2', 'Re8', 'Nxg6', 'hxg6', 'f4', 'Nf5',
          'c3', 'd4', 'c4', 'Qb6', 'Rf3', 'Bb4', 'a3', 'Bxd2', 'Qxd2', 'a5', 'Ng1', 'Re3', 'Qf2', 'Rae8', 'Rd1', 'Qb3',
          'Rd2', 'Nd6', 'c5', 'Nc4', 'Bxc4', 'Qxc4', 'Rc2', 'Qd5', 'Rc1', 'Qe4', 'f5', 'Rxf3', 'Qxf3', 'Qxf5',
        ],
      },
    ],
  },
  'distancia-rubinstein-nimzovich': {
    title: 'Rubinstein – Nimzovich',
    pdfPage: 154,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'Nf6', 'c4', 'd6', 'Nf3', 'Nbd7', 'Nc3', 'e5', 'e4', 'Be7', 'Be2', 'O-O', 'O-O', 'Re8', 'Qc2', 'Bf8',
          'b3', 'c6', 'Bb2', 'Nh5', 'g3', 'Nb8', 'Rad1', 'Qf6', 'Nb1', 'Bh3', 'Rfe1', 'Nf4', 'dxe5', 'dxe5', 'Nxe5', 'Rxe5',
          'Bf1', 'Nd7', 'Qd2', 'Bxf1', 'Rxf1', 'Nh3+', 'Kg2', 'Ng5', 'f4', 'Qg6', 'fxg5', 'Rxe4', 'Qxd7', 'Re2+', 'Rf2',
        ],
      },
    ],
  },
  'distancia-michel': {
    title: 'Nimzovich – Michel',
    pdfPage: 157,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nf3', 'd5', 'b3', 'Nf6', 'Bb2', 'c5', 'e3', 'e6', 'Ne5', 'Nbd7', 'Bb5', 'a6', 'Bxd7+', 'Nxd7', 'Nxd7', 'Bxd7',
          'O-O', 'f6', 'c4', 'dxc4', 'bxc4', 'Bd6', 'Qh5+', 'g6', 'Qh6', 'Bf8', 'Qh3', 'Be7', 'Nc3', 'O-O', 'a4', 'Bd6',
          'f4', 'Qe7', 'e4', 'Bc6', 'g4', 'f5', 'gxf5', 'exf5', 'e5', 'Bc7', 'Nd5', 'Bxd5', 'cxd5', 'Qd7', 'e6',
        ],
      },
    ],
  },
  'distancia-tarrasch': {
    title: 'Tarrasch – Mieses',
    pdfPage: 158,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nd7', 'Nf3', 'Ngf6', 'Bd3', 'Nxe4', 'Bxe4', 'Nf6', 'Bd3', 'b6',
          'Bg5', 'Bb7', 'O-O', 'Be7', 'Qe2', 'O-O', 'Rad1', 'h6', 'Bf4', 'Qd5', 'c4', 'Qa5', 'Bxc7', 'Bxf3', 'gxf3', 'Qxa2',
          'Ra1', 'Qb3', 'Bc2', 'Qb4', 'Ra4',
        ],
      },
    ],
  },
  'distancia-grunfeld': {
    title: 'Grünfeld – Tartakower',
    pdfPage: 159,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'd5', 'c4', 'dxc4', 'Nf3', 'Bg4', 'Ne5', 'Bh5', 'Nxc4', 'e6', 'Qb3', 'Nc6', 'e3', 'Rb8', 'Nc3', 'Nf6',
          'Be2', 'Bxe2', 'Nxe2', 'Bb4+', 'Nc3', 'O-O', 'O-O', 'Nd5', 'Nxd5', 'Qxd5', 'Qc2', 'e5', 'Nxe5', 'Nxe5', 'dxe5', 'Qxe5',
          'Bd2', 'Bxd2', 'Qxd2', 'Rfd8', 'Qc2', 'Rd5', 'Rad1', 'Rbd8', 'Rxd5', 'Rxd5', 'Rd1', 'g6', 'Rxd5', 'Qxd5', 'a3', 'c5',
          'h3', 'b5', 'f4', 'c4', 'Qc3', 'Qe4', 'Kf2', 'a5', 'g4', 'h6', 'h4', 'Qh1', 'Kg3', 'Qg1+', 'Kf3', 'Qh2',
          'g5', 'h5', 'Ke4', 'Qxh4', 'Qxa5', 'Qh1+', 'Ke5', 'Qc6', 'Qa4', 'h4', 'f5', 'gxf5', 'Kxf5', 'Qf3+', 'Ke5', 'h3',
          'Kd4', 'Qg4+',
        ],
      },
    ],
  },
  'distancia-kline': {
    title: 'Kline – Capablanca',
    pdfPage: 159,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'Nf6', 'Nf3', 'd6', 'c3', 'Nbd7', 'Bf4', 'c6', 'Qc2', 'Qc7', 'e4', 'e5', 'Bg3', 'Be7', 'Bd3', 'O-O',
          'Nbd2', 'Re8', 'O-O', 'Nh5', 'Nc4', 'Bf6', 'Ne3', 'Nf8', 'dxe5', 'dxe5', 'Bh4', 'Qe7', 'Bxf6', 'Qxf6', 'Ne1', 'Nf4',
          'g3', 'Nh3+', 'Kh1', 'h5', 'N3g2', 'g5', 'f3', 'Ng6', 'Ne3', 'h4', 'g4', 'Nhf4', 'Rf2', 'Nxd3', 'Nxd3', 'Be6',
          'Rd1', 'Red8', 'b3', 'Nf4', 'Ng2', 'Nxd3', 'Rxd3', 'Rxd3', 'Qxd3', 'Rd8', 'Qe2', 'h3', 'Ne3', 'a5', 'Rf1', 'a4',
          'c4', 'Rd4', 'Nc2', 'Rd7', 'Ne3', 'Qd8', 'Rd1', 'Rxd1+', 'Nxd1', 'Qd4', 'Nf2', 'b5', 'cxb5', 'axb3', 'axb3', 'Bxb3',
          'Nxh3', 'Bd1', 'Qf1', 'cxb5', 'Kg2', 'b4', 'Qb5', 'b3', 'Qe8+', 'Kg7', 'Qe7', 'b2', 'Nxg5', 'Bb3',
        ],
      },
    ],
  },
  'distancia-levenfish': {
    title: 'Rubinstein – Levenfish',
    pdfPage: 160,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e5', 'Nfd7', 'Bxe7', 'Qxe7', 'Qd2', 'O-O', 'f4', 'c5',
          'Nf3', 'f6', 'exf6', 'Qxf6', 'g3', 'Nc6', 'O-O-O', 'a6', 'Bg2', 'Nb6', 'Rhe1', 'Nc4', 'Qf2', 'b5', 'dxc5', 'Nxb2',
          'Kxb2', 'b4', 'Nd4', 'bxc3+', 'Ka1', 'Nxd4', 'Qxd4', 'Rb8', 'Re3', 'g5', 'Rxc3', 'gxf4', 'gxf4', 'Bd7', 'c6', 'Qxd4',
          'Rxd4', 'Be8', 'Bh3', 'Rf6', 'c7', 'Rc8', 'Rxd5', 'Rxc7', 'Bxe6+',
        ],
      },
    ],
  },
  'aislado-taubenhaus-ataque': {
    title: 'Diagrama 163. Nimzovich – Taubenhaus, San Petersburgo 1913. Las negras jugaron ...♘e8 (con destino a "d6"). Éste es el pistoletazo de salida para el ataque blanco. ¿Cómo debe iniciarse y cuál es su previsible desarrollo?',
    pdfPage: 185,
    startFen: 'r4rk1/1b2qppp/pp2pn2/3nN3/3P4/3BB3/PP2QPPP/2RR2K1 b - - 0 19',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Ne8', 'Qh5', 'g6', 'Qh6', 'Ng7', 'Bg5', 'f6', 'Bxg6', 'hxg6', 'Nxg6', 'Qd7', 'Bh4',
        ],
      },
      {
        title: '24… Dd6',
        moves: [
          'Ne8', 'Qh5', 'g6', 'Qh6', 'Ng7', 'Bg5', 'f6', 'Bxg6', 'hxg6', 'Nxg6', 'Qd6', 'Qh8+', 'Kf7', 'Qh7', 'fxg5', 'Ne5+',
          'Ke8', 'Qxg7', 'Qe7', 'Qg6+', 'Kd8', 'Rc6',
        ],
      },
      {
        title: '25. Axf6',
        moves: [
          'Ne8', 'Qh5', 'g6', 'Qh6', 'Ng7', 'Bg5', 'f6', 'Bxg6', 'hxg6', 'Nxg6', 'Qd7', 'Bxf6', 'Nxf6', 'Qh8+', 'Kf7', 'Ne5+',
          'Ke8', 'Nxd7', 'Rxh8', 'Nxf6+',
        ],
      },
    ],
  },
  'aislado-rubinstein-lasker': {
    title: 'Rubinstein – Lasker, Moscú 1925',
    pdfPage: 186,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'd5', 'c4', 'c6', 'e3', 'Nf6', 'Nc3', 'e6', 'Nf3', 'Nbd7', 'Bd3', 'dxc4', 'Bxc4', 'b5', 'Be2', 'a6',
          'O-O', 'Bb7', 'b3', 'Be7', 'Bb2', 'O-O', 'Ne5', 'c5', 'Bf3', 'Qc7', 'Nxd7', 'Nxd7', 'Ne4', 'Rad8', 'Rc1', 'Qb8',
          'Qe2', 'cxd4', 'exd4', 'Rc8', 'g3', 'Qa8', 'Kg2', 'Rfd8', 'Rxc8', 'Rxc8', 'Rc1', 'Rxc1', 'Bxc1', 'h6', 'Bb2', 'Nb6',
          'h3', 'Qc8', 'Qd3', 'Nd5', 'a3', 'Nb6', 'Kh2', 'Bd5', 'Kg2', 'Qc6', 'Nd2', 'a5', 'Qc3', 'Bxf3+', 'Nxf3', 'Qxc3',
          'Bxc3', 'a4', 'bxa4', 'bxa4',
        ],
      },
      {
        title: '35. Ab4',
        moves: [
          'd4', 'd5', 'c4', 'c6', 'e3', 'Nf6', 'Nc3', 'e6', 'Nf3', 'Nbd7', 'Bd3', 'dxc4', 'Bxc4', 'b5', 'Be2', 'a6',
          'O-O', 'Bb7', 'b3', 'Be7', 'Bb2', 'O-O', 'Ne5', 'c5', 'Bf3', 'Qc7', 'Nxd7', 'Nxd7', 'Ne4', 'Rad8', 'Rc1', 'Qb8',
          'Qe2', 'cxd4', 'exd4', 'Rc8', 'g3', 'Qa8', 'Kg2', 'Rfd8', 'Rxc8', 'Rxc8', 'Rc1', 'Rxc1', 'Bxc1', 'h6', 'Bb2', 'Nb6',
          'h3', 'Qc8', 'Qd3', 'Nd5', 'a3', 'Nb6', 'Kh2', 'Bd5', 'Kg2', 'Qc6', 'Nd2', 'a5', 'Qc3', 'Bxf3+', 'Nxf3', 'Qxc3',
          'Bxc3', 'a4', 'bxa4', 'bxa4', 'Bb4', 'Bxb4', 'axb4', 'a3', 'Nd2', 'Nd5',
        ],
      },
    ],
  },
  'aislado-lasker-tarrasch': {
    title: 'Lasker – Tarrasch, San Petersburgo 1914',
    pdfPage: 186,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'd5', 'Nf3', 'c5', 'c4', 'e6', 'cxd5', 'exd5', 'g3', 'Nc6', 'Bg2', 'Nf6', 'O-O', 'Be7', 'dxc5', 'Bxc5',
          'Nbd2', 'd4', 'Nb3', 'Bb6', 'Qd3', 'Be6', 'Rd1', 'Bxb3', 'Qxb3', 'Qe7', 'Bd2', 'O-O', 'a4', 'Ne4', 'Be1', 'Rad8',
          'a5', 'Bc5', 'a6', 'bxa6', 'Rac1', 'Rc8', 'Nh4', 'Bb6', 'Nf5', 'Qe5', 'Bxe4', 'Qxe4', 'Nd6',
        ],
      },
    ],
  },
  'aislado-giersing-kinch': {
    title: 'Nimzovich – J. Giersing y S. Kinch, Copenhague 1924',
    pdfPage: 187,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'c4', 'e5', 'Nf3', 'Nc6', 'd4', 'exd4', 'Nxd4', 'Nf6', 'Nxc6', 'bxc6', 'g3', 'd5', 'Bg2', 'Bb4+', 'Bd2', 'Bxd2+',
          'Nxd2', 'O-O', 'O-O', 'Rb8', 'Qc2', 'Re8', 'e3', 'Be6', 'cxd5', 'cxd5', 'Nb3', 'Qd6', 'Rfc1', 'Rec8', 'Qc5', 'Qxc5',
          'Rxc5', 'Nd7', 'Ra5', 'c5', 'Rxa7', 'c4', 'Nd4', 'Rxb2', 'Nxe6', 'fxe6', 'Rxd7', 'c3', 'Bh3', 'c2', 'Bxe6+', 'Kf8',
          'Rf7+', 'Ke8', 'Bxc8', 'Rb1+', 'Kg2', 'Rxa1', 'Rc7', 'c1=Q', 'Rxc1', 'Rxc1',
        ],
      },
    ],
  },
  'aislado-rubinstein-nimzovich': {
    title: 'Rubinstein – Nimzovich, Karlsbad 1907',
    pdfPage: 190,
    startFen: 'r2q1rk1/p4ppp/4bn2/2pp4/8/2NBP1P1/PP3PP1/2RQ1RK1 w - - 0 15',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Qa4', 'Qb6', 'Qa3', 'c4', 'Be2', 'a5', 'Rfd1', 'Qb4', 'Rd4', 'Rfd8', 'Rcd1', 'Rd7', 'Bf3', 'Rad8', 'Nb1', 'Rb8',
          'R1d2', 'Qxa3', 'Nxa3', 'Kf8', 'e4', 'dxe4', 'Rxd7', 'Nxd7', 'Bxe4', 'Nc5', 'Rd4', 'Nxe4', 'Rxe4', 'Rxb2', 'Nxc4', 'Rb4',
          'Nd6', 'Rxe4', 'Nxe4', 'Bxa2',
        ],
      },
    ],
  },
  'aislado-nimzovich-tartakower': {
    title: 'Nimzovich – Tartakower, Copenhague 1923',
    pdfPage: 190,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nf3', 'd5', 'b3', 'c5', 'e3', 'Nc6', 'Bb2', 'Bg4', 'Be2', 'Qc7', 'd4', 'cxd4', 'exd4', 'e6', 'O-O', 'Bd6',
          'h3', 'Bxf3', 'Bxf3', 'Nf6', 'c4', 'dxc4', 'bxc4', 'O-O', 'Nc3', 'Rfd8', 'Nb5', 'Qe7', 'Qe2', 'Bb8', 'd5', 'exd5',
          'Qxe7', 'Nxe7', 'Bxf6', 'gxf6', 'cxd5', 'Be5', 'Rab1',
        ],
      },
    ],
  },
  'aislado-bernstein-teichmann': {
    title: 'Diagrama 170. Bernstein – Teichmann, Karlsbad 1923. Las negras nos deleitarán con algunas elegantes piruetas',
    pdfPage: 190,
    startFen: 'r4rk1/p3qppp/Q4n2/2pp4/8/2R1PN2/PP3PPP/5RK1 w - - 0 17',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Qa3', 'Ne4', 'Rd3', 'Rfd8', 'Rfd1', 'Qe6', 'Nd2', 'Qb6', 'Nf1', 'Nf6', 'Ng3', 'Rac8', 'h3', 'h6', 'Ne2', 'Rd7',
          'Nc3', 'Qe6', 'Qa5', 'd4', 'exd4', 'cxd4', 'Nb5', 'Qf5', 'Qa4', 'Rc1', 'Rxc1', 'Qxd3', 'Rc8+', 'Kh7', 'Qc2', 'Qxc2',
          'Rxc2', 'd3', 'Rd2', 'Ne4', 'Rd1', 'Rb7', 'Nc3', 'Nxc3', 'bxc3', 'Rb2', 'Rxd3', 'Rxa2',
        ],
      },
    ],
  },
  'aislado-diagrama-171a': {
    title: 'Diagrama 171a. Las blancas sucumben, a causa de la debilidad de las casillas de su color',
    pdfPage: 192,
    startFen: '8/8/2n5/1k1p1p2/3P1P2/1K2B3/8/8 b - - 0 1',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Na5+', 'Kc3', 'Ka4', 'Bf2', 'Nc6', 'Be3', 'Na7', 'Bf2', 'Nb5+', 'Kd3', 'Kb3',
        ],
      },
    ],
  },
  'aislado-diagrama-172': {
    title: 'Diagrama 172. 1. ♕e4 fuerza el avance del peón "g", y entonces entra en acción el alfil de "f2"',
    pdfPage: 192,
    startFen: '5r1k/6pp/8/8/5p2/3B4/4QB1K/q7 w - - 0 1',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Qe4', 'g6', 'Bd4+',
        ],
      },
    ],
  },
  'aislado-horwitz': {
    title: 'Línea del libro',
    pdfPage: 193,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'd4', 'exd4', 'c3', 'dxc3', 'Bc4', 'cxb2', 'Bxb2', 'Bb4+', 'Nc3', 'Nf6', 'Ne2', 'Nxe4', 'O-O', 'Nxc3',
          'Nxc3', 'Bxc3', 'Bxc3', 'O-O', 'Qg4', 'g6', 'Qd4',
        ],
      },
    ],
  },
  'aislado-richter-tarrasch': {
    title: 'Diagrama 174. Tarrasch (con negras) encajona los caballos blancos',
    pdfPage: 193,
    startFen: '3r3r/ppp1bk1p/5p2/6p1/3p2b1/P2P4/1PPNNPPP/R3R1K1 b - - 0 19',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'c5', 'Ng3', 'h5', 'f3', 'Bd7', 'Re2', 'b5', 'Rae1', 'Bf8', 'Nge4', 'Rg8', 'Nb3', 'Rc8', 'Ned2', 'Bd6', 'Ne4',
          'Bf8', 'Ned2', 'f5', 'Re5', 'Bd6', 'R5e2', 'Ra8', 'Na5', 'Rab8', 'Nab3', 'h4', 'Kh1', 'Rg6', 'Kg1', 'Be6', 'Rf2',
          'Ra8', 'Rfe2', 'a5', 'Nb1', 'a4', 'N3d2', 'c4', 'Nf1', 'Rc8', 'Kh1', 'c3', 'bxc3', 'dxc3', 'Ne3', 'b4',
        ],
      },
    ],
  },
  'aislado-harmonist-tarrasch': {
    title: 'Harmonist – Tarrasch, Breslau 1889',
    pdfPage: 194,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6', 'O-O', 'Nxe4', 'd4', 'Nd6', 'Bxc6', 'dxc6', 'dxe5', 'Nf5', 'Qxd8+', 'Kxd8',
          'Bg5+', 'Ke8', 'Nc3', 'h6', 'Bf4', 'Be6', 'Rad1', 'Rd8', 'Ne4', 'c5', 'Rxd8+', 'Kxd8', 'Rd1+', 'Kc8', 'h3', 'b6',
          'Kf1', 'Be7', 'a3', 'Rd8', 'Rxd8+', 'Kxd8', 'c3', 'Bd5', 'Nfd2', 'Kd7', 'Ke2', 'g5', 'Bh2', 'Nh4', 'g3', 'Ng6',
          'f4', 'Ke6', 'Ke3', 'c4', 'Nf3', 'gxf4+', 'gxf4', 'c5', 'Ng3', 'Nh4', 'Nxh4', 'Bxh4', 'Ne4', 'Be7', 'Bg1', 'Bc6',
          'Bf2', 'Bd7', 'Bg3', 'Kd5', 'Nf2', 'h5', 'Kf3', 'Bf5', 'Ke3', 'b5', 'Kf3', 'a5', 'Ke3', 'b4', 'Kf3', 'Kc6',
          'axb4', 'cxb4', 'cxb4', 'axb4', 'Ne4', 'Kd5', 'Nd6', 'Bxd6', 'exd6', 'c3', 'bxc3', 'b3',
        ],
      },
    ],
  },
  'aislado-michel-tartakower': {
    title: 'Diagrama 176. Tartakower (con negras) incrementa, de forma decisiva, las posibilidades de sus alfiles',
    pdfPage: 195,
    startFen: '4r2k/3b3p/5bp1/1p1p4/8/1P1B3P/2P1N1P1/3R3K w - - 0 40',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Kg1', 'Kg7', 'Kf1', 'Bc6', 'Ng1', 'g5', 'Nf3', 'h5', 'Be2', 'Re4', 'Bd3', 'Rf4', 'Ke2', 'g4', 'hxg4', 'hxg4',
          'Nh2', 'g3', 'Nf3', 'd4', 'Rf1', 'b4', 'Nd2', 'Rh4', 'Nf3', 'Rh8', 'Kd2', 'Rh2', 'Nxh2', 'gxh2', 'Rh1', 'Be5',
          'Bf1', 'Be4', 'Kd1', 'Kf6', 'Kd2', 'Kg5', 'Kd1', 'Kg4',
        ],
      },
    ],
  },
  'aislado-nimzovich-taubenhaus': {
    title: 'Nimzovich – Taubenhaus, San Petersburgo 1913',
    pdfPage: 196,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'd5', 'Nf3', 'Nf6', 'c4', 'e6', 'e3', 'c5', 'Bd3', 'Nc6', 'O-O', 'dxc4', 'Bxc4', 'cxd4', 'exd4', 'Be7',
          'Nc3', 'O-O', 'Be3', 'b6', 'Qe2', 'Bb7', 'Rfd1', 'Nb4', 'Ne5', 'Rc8', 'Rac1', 'Nbd5', 'Nb5', 'a6', 'Na7', 'Ra8',
          'Nac6', 'Qd6', 'Nxe7+', 'Qxe7', 'Bd3', 'Nxe3', 'fxe3', 'b5', 'Rc5', 'Rfc8', 'Rdc1', 'g6', 'a3', 'Ne8', 'b4', 'Nd6',
          'Qf2', 'f5', 'Qf4', 'Ne8', 'Be2', 'Nd6', 'Bf3', 'Rxc5', 'dxc5', 'Ne8', 'Rd1', 'Nf6', 'c6', 'Bc8', 'c7', 'Ra7',
          'Rd8+', 'Kg7', 'Rxc8', 'Rxc7', 'Nxg6',
        ],
      },
    ],
  },
  'aislado-rubinstein-znosko-borovsky': {
    title: 'Rubinstein – Znosko-Borovsky, San Petersburgo 1909',
    pdfPage: 197,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'd4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Be7', 'e3', 'Nbd7', 'Nf3', 'O-O', 'Qc2', 'b6', 'cxd5', 'exd5',
          'Bd3', 'Bb7', 'O-O-O', 'Ne4', 'h4', 'f5', 'Kb1', 'c5', 'dxc5', 'bxc5', 'Nxe4', 'fxe4', 'Bxe4', 'dxe4', 'Qb3+', 'Kh8',
          'Qxb7', 'exf3', 'Rxd7', 'Qe8', 'Rxe7', 'Qg6+', 'Ka1', 'Rab8', 'Qe4', 'Qxe4', 'Rxe4', 'fxg2', 'Rg1', 'Rxf2', 'Rf4', 'Rc2',
          'b3', 'h6', 'Be7', 'Re8', 'Kb1', 'Re2', 'Bxc5', 'Rd8', 'Bd4', 'Rc8', 'Rg4',
        ],
      },
    ],
  },
  // Posiciones que la prosa describe con palabras («Blancas: ♖g1, ♗e3, ♙h2…») y que el libro no dibuja. Se enlazan desde
  // un <PosicionDelTexto id=…/> sin salida: el tablero solo aparece, fijo, al tocar una de sus jugadas. Un esquema que
  // no nombra uno de los reyes lo lleva oculto (ver replayGame).
  'esquema-columna-f': {
    title: 'Posición esquemática',
    pdfPage: 27,
    startFen: '2rb1k2/8/5p2/8/3N4/8/3R4/5R2 w - - 0 1',
    lines: [{
      title: 'Línea del libro',
      // El libro deja libre la jugada del rey («♔~»): se elige una que no defienda «f6». Tras 1. ♘e6+ puede ir también a
      // «e8», «e7» o «f7» («g7» está atacada por el caballo): flechas celestes a esas y verde a la elegida.
      moves: ['Ne6+', 'Kg8', 'Nxd8', 'Rxd8', 'Rxf6'],
      flechas: { 1: [{ from: 'f8', to: 'e8' }, { from: 'f8', to: 'e7' }, { from: 'f8', to: 'f7' }, { from: 'f8', to: 'g8', color: 'verde' }] },
    }],
  },
  'esquema-columna-g': {
    title: 'Posición esquemática',
    pdfPage: 29,
    startFen: '8/7k/7p/8/8/4B3/7P/6R1 w - - 0 1',
    lines: [
      { title: 'Explotación directa', moves: ['Bd4', 'w:Rg7+'] },
      { title: 'Explotación indirecta', moves: ['Rg3', 'w:Rh3', 'w:Rxh6'] },
    ],
  },
  // El texto lista «♘c6» entre las blancas, pero el caballo va «a f5, vía e2 y g3»: solo sale de c3 (errata de la edición).
  'esquema-italiana': {
    title: 'Posición esquemática',
    pdfPage: 29,
    startFen: 'r4rk1/ppp1b1pp/5p2/4p3/4P3/2NP4/PPP3PP/R4RK1 w - - 0 1',
    lines: [{ title: 'El caballo a f5', moves: ['Ne2', 'w:Ng3', 'w:Nf5', 'g6'] }],
  },
  // «Si modificamos la posición del diagrama 27, añadiendo una torre blanca en "d1", retirando el peón de "h2" y situando
  // un caballo negro en "g6"»: el diagrama 27 (r5k1/p1pR2pp/1p6/8/8/8/PPP3PP/2K5) con esos tres cambios y juegan blancas.
  'esquema-diagrama-27-modificado': {
    title: 'Posición esquemática',
    pdfPage: 35,
    startFen: 'r5k1/p1pR2pp/1p4n1/8/8/8/PPP3P1/2KR4 w - - 0 1',
    lines: [
      { title: '1. ♖d8+', moves: ['Rd8+', 'Rxd8', 'Rxd8+', 'Nf8', 'Rc8', 'c5', 'Rc7'] },
      { title: '♖1d4-c4', moves: ['R1d4', 'w:Rc4'] },
    ],
  },
  'esquema-torres-dobladas': {
    title: 'Posición esquemática',
    pdfPage: 38,
    startFen: '4k3/3R1R2/8/4p3/5p2/5b1P/7K/5r2 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Rfe7+', 'Kf8', 'Rf7+', 'Kg8', 'Rg7+', 'Kh8', 'Rh7+', 'Kg8', 'Rhg7+', 'Kh8', 'Rh7+', 'Kg8', 'Rdg7+'] },
      { title: '1. ♖de7+?', moves: ['Rde7+', 'Kd8', 'Rd7+', 'Kc8', 'Rc7+', 'Kb8'] },
      { title: '4. ♖g1??', moves: ['Rfe7+', 'Kf8', 'Rf7+', 'Kg8', 'Rg7+', 'Kh8', 'Rg1', 'Rf2+'] },
    ],
  },
  'esquema-tablas-torre-caballo': {
    title: 'Posición esquemática',
    pdfPage: 38,
    startFen: '5k2/1R6/5N2/8/8/8/2ppp2K/8 w - - 0 1',
    lines: [
      { title: '1. ♘h7+', moves: ['Nh7+', 'Ke8', 'Nf6+', 'Kd8'] },
      { title: '1. ♖d7', moves: ['Rd7', 'e1=Q', 'Nh7+'] },
    ],
  },
  'esquema-tablas-torre-caballo-torre-c8': {
    title: 'Posición esquemática',
    pdfPage: 38,
    startFen: '2r2k2/1R6/5N2/8/8/8/2ppp2K/8 w - - 0 1',
    lines: [
      { title: '1. ♖d7 ♖c6', moves: ['Rd7', 'Rc6'] },
      { title: '1. ♘h7+', moves: ['Nh7+', 'Ke8', 'Nf6+', 'Kd8', 'Rd7#'] },
    ],
  },
  'esquema-cuarto-caso': {
    title: 'Posición esquemática',
    pdfPage: 38,
    startFen: '2rr3k/RR6/6P1/8/8/7P/6PK/5b2 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Rh7+', 'Kg8', 'Rag7+', 'Kf8', 'Rf7+'] }],
  },
  'esquema-quinto-caso': {
    title: 'Posición esquemática',
    pdfPage: 38,
    startFen: '1q5k/R2R4/8/8/8/8/8/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Rh7+', 'Kg8', 'Rag7+', 'Kf8', 'Rh8+'] }],
  },
  'esquema-romper-contacto': {
    title: 'Posición esquemática',
    pdfPage: 39,
    startFen: 'q4k2/6RR/8/8/8/8/r7/4B3 w - - 0 1',
    lines: [
      { title: 'Con alfil en «e1»', moves: ['Bb4+', 'Ke8', 'Rh8#'] },
      { title: 'Con peón en «e6»', startFen: 'q4k2/6RR/4P3/8/8/8/r7/8 w - - 0 1', moves: ['e7+', 'Ke8', 'Rh8+', 'Kd7'] },
    ],
  },
  // El peón pasado (capítulo 4). Posiciones que la prosa describe o que el libro dibuja en dos figuras (diagramas 57, 58 y
  // 63: un FEN con dos reyes por bando, que no se puede jugar) y que aquí se parten en una posición por figura.
  'esquema-bloqueo-vacaciones': {
    title: 'Posición esquemática',
    pdfPage: 65,
    // «blancas: ♔d1, ♖h4; negras: ♔a8, ♖h8, ♙h5, ♙b4». El impreso trae 1. ♖xb4 (PDF 65).
    startFen: 'k6r/8/8/7p/1p5R/8/8/3K4 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Rxb4', 'h4', 'Rb2', 'h3', 'Rh2'] }],
  },
  'esquema-diagrama-57-derecha': {
    title: 'Diagrama 57, figura derecha',
    pdfPage: 70,
    startFen: '6k1/8/8/5p1p/8/6P1/5PKP/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Kf3', 'Kg7', 'Kf4', 'Kf6', 'h4', 'Kg6', 'Ke5'] }],
  },
  'esquema-diagrama-57-alfiles': {
    title: 'Diagrama 57, figura derecha, con alfiles en «f1» y «f7»',
    pdfPage: 70,
    startFen: '6k1/5b2/8/5p1p/8/6P1/5PKP/5B2 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Kf3', 'Kg7', 'Kf4', 'Kf6', 'Bd3', 'Be6'] }],
  },
  'esquema-diagrama-57-izquierda': {
    title: 'Diagrama 57, figura izquierda',
    pdfPage: 70,
    startFen: '8/8/2p1K3/k1P5/8/8/8/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Kd7', 'Kb5', 'Kd6'] },
      { title: '1. ♔d6?', moves: ['Kd6', 'Kb5'] },
    ],
  },
  'esquema-diagrama-58-derecha': {
    title: 'Diagrama 58, figura derecha',
    pdfPage: 70,
    startFen: '8/5k2/4p3/4P2K/8/8/8/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Kh6', 'Kf8', 'Kg6', 'Ke7', 'Kg7', 'Ke8', 'Kf6', 'Kd7', 'Kf7'] }],
  },
  'esquema-diagrama-58-izquierda': {
    title: 'Diagrama 58, figura izquierda',
    pdfPage: 71,
    startFen: '8/8/1k6/8/2K5/1P6/8/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Kb4', 'Ka6', 'Kc5', 'Kb7', 'Kb5', 'Ka7', 'Kc6'] },
      { title: 'O bien 1… ♔c6', moves: ['Kb4', 'Kc6', 'Ka5', 'Kb7', 'Kb5', 'Ka7', 'Kc6'] },
    ],
  },
  'esquema-rodeo-peones': {
    title: 'Posición esquemática',
    pdfPage: 71,
    // «♔h5, ♙a4, ♙a5, ♙f5 (blancas) – ♔d4, ♙b7, ♙f6 (negras)».
    startFen: '8/1p6/5p2/P4P1K/P2k4/8/8/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Kg6', 'Ke5', 'a6', 'bxa6', 'a5'] }],
  },
  'esquema-bloqueo-reserva': {
    title: 'Posición esquemática',
    pdfPage: 71,
    // «♔c4, ♙b4 (blancas) – ♔c6 (negras)».
    startFen: '8/8/2k5/8/1PK5/8/8/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['b5+', 'Kb6', 'Kb4', 'Kb7', 'Kc5', 'Kc7', 'b6+', 'Kb7', 'Kb5', 'Kb8', 'Kc6', 'Kc8', 'b7+', 'Kb8', 'Kb6'] }],
  },
  'esquema-bloqueo-reserva-b5': {
    title: 'Posición esquemática',
    pdfPage: 71,
    // «♔c5, ♙b5 (blancas) – ♔b7 (negras)», con las negras en juego.
    startFen: '8/1k6/8/1PK5/8/8/8/8 b - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Kb8', 'Kb6'] }],
  },
  'esquema-peon-protegido': {
    title: 'Posición esquemática',
    pdfPage: 74,
    // «♔a1, ♙f5, ♙g4 (blancas) – ♔e5, ♙g5 (negras)», con las negras en juego.
    startFen: '8/8/8/4kPp1/6P1/8/8/K7 b - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Kf4', 'f6', 'Ke5', 'f7', 'Ke6', 'f8=Q'] }],
  },
  'esquema-peon-alejado': {
    title: 'Posición esquemática',
    pdfPage: 74,
    // «♔e4, ♙a4, ♙c4, ♙h2 (blancas) – ♔d6, ♙a5, ♙e5, ♙g7 (negras)».
    startFen: '8/6p1/3k4/p3p3/P1P1K3/8/7P/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['h4', 'g6', 'c5+', 'Kxc5', 'Kxe5', 'Kb4', 'Kf6', 'Kxa4', 'Kxg6', 'Kb3', 'h5'] },
      { title: '1. c5+?', moves: ['c5+', 'Kxc5', 'Kxe5'] },
    ],
  },
  'esquema-sacrificio-de-desvio': {
    title: 'Posición esquemática',
    pdfPage: 76,
    // «♔g3, ♙a4, ♙h2 (blancas) – ♔h5, ♙a5 (negras)».
    startFen: '8/8/8/p6k/P7/6K1/7P/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Kf4', 'Kh4', 'Ke5', 'Kh3', 'Kd6'] },
      { title: '1. h4??', moves: ['h4', 'Kg6', 'Kf4', 'Kh5', 'Ke5', 'Kxh4', 'Kd5', 'Kg5', 'Kc4', 'Kf5', 'Kb5', 'Ke6', 'Kxa5', 'Kd7', 'Kb6', 'Kc8', 'Ka7', 'Kc7'] },
    ],
  },
  'esquema-diagrama-63-derecha': {
    title: 'Diagrama 63, figura derecha',
    pdfPage: 76,
    startFen: '8/8/5k2/7p/4KP1P/8/8/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['f5', 'Kf7', 'Ke5', 'Ke7', 'f6+', 'Kf7', 'Kf5', 'Kf8', 'Kg6'] }],
  },
  'esquema-diagrama-63-izquierda': {
    title: 'Diagrama 63, figura izquierda',
    pdfPage: 75,
    startFen: '8/p7/2k5/8/2PK4/8/P7/8 w - - 0 1',
    lines: [
      { title: '7… a5 y 9. ♔d6', moves: [...avanceDelPeonC, 'a5', 'a3', 'a4', 'Kd6'] },
      { title: '7… a5 y 9. ♔b6', moves: [...avanceDelPeonC, 'a5', 'a3', 'a4', 'Kb6'] },
      { title: '7… a6', moves: [...avanceDelPeonC, 'a6', 'a4', 'a5', 'Kd6'] },
    ],
  },
  // El cambio (capítulo 5). Posiciones que la prosa describe con palabras.
  'esquema-cambio-simple': {
    title: 'Posición esquemática',
    pdfPage: 83,
    // «♖e1, ♗e4 (blancas) – ♔g8, ♘c6, ♗b3, ♙f7, ♙g7, ♙h7 (negras)»: las blancas no nombran rey. Las respuestas negras
    // («1… ♔f8 o 1… g6») valen tras cualquiera de las dos jugadas y el texto no las empareja: no se enlazan. Tampoco 1. ♖a1:
    // el rey blanco oculto cae en «a1» (la esquina menos atacada) y la torre no puede ir.
    startFen: '6k1/5ppp/2n5/8/4B3/1b6/8/4R3 w - - 0 1',
    lines: [
      { title: '1. ♗xc6', moves: ['Bxc6'] },
      { title: '1. ♗f3', moves: ['Bf3'] },
    ],
  },
  'esquema-tiempo-en-la-retirada': {
    title: 'Posición esquemática',
    pdfPage: 84,
    // «♔b1, ♖b3, ♘d2, ♙f3 (blancas) – ♔h8, ♗f6, ♘b6, ♙a7, ♙a5 (negras)».
    startFen: '7k/p7/1n3b2/p7/8/1R3P2/3N4/1K6 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Ne4', 'a4', 'Rxb6', 'axb6', 'Nxf6'] }],
  },
  'esquema-dama-condenada': {
    title: 'Posición esquemática',
    pdfPage: 84,
    // «♔h2, ♕b2, ♙a2, ♙e5, ♙h3 (blancas) – ♔b8, ♕d6, ♘b7, ♙a4 (negras)», con las negras en juego.
    startFen: '1k6/1n6/3q4/4P3/p7/7P/PQ5K/8 b - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['a3', 'Qxb7+'] }],
  },
  // Segunda parte, capítulo 4. La superprotección.
  'superproteccion-rubinstein': {
    title: 'Nimzovich – Rubinstein, Karlsbad 1911.',
    pdfPage: 198,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
          'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'h5', 'g3', 'Rc8', 'Kg2', 'g6', 'h3', 'Be7', 'Qd2', 'a5', 'Rc1', 'Bf8',
          'Qd1', 'Bh6', 'Rc3', 'O-O', 'g4', 'Nfe7', 'Na3', 'Nb4', 'Nc2', 'Rxc3', 'Bxc3', 'Nxc2', 'Qxc2', 'Rc8', 'Qb2', 'Bb5',
          'Bxb5', 'Qxb5', 'Bd2', 'Bf8', 'Rc1', 'hxg4', 'hxg4', 'Rc6', 'Qa3', 'Rxc1', 'Qxc1',
        ],
      },
      {
        title: '14. g4',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
          'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'h5', 'g3', 'Rc8', 'Kg2', 'g6', 'g4', 'Nh4+',
        ],
      },
      {
        title: '29… ♘f5',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6', 'Bd3', 'cxd4', 'cxd4', 'Bd7', 'Be2', 'Nge7',
          'b3', 'Nf5', 'Bb2', 'Bb4+', 'Kf1', 'h5', 'g3', 'Rc8', 'Kg2', 'g6', 'h3', 'Be7', 'Qd2', 'a5', 'Rc1', 'Bf8',
          'Qd1', 'Bh6', 'Rc3', 'O-O', 'g4', 'Nfe7', 'Na3', 'Nb4', 'Nc2', 'Rxc3', 'Bxc3', 'Nxc2', 'Qxc2', 'Rc8', 'Qb2', 'Bb5',
          'Bxb5', 'Qxb5', 'Bd2', 'Bf8', 'Rc1', 'hxg4', 'hxg4', 'Rc6', 'Qa3', 'Nf5', 'Rxc6', 'Bxa3', 'Rc8+', 'Kg7', 'gxf5',
        ],
      },
    ],
  },
  'superproteccion-spielmann': {
    title: 'Nimzovich – Spielmann, Estocolmo 1920.',
    pdfPage: 199,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'Nc6', 'c3', 'Qb6', 'Be2', 'cxd4', 'cxd4', 'Nh6', 'Nc3', 'Nf5',
          'Na4', 'Qa5+', 'Bd2', 'Bb4', 'Bc3', 'Bd7', 'a3', 'Bxc3+', 'Nxc3', 'h5', 'O-O', 'Rc8', 'Qd2', 'Qd8', 'h3', 'Na5',
          'Rad1', 'Qb6', 'Rfe1', 'Nc4', 'Bxc4', 'Rxc4', 'Ne2', 'Ba4', 'Rc1', 'Bb3', 'Rxc4', 'Bxc4', 'Ng3', 'Ne7',
        ],
      },
      {
        title: '11… ♗xc3+ y 12… ♕b4',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'Nc6', 'c3', 'Qb6', 'Be2', 'cxd4', 'cxd4', 'Nh6', 'Nc3', 'Nf5',
          'Na4', 'Qa5+', 'Bd2', 'Bb4', 'Bc3', 'Bxc3+', 'Nxc3', 'Qb4', 'Bb5', 'O-O', 'Bxc6', 'Qxb2', 'Na4', 'Qb4+', 'Qd2',
        ],
      },
      {
        title: '11… ♗xc3+ y 12… ♕b6',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'Nc6', 'c3', 'Qb6', 'Be2', 'cxd4', 'cxd4', 'Nh6', 'Nc3', 'Nf5',
          'Na4', 'Qa5+', 'Bd2', 'Bb4', 'Bc3', 'Bxc3+', 'Nxc3', 'Qb6', 'Na4',
        ],
      },
      {
        title: '16… g5',
        moves: [
          'e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'Nf3', 'Nc6', 'c3', 'Qb6', 'Be2', 'cxd4', 'cxd4', 'Nh6', 'Nc3', 'Nf5',
          'Na4', 'Qa5+', 'Bd2', 'Bb4', 'Bc3', 'Bd7', 'a3', 'Bxc3+', 'Nxc3', 'h5', 'O-O', 'Rc8', 'Qd2', 'Qd8', 'h3', 'g5',
          'g4', 'hxg4', 'hxg4', 'Nh4', 'Nxh4', 'Rxh4', 'Kg2',
        ],
      },
    ],
  },
  'superproteccion-reti-yates': {
    title: 'Réti – Yates, Nueva York 1924',
    pdfPage: 199,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nf3', 'd5', 'c4', 'e6', 'g3', 'Nf6', 'Bg2', 'Bd6', 'b3', 'O-O', 'O-O', 'Re8', 'Bb2', 'Nbd7', 'd3', 'c6',
          'Nbd2', 'e5', 'cxd5', 'cxd5', 'Rc1', 'Nf8', 'Rc2', 'Bd7', 'Qa1', 'Ng6', 'Rfc1', 'b5', 'Nf1', 'Qb8', 'Ne3', 'a5',
        ],
      },
      {
        title: '5… c6',
        moves: [
          'Nf3', 'd5', 'c4', 'e6', 'g3', 'Nf6', 'Bg2', 'Bd6', 'b3', 'c6',
        ],
      },
      {
        title: '8. d4',
        moves: [
          'Nf3', 'd5', 'c4', 'e6', 'g3', 'Nf6', 'Bg2', 'Bd6', 'b3', 'O-O', 'O-O', 'Re8', 'Bb2', 'Nbd7', 'd4',
        ],
      },
    ],
  },
  'superproteccion-schurig-laue': {
    title: 'Schurig y Laue – Nimzovich',
    pdfPage: 200,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'd4', 'Bf8', 'e5', 'Ne8', 'f4', 'Qb5', 'Qc2', 'a3', 'Bc1', 'Bc5', 'Rxc5', 'Nxc5',
          'dxc5', 'Rc8', 'Nb1', 'Qxc5+', 'Qxc5', 'Rxc5', 'Bxa3', 'bxa3', 'Nxa3', 'Ra5', 'Nc2', 'Rxa2', 'Nd4', 'Rb2', 'f5', 'Nc7',
          'fxe6', 'Nxe6', 'Nc6', 'd4',
        ],
      },
      {
        title: '7… e5',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'e5',
        ],
      },
      {
        title: '12. e4',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'e4',
        ],
      },
      {
        title: '19. f4',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'f4', 'Bc5+', 'd4', 'Bf8', 'e5',
        ],
      },
      {
        title: '21… a3',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'd4', 'Bf8', 'e5', 'Ne8', 'f4', 'a3',
        ],
      },
      {
        title: '23. ♗f1',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'd4', 'Bf8', 'e5', 'Ne8', 'f4', 'Qb5', 'Qc2', 'a3', 'Bf1',
        ],
      },
      {
        title: '23… ♘c5',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'd4', 'Bf8', 'e5', 'Ne8', 'f4', 'Qb5', 'Qc2', 'a3', 'Bc1', 'Nc5',
        ],
      },
      {
        title: '25. ♗f1',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'd4', 'Bf8', 'e5', 'Ne8', 'f4', 'Qb5', 'Qc2', 'a3', 'Bc1', 'Bc5', 'Rxc5', 'Nxc5',
          'Bf1',
        ],
      },
      {
        title: '28. ♗d2 y 31. ♗xg2',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'd4', 'Bf8', 'e5', 'Ne8', 'f4', 'Qb5', 'Qc2', 'a3', 'Bc1', 'Bc5', 'Rxc5', 'Nxc5',
          'dxc5', 'Rc8', 'Nb1', 'Qxc5+', 'Qxc5', 'Rxc5', 'Bd2', 'Rc2', 'Bf1', 'Rxa2', 'Bxb4', 'Rg2+', 'Bxg2', 'a2',
        ],
      },
      {
        title: '28. ♗d2 y 31. ♔xg2',
        moves: [
          'Nf3', 'e6', 'g3', 'd5', 'Bg2', 'c6', 'b3', 'Bd6', 'Bb2', 'Nf6', 'd3', 'Nbd7', 'Nbd2', 'Qc7', 'O-O', 'a5',
          'c4', 'b5', 'cxb5', 'cxb5', 'Rc1', 'Qb8', 'Qc2', 'O-O', 'e4', 'Bb7', 'Nd4', 'Rc8', 'Qb1', 'Rxc1', 'Rxc1', 'b4',
          'Nc6', 'Bxc6', 'Rxc6', 'a4', 'd4', 'Bf8', 'e5', 'Ne8', 'f4', 'Qb5', 'Qc2', 'a3', 'Bc1', 'Bc5', 'Rxc5', 'Nxc5',
          'dxc5', 'Rc8', 'Nb1', 'Qxc5+', 'Qxc5', 'Rxc5', 'Bd2', 'Rc2', 'Bf1', 'Rxa2', 'Bxb4', 'Rg2+', 'Kxg2', 'a2',
        ],
      },
    ],
  },
  'superproteccion-freymann': {
    title: 'Diagrama 181. Las blancas neutralizan el ataque a su rey superprotegiendo un punto central\n¿Cómo lo consiguen?',
    pdfPage: 201,
    startFen: 'r1b1k2r/p1q2pb1/2p1p3/3pPnpp/8/3B3P/PPP1QPBB/RN3RK1 b kq - 1 13',
    diagramPly: 1,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'g4', 'Re1', 'Kf8', 'Nc3', 'Qe7', 'Bxf5', 'exf5', 'Qe3', 'Rh6', 'Ne2', 'c5', 'Nf4',
        ],
      },
      {
        title: '14. hxg4',
        moves: [
          'g4', 'hxg4', 'hxg4', 'Qxg4', 'Rxh2', 'Kxh2', 'Bxe5+',
        ],
      },
    ],
  },
  'superproteccion-consultantes': {
    title: 'Diagrama 182. Consultantes – Nimzovich',
    pdfPage: 201,
    startFen: '2kr1b1r/pppq2pp/4pp2/3nP3/2RP4/4BN2/PP2QPPP/1R4K1 b - - 7 14',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7', 'Nd3', 'Rhd8',
        ],
      },
    ],
  },
  'superproteccion-jacobsen': {
    title: 'Diagrama 183.',
    pdfPage: 202,
    startFen: '6k1/1r3p1p/6p1/1b1p4/1p1N2PP/4PP2/1P6/1KR5 w - - 0 36',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Rc5', 'Bd7', 'Rxd5', 'Kf8', 'Kc2', 'b3+', 'Kc3', 'Ke7', 'h5', 'Be6', 'Rc5', 'Kd6', 'Rc6+', 'Kd7', 'hxg6', 'hxg6',
          'Nxe6', 'fxe6', 'Rc5',
        ],
      },
      {
        title: '36… ♗d3+',
        moves: [
          'Rc5', 'Bd3+', 'Kc1', 'Rd7', 'Rc8+',
        ],
      },
      {
        title: '44… ♔xc6',
        moves: [
          'Rc5', 'Bd7', 'Rxd5', 'Kf8', 'Kc2', 'b3+', 'Kc3', 'Ke7', 'h5', 'Be6', 'Rc5', 'Kd6', 'Rc6+', 'Kd7', 'hxg6', 'hxg6',
          'Nxe6', 'Kxc6', 'Nd8+',
        ],
      },
    ],
  },
  'superproteccion-barthmann': {
    title: 'Diagrama 183a.',
    pdfPage: 203,
    startFen: '2r4r/np1bkppp/p3p3/2RpP3/1P1P1P2/P2BK3/4N1PP/7R b - - 0 21',
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'Rc6', 'Rhc1', 'Rhc8', 'g4', 'g6', 'f5', 'gxf5', 'gxf5', 'Rg8', 'f6+', 'Kf8', 'Rg1', 'Rxg1', 'Nxg1', 'Kg8',
        ],
      },
      {
        title: '21… h5 y 22… g6',
        moves: [
          'h5', 'h3', 'g6',
        ],
      },
      {
        title: '21… h5 y 22… h4',
        moves: [
          'h5', 'h3', 'h4', 'Ng1',
        ],
      },
      {
        title: '25… exf5',
        moves: [
          'Rc6', 'Rhc1', 'Rhc8', 'g4', 'g6', 'f5', 'gxf5', 'gxf5', 'exf5', 'Nf4', 'Be6', 'Rg1',
        ],
      },
    ],
  },
  'superproteccion-aficionados': {
    title: 'Tres aficionados suecos – Nimzovich',
    pdfPage: 203,
    lines: [
      {
        title: 'Línea del libro',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'Rc1', 'g5', 'Nc5', 'Bxc5', 'Rxc5', 'Rg8', 'Qe2', 'h5', 'Bd2', 'h4', 'a4', 'g4',
          'a5', 'a6', 'b4', 'c6', 'Rb1', 'Qf7', 'Rb3', 'f4', 'Qe4', 'f3', 'Rc1', 'fxg2', 'Kxg2', 'Rcf8', 'Rf1', 'g3',
          'hxg3', 'hxg3', 'f4', 'Ne7', 'Be1', 'Nf5', 'Rh1', 'Rg4', 'Bxg3', 'Qg6', 'Qe1', 'Nxg3', 'Rxg3', 'Rfxf4', 'Rhh3', 'Rxd4',
          'Qf2', 'Rxg3+', 'Rxg3', 'Qe4+', 'Kh2', 'Qxe5', 'Kg2', 'Qd5+',
        ],
      },
      {
        title: '4. f4',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'f4',
        ],
      },
      {
        title: '8. c5 y 10… ♘h6',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'c5', 'g5',
          'Qe2', 'Qe6', 'a3', 'Nh6',
        ],
      },
      {
        title: '8. c5 y 10… ♘b8',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'c5', 'g5',
          'Qe2', 'Qe6', 'a3', 'Nb8',
        ],
      },
      {
        title: '13. exf6',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'exf6', 'gxf6',
        ],
      },
      {
        title: '19. b4 b6 y 20… ♗xc5',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'b4', 'b6', 'Nc5', 'Bxc5', 'bxc5', 'c6',
        ],
      },
      {
        title: '19. b4 b6 y 20… bxc5',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'b4', 'b6', 'Nc5', 'bxc5', 'bxc5+', 'Ka8', 'c6', 'Qe8', 'Ra4', 'Nb6', 'd5', 'Rxd5',
          'Rxa7+', 'Kxa7', 'Qa4+', 'Kb8', 'Bxb6', 'cxb6', 'Rxb6+', 'Kc7', 'Rb7+', 'Kd8', 'c7+', 'Rxc7', 'Rb8+', 'Rc8', 'Rxc8+', 'Kxc8',
          'Qxe8+',
        ],
      },
      {
        title: '21… ♘b6',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'b4', 'b6', 'Nc5', 'bxc5', 'bxc5+', 'Nb6',
        ],
      },
      {
        title: '19. b4 b5',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'b4', 'b5', 'Rc6', 'Kb7', 'Nc5+', 'Bxc5', 'Rxc5', 'Nb6',
        ],
      },
      {
        title: '23. ♕xh5',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'Rc1', 'g5', 'Nc5', 'Bxc5', 'Rxc5', 'Rg8', 'Qe2', 'h5', 'Qxh5', 'g4',
        ],
      },
      {
        title: '30. gxf3 y 31… ♖cf8',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'Rc1', 'g5', 'Nc5', 'Bxc5', 'Rxc5', 'Rg8', 'Qe2', 'h5', 'Bd2', 'h4', 'a4', 'g4',
          'a5', 'a6', 'b4', 'c6', 'Rb1', 'Qf7', 'Rb3', 'f4', 'Qe4', 'f3', 'gxf3', 'gxf3+', 'Kf1', 'Rcf8',
        ],
      },
      {
        title: '30. gxf3 y 31… ♖g1+',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'Rc1', 'g5', 'Nc5', 'Bxc5', 'Rxc5', 'Rg8', 'Qe2', 'h5', 'Bd2', 'h4', 'a4', 'g4',
          'a5', 'a6', 'b4', 'c6', 'Rb1', 'Qf7', 'Rb3', 'f4', 'Qe4', 'f3', 'gxf3', 'gxf3+', 'Kf1', 'Rg1+',
        ],
      },
      {
        title: '34. ♖xg3',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'Rc1', 'g5', 'Nc5', 'Bxc5', 'Rxc5', 'Rg8', 'Qe2', 'h5', 'Bd2', 'h4', 'a4', 'g4',
          'a5', 'a6', 'b4', 'c6', 'Rb1', 'Qf7', 'Rb3', 'f4', 'Qe4', 'f3', 'Rc1', 'fxg2', 'Kxg2', 'Rcf8', 'Rf1', 'g3',
          'hxg3', 'hxg3', 'Rxg3', 'Rxg3+',
        ],
      },
      {
        title: '35. ♖xg3',
        moves: [
          'e4', 'Nc6', 'd4', 'd5', 'e5', 'f6', 'Bb5', 'Bf5', 'Nf3', 'Qd7', 'c4', 'Bxb1', 'Rxb1', 'O-O-O', 'cxd5', 'Qxd5',
          'Bxc6', 'Qxc6', 'O-O', 'e6', 'Be3', 'Ne7', 'Qe2', 'Nd5', 'Rfc1', 'Qd7', 'Rc4', 'Kb8', 'Qd2', 'Rc8', 'Ne1', 'Be7',
          'Nd3', 'Rhd8', 'Qc2', 'f5', 'Rc1', 'g5', 'Nc5', 'Bxc5', 'Rxc5', 'Rg8', 'Qe2', 'h5', 'Bd2', 'h4', 'a4', 'g4',
          'a5', 'a6', 'b4', 'c6', 'Rb1', 'Qf7', 'Rb3', 'f4', 'Qe4', 'f3', 'Rc1', 'fxg2', 'Kxg2', 'Rcf8', 'Rf1', 'g3',
          'hxg3', 'hxg3', 'f4', 'Ne7', 'Rxg3',
        ],
      },
    ],
  },
  // Segunda parte, capítulo 5.
  "maniobras-rubinstein": {
    title: "Diagrama 186. Rubinstein – Selesniev",
    pdfPage: 206,
    startFen: "2kr4/ppp1r2p/4n2R/3p4/8/P1P1B3/2P3PP/5RK1 b - - 0 1",
    lines: [{ title: "Línea del libro", moves: ["b6", "Bf2", "Rf8", "Re1", "Ref7", "Rhxe6", "Rxf2", "Re8+", "Kb7", "Rxf8", "Rxf8", "Re7", "Rh8", "Kf2", "Kc6", "g4", "Kd6", "Rf7", "a5", "g5", "a4", "h4", "b5", "Kg3", "c5", "Rf6+", "Kc7", "Rh6", "b4", "cxb4", "cxb4", "axb4", "Ra8", "Rxh7+", "Kb6", "Rf7", "a3", "Rf1", "a2", "Ra1", "Kb5", "g6", "Kxb4", "h5"] }],
  },
  "maniobras-kalashnikov": {
    title: "Diagrama 187. Kalashnikov – Nimzovich (1914)",
    pdfPage: 206,
    startFen: "8/3k4/2pbnp2/1p1p2p1/1P1P1nPp/r1P1B2P/2R2P2/4NKN1 b - - 0 36",
    lines: [{ title: "Línea del libro", moves: ["Ke7", "Ng2", "Ra1+", "Rc1", "Ra2", "Ne1", "Kf7", "Rc2", "Ra3", "Ng2", "Ra1+", "Rc1", "Ra2", "Ne1", "Kg6", "Rc2", "Ra3", "f3", "f5", "Kf2", "Kf6", "Bc1", "Ra1", "Ke3", "Ng6", "Nd3", "Bg3", "Ne2", "Ngf4", "Ng1", "Nxd3", "Kxd3", "Bf4", "Ne2", "Bxc1", "Nxc1", "Nf4+", "Ke3", "Nxh3", "Ne2", "f4+"] }],
  },
  "maniobras-kalinsky": {
    title: "Diagrama 188. Nimzovich – Kalinsky (1914)",
    pdfPage: 207,
    startFen: "8/pp6/3k2r1/3p1R2/4p3/P3bp2/1P6/1K1B3R w - - 0 1",
    lines: [{ title: "Línea del libro", moves: ["Bb3", "d4", "Bd5", "Rg4", "Rhh5", "f2", "Rf6+", "Ke7", "Rhf5", "Rg1+", "Ka2", "d3", "Re6+", "Kd7", "Rf7+", "Kd8", "Ref6", "d2", "Rf8+", "Ke7", "R6f7+", "Kd6", "Bb3", "Bb6", "Rf6+", "Ke5", "Re6+", "Kd4", "Rxf2", "d1Q", "Bxd1", "Rxd1", "Re2"] }],
  },
  "maniobras-gottschall": {
    title: "Diagrama 189. von Gottschall – Nimzovich, Hannover 1926. Ataque combinado en ambos flancos. Las debilidades blancas son \"c5\" y, como se pondrá de manifiesto más tarde, \"h3\"",
    pdfPage: 208,
    startFen: "8/1p6/1Rb1k3/2P3pp/p3p3/P4rPP/1P2KB2/8 b - - 0 39",
    lines: [{ title: "Línea del libro", moves: ["Ke5", "Rb4", "Kd5", "h4", "gxh4", "gxh4", "Rh3", "Rd4+", "Ke6", "Rd8", "Bd5"] }],
  },
  "maniobras-holzhausen": {
    title: "Diagrama 190. von Holzhausen – Nimzovich, Hannover 1926",
    pdfPage: 208,
    startFen: "4r3/pp4pp/2knr3/2p5/2P1p3/4N3/PPK3PP/4RR2 b - - 0 32",
    lines: [{ title: "Línea del libro", moves: ["Rh6", "h3", "Rg6", "Re2", "a6", "Rf4", "b5", "b3", "Rg5", "g4", "Rge5", "Kc3", "a5", "Ref2", "a4", "bxa4", "bxc4", "Rf8", "R5e7", "Rxe8", "Rxe8", "Nxc4", "Nxc4", "Kxc4", "Ra8", "Rf7", "Rxa4+", "Kb3", "Rb4+", "Kc3", "Rb7", "Rf5", "Ra7", "Kc4", "Ra4+", "Kb3", "Rd4", "Re5", "Kd6", "Re8", "Rd3+", "Kc4", "Rxh3", "Rxe4", "Ra3", "Re2", "Ra4+", "Kb5", "Rxg4", "a4", "Rb4+"] }],
  },
  "maniobras-teichmann-fragmento": {
    title: "Teichmann – Nimzovich, San Sebastián 1911",
    pdfPage: 209,
    startFen: "7r/5pk1/1q1p2p1/2n1p1br/1pQ1P3/5PP1/1PP3KN/3RRN2 b - - 0 31",
    lines: [{ title: "Línea del libro", moves: ["Ne6", "Re2", "Nd4", "Ree1", "Qb7", "Rxd4", "exd4"] }],
  },
  "maniobras-lasker-salve": {
    title: "Diagrama 192. Lasker – Salve (1909)",
    pdfPage: 209,
    startFen: "3q2rk/p2brnpp/2pp1p2/2p2P1N/2P1P2R/1P3NQP/P5P1/4R1K1 b - - 0 27",
    lines: [{ title: "Línea del libro", moves: ["Qe8", "Qf2", "Rf8", "Qd2", "Qb8", "Kh1", "Rfe8", "Rg4", "Rg8", "Rd1", "Qb4", "Qf2", "Qc3", "Qh4", "Nh6", "Rf4", "Nf7", "Kh2", "Rge8", "Qg3", "Rg8", "Rh4", "g5", "fxg6", "Rxg6", "Qf2", "f5", "Nf4", "Rf6", "Ne2", "Qb2", "Rd2", "Qa1", "Ng3", "Kg8", "exf5", "Bxf5", "Nd4", "cxd4", "Nxf5", "Kf8", "Qxd4", "Qxd4", "Nxd4", "Ne5", "Rh5", "Ref7", "c5", "dxc5", "Rxe5", "cxd4", "Rxd4", "Rf2", "Rd8+", "Kg7", "Ra5"] }],
  },
  "maniobras-consultantes": {
    title: "Diagrama 193.",
    pdfPage: 213,
    lines: [{ title: "Línea del libro", moves: ["e4", "e6", "d4", "d5", "Nc3", "Bb4", "Bd3", "Nc6", "Ne2", "Nge7", "O-O", "O-O", "e5", "Nf5", "Be3", "f6", "Bxf5", "exf5", "f4", "Be6", "Ng3", "Bxc3", "bxc3", "Na5", "Qd3", "Qd7", "Rf3", "g6", "Ne2", "Rf7", "h4", "h5", "Kh2", "Raf8", "Rg3", "Kh7", "Ng1", "Rg7", "Nf3", "Qa4", "exf6", "Rxf6", "Ng5+", "Kg8", "Bg1", "Nc4", "Re1", "Bd7", "Nf3", "Bb5", "Qd1", "Qxa2", "Qe2", "Nd6", "Qe5", "Ne8", "Nd2", "Rd6", "c4", "Bd7", "Rc3", "Nf6", "cxd5", "Ng4+"] }],
  },
  "maniobras-vestergaard": {
    title: "Diagrama 194.",
    pdfPage: 213,
    startFen: "7r/2pb1k2/1p1p1p1r/2nPp1q1/p1P1Pnp1/P3R1N1/1P2BKP1/R2Q1N2 b - - 0 1",
    lines: [{ title: "Línea del libro", moves: ["b5", "cxb5", "Rh2", "Nxh2", "Rxh2", "Bf1", "Bxb5", "Bxb5", "Nh3+", "Kf1", "Qxe3", "Qe1", "Qg1+", "Ke2", "Qxg2+"] }],
  },
  "maniobras-seifert": {
    title: "Diagrama 195. Seifert – Nimzovich, Leipzig, noviembre 1926",
    pdfPage: 214,
    startFen: "r3k3/pppqb3/3pb3/4p2p/PPP1Pp2/3B1PrP/5RP1/R2Q1N1K b - - 0 1",
    lines: [{ title: "Línea del libro", moves: ["h4", "Nxg3", "hxg3", "Rd2", "a5", "b5", "Bxh3", "gxh3", "Qxh3+", "Kg1", "d5"] }],
  },
  "maniobras-teichmann": {
    title: "teichmann",
    pdfPage: 210,
    lines: [{ title: "Línea del libro", moves: ["e4", "e5", "Nf3", "d6", "d4", "Nf6", "Nc3", "Nbd7", "Bc4", "Be7", "O-O", "O-O", "Qe2", "c6", "Bg5", "h6", "Bh4", "Nh5", "Bg3", "Nxg3", "hxg3", "b5", "Bd3", "a6", "a4", "Bb7", "Rad1", "Qc7", "axb5", "axb5", "g4", "Rfe8", "d5", "b4", "dxc6", "Bxc6", "Nb1", "Nc5", "Nbd2", "Qc8", "Bc4", "g6", "g3", "Kg7", "Nh2", "Bg5", "f3", "Qc7", "Rfe1", "Rh8", "Ndf1", "h5", "gxh5", "Rxh5", "Bd5", "Rah8", "Bxc6", "Qxc6", "Qc4", "Qb6", "Kg2", "Ne6", "Re2", "Nd4", "Ree1", "Qb7", "Rxd4", "exd4", "Ng4", "Qb6", "f4", "Be7", "Rd1", "f5", "Nf2", "fxe4", "Qxd4+", "Qxd4", "Rxd4", "d5", "g4", "Bc5", "Rd1", "Rh4", "Rxd5", "Bxf2", "Kxf2", "Rxg4", "Ke3", "Rc8", "Kxe4", "Rc4+", "Kd3", "Rcxf4", "Ne3", "Rg3", "Re5", "Kf6", "Re8", "Kf7", "Re5", "Rf6", "c4", "b3", "Ke4", "Re6", "Rxe6", "Kxe6", "Nd5", "g5"] }],
  },
  "maniobras-lasker-burn": {
    title: "lasker-burn",
    pdfPage: 211,
    lines: [{ title: "Línea del libro", moves: ["e4", "e5", "Nf3", "Nc6", "Bb5", "a6", "Ba4", "Nf6", "O-O", "Be7", "Re1", "b5", "Bb3", "d6", "c3", "Na5", "Bc2", "c5", "d4", "Qc7", "Nbd2", "Nc6", "Nf1", "O-O", "Ne3", "Bg4", "Nxg4", "Nxg4", "h3", "Nf6", "Be3", "Nd7", "Qe2", "Bf6", "Rad1", "Ne7", "Bb1", "Nb6", "a3", "Ng6", "g3", "Rfe8", "d5", "Nd7", "Kg2", "Qd8", "h4", "Be7", "h5", "Ngf8", "Rh1", "h6", "Rdg1", "Nh7", "Kf1", "Kh8", "Rh2", "Rg8", "Ne1", "Rb8", "Nc2", "a5", "Bd2", "Bf6", "f3", "Nb6", "Rf2", "Nc8", "Kg2", "Qd7", "Kh1", "Ne7", "Rh2", "Rb7", "Rf1", "Re8", "Ne3", "Ng8", "f4", "Bd8", "Qf3", "c4", "a4", "Bb6", "axb5", "Qxb5", "Nf5", "Qd7", "Qg4", "f6", "Bc2", "Bc5", "Ra1", "Reb8", "Bc1", "Qc7", "Ba4", "Qb6", "Rg2", "Rf7", "Qe2", "Qa6", "Bc6", "Ne7", "Nxe7", "Rxe7", "Ra4", "exf4", "gxf4", "f5", "e5", "Nf6", "Rxc4", "Ng4", "Rxc5", "Qxe2", "Rxe2", "dxc5", "d6", "Ra7", "e6", "Ra6", "e7", "Nf6", "d7", "Nxd7", "Bxd7"] }],
  },

  // Posiciones que la prosa da pieza por pieza sin diagrama, registradas al revisar las condiciones previas del texto
  // (2026-12-13; ver extraccion/cotejo-condiciones-previas.md). Cada una tiene su <PosicionDelTexto/> en el capítulo.
  // Un esquema que no nombra uno de los reyes lo lleva oculto (ver replayGame).

  // Capítulo 5. El cambio.
  'esquema-defensor-centralizado': {
    title: 'Posición esquemática',
    pdfPage: 83,
    // «En la posición ♘d4, ♙e3, ♙f3, ♙g3, ♙h3 (blancas) – ♗e7, ♙d5, ♙f7, ♙g7, ♙h7 (negras)». Sin jugadas.
    startFen: '8/4bppp/8/3p4/3N4/4PPPP/8/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'esquema-lucha-de-cambios': {
    title: 'Posición esquemática',
    pdfPage: 85,
    // «♖e1, ♗c2, ♘e4, ♙f3, ♙g2, ♙h2, y otras piezas en posiciones aleatorias (blancas) – ♖f8, ♗g6, ♘f6, ♙e5, ♙g7, ♙h7,
    // etc. (negras)». Sin jugadas: el libro no dice cómo sigue la «carnicería en el punto "e4"».
    startFen: '5r2/6pp/5nb1/4p3/4N3/5P2/2B3PP/4R3 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Capítulo 4. El peón pasado.
  'esquema-elasticidad-caballo': {
    title: 'Posición esquemática',
    pdfPage: 65,
    // «(por ejemplo, blancas: ♘d4, ♙e3, ♙f2; negras: ♗b7, ♙d5)». Sin jugadas.
    startFen: '8/1b6/8/3p4/3N4/4P3/5P2/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'esquema-rey-bloqueador': {
    title: 'Posición esquemática',
    pdfPage: 67,
    // «♔g4, ♗d1, ♙g5 (blancas); ♔g6, ♘a7 (negras). El jaque 1. ♗c2+ expulsa al rey negro de "g6"».
    startFen: '8/n7/6k1/6P1/6K1/8/8/3B4 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Bc2+'] }],
  },
  'esquema-ataque-frontal': {
    title: 'Posición esquemática',
    pdfPage: 70,
    // «Por ejemplo: ♔f5 (blancas); ♙f6 (negras). Esta posición frontal es el ideal…». Sin jugadas.
    startFen: '8/8/5p2/5K2/8/8/8/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Capítulo 9. La cadena de peones.
  'esquema-ejercicio-base-d4': {
    title: 'Posición esquemática',
    pdfPage: 129,
    // «Empleando la disposición de peones a2, b2, f2, g2, h2 (blancas) - a7, b7, f7, g7, h7 (negras), trate de explotar la
    // ventaja de la debilidad del peón blanco "d4" en el final». Se agrega el peón de «d4» que nombra la consigna (Hays
    // remite a la disposición de peones de su diagrama 110c, el 120a de la edición española).
    startFen: '8/pp3ppp/8/8/3P4/8/PP3PPP/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Capítulo 7. La clavada.
  'esquema-semiclavada': {
    title: 'Posición esquemática',
    pdfPage: 100,
    // «Veamos: ♗h1 (blancas) – ♗c6, ♔b7 (negras). Aquí, el alfil de "c6" está semiclavado». Sin jugadas.
    startFen: '8/1k6/2b5/8/8/8/8/7B w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'esquema-peon-clavado-columna': {
    title: 'Posición esquemática',
    pdfPage: 100,
    // «Veamos: ♖g6 (blancas) – ♙g7, ♔g8 (negras)». Sin jugadas.
    startFen: '6k1/6p1/6R1/8/8/8/8/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Capítulo 3. La séptima y octava filas.
  'esquema-septima-absoluta': {
    title: 'Posición esquemática',
    pdfPage: 37,
    // «Ejemplo: torre blanca en "a7", rey negro en "f8" y peón negro en "f6"». Sin jugadas.
    startFen: '5k2/R7/5p2/8/8/8/8/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'esquema-septima-peon-pasado': {
    title: 'Posición esquemática',
    pdfPage: 37,
    // «Por ejemplo: ♔h1, ♖e7, ♙b6 (blancas) – ♔h8, ♖d8 (negras). Las blancas juegan b7, después de lo cual no puede
    // impedirse ♖c7 y ♖c8+». Sin jugadas: el libro no da las respuestas negras.
    startFen: '3r3k/4R3/1P6/8/8/8/8/7K w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Capítulo 2. Las columnas abiertas.
  'esquema-diagrama-16-modificado': {
    title: 'Diagrama 16, sin los alfiles de b6 y e3 y con los peones negros en g6 y h7',
    pdfPage: 25,
    // «Imaginemos que en el diagrama 16, los alfiles de "b6" y "e3" no existen, el peón "h" negro se encuentra en "h7" y
    // el peón "g" negro en "g6"»: la posición del diagrama 16 (tras 3… h6) con esos cambios. «Después de h4, … quizá
    // jugando 1. ♘d5»: el libro no da la respuesta negra a h4.
    startFen: 'r1bq1rk1/ppp2p1p/2np1np1/4p3/2B1P3/2NP1N2/PPPQ1PPP/2KR3R w - - 0 1',
    lines: [{ title: 'h4 y ♘d5', moves: ['h4', 'w:Nd5'] }],
  },

  // Capítulo 6. Los elementos estratégicos en el final.
  'esquema-centralizacion-caballo': {
    title: 'Posición esquemática',
    pdfPage: 88,
    // «♔e1, ♘b3, ♙a5, ♙e2, ♙f2, ♙g3, ♙h2 (blancas) – ♔f8, ♗g6, ♙a6, ♙d6, ♙f7, ♙g7, ♙h7 (negras)». Las dos opciones
    // del libro (♔d2-c3-d4 o ♘d4, seguido de e3) no traen respuestas negras: la segunda se juega con «w:».
    startFen: '5k2/5ppp/p2p2b1/P7/8/1N4P1/4PP1P/4K3 w - - 0 1',
    lines: [{ title: '♘d4, seguido de e3', moves: ['w:Nd4', 'w:e3'] }],
  },
  'esquema-isla-de-piezas': {
    title: 'Posición esquemática',
    pdfPage: 88,
    // «♔e2, ♘c2, ♙e3, ♙f2, ♙g2, ♙h3 (blancas) – ♔f8, ♖d8, ♙f7, ♙g7, ♙h7 (negras). Después de 1. ♘d4, seguido de ♔d3».
    startFen: '3r1k2/5ppp/8/8/8/4P2P/2N1KPP1/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Nd4', 'w:Kd3'] }],
  },
  'esquema-caballo-zugzwang': {
    title: 'Posición esquemática',
    pdfPage: 92,
    // «En la posición ♔e5, ♘c4, ♙a4, ♙b5, ♙g5 (blancas) – ♔e7, ♘c8, ♙a5, ♙b6, ♙g6 (negras) … Las blancas juegan: 1. ♘e3.
    // O 1. ♔d5, con la amenaza 2. ♘e5».
    startFen: '2n5/4k3/1p4p1/pP2K1P1/P1N5/8/8/8 w - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['Ne3'] },
      { title: '1. ♔d5', moves: ['Kd5'] },
    ],
  },
  'esquema-sexta-fila': {
    title: 'Posición esquemática',
    pdfPage: 94,
    // «En la posición ♔g5, ♖c1, ♙a2, ♙b2, ♙d4, ♙f4 (blancas) – ♔g7, ♖d7, ♙a7, ♙b7, ♙f5, ♙g6 (negras), el blanco concede a
    // sus peones bula para avanzar: b4, a4, b5, a5, b6 y, finalmente, la invasión ♖c7». Sin jugadas: no hay respuestas.
    startFen: '8/pp1r2k1/6p1/5pK1/3P1P2/8/PP6/2R5 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Segunda parte, capítulo 1. El centro a distancia.
  'esquema-final-de-alfiles': {
    title: 'Posición esquemática',
    pdfPage: 161,
    // «En una posición, por ejemplo, como ésta: ♔e5, ♗h3, ♙a2, ♙c3, ♙f4, ♙h2 (blancas) – ♔e7, ♗f7, ♙a6, ♙d5, ♙e6, ♙h7
    // (negras). Las blancas juegan 1. f5 exf5 2. ♗xf5».
    startFen: '8/4kb1p/p3p3/3pK3/5P2/2P4B/P6P/8 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['f5', 'exf5', 'Bxf5'] }],
  },

  // Segunda parte, capítulo 3. El peón «d» aislado.
  'esquema-alfil-contra-caballo': {
    title: 'Posición esquemática',
    pdfPage: 192,
    // «En la posición ♗g2, ♙c5 (blancas) – ♘b8, ♙c6 (negras), con otras piezas y peones distribuidos por el tablero».
    startFen: '1n6/8/2p5/2P5/8/8/6B1/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'esquema-alfil-inferior': {
    title: 'Posición esquemática',
    pdfPage: 192,
    // «su aparente inferioridad en la posición ♗b4, ♙c5 (blancas) – ♘e6, ♙c6 (negras)».
    startFen: '8/8/2p1n3/2P5/1B6/8/8/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Segunda parte, capítulo 2. El peón doblado y la restricción.
  'esquema-diagrama-144-modificado': {
    title: 'Diagrama 144, con el peón blanco en d5, ♔g1, ♖e2, ♔f8 y ♖c8',
    pdfPage: 162,
    // «Supongamos que, en el diagrama 144 [el impreso dice 131, ver extraccion/cotejo-condiciones-previas.md], el peón "d" blanco se encuentra en
    // "d5" (en lugar de "d3"), el rey blanco en "g1", y que hay una torre blanca en "e2". Las negras, por su parte, tienen
    // el rey en "f8" y una torre en "c8"… con 1... c6 2. dxc6 ♖xc6, o bien 2. c4 cxd5 3. cxd5 ♖c3, seguido de ...♖a3».
    startFen: '2r2k2/ppp2ppp/3p4/3Pp3/4P3/2P5/P1P1RPPP/6K1 b - - 0 1',
    lines: [
      { title: 'Línea del libro', moves: ['c6', 'dxc6', 'Rxc6'] },
      { title: '2. c4', moves: ['c6', 'c4', 'cxd5', 'cxd5', 'Rc3', 'b:Ra3'] },
    ],
  },
  'esquema-diagrama-153-modificado': {
    title: 'Diagrama 153, con el caballo negro en c5',
    pdfPage: 176,
    // «Supongamos que, en el diagrama 153, el caballo negro se encuentra en "c5" en lugar de "f6"… Si ahora 1. ♘xc5, sigue
    // 1... bxc5… Si, sin embargo, 1. a3, con idea de seguir 2. b4, entonces 1... a4! 2. b4 ♘b3!». Juegan blancas.
    startFen: 'r4rk1/2pbqppp/1p1p4/p1nPp3/2P1P3/1PNN1P2/P1Q3PP/R4RK1 w - - 0 1',
    lines: [
      { title: '1. ♘xc5', moves: ['Nxc5', 'bxc5'] },
      { title: '1. a3', moves: ['a3', 'a4', 'b4', 'Nb3'] },
    ],
  },
  'esquema-peones-colgantes': {
    title: 'Posición esquemática',
    pdfPage: 170,
    // «Blancas: ♔g1, ♖c1, ♖f1, ♗e2, ♘f3, ♙a2, ♙b2, ♙d4, ♙e3, ♙f2, ♙g2, ♙h2. Negras: ♔g8, ♖d7, ♖f8, ♗b7, ♘f6, ♙a5, ♙b6,
    // ♙c6, ♙d5, ♙f7, ♙g7, ♙h7. En esta posición esquemática, las blancas juegan ♖fd1, en espera de la respuesta ...c5, a
    // fin de, tras dxc5, bxc5, aprovechar las columnas "c" y "d"».
    startFen: '5rk1/1b1r1ppp/1pp2n2/p2p4/3P4/4PN2/PP2BPPP/2R2RK1 w - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['Rfd1', 'c5', 'dxc5', 'bxc5'] }],
  },
  'esquema-cuna': {
    title: 'Posición esquemática',
    pdfPage: 174,
    // «en la posición ♔g1, ♙f2, ♙g2, ♙h2 (blancas) – ♙e4, ♙f4, ♙g7, ♙h7 (negras), … las negras, con ...f3 (la cuña)».
    startFen: '8/6pp/8/8/4pp2/8/5PPP/6K1 b - - 0 1',
    lines: [{ title: 'Línea del libro', moves: ['f3'] }],
  },
  'esquema-mayoria-cualitativa': {
    title: 'Posición esquemática',
    pdfPage: 174,
    // «En la posición, con peones blancos en "a2", "b2", "c3", "d4", "e5", "f4", "g4" y "h3", y negros en "a7", "b7", "c5",
    // "d5", "e6", "f7", "g7" y "h7"». Sin jugadas.
    startFen: '8/pp3ppp/4p3/2ppP3/3P1PP1/2P4P/PP6/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },

  // Segunda parte, capítulo 4. La superprotección.
  'esquema-superproteccion-columna': {
    title: 'Posición esquemática',
    pdfPage: 198,
    // «Por ejemplo, en una columna abierta: ♖d1, ♘c3, ♙e4 (blancas) – ♙c7, ♙d6 (negras). El caballo del puesto avanzado
    // (tras ♘c3-d5)». Sin jugadas.
    startFen: '8/2p5/3p4/8/4P3/2N5/8/3R4 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
  'esquema-superproteccion-base': {
    title: 'Posición esquemática',
    pdfPage: 202,
    // «Por ejemplo: ♙d4, ♙e5 (blancas) – ♙d5, ♙e6 (negras). El peón de "d4", en tanto que base de la cadena».
    startFen: '8/8/4p3/3pP3/3P4/8/8/8 w - - 0 1',
    lines: [{ title: 'Sin jugadas', moves: [] }],
  },
};
