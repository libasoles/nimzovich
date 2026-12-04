import { ESQUEMAS, type ModoEsquema } from './esquemas';
import diagram from './Diagram.module.css';
import styles from './Esquema.module.css';

/** Esquemas de la frontera y el centro (diagramas 1 y 2): casillas del tablero con trazos en carmesí. */
export function Esquema({ mode }: { mode: ModoEsquema }) {
  return (
    <figure className={diagram.figure}>
      <div className={`${styles.esquema} ${styles[mode]}`} aria-hidden="true">
        <span />
      </div>
      <figcaption className={diagram.caption}>{ESQUEMAS[mode]}</figcaption>
    </figure>
  );
}
