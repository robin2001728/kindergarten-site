import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/kindergarten-site/',
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    proxy: { '/api': 'http://127.0.0.1:8787' },
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
  optimizeDeps: {
    // 只从网站入口扫描依赖；不扫 design/ 下技能源码和对比稿里的 HTML
    entries: ['index.html'],
  },
})
