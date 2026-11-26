import { test, expect } from '@playwright/test'

const token = 'a'.repeat(43)
const user = { id: '1', username: 'UserName', email: 'email@example.com', reputation: 0 }
const password = 'a long test passphrase'

async function mockApi(page, { loginStatus = 200, registerStatus = 201, expiresIn = 3600000, logoutFails = false, meStatus = 200 } = {}) {
  const requests = []
  await page.route('http://localhost:3000/api/**', async route => {
    const request = route.request()
    const path = new URL(request.url()).pathname
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*' } })
    requests.push({ path, method: request.method(), headers: request.headers(), body: request.postDataJSON() })
    let status = 200
    let body = { user }
    if (path.endsWith('/login')) {
      status = loginStatus
      body = status === 200 ? { token, expires_at: new Date(Date.now() + expiresIn).toISOString() } : { error: 'Invalid email or password.' }
    }
    if (path.endsWith('/register')) {
      status = registerStatus
      body = status === 201 ? { user } : { error: 'Username or email already in use.' }
    }
    if (path.endsWith('/me')) { status = meStatus; if (status === 401) body = { error: 'A valid session token is required.' } }
    if (path.endsWith('/logout')) { status = logoutFails ? 503 : 204; body = { error: 'Something went wrong. Please try again.' } }
    await route.fulfill({ status, contentType: 'application/json', body: status === 204 ? undefined : JSON.stringify(body), headers: { 'Access-Control-Allow-Origin': '*' } })
  })
  return requests
}

async function fillLogin(page) {
  await page.getByLabel('Email', { exact: true }).fill(user.email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Log in', exact: true }).click()
}

test('sign up validates inputs, toggles password and returns to login without storing password', async ({ page }) => {
  const requests = await mockApi(page)
  await page.goto('/signup')
  await page.getByRole('button', { name: 'Create account', exact: true }).click()
  await expect(page.getByText('Use 15–128 characters.', { exact: true })).toBeVisible()
  expect(requests).toHaveLength(0)
  await page.getByLabel('Username', { exact: true }).fill(user.username)
  await page.getByLabel('Email', { exact: true }).fill(user.email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Show or hide password' }).click()
  await expect(page.getByLabel('Password', { exact: true })).toHaveAttribute('type', 'text')
  await page.getByRole('button', { name: 'Create account', exact: true }).click()
  await expect(page).toHaveURL(/\/login$/)
  await expect(page.getByRole('status')).toContainText('Account created!')
  await expect(page.getByLabel('Password', { exact: true })).toHaveValue('')
  expect(requests[0].body).toEqual({ username: user.username, email: user.email, password })
  expect(await page.evaluate(() => localStorage.getItem('team4.session'))).toBeNull()
})

test('duplicate account error is shown', async ({ page }) => {
  await mockApi(page, { registerStatus: 409 })
  await page.goto('/signup')
  await page.getByLabel('Username', { exact: true }).fill(user.username)
  await page.getByLabel('Email', { exact: true }).fill(user.email)
  await page.getByLabel('Password', { exact: true }).fill(password)
  await page.getByRole('button', { name: 'Create account', exact: true }).click()
  await expect(page.getByRole('alert')).toContainText('Username or email already in use.')
})

test('wrong password keeps the user on login', async ({ page }) => {
  await mockApi(page, { loginStatus: 401 })
  await page.goto('/login')
  await fillLogin(page)
  await expect(page.getByRole('alert')).toContainText('Invalid email or password.')
  await expect(page).toHaveURL(/\/login$/)
})

test('login returns to previous page, restores on reload, sends bearer and logs out', async ({ page }) => {
  const requests = await mockApi(page)
  await page.goto('/courses?language=python')
  await page.getByRole('link', { name: 'Log in', exact: true }).click()
  await fillLogin(page)
  await expect(page).toHaveURL(/\/courses\?language=python$/)
  await expect(page.getByRole('button', { name: /ken_dinh/ })).toBeVisible()
  await page.reload()
  await page.getByRole('button', { name: /ken_dinh/ }).click()
  await page.getByRole('menuitem', { name: 'Log out' }).click()
  await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible()
  expect(requests.filter(r => r.path.endsWith('/me')).length).toBeGreaterThanOrEqual(2)
  expect(requests.find(r => r.path.endsWith('/logout')).headers.authorization).toBe(`Bearer ${token}`)
  expect(await page.evaluate(() => localStorage.getItem('team4.session'))).toBeNull()
})

test('server rejected session is cleared', async ({ page }) => {
  await mockApi(page, { meStatus: 401 })
  await page.addInitScript(({ token }) => localStorage.setItem('team4.session', JSON.stringify({ token, expires_at: new Date(Date.now() + 3600000).toISOString() })), { token })
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('team4.session'))).toBeNull()
})

test('session expiry updates navbar automatically', async ({ page }) => {
  await mockApi(page, { expiresIn: 1500 })
  await page.goto('/login')
  await fillLogin(page)
  await expect(page.getByRole('button', { name: /ken_dinh/ })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Log in', exact: true })).toBeVisible({ timeout: 5000 })
})

test('network failure has a useful message and allows retry', async ({ page }) => {
  await page.route('http://localhost:3000/api/**', route => route.abort())
  await page.goto('/login')
  await fillLogin(page)
  await expect(page.getByRole('alert')).toContainText('Cannot reach the server.')
  await expect(page.getByRole('button', { name: 'Log in', exact: true })).toBeEnabled()
})

test('failed logout keeps session and reports failure', async ({ page }) => {
  await mockApi(page, { logoutFails: true })
  await page.goto('/login')
  await fillLogin(page)
  await expect(page).toHaveURL('http://localhost:5173/')
  await page.getByRole('button', { name: /ken_dinh/ }).click()
  await page.getByRole('menuitem', { name: 'Log out' }).click()
  await expect(page.getByRole('alert')).toContainText('Something went wrong.')
  expect(await page.evaluate(() => localStorage.getItem('team4.session'))).not.toBeNull()
})

test('mobile layout fits screen', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/signup')
  await expect(page.getByRole('button', { name: 'Create account', exact: true })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
})
