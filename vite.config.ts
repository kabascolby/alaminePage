import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Base is '/' for custom domain (aalamine.com)
  // If using GitHub Project Pages, change back to: base: '/alaminePage/'
  base: '/', 
  build: {
    outDir: 'dist',
  }
});