import { diccionario } from '../data/diccionario';
import { glosario } from '../data/glosario';

export type TipoDeTermino = 'glosario' | 'diccionario';

export interface Termino {
  tipo: TipoDeTermino;
  id: string;
  termino: string;
  definicion: string;
  /** Expresión regular (sin anclas) con las formas que se subrayan. */
  formas: string;
}

// El glosario va primero: ante dos coincidencias en la misma posición, gana el concepto de ajedrez.
export const terminosDelLibro: readonly Termino[] = [
  ...glosario.map(({ id, termino, definicion, formas }) => ({ tipo: 'glosario' as const, id, termino, definicion, formas })),
  ...diccionario.map(({ id, palabra, definicion, formas }) => ({ tipo: 'diccionario' as const, id, termino: palabra, definicion, formas })),
];

const LIMITE_ANTES = '(?<![\\p{L}\\p{M}\\p{N}])';
const LIMITE_DESPUES = '(?![\\p{L}\\p{M}\\p{N}])';
const conEspacios = (formas: string) => formas.replaceAll(' ', '\\s+');

/** Expresión que reconoce, como palabras completas, las formas de una entrada. */
export function expresionDeFormas(formas: string): RegExp {
  return new RegExp(`${LIMITE_ANTES}(?:${conEspacios(formas)})${LIMITE_DESPUES}`, 'giu');
}

export interface Trozo {
  texto: string;
  termino?: Termino;
}

/** Devuelve una función que parte un texto en trozos y adjunta la entrada a cada término completo. */
export function partidorDeConceptos(terminos: readonly Termino[]): (texto: string) => Trozo[] {
  const expresiones = terminos.map(({ formas }) => expresionDeFormas(formas));
  return (texto) => {
    // Gana la coincidencia que empieza antes; a igual inicio, la más larga («peón pasado protegido»
    // antes que «peón pasado»); a igual largo, la primera entrada (el glosario va antes).
    const candidatos = expresiones
      .flatMap((expresion, indice) => [...texto.matchAll(expresion)].map((match) => ({ inicio: match.index, fin: match.index + match[0].length, indice })))
      .sort((a, b) => a.inicio - b.inicio || b.fin - a.fin || a.indice - b.indice);
    const trozos: Trozo[] = [];
    let desde = 0;
    for (const { inicio, fin, indice } of candidatos) {
      if (inicio < desde) continue;
      if (inicio > desde) trozos.push({ texto: texto.slice(desde, inicio) });
      trozos.push({ texto: texto.slice(inicio, fin), termino: terminos[indice]! });
      desde = fin;
    }
    if (desde < texto.length) trozos.push({ texto: texto.slice(desde) });
    return trozos;
  };
}

/** Conserva la escritura del libro y adjunta la definición sólo a términos completos. */
export const partirConceptos = partidorDeConceptos(terminosDelLibro);
