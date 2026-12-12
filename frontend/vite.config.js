import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    include: ['store2'],
  },
  build: {
    commonjsOptions: {
      include: [/store2/, /node_modules/],
      transformMixedEsModules: true,
    },
  },
  server: {
    host: true,
    port: 5173,
    allowedHosts: ['winddown.stanfieldweb.dev'],
  },
})