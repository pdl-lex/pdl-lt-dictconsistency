import { defineConfig } from 'vite'
import pkg from './package.json' with { type: 'json' }
import react from '@vitejs/plugin-react'

// Dev-Server proxyt /api auf die FastAPI (uvicorn, Port 8000),
// damit das Frontend ohne CORS-Sonderfälle dieselbe Origin nutzt.
export default defineConfig({
  // Versionsnummer aus package.json (einzige Quelle), s. pdl-lib-design/KONVENTIONEN.md §2
  define: { __APP_VERSION__: JSON.stringify(pkg.version) },
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})
