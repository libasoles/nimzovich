import { inicioJugada } from '../../packages/lectura-libro/src/nucleo';

interface MarkdownNode {
  type: string;
  value?: string | undefined;
  ordered?: boolean | null | undefined;
  children?: MarkdownNode[] | undefined;
  position?: { start: { offset?: number | undefined } } | undefined;
}

/** Los números de jugada forman parte del párrafo, aunque Markdown los interprete como una lista. */
export default function remarkChessParagraphs() {
  return (tree: MarkdownNode, file: { value: unknown }) => {
    const source = String(file.value);
    function walk(node: MarkdownNode): void {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        if (child.type !== 'list' || !child.ordered || !child.children?.every((item) => {
          const primero = item.children?.[0];
          return primero?.type === 'paragraph' && inicioJugada.test(primero.children?.[0]?.value ?? '');
        })) {
          walk(child);
          return [child];
        }
        return child.children.flatMap((item) => {
          const bloques = item.children ?? [];
          const inicio = bloques[0]?.children?.[0];
          const offset = item.position?.start.offset;
          const numero = offset === undefined ? undefined : /^(\d+)[.)]\s+/.exec(source.slice(offset))?.[1];
          if (inicio && numero) inicio.value = numero + '. ' + inicio.value;
          return bloques;
        });
      });
    }
    walk(tree);
  };
}
