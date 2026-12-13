import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // In development, Vite serves the frontend and forwards /api calls to Express.
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
});
