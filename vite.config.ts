import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Project site: https://l20260103.github.io/pc-hardware-compare/
// Hash routing keeps deep links working without a Pages 404 rewrite.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/pc-hardware-compare/',
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          recharts: ['recharts'],
        },
      },
    },
  },
})
