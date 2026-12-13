import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  base: './',
  // Keep the Plot SDK notice in production bundles.
  build: { rolldownOptions: { output: { comments: { legal: true } } } },
  server: { port: 5173, strictPort: true },
})
