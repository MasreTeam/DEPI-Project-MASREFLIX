import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Project page on GitHub Pages: https://masreteam.github.io/DEPI-Project-MASREFLIX/
  base: '/DEPI-Project-MASREFLIX/',
  server: {
    proxy: {
      '/api': { target: 'http://localhost:3001', changeOrigin: true },
    },
  },
});
