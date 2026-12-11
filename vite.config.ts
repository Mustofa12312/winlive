import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('framer-motion')) return 'motion-vendor';
          if (id.includes('@dnd-kit')) return 'dnd-vendor';
          if (id.includes('dexie') || id.includes('zustand')) return 'storage-vendor';
          if (id.includes('lucide-react') || id.includes('date-fns') || id.includes('react-hook-form')) {
            return 'ui-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
