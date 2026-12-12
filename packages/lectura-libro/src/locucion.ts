const columnas = ['a', 'beh', 'cé', 'dé', 'e', 'efe', 'ge', 'áche'];
const filas = ['uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'];
const piezas: Record<string, string> = {
  R: 'rey', D: 'dama', T: 'torre', A: 'alfil', C: 'caballo',
  '♔': 'rey', '♕': 'dama', '♖': 'torre', '♗': 'alfil', '♘': 'caballo', '♙': 'peón',
  '♚': 'rey', '♛': 'dama', '♜': 'torre', '♝': 'alfil', '♞': 'caballo', '♟': 'peón',
};
const jaques: Record<string, string> = { '+': 'jaque', '++': 'jaque mate', '#': 'jaque mate' };
const ordinales = ['primer', 'segund', 'tercer', 'cuart', 'quint', 'sext', 'séptim', 'octav', 'noven'];
const unidades = [
  'cero', ...filas, 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós',
  'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve',
];

const enroque = /[O0][-–][O0](?:[-–][O0])?/.source;
const movimiento = /(?<pieza>[RDTAC♔-♟])?(?<origen>[a-h][1-8]?|[1-8])?(?<captura>x)?(?<destino>[a-h][1-8])(?:=?(?<coronacion>[DTACQRBN♕-♘♛-♞]))?/.source;
const marcaDeJaque = /(?<jaque>\+{1,2}|#)?/.source;
const limite = /(?![\p{L}\p{N}_])/u.source;
const numeroJugada = new RegExp(
  String.raw`\b\d+\s*[.…]+(?:\s*[.…]+)*\s*,?\s*(?=(?:${enroque}|${movimiento})${marcaDeJaque}${limite})`,
  'gu',
);
const notacion = new RegExp(
  String.raw`(?<![\p{L}\p{N}_])(?:(?<enroque>${enroque})|${movimiento}|(?<abreviada>[a-h]x[a-h]))${marcaDeJaque}${limite}`,
  'gu',
);

// Marcas internas que delimitan cada jugada para separar las consecutivas con una pausa.
const inicio = '\uE000';
const fin = '\uE001';

export const inicioJugada = new RegExp(
  String.raw`^(?:[.…]+\s*,?\s*)?(?:${movimiento}|${enroque})${marcaDeJaque}[!?]*(?=\s|[.,;:]|$)`,
  'u',
);

/** Si el texto no tiene más que jugadas, con sus números y signos: «4. ♘f3», «4… ♘c6 5. d3». */
export function soloJugadas(texto: string): boolean {
  const resto = texto.replace(numeroJugada, ' ').replace(notacion, ' ');
  return resto !== texto && /^[\s.,;:!?…()]*$/.test(resto);
}

function decirCasilla(casilla: string): string {
  return Array.from(casilla, (signo) => columnas[signo.charCodeAt(0) - 97] ?? filas[Number(signo) - 1]).join(' ');
}

function decirJugada(jugada: Record<string, string | undefined>): string {
  const tipoJaque = jaques[jugada.jaque ?? ''];
  let locucion: string;
  if (jugada.enroque) {
    locucion = jugada.enroque.length === 5 ? 'enroque largo' : 'enroque corto';
  } else if (jugada.abreviada) {
    const [origen = '', destino = ''] = jugada.abreviada.split('x');
    locucion = decirCasilla(origen) + ' por ' + decirCasilla(destino);
  } else {
    const promocion = jugada.coronacion;
    const alias: Record<string, string> = { Q: 'dama', R: 'torre', B: 'alfil', N: 'caballo' };
    locucion = [
      piezas[jugada.pieza ?? ''],
      decirCasilla(jugada.origen ?? ''),
      jugada.captura && 'por',
      decirCasilla(jugada.destino ?? ''),
      promocion && 'corona',
      promocion && (alias[promocion] ?? piezas[promocion]),
    ].filter(Boolean).join(' ');
  }
  return locucion + (tipoJaque ? ', ' + tipoJaque : '');
}

export function numeroDeLista(numero: number): string {
  const palabra = unidades[numero] ?? String(numero);
  return palabra.charAt(0).toUpperCase() + palabra.slice(1) + '. ';
}

/** Palabras que la voz lee mal (como si fueran inglesas): se escriben con la tilde que fija su pronunciación en español. */
const pronunciaciones: Record<string, string> = { jugable: 'jugáble', jugables: 'jugábles' };

export function paraLocucion(contenido: string): string {
  return contenido
    .replace(/\b(?:jugables?)\b/gi, (palabra) => {
      const dicha = pronunciaciones[palabra.toLowerCase()]!;
      return palabra[0] === palabra[0]!.toUpperCase() ? dicha.charAt(0).toUpperCase() + dicha.slice(1) : dicha;
    })
    .replace(/\bN\.[º°]\s*/g, 'número ')
    .replace(/(\d)\s*%/g, '$1 por ciento')
    .replace(/\b([1-9])\.?([ªº°])\)?,?(?:\s+|$)/g, (marca, numero: string, genero: string, offset: number, texto: string) => {
      const palabra = ordinales[Number(numero) - 1] + (genero === 'ª' ? 'a' : 'o');
      const punteo = offset === 0 || marca.includes(')') || /^\p{Lu}/u.test(texto.slice(offset + marca.length));
      return punteo ? palabra.charAt(0).toUpperCase() + palabra.slice(1) + '. ' : palabra + ' ';
    })
    .replace(/(?<=[+#])(?=y\b)/g, ' ')
    .replace(numeroJugada, ' ')
    .replace(/(?<=[a-h][1-8])\s*[-–]\s*(?=(?:[a-h][1-8]\b|[♔-♟]))/g, ', ')
    .replace(notacion, (_, ...grupos) => `${inicio}${decirJugada(grupos.at(-1) as Record<string, string | undefined>)}${fin}`)
    .replace(new RegExp(`${fin}([!?]*)\\s+${inicio}`, 'g'), (_, signos: string) => (signos ? `${signos} ` : ', '))
    .replace(new RegExp(`[${inicio}${fin}]`, 'g'), '')
    .replace(/[♔-♟]/g, (figura) => piezas[figura] ?? figura)
    .replace(/\s+([,;:.)»”])/g, '$1')
    .replace(/([(«“])\s+/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}
