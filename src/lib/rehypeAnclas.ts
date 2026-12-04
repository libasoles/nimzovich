interface Nodo {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: Nodo[];
}

function tieneControl(nodo: Nodo): boolean {
  return nodo.tagName === 'a' || nodo.tagName === 'button' || (nodo.children?.some(tieneControl) ?? false);
}

function enlazar(nodo: Nodo): void {
  const id = nodo.properties?.id;
  if (nodo.tagName && /^h[2-6]$/.test(nodo.tagName) && typeof id === 'string' && id && id !== 'footnote-label') {
    const children = nodo.children ?? [];
    const tieneControles = children.some(tieneControl);
    const enlace: Nodo = {
      type: 'element',
      tagName: 'a',
      properties: {
        href: '#' + encodeURIComponent(id),
        dataAnclaTitulo: '',
        ...(tieneControles ? { ariaLabel: 'Enlace a esta sección', className: ['ancla-junto-al-titulo'] } : {}),
      },
      children: tieneControles ? [] : children,
    };
    nodo.children = tieneControles ? [...children, enlace] : [enlace];
    return;
  }
  nodo.children?.forEach(enlazar);
}

export default function rehypeAnclas() {
  return enlazar;
}
