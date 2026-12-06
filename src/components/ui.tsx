import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ImageSquare, QrCode } from '@phosphor-icons/react'
import { buttonClass, cx, type ButtonVariant } from '../lib/cls'
import { useAppear } from '../hooks/useAppear'

export function ButtonLink({
  to,
  variant = 'primary',
  className,
  children,
}: {
  to: string
  variant?: ButtonVariant
  className?: string
  children: ReactNode
}) {
  const isExternal = /^(tel:|mailto:|https?:)/.test(to)
  if (isExternal) {
    return (
      <a href={to} className={buttonClass(variant, className)}>
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={buttonClass(variant, className)}>
      {children}
    </Link>
  )
}

/* ---------- 占位（B8：缺失事实用明确占位，不编造） ---------- */
export function Placeholder({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex max-w-full items-center rounded-md border border-dashed border-brand-300 bg-brand-50 px-2 py-0.5 caption-4 text-brand-900',
        className,
      )}
    >
      待园所提供：{label}
    </span>
  )
}

/** 有值显示值，没有值显示占位 */
export function Fact({ value, label, className }: { value: string | null | undefined; label: string; className?: string }) {
  return value ? <span className={className}>{value}</span> : <Placeholder label={label} />
}

export function PlaceholderMedia({
  label,
  className,
  ratio = 'aspect-[4/3]',
}: {
  label: string
  className?: string
  ratio?: string
}) {
  return (
    <div
      role="img"
      aria-label={`${label}，待园所提供`}
      className={cx(
        'flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-brand-300 bg-brand-50 p-6 text-center text-brand-900',
        ratio,
        className,
      )}
    >
      <ImageSquare size={32} weight="duotone" aria-hidden />
      <span className="caption-1">{label}</span>
      <span className="caption-5 text-brand-800">待园所提供</span>
    </div>
  )
}

/* Content reveals once as it enters the viewport; delay is expressed in milliseconds. */
export function Reveal({ children, className, delay = 0, rootMargin }: { children: ReactNode; className?: string; delay?: number; rootMargin?: string }) {
  const ref = useAppear<HTMLDivElement>(delay / 1000, rootMargin)
  return <div ref={ref} data-appear="once" className={cx('appear', className)}>{children}</div>
}

/* ---------- 版心与区块标题 ---------- */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('wrap mx-auto w-[calc(100%_-_48px)] max-w-[1200px]', className)}>{children}</div>
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  id,
}: {
  eyebrow?: string
  title: string
  description?: ReactNode
  align?: 'left' | 'center'
  id?: string
}) {
  return (
    <div className={cx('flex max-w-[680px] flex-col gap-3', align === 'center' && 'mx-auto items-center text-center')}>
      {eyebrow && <p className="caption-3 text-brand-800">{eyebrow}</p>}
      <h2 id={id} className="heading-5 md:heading-4">
        {title}
      </h2>
      {description && <p className="body-3 text-stone-600">{description}</p>}
    </div>
  )
}

/* ---------- 二维码（公众号、招生老师；没有素材时空占位） ---------- */
export function QrCard({
  src,
  title,
  note,
  extra,
}: {
  src: string | null
  title: string
  note: string
  extra?: ReactNode
}) {
  return (
    <figure className="flex min-w-0 flex-col items-start gap-3 rounded-2xl bg-surface p-4 text-stone-900 ring-1 ring-stone-200 ring-inset">
      {src ? (
        <img
          src={src}
          alt={`${title}二维码`}
          className="size-28 shrink-0 rounded-lg transition-transform duration-300 ease-soft hover:scale-105"
          width={112}
          height={112}
        />
      ) : (
        <div
          role="img"
          aria-label={`${title}二维码，待园所提供`}
          className="flex size-28 shrink-0 flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-brand-300 bg-brand-50 text-brand-900"
        >
          <QrCode size={28} weight="duotone" aria-hidden />
          <span className="caption-5">二维码待园所提供</span>
        </div>
      )}
      <figcaption className="flex min-w-0 flex-col gap-1">
        <span className="title-3">{title}</span>
        <span className="body-6 text-stone-600">{note}</span>
        {extra}
        {src && <span className="caption-5 text-stone-500 md:hidden">长按图片识别二维码</span>}
      </figcaption>
    </figure>
  )
}
