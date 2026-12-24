import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  assetsInclude: ['**/*.mov', '**/*.MOV', '**/*.JPG', '**/*.JPEG'],
  build: {
    rollupOptions: {
      output: {
        // 輸出純 ASCII 檔名，避免雲端靜態伺服器因中文/空白/括號檔名導致 404
        assetFileNames: 'assets/media-[hash][extname]',
      },
    },
  },
  plugins: [react(), tailwindcss()],
})
