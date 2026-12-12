import { ejemplos } from '../data/ejemplos';
import { configEspanol, crearMenciones } from '../../packages/rehype-libro-ajedrez/src/index';

/**
 * Menciones a diagramas en la prosa («diagrama 15», «diagramas 3 y 4», «diagramas 165-167», «diagrama IV»), con el
 * vocabulario del español (ver `configEspanol`). Las leen rehypeDiagramas (que las vuelve botones) y rehypeJugadasDePartida
 * (que toma el diagrama mencionado como posición de las jugadas que siguen).
 */
export const { MENCION, OTRO, numerosMencionados } = crearMenciones(configEspanol);

/** Ejemplos cuyo título es «Diagrama N. …»: el diagrama N del libro con sus líneas. */
export function idDeEjemploDeDiagrama(numero: string): string | undefined {
  const pie = new RegExp(String.raw`^Diagrama ${numero}(?:\.|$)`);
  return Object.entries(ejemplos).find(([, ejemplo]) => pie.test(ejemplo.title))?.[0];
}
