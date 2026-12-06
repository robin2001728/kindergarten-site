import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { CheckCircle, WarningCircle, Info } from '@phosphor-icons/react'
import { site } from '../config/site'
import { QrGroup } from './Layout'
import { Reveal } from './ui'
import { buttonClass, cx } from '../lib/cls'
import { useSiteValues } from '../contexts/EditContext'

export type FieldDef = {
  name: string
  label: string
  type: 'text' | 'tel' | 'email' | 'date' | 'month' | 'select' | 'textarea' | 'radio'
  required?: boolean
  options?: string[]
  placeholder?: string
  hint?: string
  /** date 类型：不能早于今天 */
  futureOnly?: boolean
  autoComplete?: string
}
export type FieldGroup = { legend: string; fields: FieldDef[] }

const PHONE_RE = /^(1[3-9]\d{9}|0\d{2,3}\d{7,8})$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function today() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}

function validate(field: FieldDef, raw: string): string | null {
  const value = raw.trim()
  if (field.required && !value) return `请填写${field.label}`
  if (!value) return null
  if (field.type === 'tel' && !PHONE_RE.test(value.replace(/[\s-]/g, ''))) return '手机号格式不对，请填写 11 位手机号或带区号的座机号'
  if (field.type === 'email' && !EMAIL_RE.test(value)) return '邮箱格式不对，请检查是否漏了 @ 或域名'
  if (field.type === 'date' && field.futureOnly && value < today()) return '请选择今天或以后的日期'
  return null
}

const inputClass = (invalid: boolean) =>
  cx(
    'w-full rounded-xl bg-surface px-3 py-3 body-3 text-stone-900 ring-1 ring-inset transition-shadow duration-300 ease-soft placeholder:text-stone-400 focus:ring-2',
    invalid ? 'ring-red-600 focus:ring-red-600' : 'ring-stone-300 focus:ring-brand-700',
  )

type Status = 'idle' | 'submitting' | 'done' | 'not-connected' | 'error'

export function SimpleForm({
  formType,
  groups,
  submitLabel,
  successTitle,
  successText,
}: {
  formType: 'visit' | 'apply' | 'message'
  groups: FieldGroup[]
  submitLabel: string
  successTitle: string
  successText: string
}) {
  const { phone } = useSiteValues()
  const uid = useId()
  const allFields = groups.flatMap((g) => g.fields)
  const [values, setValues] = useState<Record<string, string>>(() => Object.fromEntries(allFields.map((f) => [f.name, ''])))
  const [errors, setErrors] = useState<Record<string, string | null>>({})
  const [agreed, setAgreed] = useState(false)
  const [agreeError, setAgreeError] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [ref, setRef] = useState('')
  const [serverMessage, setServerMessage] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const topRef = useRef<HTMLDivElement>(null)

  // 出现结果卡片时滚到它的位置，避免被悬浮导航挡住或停留在表单底部
  useEffect(() => {
    if (status === 'done' || status === 'not-connected') {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      topRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }
  }, [status])

  const setValue = (name: string, v: string) => {
    setValues((s) => ({ ...s, [name]: v }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: null }))
  }
  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const next = Object.fromEntries(allFields.map((f) => [f.name, validate(f, values[f.name])]))
    setErrors(next)
    setAgreeError(!agreed)
    const firstInvalid = allFields.find((f) => next[f.name])
    if (firstInvalid || !agreed) {
      const id = firstInvalid ? `${uid}-${firstInvalid.name}` : `${uid}-agree`
      document.getElementById(id)?.focus()
      return
    }
    if (!site.formsApi) {
      setStatus('not-connected')
      return
    }
    setStatus('submitting')
    setServerMessage('')
    try {
      const res = await fetch(`${site.formsApi}/${formType}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, agreed, website: honeypot }),
      })
      const body = (await res.json().catch(() => ({}))) as { ref?: string; message?: string; errors?: Record<string, string> }
      if (res.ok && body.ref) {
        setRef(body.ref)
        setStatus('done')
        return
      }
      // 服务端字段错误：显示在对应输入框下面，并聚焦第一个
      if (res.status === 422 && body.errors) {
        const fieldErrs = Object.fromEntries(Object.entries(body.errors).filter(([k]) => k in values))
        setErrors((cur) => ({ ...cur, ...fieldErrs }))
        if (body.errors.agreed) setAgreeError(true)
        const first = allFields.find((f) => fieldErrs[f.name])
        if (first) document.getElementById(`${uid}-${first.name}`)?.focus()
        setStatus('idle')
        return
      }
      setServerMessage(body.message ?? '')
      setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done' || status === 'not-connected') {
    const connected = status === 'done'
    return (
      <div ref={topRef} role="status" className="flex scroll-mt-24 flex-col gap-4 rounded-2xl bg-surface p-6 ring-1 ring-stone-200 ring-inset md:p-10">
        {connected ? (
          <CheckCircle size={40} weight="duotone" className="text-green-700" aria-hidden />
        ) : (
          <Info size={40} weight="duotone" className="text-brand-700" aria-hidden />
        )}
        <h2 className="heading-5">{connected ? successTitle : '信息已填写完整，但暂未发送'}</h2>
        {connected && ref && (
          <p className="body-4 text-stone-900">
            受理编号：<span className="font-mono">{ref}</span>
          </p>
        )}
        <p className="body-3 text-stone-700">
          {connected
            ? successText
            : '网站的提交通道还在接入中，这次填写的信息不会发送给园所。请通过下方电话或招生老师二维码联系我们，给您带来不便很抱歉。'}
        </p>
        <QrGroup className="sm:grid-cols-1" />
        <div className="flex flex-wrap gap-3 pt-2">
          {phone && (
            <a href={`tel:${phone}`} className={buttonClass('primary')}>
              拨打 {phone}
            </a>
          )}
          <Link to="/contact" className={buttonClass(phone ? 'secondary' : 'primary')}>
            查看联系方式与二维码
          </Link>
          <Link to="/" className={buttonClass('ghost')}>
            返回首页
          </Link>
        </div>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-8">
      {/* 防机器人隐藏字段：真人看不到也不会填写 */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          网站
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>
      {groups.map((group, groupIndex) => (
        <Reveal key={group.legend} delay={200 + (groupIndex % 4) * 150}>
        <fieldset className="simple-form-group flex flex-col gap-4">
          <legend className="float-left mb-2 w-full heading-6">{group.legend}</legend>
          {group.fields.map((f) => {
            const id = `${uid}-${f.name}`
            const err = errors[f.name]
            const describedBy = cx(f.hint && `${id}-hint`, err && `${id}-err`) || undefined
            const common = {
              id,
              name: f.name,
              value: values[f.name],
              required: f.required,
              'aria-invalid': !!err,
              'aria-describedby': describedBy,
            }
            return (
              <div key={f.name} className="flex flex-col gap-2">
                {f.type === 'radio' ? (
                  <fieldset className="flex flex-col gap-2" aria-describedby={describedBy}>
                    <legend className="title-4">
                      {f.label}
                      {f.required && <span className="text-brand-800"> （必填）</span>}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {f.options?.map((opt, oi) => {
                        const checked = values[f.name] === opt
                        return (
                          <label
                            key={opt}
                            className={cx(
                              'flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 body-5 ring-1 ring-inset transition-colors duration-300 ease-soft has-[:focus-visible]:ring-2',
                              checked ? 'bg-brand-50 text-brand-900 ring-brand-700' : 'bg-surface ring-stone-300 hover:bg-stone-100',
                            )}
                          >
                            <input
                              type="radio"
                              id={oi === 0 ? id : undefined}
                              name={f.name}
                              value={opt}
                              checked={checked}
                              onChange={() => setValue(f.name, opt)}
                              className="sr-only"
                            />
                            {/* 选中不只靠颜色：显示对勾 */}
                            <span aria-hidden className={cx('caption-3', checked ? 'opacity-100' : 'opacity-0')}>✓</span>
                            {opt}
                          </label>
                        )
                      })}
                    </div>
                  </fieldset>
                ) : (
                  <>
                    <label htmlFor={id} className="title-4">
                      {f.label}
                      {f.required && <span className="text-brand-800"> （必填）</span>}
                    </label>
                    {f.type === 'select' ? (
                      <select {...common} onChange={(e) => setValue(f.name, e.target.value)} className={inputClass(!!err)}>
                        <option value="">请选择</option>
                        {f.options?.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    ) : f.type === 'textarea' ? (
                      <textarea {...common} rows={3} placeholder={f.placeholder} onChange={(e) => setValue(f.name, e.target.value)} className={inputClass(!!err)} />
                    ) : (
                      <input
                        {...common}
                        type={f.type}
                        inputMode={f.type === 'tel' ? 'tel' : undefined}
                        autoComplete={f.autoComplete}
                        min={f.type === 'date' && f.futureOnly ? today() : undefined}
                        placeholder={f.placeholder}
                        onChange={(e) => setValue(f.name, e.target.value)}
                        className={inputClass(!!err)}
                      />
                    )}
                  </>
                )}
                {f.hint && (
                  <p id={`${id}-hint`} className="caption-5 text-stone-500">
                    {f.hint}
                  </p>
                )}
                {err && (
                  <p id={`${id}-err`} className="flex items-center gap-1 caption-4 text-red-700">
                    <WarningCircle size={14} weight="bold" aria-hidden />
                    {err}
                  </p>
                )}
              </div>
            )
          })}
        </fieldset>
        </Reveal>
      ))}

      <Reveal><div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 body-6 text-stone-700">
          <input
            id={`${uid}-agree`}
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked)
              if (e.target.checked) setAgreeError(false)
            }}
            aria-invalid={agreeError}
            className="mt-0.5 size-4 shrink-0 accent-brand-700"
          />
          <span>
            我已阅读并同意<Link to="/privacy" className="text-brand-800 underline underline-offset-2">《隐私政策》</Link>
            ，同意园所使用以上信息与我联系。
          </span>
        </label>
        {agreeError && (
          <p className="flex items-center gap-1 caption-4 text-red-700">
            <WarningCircle size={14} weight="bold" aria-hidden />
            请先勾选同意隐私政策
          </p>
        )}
      </div></Reveal>

      {status === 'error' && <Reveal>
        <p role="alert" className="flex items-center gap-2 rounded-xl bg-red-50 p-3 body-6 text-red-800">
          <WarningCircle size={18} weight="bold" aria-hidden />
          {serverMessage || '提交没有成功，可能是网络问题。请稍后再试，或直接电话联系招生老师。'}
        </p>
      </Reveal>}

      <Reveal><button type="submit" disabled={status === 'submitting'} className={buttonClass('primary', 'self-start')}>
        {status === 'submitting' ? '正在提交' : submitLabel}
      </button></Reveal>
    </form>
  )
}
