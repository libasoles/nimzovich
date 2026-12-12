/**
 * El punto de unión entre este libro y el paquete `rehype-libro-ajedrez` (packages/): el paquete no sabe nada de Nimzovich;
 * aquí se le dan el idioma (el español de Antonio Gude), los íconos de las piezas y las posiciones registradas en
 * `ejemplos.ts`. Otro libro hace lo mismo con su propio archivo.
 */
import { ejemplos } from '../data/ejemplos';
import { resaltesDelTexto } from '../data/resaltesDelTexto';
import { idDeEjemploDeDiagrama } from './mencionesDeDiagramas';
import {
  configEspanol,
  type HastNode,
  type OpcionesCasillasCitadas,
  type OpcionesFigurinas,
  type OpcionesZonasCitadas,
  type PiezaDeJugada,
} from '../../packages/rehype-libro-ajedrez/src/index';
import { atributosSvg, nodosDePieza } from '../../packages/widgets-libro-ajedrez/src/nucleo';

export * from '../../packages/rehype-libro-ajedrez/src/index';

/** El ícono de una pieza como nodo svg (Lucide: ver `piezasLucide.ts`). */
function icono(pieza: PiezaDeJugada): HastNode {
  return {
    type: 'element',
    tagName: 'svg',
    properties: atributosSvg(pieza),
    children: nodosDePieza(pieza).map(([tagName, attrs, detalle]) => ({
      type: 'element',
      tagName,
      properties: detalle ? { ...attrs, className: 'pieza-detalle' } : attrs,
      children: [],
    })),
  };
}

export const opcionesFigurinas: OpcionesFigurinas = { config: configEspanol, icono };

/** Alcance de las casillas citadas con pieza: del capítulo 3 en adelante. La introducción y los capítulos 1 y 2 quedan fuera. */
export const FUERA_DE_ALCANCE = /[\\/](?:introduccion|el-centro-y-el-desarrollo|las-columnas-abiertas)\.mdx?$/;

export const opcionesCasillasCitadas: OpcionesCasillasCitadas = {
  config: configEspanol,
  marcador: 'PosicionDelTexto',
  excluir: FUERA_DE_ALCANCE,
  posiciones: {
    idDeDiagrama: idDeEjemploDeDiagrama,
    fensDe: (id) => {
      const ejemplo = ejemplos[id];
      return ejemplo ? ejemplo.lines.map((linea) => linea.startFen ?? ejemplo.startFen) : [];
    },
  },
};

export const opcionesZonasCitadas: OpcionesZonasCitadas = {
  config: configEspanol,
  resaltes: resaltesDelTexto,
  fenDeDiagrama: (numero) => {
    const id = idDeEjemploDeDiagrama(numero);
    const ejemplo = id ? ejemplos[id] : undefined;
    return ejemplo ? ejemplo.lines[0]?.startFen ?? ejemplo.startFen : undefined;
  },
};
