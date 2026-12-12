/** Lo emite el visor de diagramas al cerrarse el globo. */
export const DIAGRAMA_CERRADO = 'diagrama-cerrado';

export interface OpcionesPausaAlTocar {
  /** Selector de lo que no pausa al tocarlo (en Nimzovich, los botones del tablero fijo). */
  ignorar?: string;
  /** Selector de lo que, al tocarlo, abre algo que al cerrarse (DIAGRAMA_CERRADO) reanuda la lectura. */
  reanudaSi?: string;
}

/**
 * En pantallas táctiles, mientras algo se reproduce, cualquier toque pausa. Scrollear no: un arrastre no produce
 * `click`. El toque no se consume, así que lo tocado hace además lo suyo.
 * `esControl` aparta el botón que ya alterna esa misma reproducción, para que no la reanude enseguida.
 * `opciones.ignorar` aparta lo que tampoco pausa (los botones del tablero fijo: agrandar, desfijar, pasos).
 * Si el toque abre un diagrama (`opciones.reanudaSi`: la mención «diagrama N»), al cerrarlo la reproducción se reanuda: `pausar` devuelve
 * `true` si pausó algo y `reanudar` lo retoma.
 * Devuelve la función que deja de escuchar.
 */
export function pausaAlTocar(
  pausar: () => boolean | void,
  esControl: (tocado: Element) => boolean,
  reanudar?: () => void,
  opciones: OpcionesPausaAlTocar = {},
): () => void {
  // Safari de iOS no genera `click` al tocar texto o fondo si solo escucha `document` o `body`.
  for (const hijo of document.body.children) hijo.addEventListener('click', ignorar);

  let pendiente = false;
  const alCerrar = () => {
    if (!pendiente) return;
    pendiente = false;
    reanudar?.();
  };
  const alTocar = (evento: Event) => {
    if (!matchMedia('(pointer: coarse)').matches) return;
    const tocado = evento.target;
    if (!(tocado instanceof Element)) return;
    if (opciones.ignorar && tocado.closest(opciones.ignorar)) return;
    if (esControl(tocado)) {
      // Un control de la reproducción tomó el mando: cerrar el diagrama ya no la reanuda.
      pendiente = false;
      return;
    }
    const pauso = pausar() !== false;
    pendiente = pauso && !!reanudar && !!opciones.reanudaSi && !!tocado.closest(opciones.reanudaSi);
  };
  // En captura: ningún stopPropagation lo evita y corre antes de que lo tocado empiece otra reproducción.
  document.addEventListener('click', alTocar, true);
  document.addEventListener(DIAGRAMA_CERRADO, alCerrar);
  return () => {
    document.removeEventListener('click', alTocar, true);
    document.removeEventListener(DIAGRAMA_CERRADO, alCerrar);
  };
}

function ignorar() {}
