/**
 * Todo lo que cambia de un libro a otro y no es ajedrez: el idioma de la prosa, el alfabeto de las piezas, las comillas con
 * que el libro cita una casilla. Los plugins no tienen ninguna palabra ni signo propios: los leen de esta configuración.
 *
 * Los valores que terminan en regex son *fuentes de expresión regular* (sin delimitadores ni banderas): los plugins las
 * insertan en sus patrones, que corren con las banderas `iu`.
 */
export interface ConfigLibro {
  /** Cómo se escriben las piezas en la notación del libro. */
  notacion: {
    /** Las letras de rey, dama, torre, alfil y caballo, en ese orden («RDTAC» en español, «KQRBN» en inglés). */
    letras: string;
  };

  /** Los signos con que el libro cita casillas, rutas y jugadas. */
  tipografia: {
    /** Las comillas que abren una casilla citada, como contenido de una clase de caracteres: `“"«`. */
    apertura: string;
    /** Las que la cierran: `”"»`. */
    cierre: string;
    /** Los guiones de una ruta o diagonal («f2-f4», «a1-h8»): `-–`. */
    guiones: string;
  };

  /** Las palabras con que la prosa nombra piezas, zonas y diagramas. Cada una es una fuente de regex que admite el plural. */
  vocabulario: {
    /** «diagrama», «diagramas». */
    diagrama: string;
    /** Cómo se escribe el número o identificador de un diagrama («15», «15a», «IV» en un libro; «A3», «A35a» en otro). */
    identificadorDeDiagrama: string;
    /** El identificador y la palabra «diagrama» distinguen mayúsculas de minúsculas (para que «diagrama a1», una casilla, no cuente como mención). */
    diagramaDistingueMayusculas: boolean;
    /** Las piezas que una mención nombra («alfil», «caballos», «peón», «pieza»). */
    piezas: string;
    /** Solo los plurales de `piezas`: «torres en "f1" y "d2"» marca las dos casillas. */
    piezasEnPlural: string;
    /** Los colores de una pieza o un bando, con género y número («blancas», «negro»). */
    colores: string;
    /** Las raíces de «blanco» y «negro», para saber el color que nombra el texto. */
    raizBlanco: string;
    raizNegro: string;
    /** La preposición entre la pieza y su casilla («caballo en "c5"», «peón de "h2"»). */
    ubicacion: string;
    /** Las piezas que dominan una línea o un salto (se muestra su alcance al tocarlas). */
    conAlcance: string;
    /** La palabra de cada pieza (singular, sin plural) y su letra de FEN en minúscula. */
    tipos: Record<string, string>;
    columna: string;
    fila: string;
    diagonal: string;
    peon: string;
    /** «caballo»: para los destinos de caballo («atacado por un caballo desde "c5"»). */
    caballo: string;
    /** Las preposiciones de destino que siguen a «caballo». */
    destino: string;
    /** «la casilla "c5"». */
    casilla: string;
    /** «diagonal (de "g2" a "d5")»: las dos palabras que unen los extremos. */
    de: string;
    a: string;
    /** Las filas con ordinal, de la primera a la octava («séptima fila»). */
    ordinales: readonly string[];
    /** Lo que une una enumeración («"c" y "d"», «a, b y c»). */
    enlace: string;
    /** Lo que une dos casillas de una misma enumeración de piezas («torres en "f1" y "d2"»). */
    enlaceDeCasillas: string;
    /** La conjunción simple entre piezas de una serie («♘d4 o ♗d4»), con las comas. */
    unionDePiezas: string;
    /** Lo que une los números de una mención («diagramas 3 y 4», «165-167», «3, 4»). */
    enlaceDeNumeros: string;
    /** «bloqueado con», «bloquear por»: lo que antecede a una jugada propuesta. */
    proponer: string;
  };

  /** Los nombres accesibles de los botones que los plugins agregan (lo que lee un lector de pantalla). */
  textos: {
    /** «d4: ver la casilla d4 en el tablero». */
    verZona: (mencion: string, que: string) => string;
    /** «caballo “c5”: ver la casilla en el tablero». */
    verCasilla: (mencion: string) => string;
    /** El nombre de una casilla citada con su pieza: «caballo “c5”» (la `cabeza` es «caballo en “» sin la comilla). */
    casillaDePieza: (cabeza: string, casilla: string) => string;
    laCasilla: (casilla: string) => string;
    laColumna: (letra: string) => string;
    lasColumnas: (letras: readonly string[]) => string;
    laFila: (numero: number) => string;
    lasFilas: (numeros: readonly number[]) => string;
    laDiagonal: (desde: string, hasta: string) => string;
    elPeon: (letra: string) => string;
    losPeones: (letras: readonly string[]) => string;
    elAvance: (casillas: readonly string[]) => string;
    laRuta: (casillas: readonly string[]) => string;
  };
}

/** El español de la edición de Antonio Gude: figurinas ♘, comillas altas, «diagrama N». */
export const configEspanol: ConfigLibro = {
  notacion: { letras: 'RDTAC' },
  tipografia: { apertura: '“"«', cierre: '”"»', guiones: '-–' },
  vocabulario: {
    diagrama: 'diagramas?',
    identificadorDeDiagrama: String.raw`\d+[a-z]?|[IVXL]+`,
    diagramaDistingueMayusculas: false,
    piezas: 'alfil(?:es)?|caballos?|torres?|damas?|reyes|rey|peón|peones|pieza',
    piezasEnPlural: 'alfiles|caballos|torres|damas|reyes|peones',
    colores: 'blancos?|blancas?|negros?|negras?',
    raizBlanco: 'blanc',
    raizNegro: 'negr',
    ubicacion: 'en|de',
    conAlcance: 'alfil|caballo|torre|dama',
    tipos: { alfil: 'b', caballo: 'n', torre: 'r', dama: 'q', rey: 'k', peón: 'p' },
    columna: 'columnas?',
    fila: 'filas?',
    diagonal: 'diagonal(?:es)?',
    peon: 'pe[oó]n(?:es)?',
    caballo: 'caballos?',
    destino: 'desde|hasta|hacia',
    casilla: 'la\\s+casilla',
    de: 'de',
    a: 'a',
    ordinales: ['primera', 'segunda', 'tercera', 'cuarta', 'quinta', 'sexta', 'séptima', 'octava'],
    enlace: String.raw`(?:,\s*y\s+|,\s*|\s+y\s+|\s+e\s+|\s+o\s+|\s+u\s+)`,
    enlaceDeCasillas: String.raw`\s+y\s+`,
    unionDePiezas: String.raw`(?:,\s*y|,|y|e|o|u)`,
    enlaceDeNumeros: String.raw`(?:,|y|e|[-–])`,
    proponer: String.raw`bloque\p{L}*\s+(?:con|por)`,
  },
  textos: {
    verZona: (mencion, que) => `${mencion}: ver ${que} en el tablero`,
    verCasilla: (mencion) => `${mencion}: ver la casilla en el tablero`,
    casillaDePieza: (cabeza, casilla) => `${cabeza.slice(0, -1)}“${casilla}”`,
    laCasilla: (c) => `la casilla ${c}`,
    laColumna: (l) => `la columna ${l}`,
    lasColumnas: (l) => `las columnas ${lista(l)}`,
    laFila: (n) => `la fila ${n}`,
    lasFilas: (n) => `las filas ${lista(n.map(String))}`,
    laDiagonal: (d, h) => `la diagonal ${d}-${h}`,
    elPeon: (l) => `el peón ${l}`,
    losPeones: (l) => `los peones ${lista(l)}`,
    elAvance: (c) => `el avance ${c.join('-')}`,
    laRuta: (c) => `la ruta ${c.join('-')}`,
  },
};

function lista(elementos: readonly string[]): string {
  return elementos.length > 1 ? `${elementos.slice(0, -1).join(', ')} y ${elementos.at(-1)}` : (elementos[0] ?? '');
}
