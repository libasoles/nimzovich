import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { DiagramaDelIndice } from '../../lib/diagramas';
import { Diagram } from './Diagram';
import { Esquema } from './Esquema';
import { DIAGRAMA_CERRADO } from '../../../packages/lectura-libro/src/index';
import styles from './VisorDeDiagramas.module.css';
import { Icon } from '../../../packages/widgets-libro-ajedrez/src/index';

const MENCION = 'button.ref-diagrama[data-diagrama]';
// Botones de lectura en voz alta: tocarlos no cierra el globo.
const REPRODUCCION = 'button.escuchar-parrafo, #barra-lectura';
const MARGEN = 8;
const SEPARACION = 6;
// Tope de ajustes del tamaño por apertura (ver dimensionar).
const PASADAS = 4;
// Lado del tablero en el globo: tan grande como permita el espacio junto a la mención, como mucho el
// de los tableros del texto y nunca menos que esto.
const LADO_MAXIMO = 500;
const LADO_MINIMO = 256;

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
    // Quien lo necesite (la pausa al tocar) se entera de que el globo se cerró.
    if (!boton && anterior) document.dispatchEvent(new CustomEvent(DIAGRAMA_CERRADO));
  }, []);

  useEffect(() => {
    const alTocar = (evento: MouseEvent) => {
      if (!(evento.target instanceof Element)) return;
      const boton = evento.target.closest<HTMLButtonElement>(MENCION);
      if (boton && diagramas[boton.dataset.diagrama ?? '']) {
        // Tocar de nuevo la misma mención lo cierra; tocar otra lo mueve a esa.
        elegir(boton === actual.current ? null : boton);
      } else if (evento.target.closest(REPRODUCCION)) {
        // Excepción: poner play (o usar la barra de lectura) no cierra el globo.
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
    let lado = Number.parseFloat(elemento.style.getPropertyValue('--board-max')) || LADO_MINIMO;
    let debajo = true;
    let techo = MARGEN;
    // El tamaño depende de lo que mide el globo (el pie cambia de renglones según el ancho), así que
    // se ajusta en pocas pasadas y se detiene: nunca lo dispara el ResizeObserver, o oscilaba sin fin.
    const dimensionar = () => {
      const ancla = origen.getBoundingClientRect();
      const estilo = getComputedStyle(elemento);
      const bordes = ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'] as const;
      const costados = bordes.reduce((total, propiedad) => total + Number.parseFloat(estilo[propiedad]), 0);
      // La barra superior es sticky: el globo no la tapa.
      techo = Math.max(0, document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0, document.querySelector<HTMLElement>('#barra-lectura:not([hidden])')?.getBoundingClientRect().bottom ?? 0) + MARGEN;
      const tope = Math.min(LADO_MAXIMO, window.innerWidth - 2 * MARGEN - costados);
      const minimo = Math.min(LADO_MINIMO, tope);
      for (let pasada = 0; pasada < PASADAS; pasada += 1) {
        // Lo que el globo ocupa además del tablero (barra, pie): se mide con el lado actual.
        const resto = elemento.getBoundingClientRect().height - lado;
        const ladoAbajo = Math.min(tope, window.innerHeight - ancla.bottom - SEPARACION - MARGEN - resto);
        const ladoArriba = Math.min(tope, ancla.top - techo - SEPARACION - resto);
        // Debajo si ahí entra el tablero más grande posible o si hay más lugar que arriba. Si no entra
        // ni el mínimo en ningún lado, va debajo con todo el ancho (igual hay que scrollear para verlo),
        // nunca encima de la mención.
        const noEntra = ladoAbajo < minimo && ladoArriba < minimo;
        debajo = noEntra || ladoAbajo >= tope || ladoAbajo >= ladoArriba;
        const nuevo = Math.round(noEntra ? tope : Math.max(minimo, debajo ? ladoAbajo : ladoArriba));
        const aplicado = Boolean(elemento.style.width);
        if (aplicado && Math.abs(nuevo - lado) <= 1) break;
        lado = nuevo;
        elemento.style.setProperty('--board-max', `${lado}px`);
        elemento.style.width = `${lado + costados}px`;
      }
    };
    // Solo mueve el globo: no toca su tamaño, así que no puede realimentarse.
    const colocar = () => {
      const ancla = origen.getBoundingClientRect();
      const { width, height } = elemento.getBoundingClientRect();
      const izquierda = Math.min(
        Math.max(MARGEN, ancla.left + ancla.width / 2 - width / 2),
        Math.max(MARGEN, window.innerWidth - width - MARGEN),
      );
      const arriba = debajo ? ancla.bottom + SEPARACION : ancla.top - height - SEPARACION;
      elemento.style.left = `${izquierda + window.scrollX}px`;
      elemento.style.top = `${Math.max(techo, arriba) + window.scrollY}px`;
    };
    const ubicar = () => {
      dimensionar();
      colocar();
    };
    ubicar();
    const observador = new ResizeObserver(colocar);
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
      {diagrama?.fen && (
        <Diagram key={numero} fen={diagrama.fen} caption={diagrama.caption} dividerAfterFile={diagrama.dividerAfterFile} squareNumbers={diagrama.squareNumbers} pinnable={false} />
      )}
    </div>
  );
}
