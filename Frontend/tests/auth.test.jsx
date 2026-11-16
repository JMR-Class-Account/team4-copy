import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MantineProvider } from '@mantine/core'
import { MemoryRouter, useLocation } from 'react-router'
import App from '../src/App'
import { AuthProvider } from '../src/auth/AuthContext'
import { apiRequest, safeReturnPath } from '../src/lib/api'

const token = 'a'.repeat(43)
const user = { id: '1', username: 'ken_dinh', email: 'ken@example.com' }
const password = 'a long test passphrase'
let loginStatus, registerStatus, meStatus, logoutStatus, lifetime
function Location() { const l = useLocation(); return <span data-testid="location">{l.pathname}{l.search}</span> }
function mount(path = '/login') {
  return render(<MantineProvider><MemoryRouter initialEntries={[path]}><AuthProvider><App /><Location /></AuthProvider></MemoryRouter></MantineProvider>)
}
async function fillLogin() {
  const actor = userEvent.setup()
  await actor.type(screen.getByLabelText('Email', { exact: false }), user.email)
  await actor.type(screen.getByLabelText(/^Password/), password)
  await actor.click(screen.getByRole('button', { name: 'Log in', exact: true }))
  return actor
}
beforeEach(() => {
  localStorage.clear()
  loginStatus = 200; registerStatus = 201; meStatus = 200; logoutStatus = 204; lifetime = 3600000
  vi.stubGlobal('fetch', vi.fn(async (url) => {
    const path = new URL(url).pathname
    let status = 200, data = { user }
    if (path.endsWith('/register')) { status = registerStatus; data = status === 201 ? { user } : { error: 'Username or email already in use.' } }
    if (path.endsWith('/login')) { status = loginStatus; data = status === 200 ? { token, expires_at: new Date(Date.now() + lifetime).toISOString() } : { error: 'Invalid email or password.' } }
    if (path.endsWith('/me')) { status = meStatus; data = status === 200 ? { user } : { error: 'A valid session token is required.' } }
    if (path.endsWith('/logout')) { status = logoutStatus; data = { error: 'Try logout again.' } }
    return { ok: status < 400, status, json: async () => data }
  }))
})
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

describe('authentication flows against the backend contract', () => {
  it('validates signup, toggles visibility, submits and returns to login', async () => {
    mount('/signup')
    const actor = userEvent.setup()
    await actor.click(screen.getByRole('button', { name: 'Create account', exact: true }))
    expect(screen.getByText('Use 15–128 characters.')).toBeInTheDocument()
    expect(fetch).not.toHaveBeenCalled()
    await actor.type(screen.getByLabelText(/^Username/), user.username)
    await actor.type(screen.getByLabelText(/^Email/), user.email)
    await actor.type(screen.getByLabelText(/^Password/), password)
    await actor.click(screen.getByRole('button', { name: 'Show or hide password' }))
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('type', 'text')
    await actor.click(screen.getByRole('button', { name: 'Create account', exact: true }))
    expect(await screen.findByRole('status')).toHaveTextContent('Account created!')
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/login'))
    expect(screen.getByLabelText(/^Password/)).toHaveValue('')
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ username: user.username, email: user.email, password })
    expect(localStorage.getItem('team4.session')).toBeNull()
  })
  it('shows duplicate account errors', async () => {
    registerStatus = 409; mount('/signup')
    const actor = userEvent.setup()
    await actor.type(screen.getByLabelText(/^Username/), user.username)
    await actor.type(screen.getByLabelText(/^Email/), user.email)
    await actor.type(screen.getByLabelText(/^Password/), password)
    await actor.click(screen.getByRole('button', { name: 'Create account', exact: true }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Username or email already in use.')
  })
  it('rejects incorrect credentials without persisting a session', async () => {
    loginStatus = 401; mount(); await fillLogin()
    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password.')
    expect(localStorage.getItem('team4.session')).toBeNull()
  })
  it('returns to previous page, restores session and revokes it on logout', async () => {
    const first = mount('/courses?language=python')
    const actor = userEvent.setup()
    await actor.click(screen.getByRole('link', { name: 'Log in', exact: true }))
    await fillLogin()
    await screen.findByRole('button', { name: /ken_dinh/ })
    await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/courses?language=python'))
    expect(JSON.parse(localStorage.getItem('team4.session')).token).toBe(token)
    first.unmount(); mount('/courses')
    await actor.click(await screen.findByRole('button', { name: /ken_dinh/ }))
    await actor.click(await screen.findByRole('menuitem', { name: 'Log out' }))
    await screen.findByRole('link', { name: 'Log in', exact: true })
    expect(localStorage.getItem('team4.session')).toBeNull()
    const call = fetch.mock.calls.find(([url]) => url.endsWith('/logout'))
    expect(call[1].headers.Authorization).toBe(`Bearer ${token}`)
  })
  it('clears a server-rejected stored session', async () => {
    localStorage.setItem('team4.session', JSON.stringify({ token, expires_at: new Date(Date.now() + lifetime).toISOString() }))
    meStatus = 401; mount('/')
    await screen.findByRole('link', { name: 'Log in', exact: true })
    expect(localStorage.getItem('team4.session')).toBeNull()
  })
  it('expires the navbar session automatically', async () => {
    lifetime = 500; mount(); await fillLogin()
    await screen.findByRole('button', { name: /ken_dinh/ })
    await screen.findByRole('link', { name: 'Log in', exact: true })
    expect(localStorage.getItem('team4.session')).toBeNull()
  })
  it('reports a network error and allows another submit', async () => {
    fetch.mockRejectedValue(new TypeError('Failed to fetch'))
    mount(); await fillLogin()
    expect(await screen.findByRole('alert')).toHaveTextContent('Cannot reach the server.')
    expect(screen.getByRole('button', { name: 'Log in', exact: true })).not.toBeDisabled()
  })
  it('does not pretend logout succeeded when the server fails', async () => {
    logoutStatus = 503; mount(); const actor = await fillLogin()
    await waitFor(() => expect(screen.getByTestId('location').textContent).toBe('/'))
    await actor.click(await screen.findByRole('button', { name: /ken_dinh/ }))
    await actor.click(await screen.findByRole('menuitem', { name: 'Log out' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Try logout again.')
    expect(localStorage.getItem('team4.session')).not.toBeNull()
  })
  it('rejects external and looping return paths', () => {
    for (const path of ['https://example.com', '//example.com', '/\\example.com', '/login', '/signup?x=1']) expect(safeReturnPath(path)).toBe('/')
    expect(safeReturnPath('/courses?q=python')).toBe('/courses?q=python')
  })
  it('does not send protected requests without a valid session', async () => {
    await expect(apiRequest('/api/example', { authenticated: true })).rejects.toMatchObject({ status: 401 })
    expect(fetch).not.toHaveBeenCalled()
  })
})
