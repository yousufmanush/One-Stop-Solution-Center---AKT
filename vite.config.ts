import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Bengali audio fallback (dev server only)
      '/gtts': {
        target: 'https://translate.google.com',
        changeOrigin: true,
        rewrite: (p) => p.replace(/^\/gtts/, '/translate_tts'),
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
          Referer: 'https://translate.google.com/',
        },
      },
    },
  },
})
