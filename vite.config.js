import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    historyApiFallback: true,
  },
  preview: {
    historyApiFallback: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor':  ['react', 'react-dom'],
          'tiptap-vendor': [
            '@tiptap/react',
            '@tiptap/starter-kit', '@tiptap/extension-underline',
            '@tiptap/extension-link', '@tiptap/extension-bubble-menu',
            '@tiptap/extension-floating-menu',
          ],
          'pdf-vendor': ['html2canvas', 'jspdf'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
