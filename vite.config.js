import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // The budget data (about 400 kB) is bundled with the app on purpose, so
    // the page needs no server. This raises Vite's size warning to match.
    chunkSizeWarningLimit: 800,
    // One HTML file per page. The sub page is served at /biggest-lines/.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        biggestLines: resolve(import.meta.dirname, 'biggest-lines/index.html'),
      },
    },
  },
});
