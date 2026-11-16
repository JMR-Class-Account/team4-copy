const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '')
const SESSION_KEY = 'team4.session'
export const SESSION_EVENT = 'team4-session-change'

export function readSession() {
  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY))
    return session?.token && Date.parse(session.expires_at) > Date.now() ? session : null
  } catch {
    return null
  }
}

export function saveSession(session) {
  // A storage failure must not silently claim that the login was persisted.
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  window.dispatchEvent(new Event(SESSION_EVENT))
}

export function clearSession() {
  try { localStorage.removeItem(SESSION_KEY) } catch { /* Storage may be disabled. */ }
  window.dispatchEvent(new Event(SESSION_EVENT))
}

export class ApiError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

export async function apiRequest(path, { method = 'GET', body, authenticated = false, token, signal } = {}) {
  const bearer = token || (authenticated ? readSession()?.token : null)
  if (authenticated && !bearer) {
    clearSession()
    throw new ApiError('Your session has expired. Please log in again.', 401)
  }
  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method, signal,
      headers: {
        ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...(bearer ? { Authorization: `Bearer ${bearer}` } : {}),
      },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new ApiError('Cannot reach the server. Check your connection and try again.', 0)
  }
  const data = response.status === 204 ? null : await response.json().catch(() => null)
  if (!response.ok) {
    // Do not clear a newer login because an old request finished late.
    if (response.status === 401 && authenticated && readSession()?.token === bearer) clearSession()
    throw new ApiError(data?.error || 'Something went wrong. Please try again.', response.status)
  }
  return data
}

export function safeReturnPath(from) {
  const path = typeof from === 'string' ? from : from?.pathname && `${from.pathname}${from.search || ''}${from.hash || ''}`
  if (!path || !path.startsWith('/') || path.startsWith('//') || path.includes('\\') || /^\/(login|signup)([/?#]|$)/.test(path)) return '/'
  return path
}
