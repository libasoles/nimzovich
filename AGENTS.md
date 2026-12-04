## Contenido de los capítulos

Los capítulos llevan solo texto, diagramas y partidas del libro de Nimzovich (traducción de Antonio Gude). No agregues nada que la edición impresa no tenga: ni índices de secciones al comienzo del capítulo, ni meta-comentarios, ni paráfrasis editoriales. La interfaz se explica sola. Si delegás contenido a un subagente, incluí esta regla en el prompt.

## Diseño

Antes de crear o modificar una página, un capítulo, un tablero o una partida, leé [Diseño](docs/diseno.md). Ahí están la paleta sacada de la tapa, la tipografía, los tableros y el formato de los capítulos. En resumen: el proyecto se basa en Grau pero tiene identidad propia, con tinta violeta, el degradé de la tapa como único gesto fuerte y tableros de arena y ocre (nunca violetas). No traslades el oro ni el verde de Grau.

## Voz de lectura

Después de la prueba de voces de Microsoft Edge, el usuario eligió **Jorge (México)**, con el identificador `es-MX-JorgeNeural`. Usá esa voz al generar o regenerar los audios de los párrafos, incluidos los de capítulos nuevos. La voz del lector se configura en [vozDeLectura.ts](src/lib/vozDeLectura.ts). Si delegás una tarea de audio a otro agente, incluí esta decisión en el encargo.
