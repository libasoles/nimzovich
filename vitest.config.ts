import { defineConfig } from 'vitest/config';
import { alias, dedupe } from './paquetes.mjs';

export default defineConfig({ resolve: { alias, dedupe } });
