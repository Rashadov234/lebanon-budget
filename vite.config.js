import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // The budget data (about 400 kB) is bundled with the app on purpose, so
    // the page needs no server. This raises Vite's size warning to match.
    chunkSizeWarningLimit: 800,
  },
});
