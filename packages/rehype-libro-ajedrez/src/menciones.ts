import type { ConfigLibro } from './config';

/**
 * Menciones a diagramas en la prosa («diagrama 15», «diagramas 3 y 4», «diagramas 165-167», «diagrama IV»), según el
 * idioma de la configuración. Las leen los plugins que vuelven botones esas menciones o que toman el diagrama mencionado
 * como la posición de lo que sigue.
 */
export function crearMenciones(config: ConfigLibro) {
  const { diagrama, enlaceDeNumeros, identificadorDeDiagrama: numero, diagramaDistingueMayusculas } = config.vocabulario;
  const MENCION = new RegExp(
    String.raw`(?<![\p{L}\p{N}])(?<palabra>${diagrama}\s+)(?<primero>${numero})(?<resto>(?:\s*${enlaceDeNumeros}\s*(?:${numero}))*)(?![\p{L}\p{N}])`,
    diagramaDistingueMayusculas ? 'gu' : 'giu',
  );
  const OTRO = new RegExp(numero, 'g');

  /** Los números de diagrama que menciona un texto, en el orden en que aparecen. */
  function numerosMencionados(texto: string): string[] {
    return [...texto.matchAll(MENCION)].flatMap((mencion) => {
      const { primero, resto } = mencion.groups!;
      return [primero!, ...[...resto!.matchAll(OTRO)].map((otro) => otro[0])];
    });
  }

  return { MENCION, OTRO, numerosMencionados };
}
