import { useRef, type ElementType, type FocusEvent, type ReactNode } from 'react'
import { useContent, useEditMode } from '../contexts/EditContext'

export function EditableText({
  id,
  fallback,
  as: Tag = 'span',
  className = '',
  htmlId,
  format,
}: {
  id: string
  fallback: string
  as?: ElementType
  className?: string
  htmlId?: string
  format?: (value: string) => ReactNode
}) {
  const [value, setValue] = useContent(id, fallback)
  const editMode = useEditMode()
  const ref = useRef<HTMLElement | null>(null)

  const saveOnBlur = async (event: FocusEvent<HTMLElement>) => {
    const next = event.currentTarget.textContent ?? ''
    if (next === value) return
    try { await setValue(next) } catch {
      if (ref.current) ref.current.textContent = value
    }
  }

  return <Tag
    ref={ref}
    id={htmlId}
    className={`${className}${editMode ? ' editable-text' : ''}`}
    contentEditable={editMode}
    suppressContentEditableWarning
    onBlur={editMode ? saveOnBlur : undefined}
    data-edit-label={editMode ? '点击编辑' : undefined}
  >{format ? format(value) : value}</Tag>
}
