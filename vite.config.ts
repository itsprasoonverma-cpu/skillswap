import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  /*
    GitHub Pages serves a repository from a sub-path, for example /skillswap/.
    Set VITE_BASE=/skillswap/ in that build, so assets and links use the same
    prefix. The default is the site root.
  */
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss(), cloudflare()],
  server: { port: 5360, strictPort: false },
})
