/**
 * Cuándo se dice cada palabra de un párrafo. Lo normal es usar las marcas que dio la voz al sintetizar el audio.
 * Si faltan, se estima: la duración total se reparte entre las palabras según su peso (sílabas + pausa de la
 * puntuación que las cierra).
 */
import { paraLocucion } from './locucion';

/** Marca de la voz: milisegundo en el que empieza a oírse y palabra que se oye. */
export type Marca = [ms: number, palabra: string];

const FUERTES = 'aeoáéóàèò';
const DEBILES = 'iuü';
const ACENTUADAS_DEBILES = 'íú';
const COLUMNAS: Record<string, string> = { a: 'a', b: 'beh', c: 'cé', d: 'dé', e: 'e', f: 'efe', g: 'ge', h: 'áche' };
const FILAS = ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'];
const CASILLA = /^([a-h]?)([1-8]?)(x?)([a-h])([1-8])(\+{1,2}|#)?[!?]{0,2}([.,;:]?)$/u;

/** Sílabas de una palabra en español (núcleos vocálicos, con diptongos y hiatos). Mínimo 1. */
export function silabas(palabra: string): number {
  const letras = palabra.toLowerCase().replace(/[^\p{L}]/gu, '');
  let nucleos = 0;
  let previa = '';
  for (const letra of letras) {
    const fuerte = FUERTES.includes(letra);
    const debil = DEBILES.includes(letra);
    const tonica = ACENTUADAS_DEBILES.includes(letra);
    const vocal = fuerte || debil || tonica;
    if (!vocal) {
      previa = '';
      continue;
    }
    const sigueNucleo =
      previa !== '' &&
      // diptongo: una débil átona junto a cualquier vocal, o dos débiles
      ((debil && !tonica) || (DEBILES.includes(previa) && !ACENTUADAS_DEBILES.includes(previa))) &&
      !(fuerte && FUERTES.includes(previa));
    if (!sigueNucleo) nucleos++;
    previa = letra;
  }
  return Math.max(1, nucleos);
}

function pesoDePalabra(palabra: string): number {
  const tieneLetras = /\p{L}/u.test(palabra);
  const digitos = (palabra.match(/\p{N}/gu) ?? []).length;
  const base = tieneLetras ? silabas(palabra) : Math.max(1, Math.ceil(digitos / 2));
  if (/[.?!…]["”»’)\]]*$/u.test(palabra)) return base + 3;
  if (/[,;:—–]["”»’)\]]*$/u.test(palabra)) return base + 1.5;
  return base;
}

/** Peso de lo que se oye para una palabra o la parte de una jugada que sigue a la figurina. */
export function peso(palabra: string): number {
  const jugada = CASILLA.exec(palabra);
  if (!jugada) return pesoDePalabra(palabra);

  const [, columnaOrigen = '', filaOrigen, captura, columna = '', fila, jaque, puntuacion = ''] = jugada;
  const locucion = [
    COLUMNAS[columnaOrigen],
    FILAS[Number(filaOrigen) - 1],
    captura && 'por',
    COLUMNAS[columna],
    FILAS[Number(fila) - 1],
    jaque === '+' ? 'jaque' : jaque && 'jaque mate',
  ].filter(Boolean).join(' ') + puntuacion;
  return locucion.split(' ').map(pesoDePalabra).reduce((a, b) => a + b, 0);
}

/** Fracción (0–1) de la duración total en la que empieza cada palabra; el último elemento es 1. */
export function inicios(palabras: string[]): number[] {
  const pesos = palabras.map(peso);
  const total = pesos.reduce((a, b) => a + b, 0) || 1;
  const salida: number[] = [];
  let acumulado = 0;
  for (const p of pesos) {
    salida.push(acumulado / total);
    acumulado += p;
  }
  salida.push(1);
  return salida;
}

/** Cómo se compara una palabra escrita con una oída: sin tildes, mayúsculas ni signos. */
const llana = (texto: string) => texto.normalize('NFD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Segundo en el que empieza cada palabra escrita; el último elemento es la duración. Lo escrito y lo oído no
 * van uno a uno («f3» se oye «efe tres», y hay sustituciones a mano), así que se emparejan por la subsecuencia
 * común más larga de ambas locuciones. Las palabras sin pareja se reparten por peso entre las vecinas que sí la
 * tienen. Devuelve null si no coincide ni la mitad: las marcas son de otro texto.
 */
export function iniciosConMarcas(palabras: string[], marcas: Marca[], duracion: number): number[] | null {
  const escritas = palabras.flatMap((palabra, indice) =>
    paraLocucion(palabra).split(' ').map(llana).filter(Boolean).map((token) => ({ token, indice })));
  const oidas = marcas.map(([ms, palabra]) => ({ token: llana(palabra), segundo: ms / 1000 }));
  const m = escritas.length;
  const n = oidas.length;

  // comunes[i * ancho + j]: largo de la subsecuencia común desde la escrita i y la oída j.
  const ancho = n + 1;
  const comunes = new Uint16Array((m + 1) * ancho);
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      comunes[i * ancho + j] = escritas[i]!.token === oidas[j]!.token
        ? comunes[(i + 1) * ancho + j + 1]! + 1
        : Math.max(comunes[(i + 1) * ancho + j]!, comunes[i * ancho + j + 1]!);
    }
  }
  if (m === 0 || comunes[0]! < m / 2) return null;

  const salida = new Array<number | undefined>(palabras.length);
  for (let i = 0, j = 0; i < m && j < n; ) {
    if (escritas[i]!.token === oidas[j]!.token) {
      salida[escritas[i]!.indice] ??= oidas[j]!.segundo;
      i++;
      j++;
    } else if (comunes[(i + 1) * ancho + j]! >= comunes[i * ancho + j + 1]!) {
      i++;
    } else {
      j++;
    }
  }

  for (let desde = 0; desde < palabras.length; desde++) {
    if (salida[desde] !== undefined) continue;
    let hasta = desde;
    while (hasta < palabras.length && salida[hasta] === undefined) hasta++;
    // El hueco empieza en la última palabra con marca, que ocupa su parte del tramo.
    const ancla = Math.max(0, desde - 1);
    const principio = desde > 0 ? salida[ancla]! : 0;
    const final = salida[hasta] ?? duracion;
    const pesos = palabras.slice(ancla, hasta).map(peso);
    const total = pesos.reduce((a, b) => a + b, 0) || 1;
    let acumulado = 0;
    for (let k = ancla; k < hasta; k++) {
      if (k >= desde) salida[k] = principio + (final - principio) * (acumulado / total);
      acumulado += pesos[k - ancla]!;
    }
  }
  return [...(salida as number[]), duracion];
}

/** Índice de la palabra que corresponde al instante, en las mismas unidades que `starts`. */
export function palabraEn(starts: number[], instante: number): number {
  const n = starts.length - 1;
  if (n <= 0) return -1;
  let i = 0;
  let j = n - 1;
  while (i < j) {
    const medio = (i + j + 1) >> 1;
    if (starts[medio]! <= instante) i = medio;
    else j = medio - 1;
  }
  return i;
}
