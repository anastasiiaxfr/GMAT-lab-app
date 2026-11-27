import { defineConfig } from 'astro/config'
import pwa from './scripts/pwa.mjs'

export default defineConfig({
  site: 'https://gmat-lab-i1tvn2s8.wellraven26.chatgpt.site',
  integrations: [pwa()]
})
