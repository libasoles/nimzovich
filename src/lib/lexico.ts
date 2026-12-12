import { terminosDe } from 'lexico-libro';
import { diccionario } from '../data/diccionario';
import { glosario } from '../data/glosario';

/** Glosario y diccionario del libro, en el orden en que compiten en `rehypeLexico` (el glosario primero). */
export const terminos = terminosDe({ glosario, diccionario });
