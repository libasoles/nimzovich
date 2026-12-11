import { ejemplos } from '../data/ejemplos';

/**
 * Menciones a diagramas en la prosa («diagrama 15», «diagramas 3 y 4», «diagramas 165-167», «diagrama IV»).
 * Las leen rehypeDiagramas (que las vuelve botones) y rehypeJugadasDePartida (que toma el diagrama mencionado como
 * posición de las jugadas que siguen).
 */
export const MENCION = /(?<![\p{L}\p{N}])(?<palabra>diagramas?\s+)(?<primero>\d+[a-z]?|[IVXL]+)(?<resto>(?:\s*(?:,|y|e|[-–])\s*(?:\d+[a-z]?|[IVXL]+))*)(?![\p{L}\p{N}])/giu;
export const OTRO = /\d+[a-z]?|[IVXL]+/g;

/** Los números de diagrama que menciona un texto, en el orden en que aparecen. */
export function numerosMencionados(texto: string): string[] {
  return [...texto.matchAll(MENCION)].flatMap((mencion) => {
    const { primero, resto } = mencion.groups!;
    return [primero!, ...[...resto!.matchAll(OTRO)].map((otro) => otro[0])];
  });
}

/** Ejemplos cuyo título es «Diagrama N. …»: el diagrama N del libro con sus líneas. */
export function idDeEjemploDeDiagrama(numero: string): string | undefined {
  const pie = new RegExp(String.raw`^Diagrama ${numero}(?:\.|$)`);
  return Object.entries(ejemplos).find(([, ejemplo]) => pie.test(ejemplo.title))?.[0];
}
