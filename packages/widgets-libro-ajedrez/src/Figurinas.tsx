import type { ReactNode } from 'react';
import { PiezaIcono } from './PiezaIcono';
import type { NombrePieza } from './piezasLucide';

const BLANCAS = '♔♕♖♗♘♙';
const NEGRAS = '♚♛♜♝♞♟';
const NOMBRES: readonly NombrePieza[] = ['rey', 'dama', 'torre', 'alfil', 'caballo', 'peon'];
const FIGURA = new RegExp(`([${BLANCAS}${NEGRAS}])`, 'u');

/** Cambia los signos Unicode de pieza (♖, ♞…) por los mismos iconos que llevan las jugadas de los párrafos. */
export function Figurinas({ children }: { children: ReactNode }) {
  if (typeof children !== 'string') return <>{children}</>;
  return (
    <>
      {children.split(FIGURA).map((parte, indice) => {
        if (indice % 2 === 0) return parte;
        const negra = NEGRAS.includes(parte);
        const nombre = NOMBRES[(negra ? NEGRAS : BLANCAS).indexOf(parte)]!;
        return <PiezaIcono key={indice} pieza={{ nombre, negra }} />;
      })}
    </>
  );
}
