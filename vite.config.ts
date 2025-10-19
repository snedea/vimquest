import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    open: true,
  },
  build: {
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-codemirror': [
            '@uiw/react-codemirror',
            '@codemirror/state',
            '@codemirror/view',
            '@replit/codemirror-vim',
          ],
          'vendor-ui': ['framer-motion', 'lucide-react', 'canvas-confetti'],
        },
      },
    },
  },
  optimizeDeps: {
    include: ['@replit/codemirror-vim'],
  },
});
