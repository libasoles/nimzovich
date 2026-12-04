import { useEffect, useRef, useState } from 'react';
import type { DiagramaDelIndice } from '../../lib/diagramas';
import { Icon } from '../ui/Icon';
import { Diagram } from './Diagram';
import { Esquema } from './Esquema';
import styles from './VisorDeDiagramas.module.css';

/** Abre en un diálogo el diagrama de una mención «diagrama N» de la prosa (ver rehypeDiagramas). */
export function VisorDeDiagramas({ diagramas }: { diagramas: Readonly<Record<string, DiagramaDelIndice>> }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [numero, setNumero] = useState<string | null>(null);
  const diagrama = numero ? diagramas[numero] : undefined;

  useEffect(() => {
    const abrir = (evento: MouseEvent) => {
      if (!(evento.target instanceof Element)) return;
      const boton = evento.target.closest<HTMLButtonElement>('button.ref-diagrama[data-diagrama]');
      const elegido = boton?.dataset.diagrama;
      if (!elegido || !diagramas[elegido]) return;
      setNumero(elegido);
      dialogo.current?.showModal();
    };
    document.addEventListener('click', abrir);
    return () => document.removeEventListener('click', abrir);
  }, [diagramas]);

  return (
    <dialog
      ref={dialogo}
      className={styles.dialogo}
      aria-label={numero ? `Diagrama ${numero}` : 'Diagrama'}
      onClose={() => setNumero(null)}
      onClick={(evento) => {
        // Un clic en el fondo (fuera de la caja) cierra el diálogo.
        if (evento.target === dialogo.current) dialogo.current.close();
      }}
    >
      <div className={styles.caja}>
        <form method="dialog" className={styles.barra}>
          <button type="submit" className={styles.cerrar} aria-label="Cerrar diagrama" title="Cerrar">
            <Icon name="close" size={20} />
          </button>
        </form>
        {diagrama?.esquema && <Esquema mode={diagrama.esquema} />}
        {diagrama?.fen && <Diagram key={numero} fen={diagrama.fen} caption={diagrama.caption} pinnable={false} />}
      </div>
    </dialog>
  );
}
