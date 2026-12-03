import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Configuración de Vite para Jengismart.
// El proxy reenvía /api/* a FastAPI y así el navegador nunca sale de localhost:5173.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (ruta) => ruta.replace(/^\/api/, ''),
      },
    },
  },
})