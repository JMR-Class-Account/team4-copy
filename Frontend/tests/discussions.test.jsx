import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MantineProvider } from '@mantine/core'
import { MemoryRouter } from 'react-router'
import App from '../src/App'
import { AuthProvider } from '../src/auth/AuthContext'

afterEach(() => {
  cleanup()
  localStorage.clear()
  vi.unstubAllGlobals()
})

it('publishes a Markdown post in the selected problem and shows it after reload', async () => {
  const problem = { id: '7', title: 'Two Sum', difficulty: 'easy', description_md: 'Find a pair.' }
  const user = { id: '4', username: 'student' }
  const token = 'a'.repeat(43)
  const posts = []
  localStorage.setItem('team4.session', JSON.stringify({
    token, expires_at: new Date(Date.now() + 3600000).toISOString(),
  }))
  vi.stubGlobal('fetch', vi.fn(async (url, options) => {
    const path = new URL(url).pathname
    let body, status = 200
    if (path === '/api/users/me') body = { user }
    else if (path === '/api/problems/7') body = { problem }
    else if (path === '/api/problems/7/discussions' && options.method === 'POST') {
      expect(options.headers.Authorization).toBe(`Bearer ${token}`)
      const input = JSON.parse(options.body)
      expect(input.category).toBe('solutions')
      const post = { ...input, id: '1', author_id: '4', username: 'student', score: 0, level: 'Newcomer', created_at: new Date().toISOString() }
      posts.push(post)
      status = 201
      body = { post }
    } else if (path === '/api/problems/7/discussions') {
      body = { posts: posts.filter(p => p.category === new URL(url).searchParams.get('category')) }
    } else throw Error(`Unexpected request: ${url}`)
    return { ok: true, status, json: async () => body }
  }))

  function mount(url) {
    return render(<MantineProvider><MemoryRouter initialEntries={[url]}><AuthProvider><App /></AuthProvider></MemoryRouter></MantineProvider>)
  }

  const actor = userEvent.setup()
  const first = mount('/problems/7?tab=discussions')
  await actor.click(await screen.findByRole('tab', { name: 'Solutions' }))
  await actor.click(await screen.findByRole('button', { name: 'New post' }))
  await actor.type(await screen.findByLabelText(/^Title/), 'A simple solution')
  await actor.type(await screen.findByLabelText(/^Post body/), '**A pair**')
  await actor.click(screen.getByRole('tab', { name: 'Preview' }))
  expect(within(screen.getByRole('tabpanel', { name: 'Preview' })).getByText('A pair').tagName).toBe('STRONG')
  await actor.click(screen.getByRole('button', { name: 'Publish post' }))
  expect(await screen.findByRole('heading', { name: 'A simple solution' })).toBeInTheDocument()
  first.unmount()
  mount('/problems/7?tab=discussions&category=solutions')
  expect(await screen.findByRole('heading', { name: 'A simple solution' })).toBeInTheDocument()
  expect(screen.queryByRole('button', { name: 'Upvote' })).not.toBeInTheDocument()
})
