import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // <-- 1. Import the plugin
import path from 'path';

export default defineConfig({
  base: '/mizarstvo-kosi/',
  plugins: [
    react(),
    tailwindcss(), // <-- 2. Add the plugin here
  ],
  server: {
    port: 3000,
    host: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});