import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000, // Můžeš změnit port
    open: true, // Otevře prohlížeč automaticky
  },
})
