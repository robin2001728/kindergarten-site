export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

/* ---------- 按钮（B2：主按钮 8px 纵向、12px 横向内边距；B9：悬停、按下、焦点） ---------- */
const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-[100px] border px-7 py-3.5 button-md whitespace-nowrap transition-[background-color,color,transform,box-shadow] duration-300 ease-soft active:translate-y-1 disabled:cursor-not-allowed disabled:shadow-none'
const buttonVariants = {
  primary: 'border-brand-border bg-brand-700 text-white shadow-[0px_4px_0px_0px_#B26E45] hover:bg-brand-800 hover:-translate-y-0.5 hover:shadow-[0px_5px_0px_0px_#B26E45] disabled:border-stone-300 disabled:bg-stone-300 disabled:text-stone-600 disabled:hover:translate-y-0',
  secondary: 'border-[1.5px] border-ink bg-transparent text-ink shadow-[0_3px_0_#14261D] hover:bg-white hover:-translate-y-0.5',
  ghost: 'border-transparent text-brand-800 hover:bg-brand-50',
}
export type ButtonVariant = keyof typeof buttonVariants

export function buttonClass(variant: ButtonVariant = 'primary', className?: string) {
  return cx(buttonBase, buttonVariants[variant], className)
}
