import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// Static HTML for Render Static Site + Cloudflare Pages.
export default defineConfig({
  site: 'https://enterpriselawncarekc.com',
  output: 'static',
  outDir: 'dist',
  trailingSlash: 'never',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
})
