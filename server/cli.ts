/**
 * 管理员账号工具
 *   pnpm admin:create <账号>     创建管理员（交互输入密码）
 *   pnpm admin:password <账号>   重置密码（同时让该账号已登录的会话失效）
 *   pnpm admin:list              列出管理员
 * 密码从终端隐藏输入，不经过命令行参数，避免留在 shell 历史里。
 * 非交互环境可用 ADMIN_PASSWORD 环境变量传入。
 */
import { createInterface } from 'node:readline'
import { config } from './config.ts'
import { openDb } from './db.ts'
import { createAdmin, setAdminPassword } from './auth.ts'

function askHidden(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    const out = rl as unknown as { _writeToOutput: (s: string) => void; output: NodeJS.WriteStream }
    let muted = false
    out._writeToOutput = (s: string) => {
      if (!muted || s.includes('\n')) out.output.write(s)
    }
    rl.question(prompt, (answer) => {
      rl.close()
      process.stdout.write('\n')
      resolve(answer)
    })
    muted = true
  })
}

async function readPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD
  const a = await askHidden('输入密码（至少 10 位）：')
  const b = await askHidden('再输入一次：')
  if (a !== b) throw new Error('两次输入的密码不一致')
  return a
}

const [cmd, username] = process.argv.slice(2)
const db = openDb(config.dbPath)

try {
  if (cmd === 'create' && username) {
    createAdmin(db, username, await readPassword())
    console.log(`已创建管理员 ${username}`)
  } else if (cmd === 'password' && username) {
    setAdminPassword(db, username, await readPassword())
    console.log(`已重置 ${username} 的密码，原有登录已失效`)
  } else if (cmd === 'list') {
    const rows = db.prepare('SELECT username, created_at FROM admins ORDER BY id').all() as { username: string; created_at: string }[]
    console.log(rows.length ? rows.map((r) => `${r.username}  创建于 ${r.created_at}`).join('\n') : '还没有管理员')
  } else {
    console.log('用法：pnpm admin:create <账号> | pnpm admin:password <账号> | pnpm admin:list')
    process.exitCode = 1
  }
} catch (e) {
  console.error(e instanceof Error ? (e.message.includes('UNIQUE') ? `账号 ${username} 已存在` : e.message) : e)
  process.exitCode = 1
} finally {
  db.close()
}
