import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { DiagramaDelIndice } from '../../lib/diagramas';
import { Icon } from '../ui/Icon';
import { Diagram } from './Diagram';
import { Esquema } from './Esquema';
import styles from './VisorDeDiagramas.module.css';

const MENCION = 'button.ref-diagrama[data-diagrama]';
const MARGEN = 8;
const SEPARACION = 6;

/**
 * Muestra, anclado a la mención «diagrama N» que se tocó, el diagrama correspondiente (ver
 * rehypeDiagramas). No es modal: la página sigue activa debajo y se sigue leyendo y scrolleando.
 */
export function VisorDeDiagramas({ diagramas }: { diagramas: Readonly<Record<string, DiagramaDelIndice>> }) {
  const globo = useRef<HTMLDivElement>(null);
  const [origen, setOrigen] = useState<HTMLButtonElement | null>(null);
  const numero = origen?.dataset.diagrama ?? null;
  const diagrama = numero ? diagramas[numero] : undefined;

  const actual = useRef<HTMLButtonElement | null>(null);
  const elegir = useCallback((boton: HTMLButtonElement | null, devolverFoco = false) => {
    const anterior = actual.current;
    anterior?.setAttribute('aria-expanded', 'false');
    if (devolverFoco) anterior?.focus();
    boton?.setAttribute('aria-expanded', 'true');
    actual.current = boton;
    setOrigen(boton);
  }, []);

  useEffect(() => {
    const alTocar = (evento: MouseEvent) => {
      if (!(evento.target instanceof Element)) return;
      const boton = evento.target.closest<HTMLButtonElement>(MENCION);
      if (boton && diagramas[boton.dataset.diagrama ?? '']) {
        // Tocar de nuevo la misma mención lo cierra; tocar otra lo mueve a esa.
        elegir(boton === actual.current ? null : boton);
      } else if (actual.current && !globo.current?.contains(evento.target)) {
        elegir(null);
      }
    };
    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape' && actual.current) elegir(null, globo.current?.contains(document.activeElement) ?? false);
    };
    document.addEventListener('click', alTocar);
    document.addEventListener('keydown', alTeclear);
    return () => {
      document.removeEventListener('click', alTocar);
      document.removeEventListener('keydown', alTeclear);
    };
  }, [diagramas, elegir]);

  // Abre (popover manual: sin fondo ni bloqueo) y lo ubica debajo de la mención, o arriba si no entra.
  useLayoutEffect(() => {
    const elemento = globo.current;
    if (!elemento) return;
    if (!origen) {
      if (elemento.matches(':popover-open')) elemento.hidePopover();
      return;
    }
    if (!elemento.matches(':popover-open')) elemento.showPopover();
    const ubicar = () => {
      const ancla = origen.getBoundingClientRect();
      const { width, height } = elemento.getBoundingClientRect();
      const izquierda = Math.min(
        Math.max(MARGEN, ancla.left + ancla.width / 2 - width / 2),
        Math.max(MARGEN, window.innerWidth - width - MARGEN),
      );
      // La barra superior es sticky: el globo no la tapa.
      const techo = Math.max(0, document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0) + MARGEN;
      const abajo = window.innerHeight - ancla.bottom;
      // Debajo si entra; arriba si entra ahí; si no entra en ninguno, debajo (se llega scrolleando) y
      // nunca encima de la mención.
      const debajo = abajo >= height + SEPARACION + MARGEN || ancla.top - techo < height + SEPARACION;
      const arriba = debajo ? ancla.bottom + SEPARACION : ancla.top - height - SEPARACION;
      elemento.style.left = `${izquierda + window.scrollX}px`;
      elemento.style.top = `${Math.max(techo, arriba) + window.scrollY}px`;
    };
    ubicar();
    const observador = new ResizeObserver(ubicar);
    observador.observe(elemento);
    window.addEventListener('resize', ubicar);
    return () => {
      observador.disconnect();
      window.removeEventListener('resize', ubicar);
    };
  }, [origen]);

  return (
    <div
      ref={globo}
      id="visor-de-diagramas"
      popover="manual"
      role="dialog"
      aria-label={numero ? `Diagrama ${numero}` : 'Diagrama'}
      className={styles.globo}
    >
      <div className={styles.barra}>
        <button type="button" className={styles.cerrar} aria-label="Cerrar diagrama" title="Cerrar" onClick={() => elegir(null, true)}>
          <Icon name="close" size={18} />
        </button>
      </div>
      {diagrama?.esquema && <Esquema mode={diagrama.esquema} />}
      {diagrama?.fen && <Diagram key={numero} fen={diagrama.fen} caption={diagrama.caption} pinnable={false} />}
    </div>
  );
}
