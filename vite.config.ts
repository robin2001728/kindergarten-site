import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function ghPagesSpa(): Plugin {
  let outputDirectory = ''
  let enabled = false

  return {
    name: 'gh-pages-spa',
    apply: 'build',
    configResolved(config) {
      enabled = config.build.outDir === 'dist'
      outputDirectory = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      if (!enabled) return

      const source = path.join(outputDirectory, 'index.html')
      const destination = path.join(outputDirectory, '404.html')
      if (fs.existsSync(source)) {
        fs.copyFileSync(source, destination)
      }
    },
  }
}

export default defineConfig({
  base: process.env.VITE_BASE ?? '/kindergarten-site/',
  plugins: [react(), tailwindcss(), ghPagesSpa()],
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
