import { Hono, type Context } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import { deleteCookie, getCookie, setCookie } from 'hono/cookie'
import { secureHeaders } from 'hono/secure-headers'
import { getConnInfo } from '@hono/node-server/conninfo'
import type { Config } from './config.ts'
import type { Db } from './db.ts'
import { RateLimiter, checkLogin, createSession, deleteSession, getSessionAdmin } from './auth.ts'
import { formatShanghai, type Notifier } from './mail.ts'
import {
  FIELD_LABELS, FORM_TYPES, STATUSES, STATUS_LABEL, TYPE_LABEL, loginSchema, schemas, todayShanghai, updateSchema,
  type FormType, type Status,
} from './schemas.ts'

const COOKIE = 'kg_session'
const PAGE_SIZE = 20
const PREFIX: Record<FormType, string> = { visit: 'V', apply: 'A', message: 'M' }

type Admin = { id: number; username: string }
type Env = { Variables: { admin: Admin } }

export type AppDeps = {
  db: Db
  config: Pick<Config, 'trustProxy' | 'cookieSecure' | 'sessionDays'>
  notify: Notifier
  now?: () => Date
}

type Row = {
  id: number; ref: string; type: FormType; status: Status; name: string; phone: string
  payload: string; note: string; created_at: string; updated_at: string
}

const toItem = (r: Row) => ({
  id: r.id, ref: r.ref, type: r.type, status: r.status, name: r.name, phone: r.phone,
  data: JSON.parse(r.payload) as Record<string, string>, note: r.note, createdAt: r.created_at, updatedAt: r.updated_at,
})

/** zod 错误转成 { 字段: 第一条提示 } */
function fieldErrors(issues: { path: PropertyKey[]; message: string }[]) {
  const out: Record<string, string> = {}
  for (const i of issues) {
    const k = String(i.path[0] ?? '_')
    out[k] ??= i.message
  }
  return out
}

/** CSV 单元格：转义引号，并防止 Excel 把 = + - @ 开头的内容当公式执行 */
export function csvCell(v: unknown) {
  let s = String(v ?? '')
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}

export function createApp({ db, config, notify, now = () => new Date() }: AppDeps) {
  const app = new Hono<Env>()
  const formLimiter = new RateLimiter(5, 10 * 60_000)
  const loginIpLimiter = new RateLimiter(10, 15 * 60_000)
  const loginUserLimiter = new RateLimiter(5, 15 * 60_000)

  const clientIp = (c: Context) => {
    if (config.trustProxy) {
      const fwd = c.req.header('x-forwarded-for')?.split(',')[0]?.trim()
      if (fwd) return fwd
    }
    try {
      return getConnInfo(c).remote.address ?? 'unknown'
    } catch {
      return 'unknown'
    }
  }

  app.use('/api/*', secureHeaders(), bodyLimit({ maxSize: 32 * 1024, onError: (c) => c.json({ ok: false, message: '提交内容过大' }, 413) }))

  /* ---------- 公开：表单提交 ---------- */
  app.post('/api/forms/:type', async (c) => {
    const type = c.req.param('type') as FormType
    if (!FORM_TYPES.includes(type)) return c.json({ ok: false, message: '未知的表单类型' }, 404)
    if (!c.req.header('content-type')?.includes('application/json')) return c.json({ ok: false, message: '请求格式不对' }, 415)

    if (!formLimiter.take(clientIp(c))) {
      return c.json({ ok: false, message: '提交太频繁了，请 10 分钟后再试，或直接电话联系招生老师。' }, 429)
    }

    let body: unknown
    try {
      body = await c.req.json()
    } catch {
      return c.json({ ok: false, message: '请求格式不对' }, 400)
    }

    // 防机器人：隐藏字段有值时假装成功，不入库
    if (body && typeof body === 'object' && 'website' in body && (body as { website?: unknown }).website) {
      return c.json({ ok: true, ref: `${PREFIX[type]}00000000-000` }, 201)
    }

    const parsed = schemas[type].safeParse(body)
    if (!parsed.success) return c.json({ ok: false, message: '有内容需要修改', errors: fieldErrors(parsed.error.issues) }, 422)

    const { agreed: _agreed, website: _website, ...rest } = parsed.data
    const data: Record<string, string> = rest
    const name = String(data.parentName ?? data.name)
    const phone = String(data.phone)
    const ts = now()
    const iso = ts.toISOString()
    const day = todayShanghai(ts).replaceAll('-', '')

    // 受理编号：类型字母 + 上海日期 + 当日序号，如 V20261205-003
    db.exec('BEGIN IMMEDIATE')
    let ref: string
    try {
      const { n } = db.prepare("SELECT COUNT(*) AS n FROM submissions WHERE ref LIKE ?").get(`${PREFIX[type]}${day}-%`) as { n: number }
      ref = `${PREFIX[type]}${day}-${String(n + 1).padStart(3, '0')}`
      db.prepare('INSERT INTO submissions (ref, type, name, phone, payload, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(ref, type, name, phone, JSON.stringify(data), iso, iso)
      db.exec('COMMIT')
    } catch (e) {
      db.exec('ROLLBACK')
      throw e
    }

    notify({ ref, type, createdAt: iso, data }).catch((e) => console.error(`[mail] 通知发送失败 ${ref}:`, e instanceof Error ? e.message : e))
    return c.json({ ok: true, ref }, 201)
  })

  /* ---------- 后台：公共保护 ---------- */
  app.use('/api/admin/*', async (c, next) => {
    c.header('X-Robots-Tag', 'noindex, nofollow')
    c.header('Cache-Control', 'no-store')
    // 防跨站请求：修改类请求如带 Origin，必须与本站一致
    if (c.req.method !== 'GET') {
      const origin = c.req.header('origin')
      if (origin) {
        let host = ''
        try {
          host = new URL(origin).host
        } catch {
          /* 非法 Origin */
        }
        if (host !== c.req.header('host')) return c.json({ ok: false, message: '来源不被允许' }, 403)
      }
    }
    await next()
  })

  app.post('/api/admin/login', async (c) => {
    let body: unknown
    try {
      body = await c.req.json()
    } catch {
      return c.json({ ok: false, message: '请求格式不对' }, 400)
    }
    const parsed = loginSchema.safeParse(body)
    if (!parsed.success) return c.json({ ok: false, message: '请填写账号和密码' }, 422)
    const { username, password } = parsed.data
    const ip = clientIp(c)
    if (!loginIpLimiter.take(ip) || !loginUserLimiter.take(username)) {
      return c.json({ ok: false, message: '尝试次数过多，请 15 分钟后再试' }, 429)
    }
    const admin = checkLogin(db, username, password)
    if (!admin) return c.json({ ok: false, message: '账号或密码不对' }, 401)
    loginUserLimiter.reset(username)
    const { token, expires } = createSession(db, admin.id, config.sessionDays, now())
    setCookie(c, COOKIE, token, { httpOnly: true, sameSite: 'Strict', secure: config.cookieSecure, path: '/api/admin', expires })
    return c.json({ ok: true, username: admin.username })
  })

  app.use('/api/admin/*', async (c, next) => {
    if (c.req.path === '/api/admin/login') return next()
    const admin = getSessionAdmin(db, getCookie(c, COOKIE), now())
    if (!admin) return c.json({ ok: false, message: '请先登录' }, 401)
    c.set('admin', admin)
    await next()
  })

  app.post('/api/admin/logout', (c) => {
    deleteSession(db, getCookie(c, COOKIE))
    deleteCookie(c, COOKIE, { path: '/api/admin' })
    return c.json({ ok: true })
  })

  app.get('/api/admin/me', (c) => c.json({ ok: true, username: c.get('admin').username }))

  /** 按筛选条件拼 WHERE */
  const buildWhere = (q: { type?: string; status?: string; q?: string }) => {
    const where: string[] = []
    const args: string[] = []
    if (q.type && (FORM_TYPES as readonly string[]).includes(q.type)) {
      where.push('type = ?')
      args.push(q.type)
    }
    if (q.status && (STATUSES as readonly string[]).includes(q.status)) {
      where.push('status = ?')
      args.push(q.status)
    }
    const kw = q.q?.trim().slice(0, 50)
    if (kw) {
      const like = `%${kw.replace(/[\\%_]/g, (m) => '\\' + m)}%`
      where.push("(name LIKE ? ESCAPE '\\' OR phone LIKE ? ESCAPE '\\' OR ref LIKE ? ESCAPE '\\')")
      args.push(like, like, like)
    }
    return { sql: where.length ? `WHERE ${where.join(' AND ')}` : '', args }
  }

  app.get('/api/admin/submissions', (c) => {
    const query = c.req.query()
    const page = Math.max(1, Math.floor(Number(query.page) || 1))
    const { sql, args } = buildWhere(query)
    const { total } = db.prepare(`SELECT COUNT(*) AS total FROM submissions ${sql}`).get(...args) as { total: number }
    const rows = db
      .prepare(`SELECT * FROM submissions ${sql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`)
      .all(...args, PAGE_SIZE, (page - 1) * PAGE_SIZE) as Row[]
    const pending = db.prepare("SELECT type, COUNT(*) AS n FROM submissions WHERE status = 'new' GROUP BY type").all() as { type: FormType; n: number }[]
    return c.json({
      ok: true, items: rows.map(toItem), total, page, pageSize: PAGE_SIZE,
      pending: Object.fromEntries(FORM_TYPES.map((t) => [t, pending.find((p) => p.type === t)?.n ?? 0])),
    })
  })

  app.patch('/api/admin/submissions/:id', async (c) => {
    const id = Number(c.req.param('id'))
    if (!Number.isInteger(id) || id <= 0) return c.json({ ok: false, message: '记录不存在' }, 404)
    let body: unknown
    try {
      body = await c.req.json()
    } catch {
      return c.json({ ok: false, message: '请求格式不对' }, 400)
    }
    const parsed = updateSchema.safeParse(body)
    if (!parsed.success) return c.json({ ok: false, message: parsed.error.issues[0]?.message ?? '内容不对' }, 422)
    const cur = db.prepare('SELECT * FROM submissions WHERE id = ?').get(id) as Row | undefined
    if (!cur) return c.json({ ok: false, message: '记录不存在' }, 404)
    const status = parsed.data.status ?? cur.status
    const note = parsed.data.note ?? cur.note
    db.prepare('UPDATE submissions SET status = ?, note = ?, updated_at = ? WHERE id = ?').run(status, note, now().toISOString(), id)
    return c.json({ ok: true, item: toItem(db.prepare('SELECT * FROM submissions WHERE id = ?').get(id) as Row) })
  })

  app.get('/api/admin/export', (c) => {
    const query = c.req.query()
    const type = query.type as FormType
    if (!FORM_TYPES.includes(type)) return c.json({ ok: false, message: '请选择要导出的表单类型' }, 400)
    const { sql, args } = buildWhere(query)
    const rows = db.prepare(`SELECT * FROM submissions ${sql} ORDER BY created_at DESC, id DESC`).all(...args) as Row[]
    const labels = FIELD_LABELS[type]
    const keys = Object.keys(labels)
    const header = ['受理编号', '提交时间', '状态', ...keys.map((k) => labels[k]), '处理备注']
    const lines = [header.map(csvCell).join(',')]
    for (const r of rows) {
      const data = JSON.parse(r.payload) as Record<string, string>
      lines.push([r.ref, formatShanghai(r.created_at), STATUS_LABEL[r.status], ...keys.map((k) => data[k]), r.note].map(csvCell).join(','))
    }
    const file = `${TYPE_LABEL[type]}-${todayShanghai(now())}.csv`
    // 带 BOM，Excel 直接打开不乱码
    return c.body(String.fromCharCode(0xfeff) + lines.join('\r\n'), 200, {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="export.csv"; filename*=UTF-8''${encodeURIComponent(file)}`,
    })
  })

  app.notFound((c) => (c.req.path.startsWith('/api/') ? c.json({ ok: false, message: '接口不存在' }, 404) : c.text('Not Found', 404)))
  app.onError((err, c) => {
    console.error('[server]', err)
    return c.json({ ok: false, message: '服务器出了点问题，请稍后再试' }, 500)
  })

  return app
}
