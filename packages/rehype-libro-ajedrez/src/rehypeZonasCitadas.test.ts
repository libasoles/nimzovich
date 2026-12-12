import { describe, expect, it } from 'vitest';
import { columna, diagonal } from './geometria';
import rehypeZonasCitadas, { type ResalteDelTexto } from './rehypeZonasCitadas';
import type { Nodo } from './nodo';

const t = (value: string): Nodo => ({ type: 'text', value });
const el = (tagName: string, properties: Record<string, unknown>, ...children: Nodo[]): Nodo => ({ type: 'element', tagName, properties, children });
const jg = (casilla: string) => el('span', { className: ['jg', 'jg-trazo-1'] }, t(casilla));
const p = (...children: Nodo[]) => el('p', {}, ...children);
const pos = (...children: Nodo[]) => el('span', { className: ['pos-texto'], dataPartida: 'esquema-x', dataLinea: 0, dataPly: 0 }, ...children);

const plano = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(plano).join(''));
const botones = (nodo: Nodo): Nodo[] => [...(nodo.tagName === 'button' ? [nodo] : []), ...(nodo.children ?? []).flatMap(botones)];
const zonas = (nodo: Nodo) =>
  botones(nodo)
    .filter((b) => (b.properties?.className as string[]).includes('zona-citada'))
    .map((b) => [plano(b), b.properties?.dataZona, b.properties?.dataCasillas]);

// Un diagrama de prueba (el 48 del libro de Nimzovich) y tres frases que describen una zona sin nombrarla.
const FEN_DEL_DIAGRAMA = '3r3k/1b6/5n2/3p4/8/1N6/5B2/6K1 b - - 0 1';
const resaltes = [
  { frase: 'domina una diagonal que lleva hasta el rey enemigo', tipo: 'diagonal', casillas: diagonal('b7', 'h1'), etiqueta: 'la diagonal b7-h1' },
  { frase: 'dispone de toda la columna despejada', tipo: 'columna', casillas: columna('d'), etiqueta: 'la columna d' },
  { frase: 'una nueva casilla central', tipo: 'casilla', casillas: ['d5'], etiqueta: 'la casilla d5' },
] satisfies ResalteDelTexto[];

function procesar(...children: Nodo[]): Nodo {
  const raiz = { type: 'root', children };
  rehypeZonasCitadas({ fenDeDiagrama: (numero) => (numero === '48' ? FEN_DEL_DIAGRAMA : undefined), resaltes })(raiz);
  return raiz;
}

describe('rehypeZonasCitadas', () => {
  it('marca una columna con letra entre comillas y deja el texto igual', () => {
    const parrafo = p(t('Las blancas abren la columna “d” y juegan en el centro.'));
    const antes = plano(parrafo);
    procesar(parrafo);
    expect(plano(parrafo)).toBe(antes);
    expect(zonas(parrafo)).toEqual([['columna “d”', 'columna', 'd1 d2 d3 d4 d5 d6 d7 d8']]);
  });

  it('marca varias columnas enumeradas y no confunde «columna a» con una letra sin comillas', () => {
    const parrafo = p(t('Son centrales las columnas “c”, “d”, “e” y “f”; entregar la columna a cambio de otra.'));
    procesar(parrafo);
    const [texto, tipo, casillas] = zonas(parrafo)[0]!;
    expect(texto).toBe('columnas “c”, “d”, “e” y “f”');
    expect(tipo).toBe('columna');
    expect((casillas as string).split(' ')).toHaveLength(32);
    expect(zonas(parrafo)).toHaveLength(1);
  });

  it('«el peón "f"» ilumina su columna cuando el párrafo muestra una posición (capítulo 4, diagrama 47)', () => {
    const parrafo = p(t('En el diagrama 47, de los tres peones blancos del ala de rey, el peón "f" es el único que no tiene oponente.'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([['peón "f"', 'columna', 'f1 f2 f3 f4 f5 f6 f7 f8']]);
    expect(botones(parrafo)[0]!.properties?.dataDiagrama).toBe('47');
  });

  it('el avance de un peón («f2-f4-f5») ilumina sus casillas cuando el párrafo muestra una posición', () => {
    const parrafo = p(t('En el diagrama 47 el método es: '), jg('f2'), t('-'), jg('f4'), t('-'), jg('f5'), t(', '), jg('g4'), t('-'), jg('g5'), t('.'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([['f2-f4-f5', 'casilla', 'f2 f4 f5'], ['g4-g5', 'casilla', 'g4 g5']]);
  });

  it('una ruta entre columnas distintas («f7-d7») también se marca, igual que una maniobra de pieza con ícono («♖a2-a5»); sin posición a la vista también', () => {
    const fig = el('span', { className: ['jg'] }, el('span', { className: ['jg-fig'] }), t('a2'));
    const con = p(t('En el diagrama 47: '), jg('f7'), t('-'), jg('d7'), t(' y '), fig, t('-'), jg('a5'));
    procesar(con);
    expect(zonas(con)).toEqual([['f7-d7', 'casilla', 'f7 d7'], ['a2-a5', 'casilla', 'a2 a5']]);
    const sin = p(t('Entonces '), jg('f2'), t('-'), jg('f4'), t('.'));
    procesar(sin);
    expect(zonas(sin)).toEqual([['f2-f4', 'casilla', 'f2 f4']]);
  });

  it('«tanto el avance d3 como d4» tras una jugada enlazada ilumina cada casilla sobre esa posición (capítulo 1)', () => {
    const e5 = el('button', { className: ['jg', 'jg-partida'], dataPartida: 'jugadas:e4 e5', dataLinea: 0, dataPly: 2 }, t('e5'));
    const parrafo = p(t('Por ejemplo, después de '), el('span', { className: ['nj'] }, t('1.')), t(' '), e5, t(', tanto el avance '), jg('d3'), t(' como '), jg('d4'), t(', ahora o más adelante.'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([['d3', 'casilla', 'd3'], ['d4', 'casilla', 'd4']]);
    expect(botones(parrafo).filter((b) => b.properties?.dataZona).map((b) => [b.properties?.dataPartida, b.properties?.dataPly])).toEqual([['jugadas:e4 e5', 2], ['jugadas:e4 e5', 2]]);
  });

  it('«…g7-g5» (jugada de las negras con puntos suspensivos) ilumina la ruta g7-g5 (capítulo 4)', () => {
    const negra = (casilla: string) => el('span', { className: ['jg', 'jg-trazo-1'] }, t('…'), t(casilla));
    const parrafo = p(t('ante lo cual las negras responden '), negra('g7'), t('-'), jg('g5'), t(', y la mayoría blanca es inocua; luego '), negra('f5'), t('.'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([['…g7-g5', 'casilla', 'g7 g5'], ['…f5', 'casilla', 'f5']]);
  });

  it('las jugadas de una partida sin enlazar («17. c7 c5») no son casillas sueltas', () => {
    const parrafo = p(el('span', { className: ['nj'] }, t('17.')), t(' '), jg('c7'), t(' '), jg('c5'), t(' '), el('span', { className: ['nj'] }, t('18.')), t(' '), jg('d4'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([]);
  });

  it('la casilla que sigue al número de una jugada no es una casilla suelta', () => {
    const e5 = el('button', { className: ['jg', 'jg-partida'], dataPartida: 'jugadas:e4 e5', dataLinea: 0, dataPly: 2 }, t('e5'));
    const parrafo = p(e5, t(' '), el('span', { className: ['nj'] }, t('2.')), t(' '), jg('c3'), t(' y luego '), jg('d4'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([['d4', 'casilla', 'd4']]);
  });

  it('un peón con letra sin posición a la vista queda como texto', () => {
    const parrafo = p(t('Entonces el peón "f" avanza.'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([]);
  });

  it('una columna seguida de otra cosa solo toma la letra', () => {
    const parrafo = p(t('la columna “d” y la gran diagonal'));
    procesar(parrafo);
    expect(zonas(parrafo).map(([texto]) => texto)).toEqual(['columna “d”']);
  });

  it('marca filas con ordinal, sola o en pareja', () => {
    const parrafo = p(t('La séptima fila es clave; en la séptima y octava filas, también; la Segunda fila no.'));
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([
      ['séptima fila', 'fila', 'a7 b7 c7 d7 e7 f7 g7 h7'],
      ['séptima y octava filas', 'fila', 'a7 b7 c7 d7 e7 f7 g7 h7 a8 b8 c8 d8 e8 f8 g8 h8'],
      ['Segunda fila', 'fila', 'a2 b2 c2 d2 e2 f2 g2 h2'],
    ]);
  });

  it('«séptima u octava filas» y «sexta fila» también valen; «una fila» y «filas defensivas» no', () => {
    const parrafo = p(t('en la séptima u octava filas y en la sexta fila; una fila hacia atrás; las filas defensivas'));
    procesar(parrafo);
    expect(zonas(parrafo).map(([texto]) => texto)).toEqual(['séptima u octava filas', 'sexta fila']);
  });

  it('marca una diagonal entre comillas con sus casillas, aunque el nombre vaya antes', () => {
    const parrafo = p(t('con la diagonal “'), jg('a1'), t('-'), jg('h8'), t('” abierta'));
    const antes = plano(parrafo);
    procesar(parrafo);
    expect(plano(parrafo)).toBe(antes);
    expect(zonas(parrafo)).toEqual([['diagonal “a1-h8”', 'diagonal', 'a1 b2 c3 d4 e5 f6 g7 h8']]);
  });

  it('marca «diagonal (de “g2” a “d5”)» y las dos diagonales de una lista', () => {
    const una = p(t('Esta diagonal (de “'), jg('g2'), t('” a “'), jg('d5'), t('”) es necesaria'));
    procesar(una);
    expect(zonas(una)).toEqual([['de “g2” a “d5”', 'diagonal', 'g2 f3 e4 d5']]);
    const dos = p(t('las diagonales (“'), jg('b1'), t('-'), jg('h7'), t('” y “'), jg('h4'), t('-'), jg('d8'), t('”)'));
    procesar(dos);
    expect(zonas(dos).map(([texto]) => texto)).toEqual(['“b1-h7”', '“h4-d8”']);
  });

  it('un par de casillas que no son una diagonal (un avance de peón o una maniobra) se marca como avance o ruta, no como diagonal', () => {
    const parrafo = p(t('el avance “'), jg('f2'), t('-'), jg('f4'), t('” y la maniobra '), jg('c3'), t('-'), jg('d5'));
    procesar(parrafo);
    expect(zonas(parrafo).map(([, tipo]) => tipo)).toEqual(['casilla', 'casilla']);
  });

  it('marca una casilla suelta entre comillas', () => {
    const parrafo = p(t('el ataque sobre la casilla “'), jg('c7'), t('” y el punto “'), jg('e5'), t('”.'));
    const antes = plano(parrafo);
    procesar(parrafo);
    expect(plano(parrafo)).toBe(antes);
    expect(zonas(parrafo)).toEqual([['“c7”', 'casilla', 'c7'], ['“e5”', 'casilla', 'e5']]);
  });

  it('una jugada numerada o una casilla ya dentro de un botón no se toca', () => {
    const enlazada = el('button', { className: ['jg', 'jg-partida'] }, jg('e4'));
    const citada = el('button', { className: ['casilla-citada'] }, t('torre en “'), jg('d1'), t('”'));
    const parrafo = p(el('span', { className: ['nj'] }, t('1.')), t(' '), jg('e4'), t(' y '), enlazada, t(' y '), citada);
    procesar(parrafo);
    expect(zonas(parrafo)).toEqual([]);
  });

  it('dentro de una posición descrita lleva la posición; fuera, no', () => {
    const dentro = p(pos(t('la torre domina la columna “d”')), t(' y la columna “e”'));
    procesar(dentro);
    const [primera, segunda] = botones(dentro);
    expect(primera!.properties).toMatchObject({ dataPartida: 'esquema-x', dataLinea: 0, dataPly: 0 });
    expect(segunda!.properties).not.toHaveProperty('dataPartida');
  });

  it('sin posición propia, lleva el diagrama que el párrafo menciona (capítulo 5, diagrama 30)', () => {
    const parrafo = p(t('En el diagrama 30 tenemos otro ejemplo. Aquí sería difícil atacar la casilla “'), jg('g7'), t('”.'));
    procesar(parrafo);
    expect(botones(parrafo)[0]!.properties).toMatchObject({ dataDiagrama: '30' });
    expect(botones(parrafo)[0]!.properties).not.toHaveProperty('dataPartida');
    const sin = p(t('la columna “d”'));
    procesar(sin);
    expect(botones(sin)[0]!.properties).not.toHaveProperty('dataDiagrama');
  });

  it('da un nombre accesible', () => {
    const parrafo = p(t('la séptima fila'));
    procesar(parrafo);
    expect(botones(parrafo)[0]!.properties?.ariaLabel).toBe('séptima fila: ver la fila 7 en el tablero');
  });

  it('no entra en títulos ni en enlaces', () => {
    const titulo = el('h2', {}, t('La columna “d”'));
    const enlace = el('a', { href: '#' }, t('la séptima fila'));
    procesar(titulo, p(enlace));
    expect(zonas(titulo)).toEqual([]);
    expect(botones(enlace)).toHaveLength(0);
  });

  it('marca con data-caballo la casilla que sigue a «caballo» y no otra del mismo párrafo', () => {
    const parrafo = p(
      t('El primero sería poco flexible (sólo se vislumbra su utilidad en “'), jg('g4'),
      t('”, con g2-g4), y podría ser atacado por un caballo desde “'), jg('c5'), t('”. El caballo, en cambio, iría a “'), jg('e6'), t('”.'),
    );
    procesar(parrafo);
    const conCaballo = botones(parrafo).filter((b) => b.properties?.dataCaballo).map((b) => b.properties?.dataCasillas);
    expect(conCaballo).toEqual(['c5']);
  });

  it('una mención de caballo sin posición propia toma la última jugada enlazada del párrafo anterior (el encabezado de la nota)', () => {
    const encabezado = p(el('strong', {}, el('button', { className: ['jg-partida'], dataPartida: 'leonhardt-nimzovich', dataLinea: 0, dataPly: 24 }, t('12. Be3 g6!'))));
    const nota = p(t('Podría ser atacado por un caballo desde “'), jg('c5'), t('”, y la casilla “'), jg('g4'), t('” queda libre.'));
    const raiz = procesar(encabezado, nota);
    const [c5, g4] = botones(nota).filter((b) => (b.properties?.className as string[]).includes('zona-citada'));
    expect(c5!.properties).toMatchObject({ dataCaballo: 'true', dataPartida: 'leonhardt-nimzovich', dataPly: 24 });
    expect(g4!.properties?.dataPartida).toBeUndefined();
    expect(raiz.children).toHaveLength(2);
  });
  it('«puede ser bloqueado con ♘d4 o ♗d4» lleva las flechas de cada pieza del diagrama 48, en las dos menciones', () => {
    const pieza = (casilla: string, nombre: string) => el('span', { className: ['jg'] }, el('span', { className: ['jg-fig'] }, el('svg', { ariaLabel: nombre })), t(casilla));
    const parrafo = p(t('En el diagrama 48 las negras tienen un peón pasado que puede ser bloqueado con '), pieza('d4', 'Caballo blanco'), t(' o '), pieza('d4', 'Alfil blanco'), t('.'));
    procesar(parrafo);
    const zonas = botones(parrafo).filter((b) => (b.properties?.className as string[]).includes('zona-citada'));
    expect(zonas.map((b) => b.properties?.dataFlechaBreve)).toEqual(['b3d4 f2d4', 'b3d4 f2d4']);
  });

  it('una pieza con casilla que no sigue a «bloquear con» no lleva flechas', () => {
    const pieza = (casilla: string, nombre: string) => el('span', { className: ['jg'] }, el('span', { className: ['jg-fig'] }, el('svg', { ariaLabel: nombre })), t(casilla));
    const parrafo = p(t('En el diagrama 48 el blanco juega '), pieza('d4', 'Caballo blanco'), t('.'));
    procesar(parrafo);
    expect(botones(parrafo).some((b) => b.properties?.dataFlechaBreve)).toBe(false);
  });

  it('las frases registradas (capítulo 4, tras 1... d4 2. ♘(♗)xd4) iluminan su zona sobre la última jugada enlazada', () => {
    const jugada = el('button', { className: ['jg-partida'], dataPartida: 'diagrama-48', dataLinea: 0, dataPly: 1 }, t('2. ♘(♗)xd4'));
    const parrafo = p(jugada, t(' El alfil de “'), jg('b7'), t('” domina una diagonal que lleva hasta el rey enemigo, la torre dispone de toda la columna despejada, y el caballo tiene una nueva casilla central.'));
    procesar(parrafo);
    const zonas = botones(parrafo).filter((b) => (b.properties?.className as string[]).includes('zona-citada'));
    expect(zonas.map((b) => b.properties?.dataZona)).toContain('diagonal');
    const [diagonal, columna, casilla] = ['diagonal', 'columna', 'casilla'].map((z) => zonas.find((b) => b.properties?.dataZona === z && b.properties?.dataCasillas !== 'b7'));
    expect(diagonal!.properties).toMatchObject({ dataCasillas: 'b7 c6 d5 e4 f3 g2 h1', dataPartida: 'diagrama-48', dataPly: 1 });
    expect(columna!.properties?.dataCasillas).toBe('d1 d2 d3 d4 d5 d6 d7 d8');
    expect(casilla!.properties?.dataCasillas).toBe('d5');
  });
});
