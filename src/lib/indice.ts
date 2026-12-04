interface EntradaIndice {
  id: string;
  title: string;
  firstPage: number;
  order?: number;
}

interface Parte {
  id: string;
  title: string;
  chapters: readonly EntradaIndice[];
}

export const partes: readonly Parte[] = [
  {
    id: 'los-elementos',
    title: 'Los elementos',
    chapters: [
      { id: 'introduccion', title: 'Introducción', firstPage: 10, order: 0 },
      { id: 'el-centro-y-el-desarrollo', title: 'El centro y el desarrollo', firstPage: 11 },
      { id: 'las-columnas-abiertas', title: 'Las columnas abiertas', firstPage: 21 },
      { id: 'la-septima-y-octava-filas', title: 'La séptima y octava filas', firstPage: 32 },
      { id: 'el-peon-pasado', title: 'El peón pasado', firstPage: 55 },
      { id: 'el-cambio', title: 'El cambio', firstPage: 81 },
      { id: 'los-elementos-estrategicos-en-el-final', title: 'Los elementos estratégicos en el final', firstPage: 85 },
      { id: 'la-clavada', title: 'La clavada', firstPage: 97 },
      { id: 'el-jaque-descubierto', title: 'El jaque descubierto', firstPage: 111 },
      { id: 'la-cadena-de-peones', title: 'La cadena de peones', firstPage: 116 },
    ],
  },
  {
    id: 'el-juego-de-posicion',
    title: 'El juego de posición',
    chapters: [
      { id: 'el-centro-a-distancia', title: 'Introducción al juego de posición y el problema del centro a distancia', firstPage: 139 },
      { id: 'el-peon-doblado-y-la-restriccion', title: 'El peón doblado y la restricción', firstPage: 160 },
      { id: 'el-peon-d-aislado', title: 'El peón «d» aislado y sus descendientes', firstPage: 181 },
      { id: 'la-superproteccion', title: 'La superprotección', firstPage: 196 },
      { id: 'las-maniobras-contra-una-debilidad', title: 'Las maniobras contra una debilidad enemiga. El ataque combinado en ambos flancos. ¿Existe alguna afinidad entre las dos estrategias?', firstPage: 203 },
    ],
  },
  {
    id: 'apendice',
    title: 'Apéndice',
    chapters: [
      { id: 'la-revolucion-ajedrecistica', title: 'Historia de la revolución ajedrecística entre 1911 y 1914', firstPage: 213 },
      { id: 'historial-deportivo', title: 'Historial deportivo de Nimzovich', firstPage: 227 },
      { id: 'indice-de-jugadores', title: 'Índice de jugadores', firstPage: 230 },
    ],
  },
];

export const indice = partes.flatMap((parte) =>
  parte.chapters.map((chapter, index) => ({
    ...chapter,
    part: parte.id,
    partTitle: parte.title,
    order: chapter.order ?? index + (parte.chapters[0]?.order === 0 ? 0 : 1),
  })),
);
