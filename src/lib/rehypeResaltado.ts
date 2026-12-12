interface Nodo {
  type: string;
  tagName?: string;
  name?: string;
  value?: string;
  attributes?: { name?: string; value?: unknown }[];
  properties?: Record<string, unknown>;
  children?: Nodo[];
}

// Una itálica de más de cuatro palabras es una frase que el libro destaca: lleva resaltador celeste.
const MINIMO_DE_PALABRAS = 5;
const TRAZOS = 3;
const TITULOS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'figcaption']);
// Títulos de obras y de capítulos: van en itálica pero no son frases destacadas.
const OBRAS = [
  'Entspricht Dr. Tarrasch',
  'El abandono del centro',
  'La partida de ajedrez hipermoderna',
  'la séptima y octava filas',
  '¿Tiene ‘La partida moderna de ajedrez’',
  'La partida moderna de ajedrez',
  'Nuevos conceptos acerca del ajedrez moderno',
  'Inmortal del Zugzwang',
  'Sydsvenska Dagbladet Snällposten',
  'Neue Wiener Schachzeitung',
  'Neueste Schachnachrichten',
  'Rigaer Rundschau',
  'Mi sistema',
  'Theorie und Praxis der Endspiele',
  'The Chess Player',
  'Chess Studies',
];

function texto(nodo: Nodo): string {
  if (nodo.type === 'text') return nodo.value ?? '';
  return nodo.children?.map(texto).join('') ?? '';
}

// En MDX, <sup> y <a> escritos a mano llegan como nodos JSX, con `name` en vez de `tagName`.
const etiqueta = (nodo: Nodo) => nodo.tagName ?? nodo.name;
const destino = (nodo: Nodo) =>
  String(nodo.properties?.href ?? nodo.attributes?.find(({ name }) => name === 'href')?.value ?? '');

const palabras = (contenido: string) => contenido.split(/\s+/).filter(Boolean).length;
const esObra = (contenido: string) => OBRAS.some((titulo) => contenido.trimStart().startsWith(titulo));

// Las notas al pie empiezan con su llamada (¹, <sup>1</sup>, un enlace a la llamada) o son
// un párrafo entero en itálica que arranca con «1.».
function esNotaAlPie(parrafo: Nodo): boolean {
  const hijos = (parrafo.children ?? []).filter((hijo) => hijo.type !== 'text' || hijo.value?.trim());
  const [primero] = hijos;
  if (!primero) return false;
  if (primero.type === 'text') return /^\s*[¹²³⁴⁵⁶⁷⁸⁹⁰]/.test(primero.value ?? '');
  if (etiqueta(primero) === 'sup') return true;
  if (etiqueta(primero) === 'a' && destino(primero).includes('nota')) return true;
  return hijos.length === 1 && etiqueta(primero) === 'em' && /^\s*\d+\.\s/.test(texto(primero));
}

export default function rehypeResaltado() {
  return (arbol: Nodo) => {
    let resaltados = 0;
    const recorrer = (nodo: Nodo) => {
      if (nodo.tagName && TITULOS.has(nodo.tagName)) return;
      if (nodo.tagName === 'p' && esNotaAlPie(nodo)) return;
      if (nodo.tagName === 'em') {
        const contenido = texto(nodo);
        if (palabras(contenido) >= MINIMO_DE_PALABRAS && !esObra(contenido)) {
          const previas = nodo.properties?.className;
          const clases = Array.isArray(previas) ? previas : previas ? [previas] : [];
          nodo.properties = {
            ...nodo.properties,
            className: [...clases, 'resaltado', `resaltado-${(resaltados++ % TRAZOS) + 1}`],
          };
        }
        return;
      }
      nodo.children?.forEach(recorrer);
    };
    recorrer(arbol);
  };
}
