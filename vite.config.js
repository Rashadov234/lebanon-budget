import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // The budget data (about 400 kB) is bundled with the app on purpose, so
    // the page needs no server. This raises Vite's size warning to match.
    chunkSizeWarningLimit: 800,
    // One HTML file per page. Sub pages are served at /share-change/, /biggest-lines/ and /every-line/.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        shareChange: resolve(import.meta.dirname, 'share-change/index.html'),
        biggestLines: resolve(import.meta.dirname, 'biggest-lines/index.html'),
        everyLine: resolve(import.meta.dirname, 'every-line/index.html'),
      },
    },
  },
});
