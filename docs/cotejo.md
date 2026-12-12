# Cotejo con la edición impresa

La referencia del lector es `mi_sistema.pdf`, de La Casa del Ajedrez, con traducción de Antonio Gude. Usá el [mapa de la edición](../extraccion/mapa.md) para localizar el pasaje. Las páginas del archivo se cuentan desde 1. En el cuerpo del libro, la página del PDF es la impresa más dos. La edición inglesa de Hays, `mi_sistema_hays_1991.pdf`, sirve como segunda fuente cuando la imagen es ambigua o el diagrama contradice la prosa. Su numeración puede ser distinta. Los dos PDF son archivos locales excluidos de Git.

## Antes de cerrar un cambio de contenido

1. **Leé la imagen del PDF.** Cotejá cada pieza por tipo, color y casilla, las ocho filas del tablero y el bando que juega cuando se pueda determinar. En un diagrama partido, revisá cada figura por separado y confirmá a cuál se refiere la prosa. Ampliá la página si un figurín o su color no se distingue. La extracción de texto sirve para encontrar el pasaje.
2. **Cotejá la notación impresa y reproducí las líneas.** Leé visualmente las jugadas y variantes en la página. Reproducilas desde la posición que corresponde y compará las posiciones que el libro ilustra. Revisá la posición con que abre el visor y el destino de los enlaces de la prosa. `pnpm build` valida que las líneas se puedan reproducir. Una jugada legal también puede partir de un tablero mal transcrito.
3. **Resolvé las discrepancias con evidencia.** Si el sitio difiere del impreso por una transcripción incorrecta, restituí la lectura de Gude. Si la imagen y la prosa del PDF se contradicen o un color es ambiguo, cotejá la edición inglesa o la planilla de la partida y comprobá la secuencia. Si las fuentes no permiten decidir, dejá constancia de la duda y conservá la lectura de Gude.
4. **Verificá lo que recibe el lector.** Corré `pnpm test` y `pnpm build`. Si cambia una jugada locutada, regenerá el audio con Jorge y comprobá el botón, el MP3 y las marcas de palabra según [Audio por párrafo](audio-parrafos.md).

## Registro del cotejo

En el archivo de cotejo del capítulo dentro de `extraccion/`, anotá qué páginas, diagramas o partidas revisaste. Para cada discrepancia, indicá el número de diagrama y la figura si corresponde, las páginas impresa y del PDF, qué se leyó en la fuente y en el sitio, qué se corrigió o quedó pendiente y con qué evidencia. Conservá estas notas fuera del texto del capítulo. El [cotejo de los finales](../extraccion/cotejo-capitulo-6.md) muestra cómo registrar diferencias entre el impreso y el visor.

Dos casos ilustran qué comprobar:

- **Diagrama 29, pág. impresa 33, PDF 35.** La imagen de Gude coloca la torre negra en **b8**. El sitio la mostraba en **c8** y las líneas se podían reproducir igual. El cotejo de las casillas detectó el error.
- **Diagrama 63, figura izquierda, págs. impresas 73–74, PDF 75–76.** Gude muestra al rey negro en **c6** y da **1. c5 ♔c7**. La edición de Hays (diagrama 55, pág. impresa 48, PDF 58) confirma esa lectura. El sitio había transcrito **♔e7**. Se restituyó **♔c7** y se verificaron las variantes desde la figura izquierda.
