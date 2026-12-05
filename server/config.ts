import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

/** 读取项目根目录的 .env（存在时），不覆盖已设置的环境变量 */
const envFile = resolve(import.meta.dirname, '..', '.env')
if (existsSync(envFile)) process.loadEnvFile(envFile)

const env = process.env
const bool = (v: string | undefined) => v === '1' || v === 'true'

export const config = {
  port: Number(env.PORT ?? 8787),
  host: env.HOST ?? '127.0.0.1',
  production: env.NODE_ENV === 'production',
  /** SQLite 文件路径；测试时用 :memory: */
  dbPath: env.DB_PATH ?? resolve(import.meta.dirname, '..', 'data', 'kindergarten.db'),
  /** 前端构建产物目录，生产环境由本服务直接托管 */
  staticDir: resolve(import.meta.dirname, '..', 'dist'),
  /** 部署在 Nginx 等反向代理后面时设为 1，才信任 X-Forwarded-For */
  trustProxy: bool(env.TRUST_PROXY),
  /** 登录 Cookie 是否只走 HTTPS；生产环境默认开启 */
  cookieSecure: env.COOKIE_SECURE ? bool(env.COOKIE_SECURE) : env.NODE_ENV === 'production',
  sessionDays: Number(env.SESSION_DAYS ?? 7),
  mail: {
    host: env.SMTP_HOST ?? '',
    port: Number(env.SMTP_PORT ?? 465),
    secure: env.SMTP_SECURE ? bool(env.SMTP_SECURE) : true,
    user: env.SMTP_USER ?? '',
    pass: env.SMTP_PASS ?? '',
    from: env.MAIL_FROM ?? env.SMTP_USER ?? '',
    /** 收件人，多个用英文逗号分隔 */
    to: env.NOTIFY_TO ?? '',
    /** 邮件里"去后台查看"的链接前缀，如 https://www.example.com */
    siteUrl: env.SITE_URL ?? '',
  },
}

export type Config = typeof config
