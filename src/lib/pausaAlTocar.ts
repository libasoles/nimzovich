/**
 * En pantallas táctiles, mientras algo se reproduce, cualquier toque pausa. Scrollear no: un arrastre no produce
 * `click`. El toque no se consume, así que lo tocado hace además lo suyo.
 * `esControl` aparta el botón que ya alterna esa misma reproducción, para que no la reanude enseguida.
 * Devuelve la función que deja de escuchar.
 */
export function pausaAlTocar(pausar: () => void, esControl: (tocado: Element) => boolean): () => void {
  // Safari de iOS no genera `click` al tocar texto o fondo si solo escucha `document` o `body`.
  for (const hijo of document.body.children) hijo.addEventListener('click', ignorar);

  const alTocar = (evento: Event) => {
    if (!matchMedia('(pointer: coarse)').matches) return;
    if (evento.target instanceof Element && !esControl(evento.target)) pausar();
  };
  // En captura: ningún stopPropagation lo evita y corre antes de que lo tocado empiece otra reproducción.
  document.addEventListener('click', alTocar, true);
  return () => document.removeEventListener('click', alTocar, true);
}

function ignorar() {}
