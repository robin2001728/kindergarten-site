import nodemailer from 'nodemailer'
import type { Config } from './config.ts'
import { FIELD_LABELS, TYPE_LABEL, type FormType } from './schemas.ts'

export type NewSubmission = { ref: string; type: FormType; createdAt: string; data: Record<string, unknown> }
export type Notifier = (s: NewSubmission) => Promise<void>

export function formatShanghai(iso: string) {
  return new Intl.DateTimeFormat('zh-CN', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
  }).format(new Date(iso))
}

export function buildMail(s: NewSubmission, siteUrl: string) {
  const labels = FIELD_LABELS[s.type]
  const lines = Object.entries(labels)
    .map(([k, label]) => [label, String(s.data[k] ?? '').trim()] as const)
    .filter(([, v]) => v)
    .map(([label, v]) => `${label}：${v}`)
  const who = String(s.data.parentName ?? s.data.name ?? '')
  const subject = `【${TYPE_LABEL[s.type]}】${who} · ${s.ref}`
  const text = [
    `收到一条新的${TYPE_LABEL[s.type]}。`,
    '',
    `受理编号：${s.ref}`,
    `提交时间：${formatShanghai(s.createdAt)}`,
    ...lines,
    '',
    siteUrl ? `去后台处理：${siteUrl.replace(/\/$/, '')}/admin` : '请登录网站管理后台处理。',
    '',
    '此邮件含家长个人信息，请勿转发给无关人员。',
  ].join('\n')
  return { subject, text }
}

export function createNotifier(mail: Config['mail']): Notifier {
  const configured = mail.host && mail.user && mail.pass && mail.to
  if (!configured) {
    return async (s) => {
      console.info(`[mail] 未配置 SMTP，跳过新${TYPE_LABEL[s.type]}通知 ${s.ref}`)
    }
  }
  const transport = nodemailer.createTransport({
    host: mail.host,
    port: mail.port,
    secure: mail.secure,
    auth: { user: mail.user, pass: mail.pass },
  })
  return async (s) => {
    const { subject, text } = buildMail(s, mail.siteUrl)
    await transport.sendMail({ from: mail.from, to: mail.to, subject, text })
  }
}
