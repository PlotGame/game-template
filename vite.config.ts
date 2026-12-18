import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'plot-production',
      apply: 'build',
      configResolved(config) {
        if (!config.isProduction) {
          throw new Error('Plot builds require production mode. Use npm run dev for local play.')
        }
      },
    },
  ],
  base: './',
  // Keep the Plot SDK notice in production bundles.
  build: { rolldownOptions: { output: { comments: { legal: true } } } },
  // Bind to all network interfaces so phones and other LAN devices can load the game in a Plot party.
  server: { host: true, port: 5173, strictPort: true },
  preview: { host: true },
})
