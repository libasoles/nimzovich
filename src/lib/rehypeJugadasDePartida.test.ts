import { describe, expect, it } from 'vitest';
import { ejemplos } from '../data/ejemplos';
import { opcionesFigurinas, rehypeFigurinas } from './libroAjedrez';
import rehypeJugadasDePartida from './rehypeJugadasDePartida';
import type { Nodo } from './rehypeNotasDePartida';

const t = (value: string): Nodo => ({ type: 'text', value });
const p = (...children: Nodo[]): Nodo => ({ type: 'element', tagName: 'p', properties: {}, children });
const strong = (value: string): Nodo => ({ type: 'element', tagName: 'strong', properties: {}, children: [t(value)] });
const h3 = (value: string): Nodo => ({ type: 'element', tagName: 'h3', properties: {}, children: [t(value)] });
const partida = (id: string): Nodo => ({
  type: 'mdxJsxFlowElement',
  name: 'PartidaDelLibro',
  attributes: [{ type: 'mdxJsxAttribute', name: 'id', value: id }],
  children: [],
});

const posicion = (id: string): Nodo => ({ ...partida(id), name: 'PosicionDelTexto' });

const diagrama = (id: string): Nodo => ({ ...partida(id), name: 'DiagramaDelLibro' });

function procesar(...children: Nodo[]): Nodo {
  const arbol = { type: 'root', children };
  rehypeFigurinas(opcionesFigurinas)(arbol as never);
  rehypeJugadasDePartida()(arbol);
  return arbol;
}

const enlazadas = (nodo: Nodo): Record<string, unknown>[] => [
  ...(nodo.tagName === 'button' ? [nodo.properties!] : []),
  ...(nodo.children ?? []).flatMap(enlazadas),
];

describe('rehypeJugadasDePartida', () => {
  describe('jugadas hipotéticas: una flecha, sin jugarlas', () => {
    it('«3... ♔g8 impediría la captura del alfil» lleva a la posición tras 3. ♖f7+ con la flecha f8-g8 (capítulo 3, cuarto caso)', () => {
      const linea = p(strong('1. ♖h7+ ♔g8 2. ♖ag7+ ♔f8 3. ♖f7+'));
      const prosa = p(t('Las blancas ganan el alfil. Una condición necesaria es que la torre de "h7" quede protegida, pues de no ser así, 3... ♔g8 impediría la captura del alfil. En este cuarto caso, debe tomarse buena nota de la capacidad de las torres (y desviarlo a "f8" o "c8").'));
      procesar(h3('4. La incursión en séptima'), posicion('esquema-cuarto-caso'), linea, prosa);

      const [hipotesis, ...otras] = enlazadas(prosa);
      expect(otras).toEqual([]);
      expect([hipotesis!.dataPartida, hipotesis!.dataLinea, hipotesis!.dataPly, hipotesis!.dataFlecha]).toEqual(['esquema-cuarto-caso', 0, 5, 'f8g8']);
    });

    it('«si las negras juegan ...f5» tras «1. e4 e5 2. d4 exd4 3. ♕xd4» es una flecha sobre la posición final (capítulo 4)', () => {
      const prosa = p(t('Al comienzo de la partida, tras el primer cambio de peones en el centro (por ejemplo: 1. e4 e5 2. d4 exd4 3. ♕xd4), se perfilan las mayorías. En el curso de la partida, si las negras juegan ...f5, eliminando el peón blanco central, la mayoría se pondrá en evidencia.'));
      procesar(h3('1. A modo de orientación'), prosa);

      const botones = enlazadas(prosa);
      expect(botones).toHaveLength(6);
      expect(botones.at(-1)).toMatchObject({ dataPly: 5, dataLinea: 0, dataFlecha: 'f7f5' });
      expect(botones.at(-1)!.dataPartida).toBe(botones[0]!.dataPartida);
    });

    it('una línea de varias jugadas («Si 9. exd5, entonces 9… ♘b6») sigue jugándose, sin flecha', () => {
      const prosa = p(t('Si 4. ♖h7+ ♔g8 5. ♖ag7+ ♔f8, la torre queda protegida.'));
      procesar(h3('4. La incursión en séptima'), posicion('esquema-cuarto-caso'), prosa);

      expect(enlazadas(prosa).every((boton) => boton.dataFlecha === undefined)).toBe(true);
    });

    it('«también habría ganado 3. ♕xh7» tras 2... ♔f8 es una flecha sobre la posición de 2... ♔f8 (capítulo 3, diagrama 30)', () => {
      const comentario = p(t('Si 2... ♔f8, también habría ganado 3. ♕xh7, puesto que las negras no pueden defender la séptima fila.'));
      procesar(h3('2. El ataque'), partida('conquista-de-h7'), posicion('esquema-diagrama-30-sin-g4'), p(strong('1. ♖xg7+')), p(strong('1... ♔xg7 2. ♖c7+ ♔h8 3. ♕xh7++')), comentario);

      const hipotesis = enlazadas(comentario).find((boton) => boton.dataFlecha);
      expect(hipotesis).toMatchObject({ dataPartida: 'conquista-de-h7', dataLinea: 1, dataPly: 4, dataFlecha: 'h5h7' });
    });
  });

  describe('jugada a elección de dos piezas: una flecha por pieza', () => {
    const subtitulo = h3('2a. Primera razón:');
    const prosa = () => p(t('Volvamos de nuevo al diagrama 48. Tan poderoso es aquí el deseo del peón de avanzar, que el peón "d" parece dispuesto a avanzar por su cuenta, aunque le cueste su propia vida. Así, por ejemplo, 1... d4 2. ♘(♗)xd4 y, de pronto, todas las fuerzas negras cobran nueva vida.'));

    it('«1... d4» se juega desde el diagrama 48 y «2. ♘(♗)xd4» muestra en esa posición las flechas del caballo y del alfil (capítulo 4)', () => {
      const parrafo = prosa();
      procesar(subtitulo, parrafo);

      const [juega, ambigua, ...otras] = enlazadas(parrafo);
      expect(otras).toEqual([]);
      expect(juega).toMatchObject({ dataPartida: 'diagrama-48', dataLinea: 0, dataPly: 1 });
      expect(juega!.dataFlecha).toBeUndefined();
      expect(ambigua).toMatchObject({ dataPartida: 'diagrama-48', dataLinea: 0, dataPly: 1, dataFlecha: 'b3d4 f2d4' });
    });

    it('el texto del libro queda como está (las figuras son iconos)', () => {
      const parrafo = prosa();
      procesar(subtitulo, parrafo);

      const plano = (nodo: Nodo): string => nodo.type === 'text' ? nodo.value ?? '' : nodo.tagName === 'svg' ? '' : (nodo.children ?? []).map(plano).join('');
      expect(plano(parrafo)).toContain('1... d4 2. ()xd4 y,');
    });
  });

  describe('variantes de una o dos jugadas entre paréntesis: flechas, sin jugarlas', () => {
    it('«(en caso de 33. ♖xg2?, seguiría 33... ♕c6)» lleva a la posición previa con una flecha por jugada; la línea principal se sigue jugando (capítulo 4)', () => {
      const prosa = p(t('¡El alfil, sin embargo, sigue vivo! Después de la variante 33. ♔xg2 (en caso de 33. ♖xg2?, seguiría 33... ♕c6) 33... ♕c6+ 34. ♔f1 fxg3 35. ♗xg8 gxh2, habría sido debidamente vengado.'));
      procesar(h3('Partida n.º 12'), partida('leonhardt-nimzovich-invasion'), prosa);

      const botones = enlazadas(prosa);
      const conFlechas = botones.filter((boton) => boton.dataFlecha);
      expect(conFlechas).toHaveLength(2);
      expect(conFlechas.map((boton) => boton.dataFlecha)).toEqual(['g3g2 d7c6:verde', 'g3g2 d7c6:verde']);
      expect(conFlechas[0]).toMatchObject({ dataPly: expect.any(Number) });
      expect(botones.length).toBeGreaterThan(4);
    });
  });

  describe('alternativas a la última jugada negra del renglón anterior: una flecha por jugada', () => {
    it('«También sería jugable ...♖e8 y ...♗f8» tras «9. b3 d5» lleva a la posición tras 9. b3 con las flechas f8-e8 y e7-f8 (capítulo 4, Leonhardt – Nimzovich)', () => {
      const linea = p(strong('9. b3 d5'));
      const prosa = p(t('También sería jugable ...♖e8 y ...♗f8, con intención de restringir al peón "e" blanco.'));
      procesar(h3('Partida n.º 12 · Leonhardt – Nimzovich'), p(strong('1. e4 e5 2. ♘f3 d6 3. d4 ♘f6 4. ♘c3 exd4')), p(strong('5. ♘xd4 ♗e7 6. ♗e2 O-O 7. O-O ♘c6 8. ♘xc6 bxc6')), linea, prosa, partida('leonhardt-nimzovich'));

      const botones = enlazadas(prosa);
      expect(botones).toHaveLength(2);
      for (const boton of botones) expect(boton).toMatchObject({ dataPartida: 'leonhardt-nimzovich', dataLinea: 0, dataPly: 17, dataFlecha: 'f8e8 e7f8' });
    });

    it('«Amenaza ...♖a7» o «Y después de ...♘c6» siguen la jugada anterior: no son alternativas y no llevan flechas', () => {
      for (const frase of ['Amenaza ...♖a7, seguido de ...♖xa6.', 'Y después de ...♘c6 y ...♕f6, las negras consolidaron su posición.']) {
        const prosa = p(t(frase));
        procesar(h3('Partida'), p(strong('1. e4 e5 2. ♘f3 d6 3. d4 ♘f6 4. ♘c3 exd4')), prosa);
        expect(enlazadas(prosa).filter((boton) => boton.dataFlecha)).toEqual([]);
      }
    });
  });

  describe('posición que agrega una pieza a un esquema (capítulo 3, apartado 3)', () => {
    it('lleva «1. ♖d7 … 1... ♖c6» y «1. ♘h7+ …» a la posición con la torre negra en c8, no a la del esquema sin ella', () => {
      const base = p(t('Blancas: ♔h2, ♖b7, ♘f6. Negras: ♔f8, ♙c2, ♙d2, ♙e2. La solución es:'));
      const solucion = p(strong('1. ♖d7'));
      const prosa = p(t('Supongamos que, en la misma posición, existiese también una torre negra en "c8". En tal caso, 1. ♖d7 no serviría (debido a 1... ♖c6), pero puede jugarse, sencillamente, así:'));
      const linea = p(strong('1. ♘h7+ ♔e8 2. ♘f6+ ♔d8?? 3. ♖d7++'));
      procesar(h3('3. El mecanismo de tablas'), posicion('esquema-tablas-torre-caballo'), base, solucion, posicion('esquema-tablas-torre-caballo-torre-c8'), prosa, linea);

      const ids = (n: Nodo) => enlazadas(n).map((b) => b.dataPartida);
      expect(ids(prosa).length).toBeGreaterThan(0);
      expect(new Set(ids(prosa))).toEqual(new Set(['esquema-tablas-torre-caballo-torre-c8']));
      expect(new Set(ids(linea))).toEqual(new Set(['esquema-tablas-torre-caballo-torre-c8']));
    });
  });

  describe('jugadas sueltas, sin número (caso 8)', () => {
    const LIBRO = 'En la posición del diagrama 27 las blancas eligen como objetivo de ataque la casilla "c7". Después de ...♖c8, ataque y defensa se equilibran, pero con un procedimiento análogo al empleado en una columna, trataremos ahora de alterar ese equilibrio a nuestro favor. En consecuencia, supongamos que las blancas tuviesen un alfil en "g3" y las negras un caballo en "g6", entonces se habría logrado el propósito. O bien un alfil en "f1" (en lugar de "g3"), en cuyo caso, con ♗a6 se desplazaría la pieza defensora.';
    const marcadores = () => [posicion('diagrama-27'), posicion('esquema-diagrama-27-alfil-f1'), posicion('esquema-diagrama-27-alfil-g3')];
    const destinos = (nodo: Nodo) => enlazadas(nodo).map(({ dataPartida, dataLinea, dataPly }) => [dataPartida, dataLinea, dataPly]);

    it('lleva «...♖c8» al diagrama 27 y «♗a6» a la posición con el alfil en f1 (capítulo 3, apartado 2)', () => {
      const prosa = p(t(LIBRO));
      procesar(h3('2. El ataque progresivo'), prosa, ...marcadores());

      expect(destinos(prosa)).toEqual([['diagrama-27', 0, 1], ['esquema-diagrama-27-alfil-f1', 0, 1]]);
    });

    it('no enlaza las casillas citadas ni inventa jugadas para el alfil en g3 y el caballo en g6', () => {
      const prosa = p(t(LIBRO));
      procesar(h3('2. El ataque progresivo'), prosa, ...marcadores());

      expect(enlazadas(prosa).map((boton) => boton.dataPartida)).not.toContain('esquema-diagrama-27-alfil-g3');
      expect(enlazadas(prosa)).toHaveLength(2);
    });

    it('no enlaza una jugada suelta que no es legal en la posición vigente', () => {
      const prosa = p(t('En la posición del diagrama 27, después de ...♖c8, con ♗b5 se desplazaría la pieza defensora y con ♖d8 se pierde.'));
      procesar(h3('2. El ataque progresivo'), prosa, ...marcadores());

      expect(destinos(prosa)).toEqual([['diagrama-27', 0, 1]]);
    });

    it('no confunde listas de casillas con jugadas', () => {
      const prosa = p(t('En la posición del diagrama 27 el ataque se concentra mediante h3, f3 y g4, y las negras tienen b4, a4, b5, a5 y c8.'));
      procesar(h3('2. El ataque progresivo'), prosa, ...marcadores());

      expect(enlazadas(prosa)).toEqual([]);
    });

    it('no toma una lista de piezas («Blancas: ♖d7, ♗f1») por jugadas', () => {
      const prosa = p(t('En la posición del diagrama 27: Blancas: ♖d7, ♔c1. Negras: ♖a8, ♔g8.'));
      procesar(h3('2. El ataque progresivo'), prosa, ...marcadores());

      expect(enlazadas(prosa)).toEqual([]);
    });

    it('«…» fija el color negro: la misma jugada de un bando al que no le toca no se enlaza', () => {
      const blancas = p(t('En esta posición, con ...♗a6 se desplazaría la pieza defensora.'));
      procesar(h3('2. El ataque progresivo'), blancas, posicion('esquema-diagrama-27-alfil-f1'));
      expect(enlazadas(blancas)).toEqual([]);

      const sinPuntos = p(t('En esta posición, con ♗a6 se desplazaría la pieza defensora.'));
      procesar(h3('2. El ataque progresivo'), sinPuntos, posicion('esquema-diagrama-27-alfil-f1'));
      expect(destinos(sinPuntos)).toEqual([['esquema-diagrama-27-alfil-f1', 0, 1]]);
    });

    it('la respuesta numerada a otra jugada del bloque no parte del diagrama 27 (texto del diagrama 30)', () => {
      const prosa = p(t('si 1. ♖d7 (amenazando 2. ♖1c7), sigue 1... ♖c8. O bien, si 1. ♖1c4 (con la amenaza 2. ♕f7+), 1... ♖f8.'));
      procesar(h3('2. El ataque progresivo'), posicion('diagrama-27'), prosa);

      expect(enlazadas(prosa).map((boton) => boton.dataPartida)).not.toContain('diagrama-27');
    });

    it('sin una posición vigente no se enlaza ninguna jugada suelta', () => {
      const prosa = p(t('Después de ...♖c8, con ♗a6 se desplazaría la pieza defensora.'));
      procesar(h3('2. El ataque progresivo'), prosa);

      expect(enlazadas(prosa)).toEqual([]);
    });

    it('el cursor sigue la línea: tras la primera jugada, la próxima se busca en la posición que sigue', () => {
      const prosa = p(t('En la posición del diagrama 27 las negras juegan ...♖c8 y luego ♖xc7.'));
      procesar(h3('2. El ataque progresivo'), prosa, ...marcadores());

      // La línea del diagrama solo juega ...♖c8: ♖xc7 no sigue la línea, así que no se enlaza.
      expect(destinos(prosa)).toEqual([['diagrama-27', 0, 1]]);
    });
  });

  it('lleva las variantes «si 1. ♖d7 …, sigue 1... ♖c8» al diagrama 30 que el bloque menciona (capítulo 3)', () => {
    const prosa = p(t('En el diagrama 30 tenemos otro ejemplo. Por ejemplo: 1. ♕g4 g6 2. ♕h4 h5 3. ♕xf6, etc. Con el peón en "g4", sin embargo, las cosas no son tan fáciles, pues si 1. ♖d7 (amenazando 2. ♖1c7), sigue 1... ♖c8. O bien, si 1. ♖1c4 (con la amenaza 2. ♕f7+), 1... ♖f8. El procedimiento correcto es:'));
    procesar(h3('2. El ataque'), partida('conquista-de-h7'), posicion('esquema-diagrama-30-sin-g4'), prosa);
    const fen = ejemplos['conquista-de-h7']!.startFen!;
    expect(enlazadas(prosa).map((b) => [b.dataPartida, b.dataPly])).toEqual([
      ['esquema-diagrama-30-sin-g4', 1], ['esquema-diagrama-30-sin-g4', 2], ['esquema-diagrama-30-sin-g4', 3], ['esquema-diagrama-30-sin-g4', 4], ['esquema-diagrama-30-sin-g4', 5],
      [`variante:${fen}|Rd7`, 1], [`variante:${fen}|Rd7 Rc8`, 2], [`variante:${fen}|R1c4`, 1], [`variante:${fen}|R1c4 Rf8`, 2],
    ]);
  });

  it('enlaza «1... ♔xg7 2. ♖c7+ ♔h8 3. ♕xh7++» a la partida del diagrama 30 aunque «El objetivo es "h7"» lo separe de «1. ♖xg7+» (capítulo 3)', () => {
    const prosa = p(t('En el diagrama 30 tenemos otro ejemplo. Por ejemplo: 1. ♕g4 g6 2. ♕h5 h5 3. ♕xf6, etc. El procedimiento correcto es:'));
    const primera = p(strong('1. ♖xg7+'));
    const objetivo = p(t('El objetivo es "h7".'));
    const resto = p(strong('1... ♔xg7 2. ♖c7+ ♔h8 3. ♕xh7++'));
    procesar(h3('2. El ataque'), partida('conquista-de-h7'), posicion('esquema-diagrama-30-sin-g4'), prosa, primera, objetivo, resto, partida('tomar-el-caballo-con-jaque'));

    expect(enlazadas(primera).map((b) => [b.dataPartida, b.dataLinea, b.dataPly])).toEqual([['conquista-de-h7', 0, 1]]);
    expect(enlazadas(resto).map((b) => [b.dataPartida, b.dataLinea, b.dataPly])).toEqual([
      ['conquista-de-h7', 0, 2], ['conquista-de-h7', 0, 3], ['conquista-de-h7', 0, 4], ['conquista-de-h7', 0, 5],
    ]);
  });

  it('enlaza «2... ♔f8 3. ♕h6+ … 6. ♕g7++» a la línea 2… ♔f8 del diagrama 30 (capítulo 3)', () => {
    const prosa = p(t('En el diagrama 30 tenemos otro ejemplo. Por ejemplo: 1. ♕g4 g6 2. ♕h5 h5 3. ♕xf6, etc. El procedimiento correcto es:'));
    const primera = p(strong('1. ♖xg7+'));
    const resto = p(strong('1... ♔xg7 2. ♖c7+ ♔h8 3. ♕xh7++'));
    const comentario = p(t('La captura en "g7" amplió el radio de acción sobre la séptima fila, hasta "h7". Si 2... ♔f8, también habría ganado 3. ♕xh7, puesto que las negras no pueden defender por ningún medio la séptima fila. Más preciso, no obstante, sería utilizar la dama con ganancia de tiempo. Así, después de 2... ♔f8, 3. ♕h6+ ♔e8 4. ♕e3+ ♔f8 5. ♕e7+ (penetrando en séptima, con "resonancia acústica") 5... ♔g8 6. ♕g7++. Esta última maniobra merece un comentario.'));
    procesar(h3('2. El ataque'), partida('conquista-de-h7'), posicion('esquema-diagrama-30-sin-g4'), prosa, primera, p(t('El objetivo es "h7".')), resto, comentario, partida('tomar-el-caballo-con-jaque'));
    expect(enlazadas(comentario).map((b) => [b.dataPartida, b.dataLinea, b.dataPly])).toEqual([
      ['conquista-de-h7', 1, 4], ['conquista-de-h7', 1, 4],
      ['conquista-de-h7', 1, 4], ['conquista-de-h7', 1, 5], ['conquista-de-h7', 1, 6], ['conquista-de-h7', 1, 7],
      ['conquista-de-h7', 1, 8], ['conquista-de-h7', 1, 9], ['conquista-de-h7', 1, 10], ['conquista-de-h7', 1, 11],
    ]);
  });

  it('enlaza «1. ♕h4 … 1... e3+ y 2... ♖a1++» a la línea 1. ♕h4 del diagrama 31 (capítulo 3)', () => {
    const prosa = p(t('En el diagrama 31, el punto clave es "e7". Tanto 1. ♕h4 como 1. ♕f2+ fallan de modo lamentable. En el primer caso, por 1... e3+ y 2... ♖a1++, y en el segundo, debido a 1... ♔e8 2. ♕xc5 e3+, etc. La línea de juego correcta es:'));
    procesar(h3('2. El ataque'), partida('conquista-de-e7'), prosa);
    expect(enlazadas(prosa).map((b) => [b.dataPartida, b.dataLinea, b.dataPly])).toEqual([
      ['conquista-de-e7', 2, 1], ['conquista-de-e7', 1, 1], ['conquista-de-e7', 2, 2], ['conquista-de-e7', 2, 4],
      ['conquista-de-e7', 1, 2], ['conquista-de-e7', 1, 3], ['conquista-de-e7', 1, 4],
    ]);
  });

  it('enlaza «si 4. ♖g1??, ♖f2+!» a la línea 4. ♖g1 de las torres dobladas (capítulo 3, segundo caso)', () => {
    const descripcion = p(t('Blancas: ♔h2, ♖d7, ♖f7, ♙h3. Negras: ♔e8, ♖f1, ♗f3, ♙e5, ♙f4. El jugador con blancas busca las tablas, con 1. ♖fe7+, al comprender que 1. ♖de7+? permitiría al rey negro alcanzar un santuario. Después de:'));
    const linea = p(strong('1. ♖fe7+ ♔f8 2. ♖f7+ ♔g8 3. ♖g7+ ♔h8 4. ♖h7+,'));
    const si = p(t('si 4. ♖g1??, ♖f2+!'));
    const sigue = p(strong('4... ♔g8 5. ♖hg7+! ♔h8 6. ♖h7+ ♔g8'));
    procesar(h3('2. Las torres dobladas'), posicion('esquema-torres-dobladas'), descripcion, linea, si, sigue);
    expect(enlazadas(sigue).map((b) => b.dataLinea)).toEqual([0, 0, 0, 0, 0]);
    expect(enlazadas(si).map((b) => [b.dataPartida, b.dataLinea, b.dataPly])).toEqual([
      ['esquema-torres-dobladas', 2, 7], ['esquema-torres-dobladas', 2, 8],
    ]);
  });

  it('no parte del diagrama mencionado si el bloque modifica su posición (capítulo 6, diagrama 153)', () => {
    const prosa = p(t('Supongamos que, en el diagrama 153, el caballo negro se encuentra en "c5" en lugar de "f6". Si, sin embargo, 1. a3, entonces 1... a4! 2. b4 ♘b3!'));
    procesar(h3('1. El peón doblado'), partida('conquista-de-h7'), prosa);
    expect(enlazadas(prosa)).toEqual([]);
  });

  it('enlaza la coronación escrita sin «=» (capítulo 4, «4. f8♕» en el peón protegido)', () => {
    const linea = p(strong('2... ♔e5!! 3. f7 ♔e6!! 4. f8♕'));
    procesar(h3('El peón protegido'), partida('esquema-peon-protegido'), linea);

    expect(enlazadas(linea).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([
      ['esquema-peon-protegido', 3], ['esquema-peon-protegido', 4], ['esquema-peon-protegido', 5], ['esquema-peon-protegido', 6],
    ]);
  });

  it('enlaza las jugadas que desarrolla un diagrama del libro que sigue (capítulo 2, «Volvamos al diagrama 15»)', () => {
    const intro = p(t('Volvamos al diagrama 15. Supongamos que las negras juegan el alfil hacia atrás.'));
    const primera = p(strong('1... ♗b6'));
    const linea = p(strong('2. ♕d2 0-0 3. 0-0-0 h6?'));
    procesar(h3('2. La creación'), intro, primera, p(t('Una línea podría ser:')), linea, diagrama('diagrama-16'));

    expect(enlazadas(primera).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([['diagrama-16', 1]]);
    expect(enlazadas(linea).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([
      ['diagrama-16', 2], ['diagrama-16', 3], ['diagrama-16', 4], ['diagrama-16', 5],
    ]);
  });

  it('toma el diagrama mencionado como posición de las jugadas que siguen, aunque su partida esté en otro apartado', () => {
    const antes = p(t('Antes se jugó 1. ♖g6 sin más.'));
    const menciona = p(t('Por ejemplo (véase diagrama 25, y también la partida número 5).'));
    const linea = p(strong('1. ♖g6! ♖xg6 2. hxg6 ♖g8 3. ♖g1'));
    procesar(h3('4. Los obstáculos'), antes, menciona, linea);

    expect(enlazadas(linea).map(({ dataPartida, dataLinea, dataPly }) => [dataPartida, dataLinea, dataPly])).toEqual([
      ['diagrama-25', 0, 1], ['diagrama-25', 0, 2], ['diagrama-25', 0, 3], ['diagrama-25', 0, 4], ['diagrama-25', 0, 5],
    ]);
    // Lo que precede a la mención no habla de ese diagrama.
    expect(enlazadas(antes)).toEqual([]);
  });

  it('enlaza las jugadas de la prosa con el diagrama 22, que el texto desarrolla antes de dibujarlo', () => {
    const prosa = p(t('En el diagrama 22 la columna "f" sería imposible. Sin embargo, la simple 1. ♖f5 gana claramente un peón, y luego puede seguir ♖b5-b7. Puesto que 1. ♖xf7+ no es posible, no puede hablarse de explotación directa.'));
    procesar(h3('5. El avance contenido'), prosa, p(t('Cuando alguien decide...')), diagrama('diagrama-22'));

    const r = enlazadas(prosa).map(({ dataPartida, dataLinea, dataPly }) => [dataPartida, dataLinea, dataPly]);
    expect(r).toContainEqual(['diagrama-22', 0, 1]);
    expect(r).toContainEqual(['diagrama-22', 1, 1]);
  });

  it('enlaza cada jugada de una línea en negrita con su media jugada en la partida', () => {
    const linea = p(strong('7. d5 ♘e7 8. e5 ♘e4'));
    procesar(h3('Nimzovich – Aficionado'), linea, partida('nimzovich-aficionado'));

    expect(enlazadas(linea).map(({ dataPartida, dataLinea, dataPly }) => [dataPartida, dataLinea, dataPly])).toEqual([
      ['nimzovich-aficionado', 0, 13],
      ['nimzovich-aficionado', 0, 14],
      ['nimzovich-aficionado', 0, 15],
      ['nimzovich-aficionado', 0, 16],
    ]);
    expect(enlazadas(linea)[0]).toMatchObject({ type: 'button', className: expect.arrayContaining(['jg', 'jg-partida']) });
  });

  it('lleva toda la secuencia a la línea que la juega entera (diagrama 17, dama negra en d7)', () => {
    const linea = p(strong('1. ♕h1+ ♔g8 2. ♕h7+ ♔f8 3. ♕h8+ ♔e7 4. ♕xg7+ ♔e6 5. ♕xd7+ ♔xd7 6. g7'));
    procesar(h3('3. El objetivo'), partida('diagrama-17'), linea);

    expect(enlazadas(linea).map(({ dataLinea, dataPly }) => [dataLinea, dataPly])).toEqual(
      Array.from({ length: 11 }, (_, n) => [1, n + 1]),
    );
  });

  it('abre una posición descrita en la prosa en su propia posición (columnas abiertas, «posición esquemática»)', () => {
    const descripcion = p(t('Consideremos una posición esquemática. Blancas: torres en "f1" y "d2". El juego puede seguir así:'));
    const linea = p(strong('1. ♘e6+ ♔~ 2. ♘xd8 ♖xd8 3. ♖xf6'));
    procesar(h3('4. Los obstáculos'), posicion('esquema-columna-f'), descripcion, linea);

    expect(enlazadas(linea).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([
      ['esquema-columna-f', 1], ['esquema-columna-f', 3], ['esquema-columna-f', 4], ['esquema-columna-f', 5],
    ]);
  });

  it('lleva «1. ♕g4 g6 2. ♕h5 h5 3. ♕xf6» al esquema del diagrama 30 sin el peón de «g4», no a la línea del diagrama 30a (capítulo 3)', () => {
    const prosa = p(t('En el diagrama 30 tenemos otro ejemplo. Aquí sería difícil atacar la casilla "g7", cosa que sería más fácil de no existir el peón blanco de "g4". Por ejemplo: 1. ♕g4 g6 2. ♕h5 h5 3. ♕xf6, etc. Con el peón en "g4", sin embargo, las cosas no son tan fáciles.'));
    procesar(h3('2. El ataque'), partida('conquista-de-h7'), posicion('esquema-diagrama-30-sin-g4'), prosa, partida('tomar-el-caballo-con-jaque'));

    expect(enlazadas(prosa).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([
      // «2. ♕h5» no se enlaza: el impreso trae un error (la línea jugable es 2. ♕h4 h5), pero el resto sí.
      ['esquema-diagrama-30-sin-g4', 1], ['esquema-diagrama-30-sin-g4', 2], ['esquema-diagrama-30-sin-g4', 4], ['esquema-diagrama-30-sin-g4', 5],
    ]);
  });

  it('marca la descripción de una posición para que el tablero la muestre al oírla, antes de la primera jugada', () => {
    const prosa = p(t('Como último ejemplo, consideremos este esquema. Blancas: ♖g1, ♗e3, ♙h2. Negras: ♔h7, ♙h6. En esta posición, la maniobra 1. ♗d4 y 2. ♖g7+ sería directa.'));
    procesar(h3('2. El esquema'), posicion('esquema-columna-g'), t('\n'), prosa);

    const marca = prosa.children!.find((hijo) => hijo.properties?.dataPartida === 'esquema-columna-g')!;
    expect(marca.properties).toMatchObject({ className: ['pos-texto'], dataLinea: 0, dataPly: 0 });
    const dentro = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value! : (nodo.children ?? []).map(dentro).join(''));
    expect(dentro(marca)).toMatch(/^Blancas: .*Negras: .*En esta posición, la maniobra $/);
    expect(dentro(prosa)).toContain('Como último ejemplo, consideremos este esquema. Blancas: ');
  });

  it('marca una lista «… (blancas) – … (negras)» sin «Blancas:» y enlaza la jugada suelta que sigue (capítulo 6, «Primer ejemplo»)', () => {
    const prosa = p(t('Primer ejemplo: ♔g1 (blancas) – ♖e8 (negras). Sólo se indican los principales actores. El rey juega ♔f2, acercándose al centro.'));
    procesar(h3('1. La centralización'), posicion('esquema-centralizacion-rey-1'), t('\n'), prosa);

    const marca = prosa.children!.find((hijo) => hijo.properties?.className?.toString() === 'pos-texto')!;
    expect(marca.properties).toMatchObject({ dataPartida: 'esquema-centralizacion-rey-1', dataLinea: 0, dataPly: 0 });
    const dentro = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value! : (nodo.children ?? []).map(dentro).join(''));
    expect(dentro(marca)).toMatch(/^g1 \(blancas\) – e8 \(negras\)\. .*El rey juega $/);
    expect(dentro(prosa).startsWith('Primer ejemplo: g1')).toBe(true);
    expect(enlazadas(prosa).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([['esquema-centralizacion-rey-1', 1]]);
  });

  it('no marca como posición una pieza suelta sin «(blancas)»', () => {
    const prosa = p(t('El rey juega ♔f2, acercándose al centro.'));
    procesar(h3('1. La centralización'), posicion('esquema-centralizacion-rey-2'), t('\n'), prosa);

    expect(prosa.children!.some((hijo) => hijo.properties?.className?.toString() === 'pos-texto')).toBe(false);
  });

  it('muestra la posición modificada del diagrama 27 desde que el texto nombra lo que se añade', () => {
    const prosa = p(t('Si modificamos la posición del diagrama, añadiendo una torre blanca en "d1", retirando el peón de "h2". El curso lógico del juego sería 1. ♖d8+ ♖xd8 2. ♖xd8+ ♘f8, y las blancas conquistan la séptima fila con 3. ♖c8 c5 4. ♖c7.'));
    procesar(h3('2. El ataque'), posicion('esquema-diagrama-27-modificado'), t('\n'), prosa);

    const marca = prosa.children!.find((hijo) => hijo.properties?.dataPartida === 'esquema-diagrama-27-modificado')!;
    const dentro = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value! : (nodo.children ?? []).map(dentro).join(''));
    expect(dentro(marca)).toMatch(/^añadiendo una torre blanca en "d1", retirando .*sería $/);
    expect(dentro(prosa).startsWith('Si modificamos la posición del diagrama, añadiendo')).toBe(true);
    expect(enlazadas(prosa).map(({ dataPartida, dataLinea }) => [dataPartida, dataLinea]).every(([id, linea]) => id === 'esquema-diagrama-27-modificado' && linea === 0)).toBe(true);
    expect(enlazadas(prosa).length).toBeGreaterThanOrEqual(6);
  });

  it('lleva cada secuencia de un esquema a su línea, también con las respuestas omitidas', () => {
    const prosa = p(t('En esta posición, la maniobra 1. ♗d4 y 2. ♖g7+ sería directa, mientras que 1. ♖g3, 2. ♖h3 y 3. ♖xh6 sería indirecta.'));
    procesar(h3('2. El esquema'), posicion('esquema-columna-g'), prosa);

    expect(enlazadas(prosa).map(({ dataLinea, dataPly }) => [dataLinea, dataPly])).toEqual([
      [0, 1], [0, 2], [1, 1], [1, 2], [1, 3],
    ]);
  });

  it('un diagrama que nombra de paso la prosa de una posición descrita no le quita las jugadas que siguen (capítulo 4, «el sacrificio de desvío»)', () => {
    const descripcion = p(t('Cuando el avance sacrifica el peón (véase diagrama 62). Otro ejemplo: ♔g3, ♙a4, ♙h2 (blancas) – ♔h5, ♙a5 (negras). El camino directo es 1. ♔f4 ♔h4 2. ♔e5 ♔h3, y tablas tras:'));
    const linea = p(strong('1. ♔f4! ♔h4 2. ♔e5 ♔h3'));
    procesar(h3('7. El avance'), posicion('esquema-sacrificio-de-desvio'), descripcion, linea);

    expect(enlazadas(linea).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([
      ['esquema-sacrificio-de-desvio', 1], ['esquema-sacrificio-de-desvio', 2], ['esquema-sacrificio-de-desvio', 3], ['esquema-sacrificio-de-desvio', 4],
    ]);
  });

  it('elige la variante que coincide con la jugada', () => {
    const prosa = p(t('Si 3... ♕xd5, sigue 4. ♘c3, y si 3... ♘xd5, 4. e4, y en ambos casos'));
    procesar(h3('El cambio'), partida('el-cambio'), prosa);

    expect(enlazadas(prosa).map(({ dataLinea, dataPly }) => [dataLinea, dataPly])).toEqual([
      [0, 6], [0, 7], [1, 6], [1, 7],
    ]);
  });

  it('no enlaza jugadas que no coinciden ni partidas de otro apartado', () => {
    const distinta = p(t('Por ejemplo, después de 1. e4 e5, tanto el avance d3 como d4'));
    const otroApartado = p(strong('7. d5 ♘e7'));
    procesar(h3('A'), partida('nimzovich-aficionado'), distinta, h3('B'), otroApartado);

    expect(enlazadas(distinta).map(({ dataPly }) => dataPly)).toEqual([1, 2]);
    expect(enlazadas(otroApartado)).toEqual([]);
  });

  it('una secuencia desde «1.» sin partida en el apartado forma su propia partida del texto', () => {
    const prosa = p(t('una nueva variante: '), strong('1. e4 c5 2. ♘f3 ♘f6'), t(', que se planteó'));
    procesar(h3('Panorama'), prosa);

    expect(enlazadas(prosa).map(({ dataPartida, dataLinea, dataPly }) => [dataPartida, dataLinea, dataPly])).toEqual([
      ['jugadas:e4 c5 Nf3 Nf6', 0, 1],
      ['jugadas:e4 c5 Nf3 Nf6', 0, 2],
      ['jugadas:e4 c5 Nf3 Nf6', 0, 3],
      ['jugadas:e4 c5 Nf3 Nf6', 0, 4],
    ]);
  });

  it('una secuencia desde «1.» que se aparta de la partida del apartado pasa entera a ser partida del texto', () => {
    const coincide = p(t('1. e4 e5 2. ♘f3 ♘c6'));
    const seAparta = p(t('1. e4 e5 2. ♘f3 ♘c6 3. d4 exd4'));
    procesar(h3('A'), partida('nimzovich-aficionado'), coincide, seAparta);

    expect(enlazadas(coincide).map(({ dataPartida }) => dataPartida)).toEqual(Array(4).fill('nimzovich-aficionado'));
    expect(enlazadas(seAparta).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual(
      [1, 2, 3, 4, 5, 6].map((ply) => ['jugadas:e4 e5 Nf3 Nc6 d4 exd4', ply]),
    );
    expect(enlazadas(seAparta)[0]!.className).toEqual(['jg', 'jg-trazo-5', 'jg-partida']);
  });

  it('no arma partidas del texto con jugadas sin número separadas por la prosa', () => {
    const prosa = p(t('Las blancas, mediante 1. h4, seguido de h5 y hxg6, pueden exponer el peón'));
    procesar(prosa);

    expect(enlazadas(prosa)).toEqual([]);
  });

  it('la partida del texto corta donde la secuencia deja de seguir y enlaza las repeticiones', () => {
    const prosa = p(t('Después de 1. e4 e5 2. ♘f3 ♘c6 3. d4 (diagrama) Tarrasch dice: «Esta jugada (3. d4) es mala». Y 5. ♘c3 no.'));
    procesar(prosa);

    expect(enlazadas(prosa).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([
      ['jugadas:e4 e5 Nf3 Nc6 d4', 1], ['jugadas:e4 e5 Nf3 Nc6 d4', 2], ['jugadas:e4 e5 Nf3 Nc6 d4', 3],
      ['jugadas:e4 e5 Nf3 Nc6 d4', 4], ['jugadas:e4 e5 Nf3 Nc6 d4', 5], ['jugadas:e4 e5 Nf3 Nc6 d4', 5],
    ]);
  });

  it('los renglones de solo jugadas que siguen a una partida del texto la continúan, aunque haya prosa en medio', () => {
    const inicio = p(strong('1. e4 e5 2. f4 ♘f6 3. fxe5! ♘xe4'));
    const cuarta = p(strong('4. ♘f3'));
    const impedir = p(t('Para impedir 4... ♕h4+.'));
    const quinta = p(strong('4... ♘c6 5. d3'));
    const captura = p(t('Esto es un complemento natural de la captura 3. fxe5!'));
    const septima = p(strong('5... ♘c5 6. d4 ♘e4 7. d5'));
    procesar(h3('El cambio'), partida('el-cambio'), inicio, cuarta, impedir, quinta, captura, septima);

    const id = 'jugadas:e4 e5 f4 Nf6 fxe5 Nxe4 Nf3 Nc6 d3 Nc5 d4 Ne4 d5';
    const plies = (nodo: Nodo) => enlazadas(nodo).map(({ dataPartida, dataPly }) => [dataPartida, dataPly]);
    expect(plies(inicio)).toEqual([1, 2, 3, 4, 5, 6].map((ply) => [id, ply]));
    expect(plies(cuarta)).toEqual([[id, 7]]);
    expect(plies(impedir)).toEqual([]);
    expect(plies(quinta)).toEqual([[id, 8], [id, 9]]);
    expect(plies(captura)).toEqual([[id, 5]]);
    expect(plies(septima)).toEqual([10, 11, 12, 13].map((ply) => [id, ply]));
  });

  it('la mención de una jugada en el comentario que sigue a su línea no se enlaza', () => {
    const linea = p(strong('1. e4 e5 2. ♘f3 ♘c6 3. d4 d5?'));
    const comentario = p(t('Esta jugada es cuestionable, pues el negro no debe imitar a 3. d4.'));
    procesar(linea, comentario);

    expect(enlazadas(linea)).toHaveLength(6);
    expect(enlazadas(comentario)).toEqual([]);
  });

  it('una variante que la partida no juega parte de su posición y se enlaza entera', () => {
    const linea = p(strong('1. e4 e5 2. ♘f3 ♘c6 3. d4 d5? 4. ♗b5!'));
    const prosa = p(t('Ante 5. ♘xe5, 4... ♗d7 pierde un peón tras 5. exd5 ♘xd4 6. ♗xd7+ ♕xd7.'));
    procesar(h3('Aliviar'), linea, prosa, partida('aliviar-la-tension'));

    const id = 'jugadas:e4 e5 Nf3 Nc6 d4 d5 Bb5 Bd7 exd5 Nxd4 Bxd7 Qxd7';
    const variante = enlazadas(prosa).filter(({ dataPartida }) => dataPartida === id);
    expect(variante.map(({ dataPly }) => dataPly)).toEqual([8, 9, 10, 11, 12]);
  });

  it('las alternativas y continuaciones de un párrafo de variantes parten de la línea que les corresponde', () => {
    const linea = p(strong('1. e4 e5 2. ♘f3 ♘c6 3. d4 d5? 4. ♗b5!'));
    const prosa = p(t('Ante 5. ♘xe5, 4... ♗g4 podría responderse con 5. h3, por ejemplo: 5... ♗xf3 (mejor que 5... ♗h5?, a lo que seguiría 6. g4) 6. ♕xf3! ♘f6 7. exd5.'));
    procesar(h3('Aliviar'), linea, prosa, partida('aliviar-la-tension'));

    const ids = enlazadas(prosa).map(({ dataPartida, dataPly }) => [dataPartida, dataPly]);
    const base = 'e4 e5 Nf3 Nc6 d4 d5 Bb5 Bg4 h3';
    expect(ids).toContainEqual([`jugadas:${base} Bh5 g4`, 11]);
    expect(ids).toContainEqual([`jugadas:${base} Bxf3 Qxf3 Nf6 exd5`, 13]);
    expect(ids.filter(([id]) => String(id).endsWith('Nf6 exd5')).map(([, ply]) => ply)).toEqual([11, 12, 13]);
  });

  it('un renglón de jugadas que no sigue a la partida del texto no se le suma', () => {
    const inicio = p(strong('1. e4 e5 2. f4 ♘f6'));
    const salto = p(strong('5. d3'));
    const prosa = p(t('Y luego 3. fxe5 ♘xe4 sin más.'));
    procesar(inicio, salto, prosa);

    expect(enlazadas(inicio).map(({ dataPartida }) => dataPartida)).toEqual(Array(4).fill('jugadas:e4 e5 f4 Nf6'));
    expect(enlazadas(salto)).toEqual([]);
    expect(enlazadas(prosa)).toEqual([]);
  });

  it('no lleva a una línea ajena la blanca que sigue a otra con la respuesta negra omitida', () => {
    const prosa = p(t('Si 4... ♗g4 5. h3 ♗xf3 (mejor que 5... ♗h5?, a lo que seguiría 6. g4 y 7. ♘xe5)'));
    procesar(h3('El cambio'), partida('aliviar-la-tension'), prosa);

    const ids = enlazadas(prosa).map(({ dataPartida }) => String(dataPartida));
    expect(ids.some((id) => id.includes('Bd7'))).toBe(false);
  });

  it('una variante que vuelve atrás en la línea de la partida lleva todas sus jugadas a su propia posición', () => {
    const prosa = p(t('5. ♘xe5 ♗d7 6. ♗xc6 ♗xc6 7. O-O ♗d6, y las negras están bien. O bien 6. ♗xc6 ♗xc6 7. ♘c3 ♗b4'));
    procesar(h3('El cambio'), partida('aliviar-la-tension'), prosa);

    const botones = enlazadas(prosa);
    const variante = botones.slice(-4);
    expect(new Set(variante.map(({ dataPartida }) => dataPartida)).size).toBe(1);
    expect(String(variante[0]!.dataPartida)).toContain('Bxc6 Bxc6 Nc3 Bb4');
    expect(variante.map(({ dataPly }) => dataPly)).toEqual([11, 12, 13, 14]);
  });

  it('una negra sin número que la partida no juega abre una variante con todas las jugadas que le siguen', () => {
    const prosa = p(t('Pasemos a la variante 3. d4 ♘f6 4. ♗g5 ♗e7'));
    procesar(h3('El cambio'), partida('aliviar-la-tension'), prosa);

    const botones = enlazadas(prosa);
    expect(botones.length).toBeGreaterThanOrEqual(3);
    expect(new Set(botones.slice(1).map(({ dataPartida }) => dataPartida)).size).toBe(1);
  });

  it('una jugada suelta no se enlaza a una línea anterior si otra línea empezó después', () => {
    const vieja = p(strong('1. e4 e5 2. d4 exd4 3. c3 ♘f6! 4. e5 ♘e4!'));
    const nueva = p(strong('1. e4 e5 2. f4 exf4 3. ♘f3 ♘f6! 4. e5'));
    const prosa = p(t('Aquí 4... ♘e4 no basta.'));
    procesar(h3('Centro'), vieja, nueva, partida('caballo-a-la-banda'), prosa);

    expect(enlazadas(prosa).map(({ dataPartida }) => dataPartida)).not.toContain(enlazadas(vieja)[0]!.dataPartida);
  });

  it('una jugada que la partida más cercana juega distinto es su variante, no la jugada de otra partida', () => {
    const prosa = p(t('Pero 4... ♘e4 no resuelve el problema, pues seguiría 5. d3 ♘c5? 6. d4.'));
    procesar(h3('Centro'), partida('puesto-central'), partida('caballo-a-la-banda'), prosa);

    const botones = enlazadas(prosa);
    expect(botones).toHaveLength(4);
    expect(String(botones[0]!.dataPartida)).toContain('e4 e5 f4 exf4 Nf3 Nf6 e5 Ne4 d3 Nc5 d4');
    expect(botones.map(({ dataPly }) => dataPly)).toEqual([8, 9, 10, 11]);
  });

  it('una variante de dos jugadas en el bloque que sigue a la última de la línea parte de ella', () => {
    const linea = p(strong('1. e4 e5 2. ♘f3 ♘c6 3. ♗c4 ♗c5 4. c3 ♘f6 5. d4 exd4 6. e5 d5'));
    const prosa = p(t('En caso de 7. ♗b3, sigue 7... ♘e4, con una firme posición central.'));
    procesar(linea, prosa);

    const botones = enlazadas(prosa);
    expect(botones.map(({ dataPly }) => dataPly)).toEqual([13, 14]);
    expect(String(botones[0]!.dataPartida)).toContain('Bb3 Ne4');
  });

  it('las jugadas seguidas de un solo bando se juegan solas, sin inventar las respuestas del otro', () => {
    const prosa = p(t('La restricción puede comenzar con 4... d6 y proseguir con ...♘f6, ...♗e7, ...O-O, ...♖e8 y ...♗f8, con lo que'));
    const linea = p(strong('1. e4 e5 2. ♘f3 ♘c6 3. d4 exd4 4. ♘xd4 d6 5. ♗e2 ♘f6 6. ♘c3 ♗e7 7. O-O O-O 8. f4! ♖e8! 9. ♗e3 ♗f8'));
    procesar(prosa, linea);

    const botones = enlazadas(prosa);
    expect(botones).toHaveLength(6);
    expect(new Set(botones.map(({ dataPartida }) => dataPartida))).toEqual(
      new Set(['jugadas:e4 e5 Nf3 Nc6 d4 exd4 Nxd4 b:d6 b:Nf6 b:Be7 b:O-O b:Re8 b:Bf8']),
    );
    expect(botones.map(({ dataPly }) => dataPly)).toEqual([8, 9, 10, 11, 12, 13]);
  });

  it('una variante en un bloque sin jugadas de la partida parte de la partida que lo precede', () => {
    const prosa = p(t('Si 9. exd5, entonces 9... ♘b6, seguido de la captura en "d5".'));
    procesar(h3('Lee – Nimzovich'), partida('lee-nimzovich'), prosa);

    const botones = enlazadas(prosa);
    expect(botones.map(({ dataPly }) => dataPly)).toEqual([17, 18]);
    expect(String(botones[0]!.dataPartida)).toContain('exd5 Nb6');
  });

  it('una variante en un bloque que precede a la partida parte de esa partida', () => {
    const prosa = p(t('O 3. e5 ♘d5 4. c4 ♘b6 5. d4 d6, y las negras amenazan con recuperar los tres tiempos'));
    procesar(h3('Nimzovich – Yates'), p(strong('1. e4 ♘c6 2. ♘f3 ♘f6 3. ♘c3')), prosa, partida('nimzovich-yates'));

    expect(enlazadas(prosa).map(({ dataPly }) => dataPly)).toEqual([5, 6, 7, 8, 9, 10]);
  });

  it('una variante tras una secuencia propia de la prosa parte de esa secuencia, no de la partida que quedó atrás', () => {
    const evans = p(strong('1. e4 e5 2. ♘f3 ♘c6 3. ♗c4 ♗c5 4. b4'));
    const rehusar = p(t('Podemos rehusar el gambito con 4... ♗b6, como sucedería tras 4... ♗xb4 5. c3. Al jugar 4... ♗xb4, las negras'));
    const b6 = p(strong('4... ♗b6 5. b5'));
    const d4 = p(strong('5... ♘d4'));
    const ahora = p(t('Ahora, si 6. ♘xe5, entonces 6... ♕g5, con un fuerte ataque. Se debe rehusar el Gambito de Rey con la respuesta 2... ♗c5 (o 1. e4 e5 2. f4 ♗c5)'));
    procesar(
      h3('7. La captura'), p(strong('1. e4 e5 2. d4 exd4! 3. c3')), partida('gambito-central'),
      p(t('Las negras pueden hacer 3... ♘f6')), evans, rehusar, b6, d4, ahora,
    );

    const ids = (nodo: Nodo) => enlazadas(nodo).map(({ dataPartida, dataPly }) => [dataPartida, dataPly]);
    const evansBase = 'jugadas:e4 e5 Nf3 Nc6 Bc4 Bc5 b4';
    expect(ids(rehusar)).toContainEqual([`${evansBase} Bxb4 c3`, 8]);
    expect(ids(rehusar)).toContainEqual([`${evansBase} Bxb4 c3`, 9]);
    expect(ids(rehusar).every(([id]) => String(id).startsWith(evansBase))).toBe(true);
    expect(ids(ahora)).toContainEqual([`${evansBase} Bb6 b5 Nd4 Nxe5 Qg5`, 11]);
    expect(ids(ahora).some(([id]) => String(id).startsWith('jugadas:e4 e5 d4 '))).toBe(false);
  });

  it('las alternativas a una misma jugada («3... ♘f6, ... 3... ♗c5?») parten de la posición del diagrama', () => {
    const prosa = p(t('Las negras pueden hacer 3... ♘f6, o cualquier otra jugada de desarrollo, con excepción de 3... ♗c5? Por ejemplo: 3... ♘c6 4. cxd4 d5, o incluso 3... c6 4. cxd4 d5. Ahora'));
    procesar(h3('7. La captura'), p(strong('1. e4 e5 2. d4 exd4! 3. c3')), partida('gambito-central'), prosa);

    expect(enlazadas(prosa).map(({ dataPartida, dataLinea, dataPly }) => [dataPartida, dataLinea, dataPly])).toEqual([
      ['jugadas:e4 e5 d4 exd4 c3 Nf6', 0, 6], ['jugadas:e4 e5 d4 exd4 c3 Bc5', 0, 6],
      ['gambito-central', 0, 6], ['gambito-central', 0, 7], ['gambito-central', 0, 8],
      ['gambito-central', 1, 6], ['gambito-central', 1, 7], ['gambito-central', 1, 8],
    ]);
  });

  it('lleva la secuencia a la línea que el texto titula con la casilla citada (diagrama 24, peón blanco en "d3")', () => {
    const prosa = p(t('Situemos en el diagrama 24, por ejemplo, un peón blanco en "d3", y después de 1. ♘d5 c6 2. ♘c3, el peón "d" negro no sería débil. Si el peón "e" estuviese en "e3", en lugar de "e4", tras 1. ♘d5 c6 2. ♘c3 d5! las blancas no han conseguido nada.'));
    procesar(h3('6. El puesto avanzado'), partida('diagrama-24'), prosa);

    const r = enlazadas(prosa).map(({ dataLinea, dataPly }) => [dataLinea, dataPly]);
    expect(r.slice(0, 3)).toEqual([[2, 1], [2, 2], [2, 3]]);
    expect(r.slice(3)).toEqual([[3, 1], [3, 2], [3, 3], [3, 4]]);
  });

  describe('listas de piezas que describen una posición (caso 6, por contenido)', () => {
    const marcas = (nodo: Nodo): Nodo[] => [
      ...(nodo.properties?.className?.toString() === 'pos-texto' ? [nodo] : []),
      ...(nodo.children ?? []).flatMap(marcas),
    ];
    const dentro = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value! : (nodo.children ?? []).map(dentro).join(''));

    it('marca una lista sin marcador con la partida del apartado que tiene esas piezas (capítulo 5, Rosselli – Rubinstein)', () => {
      const prosa = p(t('Tras algunas tentativas infructuosas de Rubinstein en la columna "c", se llegó a la posición siguiente: ♔d3, ♖f1, ♗a5, ♙a4, ♙b3, ♙d4, ♙f2, ♙g3 (blancas) – ♔g6, ♖e7, ♘e4, ♙a6, ♙b5, ♙d5, ♙f5, ♙g4 (negras). Entonces siguió:'));
      procesar(h3('Rosselli – Rubinstein'), partida('rosselli-rubinstein'), prosa);

      const [marca, ...otras] = marcas(prosa);
      expect(otras).toEqual([]);
      expect(marca!.properties).toMatchObject({ dataPartida: 'rosselli-rubinstein', dataLinea: 1, dataPly: 0 });
      expect(dentro(marca!)).toMatch(/^d3, f1, .*\(negras\)\. Entonces siguió:$/);
    });

    it('no marca una lista que ninguna posición del apartado tiene entera', () => {
      const prosa = p(t('Por ejemplo: ♔h1, ♖e7, ♙b6 (blancas) – ♔h8, ♖d8 (negras).'));
      procesar(h3('Rosselli – Rubinstein'), partida('rosselli-rubinstein'), prosa);

      expect(marcas(prosa)).toEqual([]);
    });

    it('separa dos posiciones de un mismo párrafo y lleva «1. ♘d4» a la segunda (capítulo 6, la isla de piezas)', () => {
      const prosa = p(t('Tomemos, por ejemplo, la posición ♔e1, ♘b3, ♙a5, ♙e2, ♙f2, ♙g3, ♙h2 (blancas) – ♔f8, ♗g6, ♙a6, ♙d6, ♙f7, ♙g7, ♙h7 (negras). Aquí las blancas tienen dos opciones. Un ejemplo muy simple lo tenemos en la posición ♔e2, ♘c2, ♙e3, ♙f2, ♙g2, ♙h3 (blancas) – ♔f8, ♖d8, ♙f7, ♙g7, ♙h7 (negras). Después de 1. ♘d4, seguido de ♔d3, tenemos la isla.'));
      procesar(h3('b) Centralización de piezas menores'), posicion('esquema-centralizacion-caballo'), t('\n'), prosa, t('\n'), posicion('esquema-isla-de-piezas'));

      expect(marcas(prosa).map((marca) => marca.properties!.dataPartida)).toEqual(['esquema-centralizacion-caballo', 'esquema-isla-de-piezas']);
      expect(dentro(marcas(prosa)[0]!)).not.toContain('e2, c2');
      expect(enlazadas(prosa).find((boton) => boton.dataPly === 1 && boton.dataPartida === 'esquema-isla-de-piezas')).toBeDefined();
    });

    it('«Supongamos que, en el diagrama 153, …» abre la posición modificada desde la suposición', () => {
      const prosa = p(t('Supongamos que, en el diagrama 153, el caballo negro se encuentra en "c5" en lugar de "f6". Entonces tendríamos un caso típico. Si ahora 1. ♘xc5, sigue 1... bxc5.'));
      procesar(h3('(b) La restricción de una mayoría cualitativa'), posicion('esquema-diagrama-153-modificado'), t('\n'), prosa);

      const [marca] = marcas(prosa);
      expect(marca!.properties!.dataPartida).toBe('esquema-diagrama-153-modificado');
      expect(dentro(marca!)).toMatch(/^Supongamos que, en el diagrama 153, .*Si ahora $/);
      expect(enlazadas(prosa).map(({ dataPartida, dataPly }) => [dataPartida, dataPly])).toEqual([['esquema-diagrama-153-modificado', 1], ['esquema-diagrama-153-modificado', 2]]);
    });
  });
});
