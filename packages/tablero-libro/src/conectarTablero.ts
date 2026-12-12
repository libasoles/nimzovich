import { alIrA, brevesDe, irA, pedidoDe, resaltarCasillas } from './partidaEnlazada';
import { OPCIONES_TOQUE_TABLERO } from './opcionesToque';

/** A dónde lleva al tablero fijo la mención «diagrama N» cuando se la toca o se la oye. */
export interface PosicionDeDiagrama {
  /** Id de partida (un ejemplo o `idDePosicion(fen)`). */
  partida: string;
  linea: number;
  ply: number;
  titulo: string;
}

export interface OpcionesTablero {
  /** El contenedor de la prosa del capítulo. */
  texto: Element | null;
  /** Posición de cada diagrama del capítulo, por número o identificador («30», «A3»). */
  posiciones: Readonly<Record<string, PosicionDeDiagrama>>;
}

export interface TableroConectado {
  /** Se pasa como `alOir` de `iniciarLectura`: lleva el tablero a lo que la voz nombra. */
  alOir: (elemento: Element) => void;
  /** Se pasa como `pausaAlTocar` de `iniciarLectura`. */
  opcionesToque: typeof OPCIONES_TOQUE_TABLERO;
}

const suave = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');

/**
 * Une la prosa del capítulo con el tablero fijo, en las dos direcciones:
 *  - Tocar una jugada enlazada (`button.jg-partida`), una casilla citada o una zona citada lleva el tablero fijo ahí.
 *  - Oírlas (`alOir`) hace lo mismo, una sola vez por mención, sin abrir un tablero vacío ni volver a fijar uno que el
 *    lector desfijó.
 *  - La jugada que muestra el tablero se subraya en la prosa (`aria-current="step"`).
 * Los botones los genera la compilación del texto (rehypeJugadasDePartida, rehypeCasillasCitadas, rehypeZonasCitadas,
 * rehypeDiagramas); sin ellos esta función no hace nada y el libro puede usar solo `<TableroFijo>` y las menciones.
 * Devuelve lo que hay que pasarle a `iniciarLectura` para que las dos mitades hablen.
 */
export function conectarTablero({ texto, posiciones }: OpcionesTablero): TableroConectado {
  let jugadaActual: HTMLButtonElement | undefined;
  let origen: HTMLButtonElement | undefined;
  /** La descripción de posición que se está oyendo: el tablero se lleva a ella una sola vez. */
  let posicionOida: Element | undefined;
  /** La mención «diagrama N» que se está oyendo: el tablero fijo, si está abierto, se lleva a ese diagrama una sola vez. */
  let diagramaOido: Element | undefined;
  /** La casilla citada que se está oyendo: pulsa una sola vez. */
  let casillaOida: Element | undefined;
  /** La zona citada (columna, fila, diagonal, casilla) que se está oyendo: se ilumina una sola vez. */
  let zonaOida: Element | undefined;

  const alcanceDeZona = (zona: HTMLElement) => ({
    casillas: (zona.dataset.casillas ?? '').split(' '),
    ...(zona.dataset.caballo ? { caballo: true } : {}),
    ...(brevesDe(zona) ? { breves: brevesDe(zona)! } : {}),
  });

  // Jugadas de la prosa enlazadas a una partida: llevan el tablero a esa jugada y lo fijan al pie. Al tocarlas, la
  // jugada sube al tope de la pantalla; al oírlas, el tablero acompaña al audio.
  function tocarJugada(jugada: HTMLButtonElement) {
    const pedido = pedidoDe(jugada, 'toque');
    if (!pedido) return;
    origen = jugada;
    irA(pedido);
    // Después de que el tablero fijo reserve su altura al pie, para que la página tenga lugar para subir.
    requestAnimationFrame(() => jugada.scrollIntoView({ block: 'start', behavior: suave() }));
  }

  /** Una columna, fila, diagonal o casilla citada: con posición propia el tablero fijo va a ella; si no, ilumina lo que muestra. */
  function tocarZona(zona: HTMLButtonElement) {
    const diagrama = posiciones[zona.dataset.diagrama ?? ''];
    const pedido = pedidoDe(zona, 'toque');
    if (pedido) irA(pedido);
    else if (diagrama) irA({ ...diagrama, fijar: 'toque', ...alcanceDeZona(zona) });
    else resaltarCasillas({ ...alcanceDeZona(zona), abrir: true });
    // Con `nearest` la página solo se mueve si el tablero fijo tapa la mención (respeta el scroll-padding al pie).
    requestAnimationFrame(() => zona.scrollIntoView({ block: 'nearest', behavior: suave() }));
  }

  texto?.addEventListener('click', (evento) => {
    if (!(evento.target instanceof Element)) return;
    const jugada = evento.target.closest<HTMLButtonElement>('button.jg-partida');
    if (jugada) tocarJugada(jugada);
    const casilla = evento.target.closest<HTMLButtonElement>('button.casilla-citada');
    if (casilla) tocarJugada(casilla);
    const zona = evento.target.closest<HTMLButtonElement>('button.zona-citada');
    if (zona) tocarZona(zona);
  });

  function alOir(elemento: Element) {
    const mencion = elemento.closest<HTMLElement>('button.ref-diagrama');
    if (mencion) {
      if (mencion === diagramaOido) return;
      diagramaOido = mencion;
      const destino = posiciones[mencion.dataset.diagrama ?? ''];
      if (destino) irA({ ...destino, fijar: 'audio', mencion: true });
      return;
    }
    diagramaOido = undefined;
    // La voz nombra una columna, fila, diagonal o casilla: se ilumina sobre el tablero fijo si ya está abierto.
    const zona = elemento.closest<HTMLButtonElement>('button.zona-citada');
    if (zona) {
      if (zona === zonaOida) return;
      zonaOida = zona;
      const pedido = pedidoDe(zona, 'audio');
      if (pedido) irA(pedido);
      else resaltarCasillas({ ...alcanceDeZona(zona), abrir: false });
      return;
    }
    zonaOida = undefined;
    // La voz nombra la casilla de «alfil en "g3"»: el tablero fijo va a esa posición y la casilla pulsa.
    const citada = elemento.closest<HTMLElement>('.casilla-citada .jg');
    if (citada) {
      if (citada === casillaOida) return;
      casillaOida = citada;
      const pedido = pedidoDe(citada.closest('button.casilla-citada')!, 'audio');
      if (pedido) irA(pedido);
      return;
    }
    casillaOida = undefined;
    // La descripción de una posición («Blancas: ♖g1, …») ya muestra el tablero en esa posición.
    const jugada = elemento.closest<HTMLElement>('button.jg-partida, .pos-texto');
    if (!jugada || jugada === jugadaActual || jugada === posicionOida) return;
    posicionOida = jugada instanceof HTMLButtonElement ? undefined : jugada;
    const pedido = pedidoDe(jugada, 'audio');
    if (!pedido) return;
    origen = jugada instanceof HTMLButtonElement ? jugada : undefined;
    irA(pedido);
  }

  // Subraya en la prosa la jugada que muestra el tablero: la tocada u oída, o si el tablero se movió por su
  // cuenta, la jugada equivalente más cercana a la anterior.
  alIrA(({ partida, linea, ply }) => {
    // Una jugada hipotética (data-flecha) comparte posición con las demás: solo se subraya si es la que se tocó.
    const candidatas = Array.from(texto?.querySelectorAll<HTMLButtonElement>(
      `button.jg-partida[data-partida="${CSS.escape(partida)}"][data-linea="${linea}"][data-ply="${ply}"]`,
    ) ?? []).filter((boton) => !boton.dataset.flecha || boton === origen);
    const cerca = (boton: HTMLButtonElement) => Math.abs(boton.getBoundingClientRect().top - (jugadaActual ?? origen)!.getBoundingClientRect().top);
    const nueva = origen && candidatas.includes(origen) ? origen
      : jugadaActual || origen ? candidatas.sort((a, b) => cerca(a) - cerca(b))[0] : undefined;
    origen = undefined;
    if (!nueva && jugadaActual?.dataset.partida !== partida) return;
    jugadaActual?.removeAttribute('aria-current');
    jugadaActual = nueva;
    jugadaActual?.setAttribute('aria-current', 'step');
  });

  return { alOir, opcionesToque: OPCIONES_TOQUE_TABLERO };
}
