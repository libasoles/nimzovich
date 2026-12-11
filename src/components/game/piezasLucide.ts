// Iconos de piezas de Lucide (ISC, https://lucide.dev/icons/chess-king). Todos comparten el viewBox 24×24,
// de modo que a igual tamaño de render las cinco piezas ocupan el mismo cuadro (las torres no destacan).
// Ver public/licenses/lucide.txt.
/** `detalle`: trazo interior que en las negras (rellenas) se dibuja en el color de fondo para que se vea. */
type Nodo = readonly [tag: 'path' | 'circle', attrs: Readonly<Record<string, string>>, detalle?: true];

const BASE = 'M5 20a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z';
const p = (d: string): Nodo => ['path', { d }];
const d = (d: string): Nodo => ['path', { d }, true];
const c = (cx: string, cy: string, r: string): Nodo => ['circle', { cx, cy, r }];

const CUERPO_TORRE = p('m7 18 1-9h8l1 9z');
const TORRE_NEGRA = [
  p(BASE),
  p('M6 2h1v3h4V2h2v3h4V2h1v5a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z'),
  CUERPO_TORRE,
];

const ICONOS = {
  rey: [
    p('M4 20a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z'),
    p('m6.7 18-1-1C4.35 15.682 3 14.09 3 12a5 5 0 0 1 4.95-5c1.584 0 2.7.455 4.05 1.818C13.35 7.455 14.466 7 16.05 7A5 5 0 0 1 21 12c0 2.082-1.359 3.673-2.7 5l-1 1'),
    p('M10 4h4'),
    p('M12 2v6.818'),
  ],
  dama: [
    p('m10.68 5.499-.996 4.982a.65.65 0 01-1.131.295L5.885 7.663'),
    p('m13.32 5.5.995 4.98a.65.65 0 001.131.296l2.668-3.113'),
    p('M20.428 8.952 17.5 18'),
    p('M4 20a2 2 0 012-2h12a2 2 0 012 2v1a1 1 0 01-1 1H5a1 1 0 01-1-1z'),
    p('M6.5 18 3.571 8.952'),
    c('12', '4', '2'),
    c('20', '7', '2'),
    c('4', '7', '2'),
  ],
  peon: [p(BASE), p('m14.5 10 1.5 8'), p('M7 10h10'), p('m8 18 1.5-8'), c('12', '6', '4')],
  torre: [p(BASE), d('M10 2v2'), d('M14 2v2'), p('M6 2v5a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V2'), d('M6 4h12'), CUERPO_TORRE],
  alfil: [
    p(BASE),
    p('M15 18c1.5-.615 3-2.461 3-4.923C18 8.769 14.5 4.462 12 2 9.5 4.462 6 8.77 6 13.077 6 15.539 7.5 17.385 9 18'),
    d('m16 7-2.5 2.5'),
    p('M9 2h6'),
  ],
  caballo: [
    p(BASE),
    p('M16.5 18c1-2 2.5-5 2.5-9a7 7 0 0 0-7-7H6.635a1 1 0 0 0-.768 1.64L7 5l-2.32 5.802a2 2 0 0 0 .95 2.526l2.87 1.456'),
    d('m15 5 1.425-1.425'),
    d('m17 8 1.53-1.53'),
    p('M9.713 12.185 7 18'),
  ],
} as const satisfies Record<string, readonly Nodo[]>;

export type NombrePieza = keyof typeof ICONOS;
export interface Pieza {
  nombre: NombrePieza;
  /** Negras: icono relleno. */
  negra: boolean;
}

const ETIQUETA: Record<NombrePieza, [blanca: string, negra: string]> = {
  rey: ['Rey blanco', 'Rey negro'],
  dama: ['Dama blanca', 'Dama negra'],
  torre: ['Torre blanca', 'Torre negra'],
  alfil: ['Alfil blanco', 'Alfil negro'],
  caballo: ['Caballo blanco', 'Caballo negro'],
  peon: ['Peón blanco', 'Peón negro'],
};

export function atributosSvg(pieza: Pieza) {
  return {
    className: pieza.negra ? 'pieza-icono pieza-icono-negra' : 'pieza-icono',
    viewBox: '0 0 24 24',
    fill: pieza.negra ? 'currentColor' : 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    role: 'img',
    ariaLabel: ETIQUETA[pieza.nombre][pieza.negra ? 1 : 0],
  } as const;
}

export function nodosDePieza(pieza: Pieza): readonly Nodo[] {
  if (pieza.negra && pieza.nombre === 'torre') return TORRE_NEGRA;
  return ICONOS[pieza.nombre];
}
