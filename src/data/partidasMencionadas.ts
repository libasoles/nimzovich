/**
 * Tramos de la prosa que se apoyan en una posición de otra partida o diagrama sin dibujarla («como en la partida n° 12,
 * donde el caballo de "e3" protegía las casillas "g4" y "f5"»). Ningún algoritmo sabe qué momento de la partida tiene en
 * mente el autor, así que se registran a mano después de leer el capítulo y la partida citada.
 *
 * `rehypePartidasMencionadas` envuelve el tramo en un `span.pos-texto` con esa posición: las casillas y zonas que nombra se
 * iluminan sobre ella (`rehypeCasillasCitadas`, `rehypeZonasCitadas`) y, al oírlo, el tablero fijo la abre. El texto no
 * cambia: `frase` debe estar tal cual en el capítulo (las comillas valen de cualquier tipo, los espacios de cualquier ancho)
 * y aparecer una sola vez en él.
 */
export type PartidaMencionada = {
  /** Archivo del capítulo, sin extensión. */
  capitulo: string;
  frase: string;
  /** El tramo sigue desde la frase hasta el final del párrafo (lo que sigue también habla de esa posición). */
  alFinal?: boolean;
} & (
  | {
      /** Id de `ejemplos.ts`. */
      partida: string;
      linea?: number;
      /** Media jugada que muestra el tablero (0 es la posición de partida). */
      ply: number;
      diagrama?: undefined;
    }
  | {
      /**
       * Número de un diagrama del libro («116»), para el párrafo que lo comenta sin nombrarlo justo debajo de un `<Diagram>`
       * («Contra esta base, las negras…»): la posición es la del diagrama (su partida si la tiene; si no, su FEN).
       */
      diagrama: string;
      partida?: undefined;
      linea?: undefined;
      ply?: undefined;
    }
);

export const partidasMencionadas: readonly PartidaMencionada[] = [
  // Capítulo 5 (El cambio), impresa 81 / PDF 83: el impreso trae «n° 12» (Leonhardt – Nimzovich, sin caballo en e3), pero la
  // partida es la n° 14, Nimzovich – Behting, tras 6. ♘e3!: Hays dice «game No. 14 where the Ne3 "protects" the points g4
  // and f5» (PDF 63). Se conserva el texto impreso y la mención lleva a la n° 14 (ver extraccion/cotejo-capitulo-5.md).
  {
    capitulo: 'el-cambio',
    frase: 'partida n° 12, donde el caballo de "e3" protegía las casillas "g4" y "f5"',
    partida: 'nimzovich-behting',
    ply: 11,
  },

  // Revisión de condiciones previas (2026-12-13, ver extraccion/cotejo-condiciones-previas.md).

  // Capítulo 1: la partida con ventaja se describe antes de su primera jugada.
  {
    capitulo: 'el-centro-y-el-desarrollo',
    frase: '(blancas sin la torre de "a1" y el peón "a" blanco situado en "a3")',
    partida: 'nimzovich-aficionado',
    ply: 0,
  },

  // Capítulo 2: el párrafo que comenta el diagrama 18, justo debajo, sin nombrarlo.
  { capitulo: 'las-columnas-abiertas', frase: 'Si el peón de "g6" estuviese protegido por otro peón', alFinal: true, diagrama: '18' },
  { capitulo: 'las-columnas-abiertas', frase: 'En la parte izquierda del diagrama, el plan de minado es similar', alFinal: true, diagrama: '18' },

  // Capítulo 3: la séptima absoluta, descrita con palabras; el diagrama 33, comentado debajo sin número.
  {
    capitulo: 'la-septima-y-octava-filas',
    frase: 'torre blanca en "a7", rey negro en "f8" y peón negro en "f6". Si el peón estuviese en "f7", el control de la séptima no sería absoluto',
    partida: 'esquema-septima-absoluta',
    ply: 0,
  },
  {
    capitulo: 'la-septima-y-octava-filas',
    frase: 'El análisis de esta posición nos muestra dos torres listas para desplegar toda su capacidad, pero también un rey con recursos, cuyo contacto con la torre de "g7" le protege de lo peor (mate en "h8")',
    diagrama: '33',
  },

  // Capítulo 4: partidas citadas como condición previa. Leonhardt – Nimzovich: 18… ♗b7 (el alfil de «c5» bloquea «c6»)
  // y 30. ♕a3 (el caballo de «e6» antes de …g5). Nimzovich – von Freymann: 26. ♗f4 releva al caballo; el comentario
  // final habla del caballo de «f4» tras 19. ♘f4!. El final del diagrama 63 (izquierda), con el peón en «a2».
  {
    capitulo: 'el-peon-pasado',
    frase: 'partida Leonhardt – Nimzovich (comentada en la página 59), el alfil blanco de "c5" bloqueaba el peón de "c6", a consecuencias de lo cual el alfil negro de "b7" quedaba encerrado en su propio campo',
    partida: 'leonhardt-nimzovich',
    ply: 36,
  },
  {
    capitulo: 'el-peon-pasado',
    frase: 'partida Leonhardt – Nimzovich, en la que el caballo negro de "e6" preparó las condiciones para el avance ...g6-g5',
    partida: 'leonhardt-nimzovich',
    ply: 59,
  },
  {
    capitulo: 'el-peon-pasado',
    frase: 'el papel jugado por el alfil blanco de "f4", en la partida Nimzovich – Freymann',
    partida: 'nimzovich-von-freymann',
    ply: 51,
  },
  {
    capitulo: 'el-peon-pasado',
    frase: 'el papel interpretado por el caballo de "f4"',
    alFinal: true,
    partida: 'nimzovich-von-freymann',
    ply: 37,
  },
  {
    capitulo: 'el-peon-pasado',
    frase: 'tener el peón situado en "a2", en lugar de "a3"',
    partida: 'esquema-diagrama-63-izquierda',
    ply: 0,
  },

  // Capítulo 9: los diagramas 115 y 116, comentados debajo sin número; la disposición de peones del ejercicio.
  { capitulo: 'la-cadena-de-peones', frase: 'Recapitulando, con la jugada e4-e5 de las blancas', alFinal: true, diagrama: '115' },
  { capitulo: 'la-cadena-de-peones', frase: 'Contra esta base, las negras deben enviar adelante su peón "b"', alFinal: true, diagrama: '116' },
  {
    capitulo: 'la-cadena-de-peones',
    frase: 'a2, b2, f2, g2, h2 (blancas) - a7, b7, f7, g7, h7 (negras), trate de explotar la ventaja de la debilidad del peón blanco "d4" en el final',
    partida: 'esquema-ejercicio-base-d4',
    ply: 0,
  },

  // Segunda parte, capítulo 2: el diagrama 158 («Ver diagrama siguiente»), el tercer párrafo de la posición esquemática
  // de los peones colgantes y la estructura que la partida del texto alcanza tras 5… ♗d7.
  { capitulo: 'el-peon-doblado-y-la-restriccion', frase: 'Aquí, el avance en orden cerrado planeado por las blancas', alFinal: true, diagrama: '158' },
  {
    capitulo: 'el-peon-doblado-y-la-restriccion',
    frase: 'En esta posición esquemática, las blancas juegan ♖fd1',
    alFinal: true,
    partida: 'esquema-peones-colgantes',
    ply: 0,
  },
  {
    capitulo: 'el-peon-doblado-y-la-restriccion',
    frase: 'Las blancas, con un peón en "e4" contra peones negros en "d6" y "f7"',
    partida: 'jugadas:e4 e5 Nf3 Nc6 Bb5 d6 d4 exd4 Nxd4 Bd7',
    ply: 10,
  },

  // Segunda parte, capítulo 3: el diagrama 164, que sigue a «En la siguiente posición».
  { capitulo: 'el-peon-d-aislado', frase: 'En la siguiente posición, las negras pueden cambiar caballos en "c3"', alFinal: true, diagrama: '164' },

  // Segunda parte, capítulo 4: Nimzovich – Giese, en la posición del diagrama 126.
  {
    capitulo: 'la-superproteccion',
    frase: 'Volvamos a la partida Nimzovich – Giese (página 143), y comprobemos que no fue la base de la cadena el punto superprotegido, sino la casilla "e5"',
    partida: 'distancia-giese',
    ply: 0,
  },

  // Apéndice: los diagramas III y V, comentados debajo sin número.
  { capitulo: 'la-revolucion-ajedrecistica', frase: 'Analicemos por nuestra cuenta el valor intrínseco de la posición', alFinal: true, diagrama: 'III' },
  { capitulo: 'la-revolucion-ajedrecistica', frase: 'Las blancas proyectan el avance c5', alFinal: true, diagrama: 'V' },
];
