import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project site: https://chuichuan.github.io/kensaeye-web/
export default defineConfig({
  plugins: [react()],
  base: '/kensaeye-web/',
})
