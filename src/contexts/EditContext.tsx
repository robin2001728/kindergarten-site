import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { PencilSimple } from '@phosphor-icons/react'
import { site } from '../config/site'

type EditContextValue = {
  editMode: boolean
  content: Record<string, string>
  save: (key: string, value: string) => Promise<void>
  refreshEditMode: () => Promise<boolean>
}

const EditContext = createContext<EditContextValue | null>(null)

export function EditProvider({ children }: { children: ReactNode }) {
  const [editMode, setEditMode] = useState(false)
  const [content, setContent] = useState<Record<string, string>>({})

  const refreshEditMode = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/me', { credentials: 'include' })
      const active = response.ok
      setEditMode(active)
      return active
    } catch {
      setEditMode(false)
      return false
    }
  }, [])

  useEffect(() => {
    void refreshEditMode()
    fetch('/api/content', { credentials: 'include' })
      .then((response) => response.ok ? response.json() : {})
      .then((payload: unknown) => {
        const values = typeof payload === 'object' && payload !== null && 'content' in payload
          ? (payload as { content?: unknown }).content
          : payload
        if (typeof values === 'object' && values !== null && !Array.isArray(values)) {
          setContent(values as Record<string, string>)
        }
      })
      .catch(() => {})
  }, [refreshEditMode])

  const save = useCallback(async (key: string, value: string) => {
    const response = await fetch(`/api/content/${encodeURIComponent(key)}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value }),
    })
    if (!response.ok) throw new Error('保存失败，请确认登录状态后重试。')
    setContent((current) => ({ ...current, [key]: value }))
  }, [])

  const value = useMemo(() => ({ editMode, content, save, refreshEditMode }), [editMode, content, save, refreshEditMode])
  return <EditContext.Provider value={value}>{children}{editMode && <EditToolbar />}</EditContext.Provider>
}

function EditToolbar() {
  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' })
    window.location.reload()
  }
  return <div className="edit-toolbar"><span><PencilSimple size={16} weight="bold" aria-hidden />编辑模式</span><button type="button" onClick={logout}>退出编辑</button></div>
}

function useEditContext() {
  const value = useContext(EditContext)
  if (!value) throw new Error('EditProvider is missing')
  return value
}

export function useEditMode() {
  return useEditContext().editMode
}

export function useContent(key: string, fallback: string): [string, (value: string) => Promise<void>] {
  const { content, save } = useEditContext()
  return [content[key] ?? fallback, (value) => save(key, value)]
}

export function useRefreshEditMode() {
  return useEditContext().refreshEditMode
}

export function useSiteValues() {
  const [name] = useContent('site.name', site.name)
  const [phone] = useContent('site.phone', site.phone ?? '')
  const [address] = useContent('site.address', site.address ?? '')
  return { name, phone, address }
}
