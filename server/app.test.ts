import { test } from 'node:test'
import assert from 'node:assert/strict'
import { openDb } from './db.ts'
import { createApp, csvCell } from './app.ts'
import { createAdmin } from './auth.ts'
import type { NewSubmission } from './mail.ts'
import { buildMail } from './mail.ts'

const NOW = new Date('2026-12-05T02:00:00Z') // 上海时间 2026-12-05 10:00

function setup() {
  const db = openDb(':memory:')
  const sent: NewSubmission[] = []
  const app = createApp({
    db,
    config: { trustProxy: true, cookieSecure: false, sessionDays: 7 },
    notify: async (s) => {
      sent.push(s)
    },
    now: () => NOW,
  })
  createAdmin(db, 'teacher', 'correct-horse-battery')
  let ipSeq = 0
  const nextIp = () => `10.0.0.${++ipSeq}`
  const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
    app.request(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json', host: 'localhost', 'x-forwarded-for': nextIp(), ...headers },
      body: JSON.stringify(body),
    })
  return { db, app, sent, post }
}

const visit = (over: Record<string, unknown> = {}) => ({
  parentName: '王女士', phone: '13800138000', childName: '小米', childBirth: '2022-05', classIntent: '小班',
  visitDate: '2026-12-08', visitSlot: '上午', visitors: '2 人', note: '', agreed: true, website: '', ...over,
})

async function login(app: ReturnType<typeof setup>['app']) {
  const res = await app.request('/api/admin/login', {
    method: 'POST',
    headers: { 'content-type': 'application/json', host: 'localhost', 'x-forwarded-for': '10.9.9.9' },
    body: JSON.stringify({ username: 'teacher', password: 'correct-horse-battery' }),
  })
  assert.equal(res.status, 200)
  const cookie = res.headers.get('set-cookie') ?? ''
  assert.match(cookie, /kg_session=/)
  assert.match(cookie, /HttpOnly/)
  assert.match(cookie, /SameSite=Strict/)
  return cookie.split(';')[0]
}

/* ---------- 公开表单 ---------- */
test('预约参观：合法提交入库、返回受理编号、触发通知', async () => {
  const { db, post, sent } = setup()
  const res = await post('/api/forms/visit', visit())
  assert.equal(res.status, 201)
  const body = (await res.json()) as { ok: boolean; ref: string }
  assert.equal(body.ref, 'V20261205-001')
  const row = db.prepare('SELECT * FROM submissions').get() as { name: string; phone: string; payload: string; status: string }
  assert.equal(row.name, '王女士')
  assert.equal(row.status, 'new')
  const payload = JSON.parse(row.payload)
  assert.equal(payload.agreed, undefined, '不保存 agreed')
  assert.equal(payload.website, undefined, '不保存防机器人字段')
  assert.equal(sent.length, 1)
  const second = (await (await post('/api/forms/visit', visit())).json()) as { ref: string }
  assert.equal(second.ref, 'V20261205-002', '当日序号递增')
})

test('校验：手机号、过去日期、未勾选同意都返回 422 和字段提示', async () => {
  const { post, db } = setup()
  const bad = await post('/api/forms/visit', visit({ phone: '123', visitDate: '2026-12-01', agreed: false }))
  assert.equal(bad.status, 422)
  const { errors } = (await bad.json()) as { errors: Record<string, string> }
  assert.match(errors.phone, /手机号格式/)
  assert.match(errors.visitDate, /今天或以后/)
  assert.match(errors.agreed, /隐私政策/)
  const missing = await post('/api/forms/visit', { agreed: true })
  assert.equal(missing.status, 422)
  const e2 = ((await missing.json()) as { errors: Record<string, string> }).errors
  assert.ok(e2.parentName && e2.visitSlot && e2.childBirth)
  // 缺字段、选项不对、超长，提示都必须是中文
  assert.equal(e2.parentName, '请填写家长姓名')
  assert.equal(e2.visitSlot, '请选择参观时段')
  assert.equal(e2.childBirth, '请选择孩子出生年月')
  assert.equal(e2.phone, '请填写手机号')
  const wrongOption = await post('/api/forms/visit', visit({ visitSlot: '晚上', classIntent: '博士班', note: '字'.repeat(501) }))
  const e3 = ((await wrongOption.json()) as { errors: Record<string, string> }).errors
  assert.equal(e3.visitSlot, '请选择参观时段')
  assert.equal(e3.classIntent, '意向班级的选项不对')
  assert.equal(e3.note, '想了解的问题最多 500 个字')
  for (const msg of [...Object.values(e2), ...Object.values(e3)]) assert.doesNotMatch(msg, /[A-Za-z]{4,}/, `提示含英文：${msg}`)
  assert.equal((db.prepare('SELECT COUNT(*) n FROM submissions').get() as { n: number }).n, 0)
})

test('手机号允许空格和横线，入库时去掉', async () => {
  const { post, db } = setup()
  assert.equal((await post('/api/forms/visit', visit({ phone: '138 0013-8000' }))).status, 201)
  assert.equal((db.prepare('SELECT phone FROM submissions').get() as { phone: string }).phone, '13800138000')
})

test('入园报名与留言可以提交，未知类型 404，非 JSON 415', async () => {
  const { post, app } = setup()
  const apply = await post('/api/forms/apply', {
    childName: '小米', gender: '女', birth: '2022-05-01', parentName: '王女士', relation: '母亲', phone: '13800138000',
    term: '2027-09', classIntent: '小班', agreed: true,
  })
  assert.equal(apply.status, 201)
  assert.match(((await apply.json()) as { ref: string }).ref, /^A20261205-001$/)
  const msg = await post('/api/forms/message', { name: '李先生', phone: '13900139000', message: '想问收费', agreed: true })
  assert.equal(msg.status, 201)
  assert.equal((await post('/api/forms/hack', {})).status, 404)
  const form = await app.request('/api/forms/visit', { method: 'POST', headers: { 'content-type': 'text/plain', host: 'localhost' }, body: 'x' })
  assert.equal(form.status, 415)
})

test('防机器人：隐藏字段有值时假装成功但不入库、不通知', async () => {
  const { post, db, sent } = setup()
  const res = await post('/api/forms/visit', visit({ website: 'http://spam' }))
  assert.equal(res.status, 201)
  assert.equal((db.prepare('SELECT COUNT(*) n FROM submissions').get() as { n: number }).n, 0)
  assert.equal(sent.length, 0)
})

test('频率限制：同一 IP 10 分钟内第 6 次提交返回 429', async () => {
  const { post } = setup()
  for (let i = 0; i < 5; i++) assert.equal((await post('/api/forms/visit', visit(), { 'x-forwarded-for': '1.2.3.4' })).status, 201)
  assert.equal((await post('/api/forms/visit', visit(), { 'x-forwarded-for': '1.2.3.4' })).status, 429)
})

/* ---------- 后台 ---------- */
test('后台：未登录 401；密码错误 401；登录后可访问；退出后失效', async () => {
  const { app } = setup()
  assert.equal((await app.request('/api/admin/submissions')).status, 401)
  const wrong = await app.request('/api/admin/login', {
    method: 'POST', headers: { 'content-type': 'application/json', host: 'localhost' },
    body: JSON.stringify({ username: 'teacher', password: 'nope' }),
  })
  assert.equal(wrong.status, 401)
  const nobody = await app.request('/api/admin/login', {
    method: 'POST', headers: { 'content-type': 'application/json', host: 'localhost', 'x-forwarded-for': '10.1.1.1' },
    body: JSON.stringify({ username: 'ghost', password: 'nope' }),
  })
  assert.equal(nobody.status, 401, '账号不存在与密码错误返回同样结果')
  const cookie = await login(app)
  const me = await app.request('/api/admin/me', { headers: { cookie } })
  assert.equal(((await me.json()) as { username: string }).username, 'teacher')
  assert.equal(me.headers.get('x-robots-tag'), 'noindex, nofollow')
  await app.request('/api/admin/logout', { method: 'POST', headers: { cookie, host: 'localhost' } })
  assert.equal((await app.request('/api/admin/me', { headers: { cookie } })).status, 401)
})

test('后台：跨站 Origin 的修改请求被拒绝', async () => {
  const { app } = setup()
  const cookie = await login(app)
  const res = await app.request('/api/admin/logout', { method: 'POST', headers: { cookie, host: 'localhost', origin: 'https://evil.example' } })
  assert.equal(res.status, 403)
})

test('后台：同一账号连续登录失败 5 次后锁定 15 分钟', async () => {
  const { app } = setup()
  const attempt = (i: number) =>
    app.request('/api/admin/login', {
      method: 'POST', headers: { 'content-type': 'application/json', host: 'localhost', 'x-forwarded-for': `10.2.0.${i}` },
      body: JSON.stringify({ username: 'teacher', password: 'wrong' }),
    })
  for (let i = 0; i < 5; i++) assert.equal((await attempt(i)).status, 401)
  assert.equal((await attempt(9)).status, 429)
})

test('后台：列表筛选、搜索、修改状态与备注', async () => {
  const { app, post } = setup()
  await post('/api/forms/visit', visit())
  await post('/api/forms/visit', visit({ parentName: '赵先生', phone: '13700137000' }))
  await post('/api/forms/message', { name: '李先生', phone: '13900139000', message: '你好', agreed: true })
  const cookie = await login(app)
  const list = (await (await app.request('/api/admin/submissions?type=visit', { headers: { cookie } })).json()) as {
    items: { id: number; name: string }[]; total: number; pending: Record<string, number>
  }
  assert.equal(list.total, 2)
  assert.deepEqual(list.pending, { visit: 2, apply: 0, message: 1 })
  const search = (await (await app.request('/api/admin/submissions?q=1370', { headers: { cookie } })).json()) as { total: number }
  assert.equal(search.total, 1)
  const id = list.items[0].id
  const patch = await app.request(`/api/admin/submissions/${id}`, {
    method: 'PATCH', headers: { cookie, host: 'localhost', 'content-type': 'application/json' },
    body: JSON.stringify({ status: 'contacted', note: '已约周一上午' }),
  })
  assert.equal(patch.status, 200)
  const item = ((await patch.json()) as { item: { status: string; note: string } }).item
  assert.equal(item.status, 'contacted')
  assert.equal(item.note, '已约周一上午')
  const badStatus = await app.request(`/api/admin/submissions/${id}`, {
    method: 'PATCH', headers: { cookie, host: 'localhost', 'content-type': 'application/json' }, body: JSON.stringify({ status: 'hacked' }),
  })
  assert.equal(badStatus.status, 422)
})

test('后台：导出 CSV 带 BOM、中文表头，并转义公式', async () => {
  const { app, post } = setup()
  await post('/api/forms/visit', visit({ parentName: '=HYPERLINK("http://x")', note: '他说"好"' }))
  const cookie = await login(app)
  const res = await app.request('/api/admin/export?type=visit', { headers: { cookie } })
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type') ?? '', /text\/csv/)
  const buf = new Uint8Array(await res.arrayBuffer())
  assert.deepEqual([...buf.slice(0, 3)], [0xef, 0xbb, 0xbf], '以 UTF-8 BOM 开头')
  const text = new TextDecoder().decode(buf.slice(3))
  const [header, row] = text.split('\r\n')
  assert.match(header, /"受理编号","提交时间","状态","家长姓名"/)
  assert.match(row, /"'=HYPERLINK\(""http:\/\/x""\)"/)
  assert.match(row, /"他说""好"""/)
  assert.match(row, /"待处理"/)
})

test('csvCell 对各种公式前缀加单引号', () => {
  for (const s of ['=1+1', '+86', '-2', '@SUM(A1)']) assert.equal(csvCell(s), `"'${s.replace(/"/g, '""')}"`)
  assert.equal(csvCell('普通'), '"普通"')
})

test('通知邮件内容：中文字段、受理编号、后台链接', () => {
  const { subject, text } = buildMail(
    { ref: 'V20261205-001', type: 'visit', createdAt: NOW.toISOString(), data: visit() },
    'https://kg.example.com/',
  )
  assert.equal(subject, '【预约参观】王女士 · V20261205-001')
  assert.match(text, /家长姓名：王女士/)
  assert.match(text, /参观日期：2026-12-08/)
  assert.match(text, /https:\/\/kg\.example\.com\/admin/)
  assert.doesNotMatch(text, /agreed|website/)
})
