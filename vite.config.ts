import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    // Si el puerto 3000 está ocupado, avisa y se detiene en lugar de usar otro.
    strictPort: true,
  },
})
