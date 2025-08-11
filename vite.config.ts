import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // ★リポジトリ名が shimisuta-app ならこのまま
  // 後でGitHubに作るリポジトリ名と必ず一致させる
  base: '/shimisuta-app/',
})
