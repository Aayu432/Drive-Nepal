import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    // Bind on all interfaces (dual-stack). Without this Vite listens on
    // 127.0.0.1 only, so http://localhost (which resolves to ::1 first on
    // modern browsers) fails with ERR_CONNECTION_REFUSED.
    host: true,
    port: 5175,
  },
})