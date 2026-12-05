import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'
import type { Db } from './db.ts'

/* ---------- 密码：scrypt 加盐，格式 scrypt$N$r$p$salt$hash ---------- */
const N = 16384, R = 8, P = 1, KEYLEN = 64

export function hashPassword(password: string) {
  const salt = randomBytes(16)
  const hash = scryptSync(password, salt, KEYLEN, { N, r: R, p: P })
  return ['scrypt', N, R, P, salt.toString('base64'), hash.toString('base64')].join('$')
}

export function verifyPassword(password: string, stored: string) {
  const [alg, n, r, p, saltB64, hashB64] = stored.split('$')
  if (alg !== 'scrypt' || !saltB64 || !hashB64) return false
  const expected = Buffer.from(hashB64, 'base64')
  const actual = scryptSync(password, Buffer.from(saltB64, 'base64'), expected.length, { N: Number(n), r: Number(r), p: Number(p) })
  return timingSafeEqual(actual, expected)
}

/** 账号不存在时也跑一次哈希，避免通过响应时间判断账号是否存在 */
const DUMMY_HASH = hashPassword(randomBytes(8).toString('hex'))

/* ---------- 管理员 ---------- */
export function createAdmin(db: Db, username: string, password: string) {
  if (password.length < 10) throw new Error('密码至少 10 位')
  db.prepare('INSERT INTO admins (username, pass_hash, created_at) VALUES (?, ?, ?)').run(username, hashPassword(password), new Date().toISOString())
}

export function setAdminPassword(db: Db, username: string, password: string) {
  if (password.length < 10) throw new Error('密码至少 10 位')
  const r = db.prepare('UPDATE admins SET pass_hash = ? WHERE username = ?').run(hashPassword(password), username)
  if (r.changes === 0) throw new Error(`账号 ${username} 不存在`)
  // 改密码后让该账号所有已登录会话失效
  db.prepare('DELETE FROM sessions WHERE admin_id = (SELECT id FROM admins WHERE username = ?)').run(username)
}

export function checkLogin(db: Db, username: string, password: string): { id: number; username: string } | null {
  const row = db.prepare('SELECT id, username, pass_hash FROM admins WHERE username = ?').get(username) as
    | { id: number; username: string; pass_hash: string }
    | undefined
  if (!row) {
    verifyPassword(password, DUMMY_HASH)
    return null
  }
  return verifyPassword(password, row.pass_hash) ? { id: row.id, username: row.username } : null
}

/* ---------- 会话：Cookie 里放随机令牌，库里只存它的 SHA-256 ---------- */
const sha256 = (s: string) => createHash('sha256').update(s).digest('hex')

export function createSession(db: Db, adminId: number, days: number, now = new Date()) {
  const token = randomBytes(32).toString('base64url')
  const expires = new Date(now.getTime() + days * 864e5)
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now.toISOString())
  db.prepare('INSERT INTO sessions (token_hash, admin_id, expires_at) VALUES (?, ?, ?)').run(sha256(token), adminId, expires.toISOString())
  return { token, expires }
}

export function getSessionAdmin(db: Db, token: string | undefined, now = new Date()) {
  if (!token) return null
  const row = db
    .prepare('SELECT a.id, a.username FROM sessions s JOIN admins a ON a.id = s.admin_id WHERE s.token_hash = ? AND s.expires_at > ?')
    .get(sha256(token), now.toISOString()) as { id: number; username: string } | undefined
  return row ?? null
}

export function deleteSession(db: Db, token: string | undefined) {
  if (token) db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(sha256(token))
}

/* ---------- 频率限制（内存，单进程部署足够） ---------- */
export class RateLimiter {
  private hits = new Map<string, number[]>()
  private limit: number
  private windowMs: number
  constructor(limit: number, windowMs: number) {
    this.limit = limit
    this.windowMs = windowMs
  }

  /** 记一次，超过限制返回 false */
  take(key: string, now = Date.now()) {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs)
    if (recent.length >= this.limit) {
      this.hits.set(key, recent)
      return false
    }
    recent.push(now)
    this.hits.set(key, recent)
    if (this.hits.size > 10000) this.prune(now)
    return true
  }

  reset(key: string) {
    this.hits.delete(key)
  }

  private prune(now: number) {
    for (const [k, v] of this.hits) if (v.every((t) => now - t >= this.windowMs)) this.hits.delete(k)
  }
}
