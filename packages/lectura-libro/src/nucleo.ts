// Lo que no toca el DOM: lo importan los plugins de rehype (node) y los tests.
export { default as rehypeLectura } from './rehypeLectura';
export type { Locuciones, OpcionesRehypeLectura } from './rehypeLectura';
export * from './locucion';
export * from './sincroniaLectura';
