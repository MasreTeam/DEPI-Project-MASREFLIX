import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Project page on GitHub Pages: https://<user>.github.io/masreflix/
  base: '/masreflix/',
});
