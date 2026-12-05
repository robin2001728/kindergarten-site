import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { serve } from '@hono/node-server'
import { serveStatic } from '@hono/node-server/serve-static'
import { config } from './config.ts'
import { openDb } from './db.ts'
import { createApp } from './app.ts'
import { createNotifier } from './mail.ts'

const db = openDb(config.dbPath)
const app = createApp({ db, config, notify: createNotifier(config.mail) })

// 生产环境：同一个服务托管前端构建产物（dist/），未命中的页面路径回退到 index.html
if (existsSync(config.staticDir)) {
  const indexHtml = join(config.staticDir, 'index.html')
  app.use('/*', serveStatic({ root: config.staticDir }))
  app.get('*', (c) => (c.req.path.startsWith('/api/') ? c.notFound() : c.html(readFileSync(indexHtml, 'utf8'))))
}

const server = serve({ fetch: app.fetch, port: config.port, hostname: config.host }, (info) => {
  console.log(`[server] 已启动 http://${info.address}:${info.port}  数据库：${config.dbPath}`)
  if (!config.mail.host) console.log('[server] 未配置 SMTP，新提交不会发邮件提醒（见 .env.example）')
})

const shutdown = () => {
  server.close()
  db.close()
  process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
