import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    host: true,
  },
  build: {
    assetsInlineLimit: 0, // never inline; always emit files
  },
})
