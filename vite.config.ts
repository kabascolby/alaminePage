import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Base must match your GitHub repository name for Project Pages
  // Repo: https://github.com/kabascolby/alaminePage -> Base: '/alaminePage/'
  base: '/alaminePage/', 
  build: {
    outDir: 'dist',
  }
});