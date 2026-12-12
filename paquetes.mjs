// Dónde están los paquetes compartidos entre los libros (`rehype-libro-ajedrez`, `widgets-libro-ajedrez`, `lectura-libro`
// y `tablero-libro`). Mientras vivan en esta carpeta se resuelven por alias; el día que pasen al repo `chess-book-tools`
// se borra este archivo y se agregan como dependencias.
import { fileURLToPath } from 'node:url';

export const carpeta = process.env.PAQUETES_LIBRO ?? fileURLToPath(new URL('./packages', import.meta.url));

/** Alias de Vite (Astro y Vitest). Los más específicos primero. */
export const alias = [
  { find: /^widgets-libro-ajedrez\/nucleo$/, replacement: `${carpeta}/widgets-libro-ajedrez/src/nucleo.ts` },
  { find: /^widgets-libro-ajedrez\/boardTheme\.css$/, replacement: `${carpeta}/widgets-libro-ajedrez/src/boardTheme.css` },
  { find: /^widgets-libro-ajedrez$/, replacement: `${carpeta}/widgets-libro-ajedrez/src/index.ts` },
  { find: /^rehype-libro-ajedrez$/, replacement: `${carpeta}/rehype-libro-ajedrez/src/index.ts` },
  { find: /^lectura-libro\/nucleo$/, replacement: `${carpeta}/lectura-libro/src/nucleo.ts` },
  { find: /^lectura-libro\/(Parrafo|ListaNumerada|BarraLectura)\.astro$/, replacement: `${carpeta}/lectura-libro/src/astro/$1.astro` },
  { find: /^lectura-libro\/lectura\.css$/, replacement: `${carpeta}/lectura-libro/src/lectura.css` },
  { find: /^lectura-libro$/, replacement: `${carpeta}/lectura-libro/src/index.ts` },
  { find: /^tablero-libro\/nucleo$/, replacement: `${carpeta}/tablero-libro/src/nucleo.ts` },
  { find: /^tablero-libro$/, replacement: `${carpeta}/tablero-libro/src/index.ts` },
];

/** Dependencias que los paquetes importan y deben salir de ESTE proyecto: dos copias de React romperían los hooks. */
export const dedupe = ['react', 'react-dom', 'chessground', 'chessops'];

export const paquetes = ['widgets-libro-ajedrez', 'rehype-libro-ajedrez', 'lectura-libro', 'tablero-libro'];
