import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // 1. I-import ang path module

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // 2. Sabihin kay Vite na ang `@` ay katumbas ng `src` folder
      '@': path.resolve(__dirname, './src'),
    },
  },
});