import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Project page on GitHub Pages: https://<user>.github.io/masreflix/
  base: '/masreflix/',
});
