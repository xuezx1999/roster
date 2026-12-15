import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // prompt：新 SW 就绪后不自动激活，等待用户点击「新版本可用」提示再 skipWaiting + reload
      registerType: 'prompt',
      manifest: {
        name: 'ROSTER',
        short_name: 'ROSTER',
        description: 'A minimal personal todo list',
        theme_color: '#EFEFEF',
        background_color: '#EFEFEF',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        id: '/',
        start_url: '/app',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        // 字体已自托管（public/fonts/*.woff2），无需运行时缓存外部 CDN
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
      },
    }),
  ],
})
