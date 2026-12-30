import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 独自ドメイン（shibrams.3dcg.love）のルートから配信するので base は '/' のまま。
export default defineConfig({
  plugins: [react()],
  base: '/',
})
