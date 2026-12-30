import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Cloudflare Pages はドメインのルートから配信するので base は '/' のまま。
export default defineConfig({
  plugins: [react()],
  base: '/',
})
