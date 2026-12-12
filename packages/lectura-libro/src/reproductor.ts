import { iniciarGuia } from './guiaLectura';
import { pausaAlTocar, type OpcionesPausaAlTocar } from './pausaAlTocar';

/** Selector de los botones de escuchar: uno por párrafo y uno por lista numerada. */
export const SELECTOR_ESCUCHAR = 'button.escuchar-parrafo[data-audio]';

const INTERACTIVO =
  'input, textarea, select, button, summary, a[href], [contenteditable]:not([contenteditable="false"]), [role="button"]';

export interface OpcionesLectura {
  /** Contenedor de la prosa: dentro están los botones de escuchar. */
  texto: Element | null;
  /** Clave de localStorage donde se recuerda el «seguimiento automático» (global a todos los capítulos). */
  claveSeguir: string;
  /**
   * Recibe el elemento de cada palabra que empieza a oírse (el padre del texto o el icono de una pieza).
   * Es el enganche con el resto de la página: tablero fijo, subrayado de la jugada, etc. El reproductor ya mantiene
   * el punto de lectura a la vista antes de llamarlo.
   */
  alOir?: (elemento: Element) => void;
  /** Cómo pausa al tocar en pantallas táctiles (ver `pausaAlTocar`). */
  pausaAlTocar?: OpcionesPausaAlTocar;
  /** Mensaje cuando el audio no se puede reproducir. */
  mensajeError?: string;
}

export interface Lectura {
  /** Alterna el párrafo o lista de ese botón: lo pausa si suena o lo reproduce. */
  alternar(boton: HTMLButtonElement): void;
  /** El botón de lo que suena o quedó en pausa. */
  actual(): HTMLButtonElement | undefined;
  /** Mantiene el punto de lectura dentro de la franja visible (si el seguimiento está activo). */
  seguirPunto(forzar?: boolean): void;
}

const suave = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');

/**
 * Reproductor de la lectura en voz alta de un capítulo: un solo `Audio`, un párrafo (o lista) a la vez, que al
 * terminar pasa al siguiente. Mueve el punto guía, la barra fija (pausa, detener, seguir, cerrar), el seguimiento del
 * texto, el wake lock y la barra espaciadora. Necesita en la página el marcado de `BarraLectura.astro`, un
 * `#error-lectura` y los botones que genera `Parrafo.astro` / `ListaNumerada.astro`.
 */
export function iniciarLectura({
  texto,
  claveSeguir,
  alOir,
  pausaAlTocar: opcionesToque,
  mensajeError = 'No se pudo reproducir el audio del párrafo.',
}: OpcionesLectura): Lectura {
  const error = document.querySelector('#error-lectura');
  const botones = Array.from(texto?.querySelectorAll<HTMLButtonElement>(SELECTOR_ESCUCHAR) ?? []);
  const audio = new Audio();
  let parrafo: HTMLButtonElement | undefined;
  let intento = 0;
  /** Quita el punto guía del párrafo que suena. */
  let quitarGuia: (() => void) | undefined;

  function marcar(boton: HTMLButtonElement, sonando: boolean) {
    boton.setAttribute('aria-label', (sonando ? 'Pausar ' : 'Escuchar ') + (boton.dataset.lee ?? 'párrafo'));
    boton.toggleAttribute('data-reproduciendo', sonando);
  }

  const barra = document.querySelector<HTMLElement>('#barra-lectura');
  const botonPausa = document.querySelector<HTMLButtonElement>('#barra-pausa');
  const topbar = document.querySelector<HTMLElement>('.topbar');

  /** La barra queda justo debajo del encabezado y reserva su alto para el scroll. */
  function ubicarBarra() {
    if (!barra) return;
    barra.style.top = `${topbar?.getBoundingClientRect().height ?? 0}px`;
    document.documentElement.style.setProperty('--alto-barra-lectura', barra.hidden ? '0px' : `${barra.offsetHeight}px`);
  }
  addEventListener('resize', ubicarBarra);

  // Con «seguir» activo, el texto que se narra se mantiene a la vista sin que el lector scrollee.
  const botonSeguir = document.querySelector<HTMLButtonElement>('#barra-seguir');
  // Encendido por defecto; la elección es global (todos los capítulos) y se recuerda entre sesiones.
  let seguirTexto = true;
  try { seguirTexto = localStorage.getItem(claveSeguir) !== '0'; } catch {}
  botonSeguir?.setAttribute('aria-pressed', String(seguirTexto));

  /**
   * La franja de pantalla donde se lee: entre lo que fija arriba (encabezado, barra, diagrama) y lo que fija abajo
   * (tablero fijo, si el libro lo tiene: reserva su alto en `--tablero-fijo-alto`, y `figure[data-pinned]` es el
   * diagrama anclado). Sin tablero fijo, abajo es el borde de la pantalla.
   */
  function franjaVisible() {
    let arriba = Math.max(topbar?.getBoundingClientRect().bottom ?? 0, barra && !barra.hidden ? barra.getBoundingClientRect().bottom : 0);
    let abajo = innerHeight - (Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tablero-fijo-alto')) || 0);
    const fijado = document.querySelector('figure[data-pinned]')?.getBoundingClientRect();
    if (fijado) {
      if (fijado.top < innerHeight / 2) arriba = Math.max(arriba, fijado.bottom);
      else abajo = Math.min(abajo, fijado.top);
    }
    return { arriba, abajo };
  }

  /** Si el punto de lectura salió de la franja visible, lleva el texto para que quede a un tercio de ella. */
  function seguirPunto(forzar = false) {
    if (!seguirTexto || audio.paused) return;
    const punto = document.querySelector('.guia-lectura');
    if (!punto) return;
    const rect = punto.getBoundingClientRect();
    const { arriba, abajo } = franjaVisible();
    const margen = Math.min(72, (abajo - arriba) / 4);
    if (!forzar && rect.top >= arriba + margen && rect.bottom <= abajo - margen) return;
    scrollBy({ top: rect.top - (arriba + (abajo - arriba) / 3), behavior: suave() });
  }

  botonSeguir?.addEventListener('click', () => {
    seguirTexto = !seguirTexto;
    botonSeguir.setAttribute('aria-pressed', String(seguirTexto));
    try { localStorage.setItem(claveSeguir, seguirTexto ? '1' : '0'); } catch {}
    seguirPunto(true);
  });

  function mostrarBarra() {
    if (!barra || !barra.hidden) return;
    barra.hidden = false;
    ubicarBarra();
  }

  // Mientras suena la lectura, la pantalla no se apaga (Screen Wake Lock; el sistema lo suelta al ocultar la pestaña).
  let pantallaActiva: WakeLockSentinel | undefined;
  function mantenerPantalla(activar: boolean) {
    if (!activar) {
      pantallaActiva?.release().catch(() => {});
      pantallaActiva = undefined;
      return;
    }
    if (pantallaActiva && !pantallaActiva.released) return;
    navigator.wakeLock?.request('screen').then((candado) => {
      pantallaActiva = candado;
      if (audio.paused || audio.ended) mantenerPantalla(false);
    }).catch(() => {});
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && !audio.paused && !audio.ended) mantenerPantalla(true);
  });

  function mostrarEstado() {
    const sonando = !audio.paused && !audio.ended;
    mantenerPantalla(sonando);
    if (parrafo) marcar(parrafo, sonando);
    if (botonPausa) {
      botonPausa.toggleAttribute('data-pausado', !sonando);
      botonPausa.setAttribute('aria-label', sonando ? 'Pausar' : 'Reanudar');
      botonPausa.title = sonando ? 'Pausar' : 'Reanudar';
      botonPausa.disabled = !parrafo;
    }
  }

  /** Detiene y vuelve al inicio del párrafo actual (la pausa, en cambio, conserva el punto). */
  function detener() {
    pausar();
    if (parrafo) audio.currentTime = 0;
    mostrarEstado();
  }

  botonPausa?.addEventListener('click', () => {
    if (!parrafo) return;
    if (!audio.paused && !audio.ended) pausar();
    else reproducir(parrafo);
  });
  document.querySelector('#barra-stop')?.addEventListener('click', detener);
  document.querySelector('#barra-cerrar')?.addEventListener('click', () => {
    detener();
    if (barra) barra.hidden = true;
    ubicarBarra();
  });

  function mostrarError() {
    mostrarEstado();
    if (error) error.textContent = mensajeError;
  }

  function oir(elemento: Element) {
    seguirPunto();
    alOir?.(elemento);
  }

  function reproducir(boton: HTMLButtonElement) {
    const archivo = boton.dataset.audio;
    if (!archivo) return;

    const actual = ++intento;
    if (error) error.textContent = '';
    if (parrafo !== boton || audio.error) {
      if (parrafo) marcar(parrafo, false);
      parrafo = boton;
      quitarGuia?.();
      audio.src = archivo;
      quitarGuia = iniciarGuia(boton, audio, oir);
    }
    audio.play().catch(() => {
      if (intento === actual) mostrarError();
    });
  }

  function pausar() {
    ++intento; // un play() todavía pendiente se rechaza sin mostrar error
    audio.pause();
  }

  function alternar(boton: HTMLButtonElement) {
    if (boton === parrafo && !audio.paused) {
      pausar();
    } else {
      reproducir(boton);
    }
  }

  // Los botones de escuchar quedan aparte: ellos pausan el suyo o pasan a otro párrafo.
  pausaAlTocar(
    () => {
      if (audio.paused) return false;
      pausar();
      return true;
    },
    (tocado) => !!tocado.closest(`${SELECTOR_ESCUCHAR}, #barra-lectura`),
    // Si se abrió un diagrama, al cerrarlo sigue la lectura, salvo que mientras tanto ya suene otra cosa.
    () => { if (parrafo && audio.paused && !audio.ended) reproducir(parrafo); },
    opcionesToque,
  );
  audio.addEventListener('play', () => {
    mostrarBarra();
    mostrarEstado();
  });
  audio.addEventListener('pause', mostrarEstado);
  audio.addEventListener('error', mostrarError);
  audio.addEventListener('ended', () => {
    if (!parrafo || !audio.ended) return;
    const terminado = parrafo;
    const siguiente = botones.slice(botones.indexOf(terminado) + 1)
      .find((boton) => !boton.closest('details:not([open])'));

    if (!siguiente) {
      marcar(terminado, false);
      quitarGuia?.();
      quitarGuia = undefined;
      parrafo = undefined;
      mostrarEstado();
      return;
    }
    if (document.activeElement === terminado) siguiente.focus({ preventScroll: true });
    siguiente.scrollIntoView({ block: 'center', behavior: suave() });
    reproducir(siguiente);
  });

  texto?.addEventListener('click', (evento) => {
    if (!(evento.target instanceof Element)) return;
    const boton = evento.target.closest<HTMLButtonElement>(SELECTOR_ESCUCHAR);
    if (boton) alternar(boton);
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.code !== 'Space' && evento.key !== ' ') return;
    if (evento.defaultPrevented || evento.repeat || evento.ctrlKey || evento.metaKey || evento.altKey) return;
    if (evento.target instanceof Element && evento.target.closest(INTERACTIVO)) return;

    const boton = parrafo ?? botones.find((candidato) => {
      if (candidato.closest('details:not([open])')) return false;
      const caja = (candidato.parentElement ?? candidato).getBoundingClientRect();
      return caja.height > 0 && caja.bottom > 0 && caja.top < window.innerHeight;
    });
    if (!boton) return;
    evento.preventDefault();
    alternar(boton);
  });

  return { alternar, actual: () => parrafo, seguirPunto };
}
