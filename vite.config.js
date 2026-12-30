import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 独自ドメイン（例: shibrams.example.com）や <ユーザー名>.github.io 直下で公開するなら base は '/' のまま。
// https://shibrams.github.io/portal/ のようにリポジトリ名の下で公開するなら '/portal/' に変える。
export default defineConfig({
  plugins: [react()],
  base: '/',
})
