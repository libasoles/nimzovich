# Mi sistema

Lector de *Mi sistema* de Aarón Nimzovich, basado en el proyecto Grau. Usa Astro estático, MDX y tableros de Chessground con chessops. [Abrir el lector en GitHub Pages](https://libasoles.github.io/nimzovich/).

```sh
nvm use
pnpm install --frozen-lockfile
pnpm dev
```

El lector se sirve en `http://127.0.0.1:4321`. Para verificar el proyecto, usá `pnpm check`, `pnpm test` y `pnpm build`. El build valida los capítulos y reproduce las jugadas de los ejemplos antes de generar `dist/`.

El índice está en `src/lib/indice.ts`, los capítulos en `src/content/capitulos/` y los diagramas, partidas y variantes en `src/data/ejemplos.ts`. Las jugadas se guardan como SAN, y las posiciones iniciales personalizadas como FEN. Cada capítulo registra páginas impresas, páginas del PDF y los ID de sus ejemplos. Las flechas izquierda y derecha permiten recorrer un ejemplo desde el teclado cuando su tablero o sus controles tienen el foco.

El código reutiliza componentes del proyecto Grau bajo GPL-3.0. El PDF local y la traducción de Antonio Gude pertenecen a la edición fuente. La licencia del código se aplica al software.

GitHub Actions publica el lector en GitHub Pages con cada push a `main`.

El directorio `extraccion/` conserva el mapa de la edición y la transcripción cotejada. Las correcciones de notación incorporadas al lector están documentadas en [el cotejo del piloto](extraccion/cotejo-piloto.md).

En `/voces/` se puede comparar el mismo párrafo con todas las voces en español devueltas por Microsoft Edge. Los botones de los capítulos reproducen los MP3 guardados en `public/audio/`. Para regenerarlos, usá `uv` con acceso a Internet:

```sh
uv run --no-project --with edge-tts scripts/generar-audios.py prueba
pnpm build
uv run --no-project --with edge-tts scripts/generar-audios.py capitulos --voz es-MX-JorgeNeural
pnpm build
```

La voz del lector se configura en `src/lib/vozDeLectura.ts`. Las reglas de locución y la verificación de los MP3 están en [Audio por párrafo](docs/audio-parrafos.md).
