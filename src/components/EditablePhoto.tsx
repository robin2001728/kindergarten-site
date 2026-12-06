import { useRef, type ReactNode } from 'react'
import { useContent, useEditMode } from '../contexts/EditContext'

export function EditablePhoto({
  id,
  fallback,
  className = '',
}: {
  id: string
  fallback: ReactNode
  className?: string
}) {
  const [url, setUrl] = useContent(id, '')
  const editMode = useEditMode()
  const input = useRef<HTMLInputElement>(null)
  const imageClass = `${className}${editMode ? ' editable-photo' : ''}`

  const upload = async (file?: File) => {
    if (!file) return
    const form = new FormData()
    form.append('file', file)
    const response = await fetch(`/api/upload/${encodeURIComponent(id)}`, { method: 'POST', credentials: 'include', body: form })
    if (!response.ok) return
    const result = await response.json() as { url?: string }
    if (result.url) await setUrl(result.url)
  }

  const media = url ? <img src={url} alt="" className={imageClass} /> : fallback
  if (!editMode) return media
  return <div className="editable-photo-wrap" onClick={(event) => { event.stopPropagation(); input.current?.click() }}>
    {media}<span className="editable-photo-hint">点击更换图片</span><input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(event) => { void upload(event.currentTarget.files?.[0]); event.currentTarget.value = '' }} />
  </div>
}
