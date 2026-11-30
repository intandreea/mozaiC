import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site at https://<user>.github.io/mozaiC/
  base: '/mozaiC/',
  // @yowasp/clang loads its .wasm/.tar files via `new URL('./x', import.meta.url)`;
  // pre-bundling would move the JS away from those files, so leave it alone.
  optimizeDeps: { exclude: ['@yowasp/clang'] },
  worker: { format: 'es' },
  build: { target: 'es2022', chunkSizeWarningLimit: 1000 },
});
