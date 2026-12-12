import { atributosSvg, nodosDePieza, type Pieza } from './piezasLucide';

export function PiezaIcono({ pieza }: { pieza: Pieza }) {
  const { ariaLabel, ...atributos } = atributosSvg(pieza);
  return (
    <svg {...atributos} aria-label={ariaLabel}>
      {nodosDePieza(pieza).map(([Tag, attrs, detalle], index) => (
        <Tag key={index} className={detalle ? 'pieza-detalle' : undefined} {...attrs} />
      ))}
    </svg>
  );
}
