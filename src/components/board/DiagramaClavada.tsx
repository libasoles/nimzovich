import { ejemplos } from '../../data/ejemplos';
import { Diagram } from './Diagram';
import type { CSSProperties, ReactNode } from 'react';
import styles from './DiagramaClavada.module.css';

export function DiagramaClavada({ id }: { id: string }) {
  const ejemplo = ejemplos[id];
  if (!ejemplo?.diagramFen) throw new Error(`Diagrama parcial desconocido: ${id}`);
  const division = id === 'clavada-92' ? '62.5%' : ['clavada-89', 'clavada-90'].includes(id) ? '50%' : undefined;
  const diagrama = <Diagram fen={ejemplo.diagramFen} caption={ejemplo.title} />;

  return division ? <TableroDividido division={division}>{diagrama}</TableroDividido> : diagrama;
}

export function TableroDividido({ division = '50%', children }: { division?: string; children: ReactNode }) {
  return <div className={styles.dividido} style={{ '--division': division } as CSSProperties}>{children}</div>;
}
