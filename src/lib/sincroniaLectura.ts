/**
 * Estimación de cuándo se dice cada palabra de un párrafo, sin marcas de tiempo del TTS: la duración total del
 * audio se reparte entre las palabras según su peso (sílabas + pausa de la puntuación que las cierra).
 * Es una aproximación: el punto guía la lectura, no la cronometra.
 */

const FUERTES = 'aeoáéóàèò';
const DEBILES = 'iuü';
const ACENTUADAS_DEBILES = 'íú';
const COLUMNAS: Record<string, string> = { a: 'a', b: 'bé', c: 'ce', d: 'de', e: 'e', f: 'efe', g: 'ge', h: 'áche' };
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
