export type ModoEsquema = 'frontera' | 'centro';

export const ESQUEMAS: Readonly<Record<ModoEsquema, string>> = {
  frontera: 'Diagrama 1. Frontera entre la cuarta y la quinta fila',
  centro: 'Diagrama 2. El centro: d4, e4, d5 y e5',
};
