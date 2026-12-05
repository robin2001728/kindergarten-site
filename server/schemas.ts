import { z } from 'zod'

/** 与前端表单（src/pages/Pages.tsx）字段一一对应；前端校验可被绕过，这里是最终把关 */

/** 每条提示都写明是哪个字段，缺字段、类型不对、超长都给中文提示 */
const required = (label: string, max: number) =>
  z.string({ error: `请填写${label}` }).trim().min(1, `请填写${label}`).max(max, `${label}最多 ${max} 个字`)
const optionalText = (label: string, max: number) =>
  z.string({ error: `${label}格式不对` }).trim().max(max, `${label}最多 ${max} 个字`).optional().default('')
const oneOf = <T extends readonly [string, ...string[]]>(label: string, values: T) => z.enum(values, { error: `请选择${label}` })
const optionalOneOf = <T extends readonly [string, ...string[]]>(label: string, values: T) =>
  z.union([z.enum(values), z.literal('')], { error: `${label}的选项不对` }).optional().default('')

export const PHONE_RE = /^(1[3-9]\d{9}|0\d{2,3}\d{7,8})$/
const phone = z
  .string({ error: '请填写手机号' })
  .transform((v) => v.replace(/[\s-]/g, ''))
  .pipe(z.string().regex(PHONE_RE, '手机号格式不对，请填写 11 位手机号或带区号的座机号'))

const month = (label: string) => z.string({ error: `请选择${label}` }).regex(/^\d{4}-(0[1-9]|1[0-2])$/, `请选择${label}`)
const date = (label: string) =>
  z.string({ error: `请选择${label}` }).regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, `请选择${label}`)

/** 上海时区的今天 YYYY-MM-DD */
export function todayShanghai(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Shanghai' }).format(now)
}

const common = {
  /** 隐私同意，必须为 true */
  agreed: z.literal(true, { error: '请先勾选同意隐私政策' }),
  /** 防机器人隐藏字段：真人看不到，必须为空 */
  website: z.string().max(0).optional().default(''),
}

const CLASSES = ['托班', '小班', '中班', '大班'] as const

export const visitSchema = z.object({
  ...common,
  parentName: required('家长姓名', 30),
  phone,
  childName: optionalText('孩子姓名', 30),
  childBirth: month('孩子出生年月'),
  classIntent: optionalOneOf('意向班级', [...CLASSES, '还不确定'] as const),
  visitDate: date('希望参观的日期').refine((d) => d >= todayShanghai(), '请选择今天或以后的日期'),
  visitSlot: oneOf('参观时段', ['上午', '下午'] as const),
  visitors: optionalOneOf('来访人数', ['1 人', '2 人', '3 人', '4 人及以上'] as const),
  note: optionalText('想了解的问题', 500),
})

export const applySchema = z.object({
  ...common,
  childName: required('幼儿姓名', 30),
  gender: oneOf('性别', ['男', '女'] as const),
  birth: date('出生日期'),
  health: optionalText('过敏或健康情况', 500),
  parentName: required('家长姓名', 30),
  relation: oneOf('与幼儿关系', ['父亲', '母亲', '祖父母', '外祖父母', '其他监护人'] as const),
  phone,
  address: optionalText('居住地址', 200),
  term: month('计划入园时间'),
  classIntent: oneOf('意向班级', CLASSES),
  visited: optionalOneOf('是否已参观', ['已参观', '还没有'] as const),
})

export const messageSchema = z.object({
  ...common,
  name: required('您的称呼', 30),
  phone,
  topic: optionalOneOf('问题类型', ['招生入园', '参观预约', '收费', '课程与生活', '其他'] as const),
  message: required('留言内容', 1000),
})

export const FORM_TYPES = ['visit', 'apply', 'message'] as const
export type FormType = (typeof FORM_TYPES)[number]

export const schemas = { visit: visitSchema, apply: applySchema, message: messageSchema } satisfies Record<FormType, z.ZodType>

export const TYPE_LABEL: Record<FormType, string> = { visit: '预约参观', apply: '入园报名', message: '在线留言' }

/** 导出与邮件用的中文字段名（顺序即展示顺序） */
export const FIELD_LABELS: Record<FormType, Record<string, string>> = {
  visit: {
    parentName: '家长姓名', phone: '手机号', childName: '孩子姓名', childBirth: '出生年月', classIntent: '意向班级',
    visitDate: '参观日期', visitSlot: '时段', visitors: '来访人数', note: '想了解的问题',
  },
  apply: {
    childName: '幼儿姓名', gender: '性别', birth: '出生日期', health: '过敏或健康情况', parentName: '家长姓名',
    relation: '与幼儿关系', phone: '手机号', address: '居住地址', term: '计划入园时间', classIntent: '意向班级', visited: '是否已参观',
  },
  message: { name: '称呼', phone: '手机号', topic: '问题类型', message: '留言内容' },
}

export const STATUSES = ['new', 'contacted', 'done', 'closed'] as const
export type Status = (typeof STATUSES)[number]
export const STATUS_LABEL: Record<Status, string> = { new: '待处理', contacted: '已联系', done: '已完成', closed: '已关闭' }

export const updateSchema = z
  .object({
    status: z.enum(STATUSES, { error: '状态不对' }).optional(),
    note: z.string({ error: '备注格式不对' }).trim().max(1000, '备注最多 1000 个字').optional(),
  })
  .refine((v) => v.status !== undefined || v.note !== undefined, '没有要修改的内容')

export const loginSchema = z.object({ username: required('账号', 50), password: z.string().min(1, '请填写密码').max(200) })
