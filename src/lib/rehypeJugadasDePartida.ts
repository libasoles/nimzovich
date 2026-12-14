import { ejemplos } from '../data/ejemplos';
import { sanDelLibro, type Nodo } from './rehypeNotasDePartida';
import { idDeProsa, idDeVariante, jugadasDeProsa } from 'tablero-libro/nucleo';
import { idDeEjemploDeDiagrama, numerosMencionados } from './mencionesDeDiagramas';
import { type GameMove, replayGame } from 'widgets-libro-ajedrez/nucleo';

const TITULO = /^h[2-6]$/;
const PIEZAS: Record<string, string> = { Rey: 'K', Dama: 'Q', Torre: 'R', Alfil: 'B', Caballo: 'N', Peón: '' };

const clases = (nodo: Nodo): string[] => {
  const valor = nodo.properties?.className;
  return Array.isArray(valor) ? valor.map(String) : typeof valor === 'string' ? valor.split(' ') : [];
};
const tiene = (nodo: Nodo, clase: string) => clases(nodo).includes(clase);
const texto = (nodo: Nodo): string => (nodo.type === 'text' ? nodo.value ?? '' : (nodo.children ?? []).map(texto).join(''));

/** La jugada tal como la marcó rehypeFigurinas, con las figuras (iconos) devueltas a letras. */
function sanDeJugada(jugada: Nodo): string {
  const partes = (jugada.children ?? []).map((hijo) => {
    if (hijo.type === 'text') return hijo.value ?? '';
    // La alternativa de «♘(♗)xd4» no es parte de la jugada: es la otra lectura (ver `alternativaDe`).
    if (tiene(hijo, 'jg-alt')) return '';
    return piezaDe(hijo) ?? texto(hijo);
  });
  return sanDelLibro(partes.join('').replace(/^(?:…|\.{3})\s*/, '').replace(/\s+/g, ''));
}

/** La letra de la pieza de un `span.jg-fig` (el icono que dejó rehypeFigurinas), o `undefined` si no es una figura. */
function piezaDe(nodo: Nodo): string | undefined {
  const icono = tiene(nodo, 'jg-fig') ? nodo.children?.find((n) => n.tagName === 'svg') : undefined;
  return PIEZAS[String(icono?.properties?.ariaLabel ?? '').split(' ')[0]!];
}

/**
 * «♘(♗)xd4»: la jugada que el libro deja a elección de dos piezas. `sanDeJugada` devuelve la primera («Nxd4»); esta, la otra
 * («Bxd4»). Es `undefined` si la jugada no es ambigua.
 */
function alternativaDe(jugada: Nodo): string | undefined {
  const alt = (jugada.children ?? []).find((hijo) => tiene(hijo, 'jg-alt'));
  const pieza = alt?.children?.map(piezaDe).find((letra) => letra !== undefined);
  if (pieza === undefined) return undefined;
  const destino = (jugada.children ?? []).filter((hijo) => hijo.type === 'text').map(texto).join('').replace(/^(?:…|\.{3})\s*/, '').replace(/\s+/g, '');
  return sanDelLibro(pieza + destino);
}

interface Partida {
  id: string;
  /** Posición del bloque en el árbol, para preferir la partida más cercana. */
  posicion: number;
  lineas: GameMove[][];
  /** Título de cada línea, por si la prosa la nombra con una casilla («un peón blanco en "d3"»). */
  titulos: string[];
  /** Si arranca de la posición inicial: solo esas líneas sirven de base a una variante de la prosa. */
  desdeInicio: boolean;
  /** La posición de partida de cada línea, si no es la inicial (un diagrama o un esquema). */
  fens?: (string | undefined)[];
  /** Un diagrama que la prosa menciona («véase diagrama 25») sin dibujarlo en el apartado: solo vale desde la mención. */
  mencionado?: boolean;
}

function idDePartida(nodo: Nodo): string | undefined {
  if (nodo.type !== 'mdxJsxFlowElement') return undefined;
  // Un diagrama del libro con su línea («1... ♗b6 2. ♕d2 …» tras el diagrama 15) también es una partida del apartado, pero solo
  // si parte de una posición propia: los que parten del inicio ya los cubren las partidas del texto, y mezclarlos las cambia.
  if (nodo.name !== 'PartidaDelLibro' && nodo.name !== 'DiagramaDelLibro' && nodo.name !== 'PosicionDelTexto') return undefined;
  const id = nodo.attributes?.find((atributo) => atributo.name === 'id')?.value;
  if (typeof id !== 'string' || !ejemplos[id]) return undefined;
  const ejemplo = ejemplos[id]!;
  return nodo.name === 'DiagramaDelLibro' && !(ejemplo.startFen || ejemplo.lines.some((linea) => linea.startFen)) ? undefined : id;
}

function partidaDe(id: string, posicion: number): Partida {
  const ejemplo = ejemplos[id]!;
  return {
    id,
    posicion,
    lineas: ejemplo.lines.map((linea) => replayGame(linea.moves, linea.startFen ?? ejemplo.startFen).moves),
    titulos: ejemplo.lines.map((linea) => linea.title),
    desdeInicio: !ejemplo.startFen && ejemplo.lines.every((linea) => !linea.startFen),
    fens: ejemplo.lines.map((linea) => linea.startFen ?? ejemplo.startFen),
  };
}

/** Una variante ya armada en el bloque: las jugadas (SAN) desde la posición inicial o, con `fen`, desde un diagrama. */
interface Variante {
  sans: string[];
  fen?: string;
  /** Si la variante es de una o dos jugadas: sus botones y la posición justo antes de la primera (ver `hipoteticas`, `cortasEntreParentesis`). */
  corta?: { nodos: Nodo[]; base: Enlace2; fen?: string };
}

/** Una posición de partida: su id, la línea y la media jugada (0 es la de partida). */
interface Enlace2 {
  id: string;
  linea: number;
  ply: number;
}

interface Enlace {
  partida: Partida;
  linea: number;
  /** Media jugada después de la jugada (1 es la primera). */
  ply: number;
}

/**
 * Recorre un bloque en orden y devuelve cada jugada con su número y color, deducidos de los números impresos.
 * `numerada` dice si el número va impreso justo antes de la jugada; `pegada`, si entre la jugada anterior (o su número)
 * y esta no hay más que espacios o comas.
 */
function jugadasDe(bloque: Nodo) {
  return jugadasConAmbiguas(bloque).filter((jugada) => jugada.alternativa === undefined);
}

/**
 * Como `jugadasDe`, pero con las jugadas que el libro deja a elección de dos piezas («2. ♘(♗)xd4», `alternativa`). Esas no
 * continúan ninguna secuencia ni abren variantes: no se las juega, se las dibuja (ver `enlazarAmbiguas`).
 */
function jugadasConAmbiguas(bloque: Nodo): { nodo: Nodo; numero: number; color: 'white' | 'black'; san: string; alternativa?: string; numerada: boolean; pegada: boolean; citadas: string[] }[] {
  const salida: ReturnType<typeof jugadasConAmbiguas> = [];
  let numero = 0;
  let color: 'white' | 'black' = 'white';
  let numerada = false;
  let pegada = false;
  // Casillas que el texto cita entre comillas antes de cada jugada («un peón blanco en "d3"»), en orden.
  // rehypeFigurinas vuelve jugada («jg») a una casilla suelta como «d3»: se la cita si una comilla la precede.
  const citadas: string[] = [];
  let ultimoTexto = '';
  const visitar = (nodo: Nodo) => {
    if (nodo.type === 'text') {
      ultimoTexto = nodo.value ?? '';
      if (!/^[\s,;]*$/.test(nodo.value ?? '')) pegada = false;
      return;
    }
    if (tiene(nodo, 'nj')) {
      pegada = true;
      numero = Number.parseInt(texto(nodo), 10);
      color = tiene(nodo, 'nj-puntos') ? 'black' : 'white';
      numerada = true;
      return;
    }
    if (tiene(nodo, 'jg')) {
      if (/^[a-h][1-8]$/.test(texto(nodo)) && /[“"«‘']$/.test(ultimoTexto)) citadas.push(texto(nodo));
      ultimoTexto = '';
      if (/^\s*(?:…|\.{3})/.test(texto(nodo))) color = 'black';
      const alternativa = alternativaDe(nodo);
      if (numero) salida.push({ nodo, numero, color, san: sanDeJugada(nodo), ...(alternativa ? { alternativa } : {}), numerada, pegada, citadas: [...citadas] });
      numerada = false;
      pegada = true;
      if (color === 'black' && numero) numero += 1;
      color = color === 'white' ? 'black' : 'white';
      return;
    }
    if (nodo.tagName === 'svg' || nodo.tagName === 'button') return;
    nodo.children?.forEach(visitar);
  };
  visitar(bloque);
  return salida;
}

/**
 * Las jugadas de la prosa que también se juegan en una <PartidaDelLibro> del mismo apartado se vuelven botones:
 * al tocarlas (o al oírlas), el tablero de esa partida va a esa jugada. El texto no cambia: el <span class="jg">
 * que dejó rehypeFigurinas pasa a ser un <button class="jg jg-partida"> con la partida, la línea y la media jugada.
 * Una jugada se enlaza solo si coincide en número, color y jugada con alguna línea de la partida.
 */
export default function rehypeJugadasDePartida() {
  return (arbol: Nodo) => {
    const hijos = arbol.children ?? [];
    let inicio = 0;
    const cerrar = (fin: number) => {
      const partidas: Partida[] = [];
      for (let i = inicio; i < fin; i++) {
        const id = idDePartida(hijos[i]!);
        if (id) partidas.push(partidaDe(id, i));
      }
      // Un diagrama mencionado en la prosa («véase diagrama 25») es la posición de las jugadas que siguen, aunque su partida
      // esté en otro apartado o capítulo, salvo que el texto describa otro tablero. Vale desde el bloque que lo menciona.
      for (let i = inicio; i < fin; i++) {
        if (idDePartida(hijos[i]!)) continue;
        // El bloque que sigue a una posición descrita en la prosa («<PosicionDelTexto/>») habla de ella: si de paso nombra un
        // diagrama («véase diagrama 62»), esa mención no le quita las jugadas que siguen.
        const anterior = hijos.slice(inicio, i).reverse().find((hijo) => hijo.type !== 'text' || (hijo.value ?? '').trim());
        if (anterior?.name === 'PosicionDelTexto') continue;
        for (const numero of numerosMencionados(texto(hijos[i]!))) {
          const id = idDeEjemploDeDiagrama(numero);
          if (!id || partidas.some((partida) => partida.id === id)) continue;
          const partida = partidaDe(id, i);
          if (!partida.desdeInicio) partidas.push({ ...partida, mencionado: true });
        }
      }
      partidas.sort((a, b) => a.posicion - b.posicion);
      const bloques: Nodo[] = [];
      // Los bloques que abren una secuencia propia de la prosa: dejan atrás a las partidas anteriores como base.
      const propias = new Set<number>();
      for (let i = inicio; i < fin; i++) {
        if (!idDePartida(hijos[i]!) && abreSecuenciaPropia(hijos[i]!, partidas)) propias.add(i);
      }
      for (let i = inicio; i < fin; i++) {
        if (idDePartida(hijos[i]!)) continue;
        const vigentes = partidas.filter((partida) => !partida.mencionado || partida.posicion <= i);
        if (vigentes.length) enlazar(hijos[i]!, i, vigentes, propias, anclasDe(hijos, i, vigentes), ultimoBoton(bloques), !!ultimoBoton(bloques.filter((hijo) => hijo.type !== 'text' || (hijo.value ?? '').trim()).slice(-1)));
        bloques.push(hijos[i]!);
      }
      enlazarProsa(bloques);
      for (let i = inicio; i < fin; i++) {
        const nodo = hijos[i]!;
        if (nodo.name !== 'PosicionDelTexto' || !idDePartida(nodo)) continue;
        // Entre el marcador y el párrafo el árbol real trae saltos de línea como nodos de texto.
        const siguiente = hijos.slice(i + 1, fin).find((hijo) => hijo.type !== 'text' || (hijo.value ?? '').trim());
        if (siguiente) marcarPosicion(siguiente, idDePartida(nodo)!);
      }
      // Las listas de piezas («♔e5, ♖g1, ♙d5 (blancas) – ♔d8, ♖a2 (negras)») que no marcó un <PosicionDelTexto/>: si una
      // partida o un esquema del apartado tiene todas esas piezas en esas casillas, la lista lleva esa posición.
      for (let i = inicio; i < fin; i++) {
        if (idDePartida(hijos[i]!) || hijos[i]!.type !== 'element') continue;
        marcarPorContenido(hijos[i]!, partidas.filter((partida) => !partida.mencionado || partida.posicion <= i), i);
      }
      inicio = fin + 1;
    };
    hijos.forEach((nodo, i) => {
      if (nodo.tagName && TITULO.test(nodo.tagName)) cerrar(i);
    });
    cerrar(hijos.length);
  };
}

// «Si modificamos la posición del diagrama, añadiendo …»: la posición empieza en lo que se añade (cero ancho tras la coma).
// «Supongamos que, en el diagrama 153, el caballo negro…», «Imaginemos que en el diagrama 16, los alfiles…»: la posición
// modificada de un diagrama empieza en la suposición (solo en el bloque que sigue a su <PosicionDelTexto/>).
const DESCRIBE_LA_POSICION = /Blancas:|En la posición|(?<=Si modificamos la posición del diagrama,\s)|[Ss]upongamos que|[Ii]maginemos que/;

/**
 * Envuelve en un <span class="pos-texto"> el tramo con que la prosa describe una posición («Blancas: ♖g1, ♗e3, ♙h2. Negras: …»,
 * «En la posición ♔g1, …»), desde su comienzo hasta la primera jugada numerada. Al oírlo, el tablero fijo ya muestra esa
 * posición (ply 0 de la línea 0), sin esperar a la primera jugada. El texto no cambia.
 */
function marcarPosicion(bloque: Nodo, id: string) {
  const hijos = bloque.children ?? [];
  const corta = (hijo: Nodo) => hijo.type === 'element' && (tiene(hijo, 'nj') || hijo.tagName === 'button');
  const finDesde = (desde: number) => {
    let hasta = desde + 1;
    while (hasta < hijos.length && !corta(hijos[hasta]!)) hasta++;
    return hasta;
  };
  // Un párrafo con dos posiciones («Veamos: ♗h1 (blancas) – ♗c6, ♔b7 (negras). … Veamos: ♖g6 (blancas) – …»): la
  // primera termina donde empieza la lista de la segunda (ver `marcarPorContenido`).
  const listas = listasDePiezas(hijos);
  const siguienteLista = (desde: number) => {
    const propia = listas.find((lista) => lista.hasta > desde);
    return (propia && listas.find((lista) => lista.desde >= propia.hasta)?.desde) ?? hijos.length;
  };
  const desde = hijos.findIndex((hijo) => hijo.type === 'text' && DESCRIBE_LA_POSICION.test(hijo.value ?? ''));
  if (desde < 0) {
    // «Primer ejemplo: ♔g1 (blancas) – ♖e8 (negras)», «consideremos la posición siguiente: ♔h5, ♙a4 … (blancas) – …»: sin
    // «Blancas:», la posición empieza en la primera pieza con casilla de una lista que nombra «(blancas)».
    const lista = hijos.findIndex((hijo) => hijo.type === 'element' && tiene(hijo, 'jg') && (hijo.children ?? []).some((h) => tiene(h, 'jg-fig')));
    if (lista < 0) return;
    const hasta = Math.min(finDesde(lista), siguienteLista(lista));
    if (!hijos.slice(lista + 1, hasta).some((hijo) => hijo.type === 'text' && /\(blancas\)/.test(hijo.value ?? ''))) return;
    const marca: Nodo = {
      type: 'element',
      tagName: 'span',
      properties: { className: ['pos-texto'], dataPartida: id, dataLinea: 0, dataPly: 0 },
      children: hijos.slice(lista, hasta),
    };
    bloque.children = [...hijos.slice(0, lista), marca, ...hijos.slice(hasta)];
    return;
  }
  const inicial = hijos[desde]!;
  const corte = DESCRIBE_LA_POSICION.exec(inicial.value!)!.index;
  const hasta = Math.min(finDesde(desde), siguienteLista(desde));
  const tramo: Nodo[] = [{ type: 'text', value: inicial.value!.slice(corte) }, ...hijos.slice(desde + 1, hasta)];
  const marca: Nodo = {
    type: 'element',
    tagName: 'span',
    properties: { className: ['pos-texto'], dataPartida: id, dataLinea: 0, dataPly: 0 },
    children: tramo,
  };
  const antes: Nodo[] = corte > 0 ? [{ type: 'text', value: inicial.value!.slice(0, corte) }] : [];
  bloque.children = [...hijos.slice(0, desde), ...antes, marca, ...hijos.slice(hasta)];
}

/** Una pieza con su casilla en una lista que describe una posición («♔e5», «♙d5»): la letra (P para el peón) y la casilla. */
interface PiezaEnCasilla {
  pieza: string;
  casilla: string;
}

function piezaEnCasilla(nodo: Nodo): PiezaEnCasilla | undefined {
  if (nodo.tagName !== 'span' || !tiene(nodo, 'jg')) return undefined;
  const figura = (nodo.children ?? []).find((hijo) => tiene(hijo, 'jg-fig'));
  const letra = figura && piezaDe(figura);
  const casilla = (nodo.children ?? []).filter((hijo) => hijo.type === 'text').map(texto).join('').trim();
  return letra !== undefined && /^[a-h][1-8]$/.test(casilla) ? { pieza: letra || 'P', casilla } : undefined;
}

/** Lo que puede separar dos piezas de una lista: comas, «y», «(blancas) –», «. Negras:». */
const SEPARADOR = /^(?:[\s,;.–-]|\by\b|\((?:blancas|negras)\)|(?:[Bb]lancas|[Nn]egras):)*$/;
const NOMBRA_BANDO = /\((?:blancas|negras)[):]|(?:[Bb]lancas|[Nn]egras):/;

/**
 * Las listas de piezas con casilla con que la prosa describe una posición («♔e5, ♖g1, ♙d5 (blancas) – ♔d8, ♖a2 (negras)»,
 * «Blancas: ♔h2, ♖b7. Negras: ♔f8», «(blancas: ♔d1,♖h4; negras: ♔a8, ♖h8)»): dos piezas o más, separadas solo por comas,
 * «y» o el nombre del bando, y que nombran al bando («(blancas)», «Negras:») entre ellas, justo antes o justo después. Una
 * jugada con número no es parte de una lista. `desde` y `hasta` son índices de `hijos` (`hasta`, el siguiente a la última pieza).
 */
function listasDePiezas(hijos: readonly Nodo[]): { desde: number; hasta: number; piezas: PiezaEnCasilla[] }[] {
  const listas: { desde: number; hasta: number; piezas: PiezaEnCasilla[]; separadores: string }[] = [];
  let actual: (typeof listas)[number] | undefined;
  let entre = '';
  hijos.forEach((hijo, i) => {
    const pieza = piezaEnCasilla(hijo);
    // «1. ♘e3»: con número es una jugada, no una pieza de la lista.
    const previo = hijos.slice(0, i).reverse().find((otro) => otro.type !== 'text' || (otro.value ?? '').trim());
    const numerada = !!previo && tiene(previo, 'nj');
    if (pieza && !numerada) {
      if (actual && SEPARADOR.test(entre)) {
        actual.piezas.push(pieza);
        actual.hasta = i + 1;
        actual.separadores += entre;
      } else {
        const previo = hijos[i - 1];
        actual = { desde: i, hasta: i + 1, piezas: [pieza], separadores: previo?.type === 'text' ? (previo.value ?? '').slice(-12) : '' };
        listas.push(actual);
      }
      entre = '';
      return;
    }
    if (hijo.type === 'text') {
      if (actual && actual.hasta === i) actual.separadores += (hijo.value ?? '').slice(0, 12);
      entre += hijo.value ?? '';
      return;
    }
    actual = undefined;
  });
  return listas.filter((lista) => lista.piezas.length >= 2 && NOMBRA_BANDO.test(lista.separadores));
}

/** La primera posición (línea y media jugada) de una partida con todas esas piezas en esas casillas, sin mirar el color. */
function posicionConPiezas(id: string, piezas: readonly PiezaEnCasilla[]): Enlace2 | undefined {
  const ejemplo = ejemplos[id]!;
  for (const [linea, datos] of ejemplo.lines.entries()) {
    const { fens } = replayGame(datos.moves, datos.startFen ?? ejemplo.startFen);
    const ply = fens.findIndex((fen) => piezas.every(({ pieza, casilla }) => piezaDeFen(fen, casilla)?.toUpperCase() === pieza));
    if (ply >= 0) return { id, linea, ply };
  }
  return undefined;
}

function piezaDeFen(fen: string, casilla: string): string | undefined {
  const fila = fen.split(' ')[0]!.split('/')[8 - Number(casilla[1])] ?? '';
  let columna = 0;
  for (const letra of fila) {
    if (/\d/.test(letra)) columna += Number(letra);
    else if (columna++ === casilla.charCodeAt(0) - 97) return letra;
  }
  return undefined;
}

/**
 * Una lista de piezas que no marcó un <PosicionDelTexto/> («Tras algunas tentativas…, se llegó a la posición siguiente:
 * ♔d3, ♖f1, … (blancas) – … (negras)», o la segunda posición de un párrafo): si una partida o un esquema del apartado tiene
 * todas esas piezas en esas casillas (en su posición de partida o más adelante en una de sus líneas), la lista va en un
 * <span class="pos-texto"> con esa posición, hasta la primera jugada numerada o la lista siguiente. Gana la partida más
 * cercana al bloque. Sin coincidencia completa, no se marca nada.
 */
function marcarPorContenido(bloque: Nodo, partidas: readonly Partida[], posicion: number) {
  const hijos = bloque.children ?? [];
  const listas = listasDePiezas(hijos);
  if (!listas.length) return;
  const cercanas = [...partidas].sort((a, b) => Math.abs(a.posicion - posicion) - Math.abs(b.posicion - posicion));
  const salida: Nodo[] = [];
  let i = 0;
  for (const [n, lista] of listas.entries()) {
    const destino = cercanas.map((partida) => posicionConPiezas(partida.id, lista.piezas)).find(Boolean);
    if (!destino) continue;
    let hasta = lista.hasta;
    const tope = listas[n + 1]?.desde ?? hijos.length;
    while (hasta < tope && !(hijos[hasta]!.type === 'element' && (tiene(hijos[hasta]!, 'nj') || hijos[hasta]!.tagName === 'button'))) hasta++;
    salida.push(...hijos.slice(i, lista.desde), {
      type: 'element',
      tagName: 'span',
      properties: { className: ['pos-texto'], dataPartida: destino.id, dataLinea: destino.linea, dataPly: destino.ply },
      children: hijos.slice(lista.desde, hasta),
    });
    i = hasta;
  }
  bloque.children = [...salida, ...hijos.slice(i)];
}

/**
 * Si el bloque trae una secuencia desde «1.» (al menos dos jugadas encadenadas) que ninguna línea de las partidas del
 * apartado juega como comienzo. Es una partida del texto (ver enlazarProsa): lo que sigue habla de ella.
 */
function abreSecuenciaPropia(bloque: Nodo, partidas: readonly Partida[]): boolean {
  const jugadas = jugadasDe(bloque);
  for (const [i, primera] of jugadas.entries()) {
    if (primera.numero !== 1 || primera.color !== 'white' || !primera.numerada) continue;
    const tramo = [primera, ...tramoDesde(primera, jugadas.slice(i + 1))];
    const sans = tramo.slice(0, legales(tramo.map((jugada) => jugada.san))).map((jugada) => jugada.san);
    if (sans.length < 2) continue;
    const jugada = partidas.some((partida) => partida.lineas.some((linea) => sans.every((san, n) => linea[n] && sanDelLibro(linea[n]!.san) === san)));
    if (!jugada) return true;
  }
  return false;
}

/** El último botón de jugada del bloque más reciente que tiene alguno (el renglón «1. ♖xg7+», con prosa de por medio). */
function ultimoBoton(bloques: readonly Nodo[]): Record<string, unknown> | undefined {
  const botones = (nodo: Nodo): Record<string, unknown>[] => [
    ...(nodo.tagName === 'button' && nodo.properties?.dataPartida !== undefined ? [nodo.properties] : []),
    ...(nodo.children ?? []).flatMap(botones),
  ];
  for (const bloque of [...bloques].reverse()) {
    const ultimo = botones(bloque).at(-1);
    if (ultimo) return ultimo;
  }
  return undefined;
}

function enlazar(bloque: Nodo, posicion: number, partidas: readonly Partida[], propias: ReadonlySet<number>, anclas: readonly Partida[], previo?: Record<string, unknown>, inmediato = false) {
  let anterior: Enlace | undefined;
  const jugadas = jugadasDe(bloque);
  const variantes: Variante[] = [];
  // Las diagramas que el bloque menciona («En el diagrama 30 …») y parten de una posición propia: de ahí parten sus variantes.
  // Si el bloque modifica la posición («Supongamos que, en el diagrama 153, el caballo negro se encuentra en "c5" en lugar de
  // "f6"»), el diagrama no es la posición de sus variantes: no se enlazan.
  const modifica = /\bsupongamos\b|\ben lugar de\b/i.test(texto(bloque));
  const mencionadas = modifica ? [] : partidas.filter((partida) => !partida.desdeInicio && numerosMencionados(texto(bloque)).some((numero) => idDeEjemploDeDiagrama(numero) === partida.id));
  // Las jugadas de un solo bando que una línea de un esquema (una partida que no parte de la posición inicial) juega tal
  // cual («1. ♘e6+ ♔~ 2. ♘xd8»: el texto omite al rey negro) no son una racha: se enlazan como cualquier jugada.
  const juegaUnEsquema = (jugada: Jugada) => partidas.some((partida) => !partida.desdeInicio && partida.lineas.some((linea) =>
    linea.some((move) => move.moveNumber === jugada.numero && move.color === jugada.color && sanDelLibro(move.san) === jugada.san)));
  const rachas = rachasDe(jugadas).filter((racha) => !racha.jugadas.every(juegaUnEsquema));
  const miembros = new Set(rachas.flatMap((racha) => racha.jugadas.slice(1)));
  for (let i = 0; i < jugadas.length; i++) {
    const jugada = jugadas[i]!;
    if (jugada.nodo.tagName === 'button' || miembros.has(jugada)) continue;
    const candidatos: Enlace[] = [];
    // Un bloque habla de la partida que lo precede (su comentario) o de la que lo sigue (la línea que la anuncia). Una
    // jugada que solo juega otra partida del apartado se le lleva únicamente si llega por el mismo camino que la vecina;
    // si la vecina llega a esa jugada por otro camino («4... ♘e4» tras 1. e4 e5 2. f4), es una variante de la vecina.
    const vecinas = [partidas.filter((partida) => partida.posicion < posicion).at(-1), partidas.find((partida) => partida.posicion > posicion)]
      .filter((partida): partida is Partida => !!partida);
    let desviada: Enlace | undefined;
    for (const partida of partidas) {
      partida.lineas.forEach((moves, linea) => {
        const indice = moves.findIndex((move) => move.moveNumber === jugada.numero && move.color === jugada.color);
        if (indice < 0 || sanDelLibro(moves[indice]!.san) !== jugada.san) return;
        // La primera jugada de una posición propia (diagrama o esquema) en que juegan negras no puede ser la respuesta a una
        // blanca del mismo número que el bloque ya nombró: esa secuencia empezó en otra posición. Caso del libro: «1. ♖d7
        // (amenazando 2. ♖1c7), sigue 1... ♖c8» en el texto del diagrama 30, con el diagrama 27 (1... ♖c8) en el apartado.
        if (indice === 0 && !partida.desdeInicio && jugada.color === 'black'
          && jugadas.slice(0, i).some((previa) => previa.color === 'white' && previa.numero === jugada.numero && previa.numerada)) return;
        // La jugada que continúa, media jugada tras media jugada, el último enlace del bloque anterior («1. ♖xg7+», «El objetivo
        // es "h7"», «1... ♔xg7 2. ♖c7+ …») sigue esa partida aunque no sea vecina.
        // Vale también una línea hermana que comparte el camino con la del último enlace («2… ♔f8» tras 2… ♔h8).
        const ref = anterior ? { id: anterior.partida.id, linea: anterior.linea, ply: anterior.ply } : previo ? { id: String(previo.dataPartida), linea: Number(previo.dataLinea), ply: Number(previo.dataPly) } : undefined;
        const continuaAlPrevio = !!ref && ref.id === partida.id && ref.ply >= indice
          && moves.slice(0, indice).every((move, n) => partida.lineas[ref.linea]![n] && sanDelLibro(partida.lineas[ref.linea]![n]!.san) === sanDelLibro(move.san));
        if (!vecinas.includes(partida) && !continuaAlPrevio) {
          const camino = moves.slice(0, indice).map((move) => sanDelLibro(move.san)).join(' ');
          const largas = vecinas.flatMap((vecina) => vecina.lineas.map((l) => l.map((move) => sanDelLibro(move.san)))).filter((sans) => sans.length >= indice);
          if (largas.length && !largas.some((sans) => sans.slice(0, indice).join(' ') === camino)) {
            desviada ??= { partida: vecinas.find((vecina) => vecina.posicion < posicion) ?? vecinas[0]!, linea: 0, ply: 0 };
            return;
          }
        }
        candidatos.push({ partida, linea, ply: indice + 1 });
      });
    }
    // Una jugada que vuelve atrás en la línea que se venía siguiendo («… 9. ♘c3 f5. O bien 6. ♗xc6 ♗xc6 7. ♘c3») no
    // continúa esa línea: abre una variante desde la posición anterior, aunque sus primeras jugadas también estén en ella.
    const previa = jugadas[i - 1];
    if (anterior && previa && previa.nodo.tagName === 'button' && jugada.numerada && !continua(previa, jugada)
      && mediaJugada(jugada) <= mediaJugada(previa)
      && candidatos.some((c) => c.partida === anterior!.partida && c.linea === anterior!.linea)
      && enlazarVariante(jugadas, i, anterior, variantes, mencionadas)) {
      continue;
    }
    if (!candidatos.length) {
      // Sin jugada previa en el bloque, una variante parte de la partida que lo precede («Si 9. exd5, entonces 9… ♘b6»).
      // Si la partida viene después («O 3. e5 …» antes de la línea que la anuncia), parte de esa.
      // Si entre esa partida y el bloque se abrió una secuencia propia de la prosa, el bloque habla de ella, no de la partida.
      const precedente = vecinas.find((partida) => partida.posicion < posicion) ?? vecinas[0];
      const intermedia = precedente && [...propias].some((i) => i > Math.min(precedente.posicion, posicion) && i < Math.max(precedente.posicion, posicion));
      const base = anterior ?? desviada ?? (precedente && !intermedia ? { partida: precedente, linea: 0, ply: 0 } : undefined);
      if (!enlazarVariante(jugadas, i, base, variantes, mencionadas)) anterior = undefined;
      continue;
    }
    // Si la jugada que sigue a esta continúa la secuencia, se prefiere la línea que también la juega.
    const siguiente = jugadas[i + 1];
    if (siguiente && siguiente.nodo.tagName !== 'button' && continua(jugada, siguiente)) {
      const juegaSiguiente = candidatos.filter((c) => {
        const next = c.partida.lineas[c.linea]![c.ply];
        return next !== undefined && sanDelLibro(next.san) === siguiente.san;
      });
      if (juegaSiguiente.length && juegaSiguiente.length < candidatos.length && !(anterior && juegaSiguiente.every((c) => c.partida !== anterior!.partida || c.linea !== anterior!.linea) && candidatos.some((c) => c.partida === anterior!.partida && c.linea === anterior!.linea))) {
        candidatos.splice(0, candidatos.length, ...juegaSiguiente);
      }
    }
    // Entre líneas que comparten el comienzo («1. ♕h1+ … 3. ♕h8+» con la dama negra en b8 o en d7), se prefiere la que
    // juega más jugadas seguidas de la secuencia: las demás llevarían el tablero a una posición ajena.
    if (candidatos.length > 1) {
      const seguidas = (c: Enlace) => {
        const moves = c.partida.lineas[c.linea]!;
        let largo = 0;
        let previa = jugada;
        for (const siguiente of jugadas.slice(i + 1)) {
          if (siguiente.nodo.tagName === 'button' || !continua(previa, siguiente)) break;
          const move = moves[c.ply + largo];
          if (!move || sanDelLibro(move.san) !== siguiente.san) break;
          largo++;
          previa = siguiente;
        }
        return largo;
      };
      const mejor = Math.max(...candidatos.map(seguidas));
      const filtrados = candidatos.filter((c) => seguidas(c) === mejor);
      if (filtrados.length < candidatos.length) candidatos.splice(0, candidatos.length, ...filtrados);
    }
    // Si el texto sitúa una pieza en una casilla («Situemos en el diagrama 24 un peón blanco en "d3"») y una línea del
    // mismo comienzo se titula con esa casilla («Peón blanco en d3»), la prosa habla de esa línea. Vale la última casilla
    // citada que distinga entre las líneas.
    if (candidatos.length > 1) {
      for (const casilla of [...jugada.citadas].reverse()) {
        const nombradas = candidatos.filter((c) => new RegExp(`\\ben [«"]?${casilla}\\b`).test(c.partida.titulos[c.linea] ?? ''));
        if (nombradas.length && nombradas.length < candidatos.length) {
          candidatos.splice(0, candidatos.length, ...nombradas);
          break;
        }
      }
    }
    // La última lista de piezas que precede a la jugada en el bloque («… ♔e2, ♘c2, … (negras). Después de 1. ♘d4»): la
    // jugada es de la posición que tiene esas piezas, aunque otra del apartado juegue lo mismo.
    if (candidatos.length > 1) {
      const indice = (bloque.children ?? []).indexOf(jugada.nodo);
      const lista = listasDePiezas(bloque.children ?? []).filter((otra) => indice >= 0 && otra.hasta <= indice).at(-1);
      const descritas = lista ? candidatos.filter((c) => posicionConPiezas(c.partida.id, lista.piezas)) : [];
      if (descritas.length && descritas.length < candidatos.length) candidatos.splice(0, candidatos.length, ...descritas);
    }
    // Se sigue en la línea de la jugada anterior; si no, la partida más cercana y su primera línea.
    const elegido = candidatos.find((c) => anterior && c.partida === anterior.partida && c.linea === anterior.linea)
      ?? candidatos.find((c) => !anterior && i === 0 && previo?.dataPartida === c.partida.id && previo.dataLinea === c.linea && previo.dataPly === c.ply - 1)
      ?? candidatos.sort((a, b) => Math.abs(a.partida.posicion - posicion) - Math.abs(b.partida.posicion - posicion) || a.linea - b.linea)[0]!;
    anterior = elegido;
    volverBoton(jugada.nodo, elegido.partida.id, elegido.linea, elegido.ply);
  }
  enlazarRachas(rachas, partidas);
  enlazarSueltas(bloque, anclas);
  hipoteticas(variantes, jugadas);
  cortasEntreParentesis(variantes, bloque);
  enlazarAmbiguas(jugadasConAmbiguas(bloque), partidas);
  if (inmediato) enlazarAlternativas(bloque, previo, partidas);
}

/**
 * «**9. b3 d5**» y, en el párrafo que sigue, «También sería jugable ...♖e8 y ...♗f8»: jugadas de las negras, sin número, que el
 * libro propone en lugar de la última jugada negra del renglón anterior. No se juegan: cada botón lleva a la posición
 * previa a esa jugada (la de la partida) y el tablero dibuja una flecha por alternativa (`data-flecha`, caso 11). La segunda
 * flecha puede suponer la primera jugada («...♖e8» libera f8 para «...♗f8»): se calcula tras ella. Solo si el párrafo abre ofreciéndolas como alternativa y todas las jugadas
 * sueltas del bloque son de las negras y se pueden dibujar; si no, no se enlaza ninguna.
 */
function enlazarAlternativas(bloque: Nodo, previo: Record<string, unknown> | undefined, partidas: readonly Partida[]) {
  const id = String(previo?.dataPartida);
  const ply = Number(previo?.dataPly);
  const nLinea = Number(previo?.dataLinea);
  // La partida del apartado o una secuencia de la prosa («1. e4 e5 … 9. b3 d5»), que parte de la posición inicial.
  const partida = partidas.find((candidata) => candidata.id === id);
  const sansDeProsa = jugadasDeProsa(id);
  const linea = partida?.lineas[nLinea]?.map((move) => move.san) ?? sansDeProsa;
  const fen = partida?.fens?.[nLinea];
  // La última jugada del renglón es de las negras: la media jugada `ply` es par si la línea parte del inicio con blancas.
  const colorDeLaUltima = partida ? partida.lineas[nLinea]![ply - 1]?.color : ply % 2 === 0 ? 'black' : 'white';
  if (!linea || !(ply >= 1) || colorDeLaUltima !== 'black') return;
  // Solo si el párrafo abre ofreciendo la jugada como alternativa («También sería jugable …»): «Amenaza ...♖a7» o «Y después
  // de ...♘c6» siguen la jugada anterior, no la reemplazan.
  if (!/^\s*(?:también\s+|igualmente\s+)?(?:sería|era|habría sido|hubiera sido|hubiese sido)\s+(?:jugable|posible|preferible|mejor)\b/i.test(texto(bloque))) return;
  const sueltas = jugadasSueltas(bloque);
  if (!sueltas.length || !sueltas.every((suelta) => suelta.negras && suelta.nodo.tagName !== 'button')) return;
  if (jugadasDe(bloque).length) return;
  const base = linea.slice(0, ply - 1);
  const flechas: string[] = [];
  const previas: string[] = [];
  for (const suelta of sueltas) {
    let move: GameMove | undefined;
    try {
      move = replayGame([...base, ...previas, `b:${suelta.san}`], fen).moves.at(-1);
    } catch {
      return;
    }
    if (!move) return;
    flechas.push(`${move.from}${move.to}`);
    previas.push(`b:${suelta.san}`);
  }
  sueltas.forEach((suelta) => {
    volverBoton(suelta.nodo, id, nLinea, ply - 1);
    suelta.nodo.properties = { ...suelta.nodo.properties, dataFlecha: flechas.join(' ') };
  });
}

/**
 * «1... d4 2. ♘(♗)xd4»: el libro no elige entre dos piezas para la misma jugada. El botón no juega ninguna: lleva a la posición
 * que deja la jugada anterior, ya enlazada a una partida del apartado, y el tablero dibuja una flecha por cada pieza que
 * puede hacerla (`data-flecha`, varias separadas por espacio).
 */
function enlazarAmbiguas(jugadas: readonly ReturnType<typeof jugadasConAmbiguas>[number][], partidas: readonly Partida[]) {
  jugadas.forEach((jugada, i) => {
    const previa = jugadas[i - 1];
    if (jugada.alternativa === undefined || !previa || previa.nodo.tagName !== 'button' || !continua(previa, jugada)) return;
    const { dataPartida, dataLinea, dataPly } = previa.nodo.properties ?? {};
    const partida = partidas.find((candidata) => candidata.id === dataPartida);
    const linea = Number(dataLinea);
    const ply = Number(dataPly);
    if (!partida || !partida.lineas[linea]) return;
    const base = partida.lineas[linea]!.slice(0, ply).map((move) => move.san);
    const flechas: string[] = [];
    for (const san of [jugada.san, jugada.alternativa]) {
      try {
        const move = replayGame([...base, san], partida.fens?.[linea]).moves.at(-1);
        if (move) flechas.push(`${move.from}${move.to}`);
      } catch {
        return;
      }
    }
    jugada.nodo.tagName = 'button';
    jugada.nodo.properties = {
      ...jugada.nodo.properties,
      type: 'button',
      className: [...clases(jugada.nodo).filter((clase) => clase !== 'jg-partida'), 'jg-partida'],
      dataPartida: partida.id,
      dataLinea: linea,
      dataPly: ply,
      dataFlecha: flechas.join(' '),
    };
  });
}

/**
 * Una jugada que el bloque nombra sola, como hipótesis («pues de no ser así, 3... ♔g8 impediría la captura del alfil»), no
 * se juega: el botón lleva a la posición justo antes de ella y el tablero la dibuja como una flecha (`data-flecha`).
 * Es una hipótesis la única variante del bloque, de una sola jugada y sin otras jugadas sueltas; con dos o más («Si 9. exd5, entonces 9… ♘b6»)
 * el libro cuenta una línea y se juega.
 */
function hipoteticas(variantes: readonly Variante[], jugadas: readonly Jugada[]) {
  const [unica] = variantes;
  if (variantes.length !== 1 || unica?.corta?.nodos.length !== 1) return;
  const { nodos: [nodo], base, fen } = unica.corta;
  // Si el bloque deja otras jugadas sin enlazar («si 1. ♖d7 (amenazando 2. ♖1c7), sigue 1... ♖c8»), cuenta una línea, no una hipótesis.
  if (jugadas.some((jugada) => jugada.nodo !== nodo && jugada.numerada && jugada.nodo.tagName !== 'button')) return;
  let move: GameMove | undefined;
  try {
    move = replayGame(unica.sans, fen).moves.at(-1);
  } catch {
    return;
  }
  if (!move) return;
  nodo!.properties = { ...nodo!.properties, dataPartida: base.id, dataLinea: base.linea, dataPly: base.ply, dataFlecha: `${move.from}${move.to}` };
}

/** Hasta cuántas jugadas puede tener una variante entre paréntesis para mostrarse con flechas en vez de jugarse. */
const MAXIMO_CON_FLECHAS = 2;

/** Si el nodo está dentro de un paréntesis abierto en el bloque («(en caso de 33. ♖xg2?, seguiría 33... ♕c6)»). */
function entreParentesis(bloque: Nodo, objetivo: Nodo): boolean {
  let profundidad = 0;
  let hallado: number | undefined;
  const visitar = (nodo: Nodo) => {
    if (hallado !== undefined) return;
    if (nodo === objetivo) {
      hallado = profundidad;
      return;
    }
    if (nodo.type === 'text') {
      for (const letra of nodo.value ?? '') profundidad += letra === '(' ? 1 : letra === ')' ? -1 : 0;
      return;
    }
    if (nodo.tagName === 'svg') return;
    nodo.children?.forEach(visitar);
  };
  visitar(bloque);
  return (hallado ?? 0) > 0;
}

/**
 * Una variante de una o dos jugadas entre paréntesis («(en caso de 33. ♖xg2?, seguiría 33... ♕c6)») no se juega: todos
 * sus botones llevan a la posición justo antes de la primera, y el tablero dibuja una flecha por jugada (celeste las blancas,
 * verde las negras; `data-flecha`, varias separadas por espacio, con «:verde»). Si una pieza vuelve a moverse o la segunda
 * jugada no sale de donde estaba la pieza en esa posición, la flecha engañaría: se deja jugada.
 */
function cortasEntreParentesis(variantes: readonly Variante[], bloque: Nodo) {
  for (const variante of variantes) {
    const { corta } = variante;
    if (!corta || corta.nodos.length < 2 || !entreParentesis(bloque, corta.nodos[0]!)) continue;
    let moves: GameMove[];
    try {
      moves = replayGame(variante.sans, corta.fen).moves.slice(-corta.nodos.length);
    } catch {
      continue;
    }
    const [primera, segunda] = moves;
    if (moves.length !== corta.nodos.length || (segunda && (segunda.from === primera!.to || segunda.to === primera!.from))) continue;
    const flechas = moves.map((move) => `${move.from}${move.to}${move.color === 'black' ? ':verde' : ''}`).join(' ');
    corta.nodos.forEach((nodo) => {
      nodo.properties = { ...nodo.properties, dataPartida: corta.base.id, dataLinea: corta.base.linea, dataPly: corta.base.ply, dataFlecha: flechas };
    });
  }
}

/**
 * Las posiciones que fija un bloque para sus jugadas sueltas (caso 8): las que parten de una posición propia (un diagrama o
 * un esquema; las partidas desde el inicio no) y que el bloque nombra de forma explícita: un diagrama mencionado («posición
 * del diagrama 27») en este bloque o en uno anterior, o un diagrama o esquema que lo acompaña, es decir, con ningún otro
 * bloque de texto de por medio («<PosicionDelTexto/>» antes o después, aunque haya un <Diagram> en el medio).
 */
function anclasDe(hijos: readonly Nodo[], bloque: number, vigentes: readonly Partida[]): Partida[] {
  const hayTextoEntre = (a: number, b: number) => hijos.slice(Math.min(a, b) + 1, Math.max(a, b))
    .some((hijo) => hijo.type === 'element' && !!hijo.tagName);
  return vigentes.filter((partida) => !partida.desdeInicio && (partida.mencionado || !hayTextoEntre(partida.posicion, bloque)))
    .sort((a, b) => Math.abs(a.posicion - bloque) - Math.abs(b.posicion - bloque));
}

interface Suelta {
  nodo: Nodo;
  san: string;
  /** Lleva «…» o «...»: la juegan las negras. */
  negras: boolean;
}

/**
 * Las jugadas sin número del bloque que no son casillas ni piezas de una lista: llevan la figura de una pieza, «…»/«...»
 * o un enroque. Solo las que preceden a la primera jugada numerada (con número, la lectura es la de los casos 1 a 7).
 * Una enumeración de piezas sin «…» («Blancas: ♖g1, ♗e3, ♙h2») es una posición descrita, no jugadas.
 */
function jugadasSueltas(bloque: Nodo): Suelta[] {
  const candidatas: (Suelta & { pegada: boolean })[] = [];
  let numerada = false;
  let pegada = false;
  const visitar = (nodo: Nodo) => {
    if (numerada) return;
    if (nodo.type === 'text') {
      if (!/^[\s,;]*(?:y|e)?[\s,;]*$/.test(nodo.value ?? '')) pegada = false;
      return;
    }
    if (tiene(nodo, 'nj')) {
      numerada = true;
      return;
    }
    if (tiene(nodo, 'jg')) {
      const negras = /^\s*(?:…|\.{3})/.test(texto(nodo));
      const figura = (nodo.children ?? []).some((hijo) => tiene(hijo, 'jg-fig'));
      const enroque = /^(?:…|\.{3})?\s*[O0][-–][O0]/.test(texto(nodo));
      if (nodo.tagName !== 'button' && (figura || negras || enroque)) candidatas.push({ nodo, san: sanDeJugada(nodo), negras, pegada });
      else if (nodo.tagName !== 'button') candidatas.push({ nodo, san: '', negras: false, pegada });
      pegada = true;
      return;
    }
    if (nodo.tagName === 'svg' || nodo.tagName === 'button') return;
    nodo.children?.forEach(visitar);
  };
  visitar(bloque);
  // Una jugada con otra (casilla o pieza) pegada por una coma o una «y» y sin «…» es parte de una enumeración.
  return candidatas.filter((jugada, i) => jugada.san && (jugada.negras || (!jugada.pegada && !candidatas[i + 1]?.pegada)))
    .map(({ nodo, san, negras }) => ({ nodo, san, negras }));
}

/**
 * Jugadas sin número («Después de ...♖c8», «con ♗a6 se desplazaría la pieza defensora», caso 8). Son conservadoras:
 *  - el color sale de «…» (negras) o del bando al que le toca en la posición vigente;
 *  - la posición vigente la fijan las `anclas` del bloque (ver `anclasDe`): una jugada suelta se enlaza solo si es la
 *    siguiente de la línea que lleva el cursor del bloque (tras enlazar «...♖c8», la próxima se busca en la posición que
 *    sigue) o la primera jugada de alguna línea de un ancla. Eso la hace legal por construcción;
 *  - si no coincide con ninguna, no se enlaza y el cursor se pierde: la posición que sigue ya no se conoce.
 * No se inventan jugadas: lo que el libro no juega desde una posición no se agrega.
 */
function enlazarSueltas(bloque: Nodo, anclas: readonly Partida[]) {
  if (!anclas.length) return;
  let cursor: Enlace | undefined;
  for (const suelta of jugadasSueltas(bloque)) {
    const coincide = (move: GameMove | undefined) => !!move && sanDelLibro(move.san) === suelta.san && (!suelta.negras || move.color === 'black');
    let elegido = cursor && coincide(cursor.partida.lineas[cursor.linea]![cursor.ply]) ? cursor : undefined;
    for (const partida of elegido ? [] : anclas) {
      const linea = partida.lineas.findIndex((moves) => coincide(moves[0]));
      if (linea >= 0) {
        elegido = { partida, linea, ply: 0 };
        break;
      }
    }
    if (!elegido) {
      cursor = undefined;
      continue;
    }
    cursor = { ...elegido, ply: elegido.ply + 1 };
    volverBoton(suelta.nodo, elegido.partida.id, elegido.linea, cursor.ply);
  }
}

/**
 * Una jugada numerada que la partida no juega («4... ♗d7 pierde un peón tras 5. exd5 ♘xd4») es una variante: parte de la
 * posición de la partida (o de una variante anterior del mismo bloque) justo antes de esa jugada y sigue mientras cada
 * jugada continúe a la anterior y sea legal. Se vuelve partida del texto (el id lleva las jugadas, con las anteriores
 * delante). `variantes` guarda las líneas ya armadas, para que una alternativa («5... ♗h5?») o la continuación de otra
 * («6. ♕xf3») parta de la que corresponde. Devuelve si enlazó alguna.
 */
function enlazarVariante(jugadas: readonly Jugada[], desde: number, anterior: Enlace | undefined, variantes: Variante[], mencionadas: readonly Partida[] = []): boolean {
  const primera = jugadas[desde]!;
  // Una negra sin número también abre una variante si responde, pegada, a la blanca que la partida sí juega («3. ♘c3 ♘f6»).
  const respuesta = desde > 0 && primera.color === 'black' && primera.pegada && jugadas[desde - 1]!.color === 'white'
    && jugadas[desde - 1]!.numero === primera.numero && jugadas[desde - 1]!.nodo.tagName === 'button';
  if (!primera.numerada && !respuesta) return false;
  // Si continúa una secuencia que la partida no juega (la de «1. e4 e5 2. f4»), es de esa secuencia, no una variante.
  const previa = jugadas[desde - 1];
  if (previa && previa.nodo.tagName !== 'button' && continua(previa, primera)) return false;
  // Tampoco parte de otra posición si es la blanca que sigue a una blanca ya enlazada, con la respuesta negra omitida
  // («6. g4 y 7. ♘xe5»): esa posición no se conoce, y buscarle otra base la llevaría a una línea ajena.
  if (previa && previa.nodo.tagName === 'button' && previa.color === 'white' && primera.color === 'white' && primera.numero === previa.numero + 1) return false;
  const previas = (primera.numero - 1) * 2 + (primera.color === 'black' ? 1 : 0);
  // Solo parte de una partida a la que el mismo bloque ya se refirió con una jugada suya.
  const tramo = [primera, ...tramoDesde(primera, jugadas.slice(desde + 1))].filter((j) => j.nodo.tagName !== 'button');
  if (anterior?.partida.desdeInicio && previas > 0) {
    const delJuego = anterior.partida.lineas[anterior.linea]!.map((move) => sanDelLibro(move.san));
    for (const base of [...variantes.filter((v) => !v.fen)].reverse().map((v) => v.sans).concat([delJuego])) {
      if (base.length < previas) continue;
      const prefijo = base.slice(0, previas);
      const largo = legales([...prefijo, ...tramo.map((jugada) => jugada.san)]) - prefijo.length;
      if (largo <= 0) continue;
      const linea = [...prefijo, ...tramo.slice(0, largo).map((jugada) => jugada.san)];
      const id = idDeProsa(linea);
      tramo.slice(0, largo).forEach((jugada, n) => volverBoton(jugada.nodo, id, 0, previas + n + 1));
      const esLaLinea = base === delJuego;
      variantes.push({
        sans: linea,
        ...(largo <= MAXIMO_CON_FLECHAS ? { corta: { nodos: tramo.slice(0, largo).map((jugada) => jugada.nodo), base: esLaLinea ? { id: anterior.partida.id, linea: anterior.linea, ply: previas } : { id: idDeProsa(prefijo), linea: 0, ply: previas } } } : {}),
      });
      return true;
    }
    return false;
  }
  // Variante de una partida que parte de una posición propia («Si 2... ♔f8, también habría ganado 3. ♕xh7» en el diagrama 30):
  // parte de la línea que el bloque ya enlazó.
  const fenBase = anterior && !mencionadas.length && !anterior.partida.desdeInicio ? anterior.partida.fens?.[anterior.linea] : undefined;
  if (anterior && fenBase) {
    const largo = previas - desfase(fenBase);
    const sans = anterior.partida.lineas[anterior.linea]!.map((move) => sanDelLibro(move.san));
    if (largo >= 0 && sans.length >= largo && sans[largo] !== primera.san && aplicar(tramo, sans.slice(0, largo), fenBase, previas, variantes, { id: anterior.partida.id, linea: anterior.linea })) return true;
  }
  return enlazarVarianteDesdeDiagrama(tramo, previas, variantes, mencionadas);
}

/**
 * Variante que parte de un diagrama del libro con posición propia (capítulo 3, diagrama 30: «si 1. ♖d7 (amenazando
 * 2. ♖1c7), sigue 1... ♖c8. O bien, si 1. ♖1c4 …, 1... ♖f8»). Solo parte del diagrama que el propio bloque menciona, y
 * solo hacia su posición de partida («1.» de la posición) o como continuación de otra variante del mismo diagrama
 * («1... ♖c8» tras «1. ♖d7»). El id lleva la FEN y las jugadas (ver partidaDeProsa.ts).
 */
function enlazarVarianteDesdeDiagrama(tramo: readonly Jugada[], previas: number, variantes: Variante[], mencionadas: readonly Partida[]): boolean {
  const fens = new Set(mencionadas.flatMap((partida) => partida.fens ?? []).filter((fen): fen is string => !!fen));
  if (!fens.size || !tramo.length) return false;
  // Continuación de otra variante del mismo diagrama («1... ♖c8» tras «1. ♖d7»).
  for (const variante of [...variantes].reverse()) {
    if (!variante.fen || !fens.has(variante.fen)) continue;
    const largo = previas - desfase(variante.fen);
    if (largo <= 0 || variante.sans.length < largo) continue;
    const prefijo = variante.sans.slice(0, largo);
    if (aplicar(tramo, prefijo, variante.fen, previas, variantes)) return true;
  }
  // Una variante nueva, desde la posición del diagrama.
  for (const fen of fens) {
    if (previas !== desfase(fen)) continue;
    {
      const propia = mencionadas.find((partida) => partida.fens?.includes(fen));
      if (aplicar(tramo, [], fen, previas, variantes, propia ? { id: propia.id, linea: propia.fens!.indexOf(fen) } : undefined)) return true;
    }
  }
  return false;
}

/** Cuántas medias jugadas se jugaron antes de la posición de la FEN (la numeración de la prosa es la del libro). */
function desfase(fen: string): number {
  const [, turno, , , , jugada] = fen.split(' ');
  return (Number(jugada ?? 1) - 1) * 2 + (turno === 'b' ? 1 : 0);
}

function aplicar(tramo: readonly Jugada[], prefijo: readonly string[], fen: string, previas: number, variantes: Variante[], real?: { id: string; linea: number }): boolean {
  const todas = [...prefijo, ...tramo.map((jugada) => jugada.san)];
  const largo = legales(todas, fen) - prefijo.length;
  if (largo <= 0) return false;
  const linea = todas.slice(0, prefijo.length + largo);
  const id = idDeVariante(fen, linea);
  tramo.slice(0, largo).forEach((jugada, n) => volverBoton(jugada.nodo, id, 0, previas - desfase(fen) + n + 1));
  variantes.push({
    fen,
    sans: linea,
    ...(largo <= MAXIMO_CON_FLECHAS ? { corta: { nodos: tramo.slice(0, largo).map((jugada) => jugada.nodo), fen, base: { ...(real ?? { id: idDeVariante(fen, prefijo), linea: 0 }), ply: prefijo.length } } } : {}),
  });
  return true;
}

function volverBoton(nodo: Nodo, partida: string, linea: number, ply: number) {
  nodo.tagName = 'button';
  nodo.properties = {
    ...nodo.properties,
    type: 'button',
    className: [...clases(nodo).filter((clase) => clase !== 'jg-partida'), 'jg-partida'],
    dataPartida: partida,
    dataLinea: linea,
    dataPly: ply,
  };
}

/** Cuántas jugadas de la secuencia son legales desde la posición inicial, hasta la primera que no lo es. */
function legales(sans: readonly string[], fen?: string): number {
  for (let n = sans.length; n > 0; n--) {
    try {
      replayGame(sans.slice(0, n), fen);
      return n;
    } catch {
      // Se prueba con una jugada menos.
    }
  }
  return 0;
}

/** Si todas las jugadas ya llevan, en orden, a la misma línea de una partida. */
function enlazadaEntera(jugadas: readonly { nodo: Nodo }[]): boolean {
  const props = jugadas.map((jugada) => jugada.nodo.properties ?? {});
  return jugadas.every((jugada, i) => jugada.nodo.tagName === 'button'
    && props[i]!.dataPartida === props[0]!.dataPartida
    && props[i]!.dataLinea === props[0]!.dataLinea
    && props[i]!.dataPly === i + 1);
}

type Jugada = ReturnType<typeof jugadasDe>[number];

/** Posición de la jugada en la partida, contada en medias jugadas. */
const mediaJugada = (jugada: Jugada) => (jugada.numero - 1) * 2 + (jugada.color === 'black' ? 2 : 1);

/** Si `siguiente` continúa a `previa` en número y color, como parte de la misma secuencia. */
function continua(previa: Jugada, siguiente: Jugada): boolean {
  const numero = previa.color === 'black' ? previa.numero + 1 : previa.numero;
  const color = previa.color === 'white' ? 'black' : 'white';
  if (siguiente.numero !== numero || siguiente.color !== color) return false;
  // Una jugada blanca sin su número impreso («tanto el avance d3 como d4») ya no es parte de la secuencia.
  if (color === 'white' && !siguiente.numerada) return false;
  // Ni una negra sin número separada de la blanca («1. h4, seguido de h5»).
  return color === 'black' ? siguiente.numerada || siguiente.pegada : true;
}

/** Las jugadas que siguen a `previa` desde el comienzo de `jugadas`, mientras cada una continúe a la anterior. */
function tramoDesde(previa: Jugada | undefined, jugadas: readonly Jugada[]): Jugada[] {
  const tramo: Jugada[] = [];
  for (const jugada of jugadas) {
    const anterior = tramo.at(-1) ?? previa;
    if (anterior && !continua(anterior, jugada)) break;
    tramo.push(jugada);
  }
  return tramo;
}

/**
 * Las rachas de un bando: jugadas seguidas del mismo color con el número que sigue cada vez («4... d6 y proseguir con
 * ...♘f6, ...♗e7»). El texto nombra solo esas jugadas, así que el tablero las juega sin respuestas del otro bando,
 * aunque no sean legales como partida. Cada racha va con su primera jugada primero.
 */
interface Racha {
  jugadas: Jugada[];
  /** La jugada que precede a la primera en el bloque, si la hay. */
  previa: Jugada | undefined;
}

function rachasDe(jugadas: readonly Jugada[]): Racha[] {
  const rachas: Racha[] = [];
  let inicio = 0;
  const cerrar = (fin: number) => {
    if (fin - inicio > 1) rachas.push({ jugadas: jugadas.slice(inicio, fin), previa: jugadas[inicio - 1] });
  };
  jugadas.forEach((jugada, i) => {
    const previa = jugadas[i - 1];
    if (i > inicio && previa && jugada.color === previa.color && jugada.numero === previa.numero + 1 && jugada.nodo.tagName !== 'button') return;
    cerrar(i);
    inicio = i;
  });
  cerrar(jugadas.length);
  return rachas;
}

/** Las jugadas (SAN) de la línea a la que llega un botón, hasta esa jugada incluida o sin ella. */
function lineaHasta(boton: Nodo, partidas: readonly Partida[], incluida: boolean): string[] | undefined {
  const { dataPartida, dataLinea, dataPly } = boton.properties ?? {};
  const ply = Number(dataPly) - (incluida ? 0 : 1);
  const prosa = jugadasDeProsa(String(dataPartida));
  if (prosa) return prosa.slice(0, ply);
  const partida = partidas.find((candidata) => candidata.id === dataPartida);
  const linea = partida?.lineas[Number(dataLinea)];
  return partida?.desdeInicio && linea ? linea.slice(0, ply).map((move) => sanDelLibro(move.san)) : undefined;
}

/**
 * Cada racha de un bando se vuelve una partida del texto: la línea a la que ya llegó su primera jugada, y luego solo
 * las jugadas nombradas, sin las respuestas del otro bando. Si la jugada que precede a la racha la continúa pero llegó
 * a otra línea (una variante), la racha sigue esa variante.
 */
function enlazarRachas(rachas: readonly Racha[], partidas: readonly Partida[]) {
  for (const { jugadas, previa } of rachas) {
    const [primera] = jugadas;
    if (primera!.nodo.tagName !== 'button') continue;
    const mismaLinea = (a: Nodo, b: Nodo) => a.properties?.dataPartida === b.properties?.dataPartida && a.properties?.dataLinea === b.properties?.dataLinea;
    const prefijo = previa && previa.nodo.tagName === 'button' && continua(previa, primera!) && !mismaLinea(previa.nodo, primera!.nodo)
      ? lineaHasta(previa.nodo, partidas, true)
      : lineaHasta(primera!.nodo, partidas, false);
    if (prefijo) enlazarRacha(jugadas, prefijo);
  }
}

/** Enlaza una racha a una partida del texto que parte de `prefijo` (la línea del libro hasta antes de su primera jugada). */
function enlazarRacha(racha: readonly Jugada[], prefijo: readonly string[]): boolean {
  if (prefijo.length !== mediaJugada(racha[0]!) - 1) return false;
  const marca = racha[0]!.color === 'white' ? 'w' : 'b';
  const sans = [...prefijo, ...racha.map((jugada) => `${marca}:${jugada.san}`)];
  const largo = legales(sans) - prefijo.length;
  if (largo <= 0) return false;
  const id = idDeProsa(sans.slice(0, prefijo.length + largo));
  racha.slice(0, largo).forEach((jugada, n) => volverBoton(jugada.nodo, id, 0, prefijo.length + n + 1));
  return true;
}

/** Si el bloque no tiene más que jugadas, sus números y signos («**4. ♘f3**»). */
function soloJugadas(bloque: Nodo): boolean {
  const suelto = (nodo: Nodo): string => {
    if (nodo.type === 'text') return nodo.value ?? '';
    if (tiene(nodo, 'jg') || tiene(nodo, 'nj')) return '';
    return (nodo.children ?? []).map(suelto).join('');
  };
  return /^[\s.,;:!?…()]*$/.test(suelto(bloque));
}

/**
 * Las secuencias de la prosa que empiezan en «1.» y no se juegan enteras en una partida del apartado forman su propia
 * partida del texto (ver partidaDeProsa.ts), aunque sus primeras jugadas coincidan con la partida: así el tablero
 * muestra lo que describe la prosa. La secuencia sigue mientras cada jugada continúe a la anterior en número y color,
 * y también en los renglones de solo jugadas que la continúan más abajo («**4. ♘f3**» tras «**1. e4 e5 … 3. fxe5!
 * ♘xe4**»), aunque haya prosa en medio. Si más adelante el apartado repite una de sus jugadas sueltas («(9. d5)»),
 * esa también lleva al tablero.
 */
function enlazarProsa(bloques: readonly Nodo[]) {
  const secuencias: Jugada[][] = [];
  const todas: Jugada[] = [];
  const rachas: Racha[] = [];
  // En qué bloque está cada jugada, para no enlazar la mención de una jugada en el comentario que sigue a su línea.
  const bloqueDe = new Map<Jugada, number>();
  // Los bloques donde empieza una línea («1. e4 …»), enlazada o no: una mención suelta solo mira la línea más reciente.
  const inicios: number[] = [];
  // La última secuencia del texto, mientras un renglón de solo jugadas pueda continuarla.
  let abierta: Jugada[] | undefined;
  for (const [indice, bloque] of bloques.entries()) {
    const jugadas = jugadasDe(bloque);
    if (!jugadas.length) continue;
    todas.push(...jugadas);
    rachas.push(...rachasDe(jugadas));
    if (jugadas.some((jugada) => jugada.numero === 1 && jugada.color === 'white' && jugada.numerada)) inicios.push(indice);
    for (const jugada of jugadas) bloqueDe.set(jugada, indice);
    let i = 0;
    if (abierta && soloJugadas(bloque)) {
      const tramo = tramoDesde(abierta.at(-1), jugadas);
      const largo = tramo.length ? legales([...abierta, ...tramo].map((jugada) => jugada.san)) - abierta.length : 0;
      if (largo > 0) abierta.push(...tramo.slice(0, largo));
      if (largo <= 0 || largo < tramo.length) abierta = undefined;
      i = Math.max(largo, 0);
    }
    while (i < jugadas.length) {
      const primera = jugadas[i]!;
      if (primera.numero !== 1 || primera.color !== 'white') {
        i++;
        continue;
      }
      const tramo = [primera, ...tramoDesde(primera, jugadas.slice(i + 1))];
      const largo = enlazadaEntera(tramo) ? tramo.length : legales(tramo.map((jugada) => jugada.san));
      if (largo >= 2 && !enlazadaEntera(tramo.slice(0, largo))) {
        abierta = tramo.slice(0, largo);
        secuencias.push(abierta);
      }
      i += Math.max(largo, 1);
    }
  }
  for (const jugadas of secuencias) {
    const id = idDeProsa(jugadas.map((jugada) => jugada.san));
    jugadas.forEach((jugada, ply) => volverBoton(jugada.nodo, id, 0, ply + 1));
  }
  // «…f5» sin número en el mismo bloque, tras la última jugada de una secuencia: una hipótesis sobre su posición final.
  for (const secuencia of secuencias) enlazarHipotesisAlFinal(secuencia, bloques[bloqueDe.get(secuencia[0]!)!]!);
  // Las repeticiones sueltas de una jugada de una secuencia, más adelante en el apartado.
  const enSecuencia = new Set(secuencias.flat());
  const miembros = new Set(rachas.flatMap((racha) => racha.jugadas.slice(1)));
  for (const jugada of todas) {
    if (enSecuencia.has(jugada) || jugada.nodo.tagName === 'button' || miembros.has(jugada)) continue;
    const ultimoInicio = inicios.filter((inicio) => inicio <= bloqueDe.get(jugada)!).at(-1);
    for (const secuencia of secuencias) {
      // Una línea anterior solo si es la más reciente; una posterior («…d6 y proseguir …f6» antes de la línea) también.
      const inicio = bloqueDe.get(secuencia[0]!)!;
      if (inicio <= bloqueDe.get(jugada)! && inicio !== ultimoInicio) continue;
      const ply = secuencia.findIndex((j) => j.numero === jugada.numero && j.color === jugada.color && j.san === jugada.san);
      if (ply >= 0) {
        // «3. d4» en el comentario que sigue a la línea donde se juega: el tablero ya está ahí.
        const origen = bloqueDe.get(secuencia[ply]!)!;
        const actual = bloqueDe.get(jugada)!;
        if (actual - origen === 1 && !soloJugadas(bloques[actual]!)) break;
        volverBoton(jugada.nodo, idDeProsa(secuencia.map((j) => j.san)), 0, ply + 1);
        break;
      }
    }
  }
  // Una jugada numerada que la secuencia más reciente no juega («3... d6» tras «1. e4 e5 2. ♘f3 ♘c6 3. d4 exd4!») es una
  // variante: parte de la posición de esa secuencia justo antes de la jugada.
  for (const [indice, bloque] of bloques.entries()) {
    const jugadas = jugadasDe(bloque);
    const variantes: Variante[] = [];
    for (let i = 0; i < jugadas.length; i++) {
      const jugada = jugadas[i]!;
      // La secuencia más reciente que ya empezó cuando aparece la jugada (una anterior del mismo bloque también cuenta:
      // «… 6... ♕g5 … (o 1. e4 e5 2. f4 ♗c5)» habla de la secuencia anterior, no de la que se abre después).
      const base = secuencias.filter((secuencia) => {
        const inicio = bloqueDe.get(secuencia[0]!)!;
        return inicio < indice || (inicio === indice && jugadas.findIndex((j) => j.nodo === secuencia[0]!.nodo) < i);
      }).at(-1);
      if (!base || jugada.nodo.tagName === 'button' || !jugada.numerada) continue;
      const anterior: Enlace = {
        partida: { id: '', posicion: 0, lineas: [base.map((j) => ({ san: j.san }) as GameMove)], titulos: [''], desdeInicio: true },
        linea: 0,
        ply: 0,
      };
      // Solo si la secuencia llega a esa jugada y juega otra distinta: seguirla no es una variante.
      const ply = (jugada.numero - 1) * 2 + (jugada.color === 'black' ? 1 : 0);
      // Y con al menos una jugada más: una sola («Para impedir 4... ♕h4+») no es una línea.
      const sigue = jugadas[i + 1] && continua(jugada, jugadas[i + 1]!);
      // También la que sigue a la última jugada de la secuencia sin otra jugada de por medio («En caso de 7. ♗b3, sigue 7... ♘e4»).
      const alFinal = ply === base.length
      && !bloques.slice(bloqueDe.get(base.at(-1)!)! + 1, indice).some((intermedio) => jugadasDe(intermedio).length);
      if (sigue && (base[ply] ? base[ply]!.san !== jugada.san : alFinal)) enlazarVariante(jugadas, i, anterior, variantes);
    }
  }
  enlazarRachas(rachas, []);
}

/**
 * Una jugada de las negras con «…» y sin número («En el curso de la partida, si las negras juegan ...f5») que sigue, en el mismo
 * bloque y sin otra jugada de por medio, a la última jugada blanca de una secuencia de la prosa (la posición «tras 3. ♕xd4»).
 * No se juega: el botón lleva a la posición final de la secuencia y el tablero dibuja la jugada como una flecha (caso 10).
 */
function enlazarHipotesisAlFinal(secuencia: readonly Jugada[], bloque: Nodo) {
  const ultima = secuencia.at(-1)!;
  if (ultima.color !== 'white') return;
  const orden: Nodo[] = [];
  const recorrer = (nodo: Nodo) => {
    if (nodo.type === 'text') return;
    if (nodo.tagName === 'svg') return;
    if (tiene(nodo, 'nj') || tiene(nodo, 'jg')) {
      orden.push(nodo);
      return;
    }
    nodo.children?.forEach(recorrer);
  };
  recorrer(bloque);
  const siguiente = orden[orden.indexOf(ultima.nodo) + 1];
  if (!siguiente || siguiente.tagName === 'button' || !tiene(siguiente, 'jg') || !/^\s*(?:…|\.{3})/.test(texto(siguiente))) return;
  const sans = secuencia.map((jugada) => jugada.san);
  let move: GameMove | undefined;
  try {
    move = replayGame([...sans, sanDeJugada(siguiente)]).moves.at(-1);
  } catch {
    return;
  }
  if (!move || move.color !== 'black') return;
  volverBoton(siguiente, idDeProsa(sans), 0, sans.length);
  siguiente.properties = { ...siguiente.properties, dataFlecha: `${move.from}${move.to}` };
}
