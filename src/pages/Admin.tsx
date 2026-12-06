import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { useRefreshEditMode } from '../contexts/EditContext'

export function AdminPage() {
  const navigate = useNavigate()
  const refreshEditMode = useRefreshEditMode()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    const data = new FormData(event.currentTarget)
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: data.get('username'), password: data.get('password') }),
      })
      if (!response.ok) throw new Error('用户名或密码不正确。')
      if (await refreshEditMode()) navigate('/')
      else throw new Error('登录未生效，请重试。')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : '登录失败，请重试。')
    } finally { setBusy(false) }
  }

  return <main className="admin-login"><form onSubmit={login}><h1>园所内容管理</h1><label>用户名<input name="username" autoComplete="username" required /></label><label>密码<input name="password" type="password" autoComplete="current-password" required /></label>{error && <p role="alert">{error}</p>}<button type="submit" disabled={busy}>{busy ? '登录中…' : '登录并编辑'}</button></form></main>
}
