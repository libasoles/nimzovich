/** Un nodo del árbol hast que recorren los plugins (el subconjunto que usan). */
export interface Nodo {
  type: string;
  value?: string;
  tagName?: string;
  name?: string | null;
  properties?: Record<string, unknown>;
  attributes?: { type: string; name?: string; value?: unknown }[];
  children?: Nodo[];
}
