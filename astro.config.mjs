import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// Static HTML for Render Static Site + Cloudflare Pages.
export default defineConfig({
  output: 'static',
  outDir: 'dist',
  trailingSlash: 'never',
  vite: {
    plugins: [tailwindcss()],
  },
})
