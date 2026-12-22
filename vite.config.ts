import { plotGame } from '@plot.game/sdk/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), plotGame()],
  // Bind to all network interfaces so phones and other LAN devices can load the game in a Plot party.
  server: { host: true, port: 5173, strictPort: true },
  preview: { host: true },
})
