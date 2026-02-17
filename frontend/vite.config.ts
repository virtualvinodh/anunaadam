import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['images/400p.png', 'fonts/*.ttf'],
      manifest: {
        name: 'Anunaadam',
        short_name: 'Anunaadam',
        description: 'Tamil Transcription Tool',
        theme_color: '#5a77a0',
        icons: [
          {
            src: 'images/400p.png',
            sizes: '400x400',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})
