import swc from 'unplugin-swc';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [swc.vite({ module: { type: 'es6' } })],
  test: {
    include: ['test/**/*.e2e-spec.ts'],
    // Valores do PostgreSQL do docker-compose.yml.
    env: {
      DB_HOST: process.env.DB_HOST ?? 'localhost',
      DB_PORT: process.env.DB_PORT ?? '5435',
      DB_USERNAME: process.env.DB_USERNAME ?? 'app',
      DB_PASSWORD: process.env.DB_PASSWORD ?? 'app',
      DB_DATABASE: process.env.DB_DATABASE ?? 'tenant',
      DB_SYNCHRONIZE: 'false',
    },
  },
});
