import { createContext, useContext, useEffect, useState } from 'react'
import { apiRequest, clearSession, readSession, saveSession, SESSION_EVENT } from '../lib/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(readSession)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(session))
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const sync = () => setSession(readSession())
    window.addEventListener('storage', sync)
    window.addEventListener(SESSION_EVENT, sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener(SESSION_EVENT, sync)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    setError('')
    setUser(null)
    if (!session) { setLoading(false); return }
    setLoading(true)
    const timer = setTimeout(clearSession, Math.max(0, Date.parse(session.expires_at) - Date.now()))
    apiRequest('/api/users/me', { authenticated: true, token: session.token, signal: controller.signal })
      .then(data => { if (!controller.signal.aborted) setUser(data.user) })
      .catch(error => {
        if (!controller.signal.aborted && error.status !== 401) setError(error.message)
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => { controller.abort(); clearTimeout(timer) }
  }, [session?.token, session?.expires_at, retry])

  async function login(email, password) {
    const nextSession = await apiRequest('/api/users/login', { method: 'POST', body: { email, password } })
    try { saveSession(nextSession) } catch {
      // Revoke a token we cannot persist before reporting failure.
      await apiRequest('/api/users/logout', { method: 'POST', token: nextSession.token }).catch(() => {})
      throw new Error('Please allow browser storage, then log in again.')
    }
  }

  async function logout() {
    try {
      await apiRequest('/api/users/logout', { method: 'POST', authenticated: true })
    } catch (error) {
      if (error.status !== 401) throw error
    }
    clearSession()
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, session, loading, error, login, logout, retry: () => setRetry(n => n + 1) }}>{children}</AuthContext.Provider>
}

export function useAuth() { return useContext(AuthContext) }
