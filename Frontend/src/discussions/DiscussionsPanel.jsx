import { useState } from 'react'
import { Alert, Anchor, Badge, Button, Group, Loader, Modal, Paper, Select, Stack, Tabs, Text, Title } from '@mantine/core'
import { Link, useLocation, useSearchParams } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { apiRequest } from '../lib/api'
import useApiResource from '../lib/useApiResource'
import Markdown from './Markdown'
import PostEditor from './PostEditor'

function Author({ item }) {
  return <Group gap="xs">
    {item.username ? <Anchor component={Link} to={`/users/${item.author_id}/profile`} size="sm">{item.username}</Anchor>
      : <Text size="sm">Deleted user</Text>}
    {item.username && <Badge variant="light">{item.level}</Badge>}
    <Text component="time" dateTime={item.created_at} size="xs" c="dimmed">{new Date(item.created_at).toLocaleString()}</Text>
  </Group>
}

function LoadStatus({ resource }) {
  if (resource.loading) return <Loader size="sm" aria-label="Loading discussion" />
  if (resource.error) return <Alert color="red" role="alert">
    <Group justify="space-between">{resource.error}<Button variant="light" size="xs" onClick={resource.refresh}>Retry</Button></Group>
  </Alert>
  return null
}

function PostCard({ post, active, user, loginState, open, refresh }) {
  const [revealed, setRevealed] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const owner = user?.id === post.author_id

  async function vote(value) {
    setError('')
    setBusy(true)
    try {
      await apiRequest(`/api/discussions/${post.id}/vote`, {
        method: 'PUT', authenticated: true, body: { vote: post.my_vote === value ? 0 : value },
      })
      refresh()
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  return <Paper withBorder p="md" radius="md">
    <Stack gap="xs">
      <Title order={4}>{post.title}</Title>
      <Author item={post} />
      <Group gap="xs">
        <Text size="sm" fw={700}>Score {post.score}</Text>
        {user && !owner && <>
          <Button size="compact-xs" variant={post.my_vote === 1 ? 'filled' : 'default'} aria-pressed={post.my_vote === 1}
            onClick={() => vote(1)} disabled={busy}>Upvote</Button>
          <Button size="compact-xs" variant={post.my_vote === -1 ? 'filled' : 'default'} aria-pressed={post.my_vote === -1}
            onClick={() => vote(-1)} disabled={busy}>Downvote</Button>
        </>}
      </Group>
      {error && <Alert color="red" role="alert">{error}</Alert>}
      {post.collapsed && !revealed ? <Group>
        <Text c="dimmed" size="sm">This post has a low score.</Text>
        <Button variant="light" size="xs" onClick={() => setRevealed(true)}>Show anyway</Button>
      </Group> : <>
        <Markdown>{post.content_md}</Markdown>
        <Group>
          <Button variant="subtle" size="xs" onClick={open}>{active ? 'Close discussion' : 'View discussion'}</Button>
          {!user && <Anchor component={Link} to="/login" state={loginState} size="sm">Log in to vote or reply</Anchor>}
        </Group>
      </>}
    </Stack>
  </Paper>
}

function PostDetail({ id, problemId, session, user, refreshList, close, standalone, loginState }) {
  const path = `/api/discussions/${id}`
  const detail = useApiResource(path, session?.token)
  const [mode, setMode] = useState('')
  const [expanded, setExpanded] = useState(false)
  const [confirm, setConfirm] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const post = detail.data?.post
  const owner = user?.id === post?.author_id

  async function save(body) {
    const editing = mode === 'edit'
    await apiRequest(editing ? path : `${path}/replies`, {
      method: editing ? 'PATCH' : 'POST', body, authenticated: true,
    })
    if (editing) refreshList()
    setMode('')
    detail.refresh()
  }

  async function remove() {
    setBusy(true)
    setError('')
    try {
      await apiRequest(path, { method: 'DELETE', authenticated: true })
      close()
      refreshList()
    } catch (failure) {
      setError(failure.message)
      setBusy(false)
    }
  }

  if (!post) return <LoadStatus resource={detail} />
  if (post.problem_id !== problemId) return <Alert color="red" role="alert">Discussion not found for this problem.</Alert>
  if (standalone && !expanded) return <PostCard post={post} user={user} loginState={loginState}
    open={() => setExpanded(true)} refresh={() => { detail.refresh(); refreshList() }} />
  return <Paper withBorder p="md" radius="md">
    <Stack>
      <Group justify="space-between">
        <Title order={4}>Replies to {post.title}</Title>
        {standalone && <Button variant="subtle" size="xs" onClick={() => setExpanded(false)}>Close replies</Button>}
        {user && !mode && <Group gap="xs">
          <Button size="xs" variant="light" onClick={() => setMode('reply')}>Reply</Button>
          {owner && <Button size="xs" variant="light" onClick={() => setMode('edit')}>Edit</Button>}
          {(owner || user.role === 'admin') && <Button size="xs" color="red" variant="light" onClick={() => { setError(''); setConfirm(true) }}>Delete</Button>}
        </Group>}
      </Group>
      {user && mode && <PostEditor key={mode} mode={mode} post={mode === 'edit' ? post : null} onSave={save} onCancel={() => setMode('')} />}
      {detail.data.replies.length === 0 && <Text c="dimmed" size="sm">No replies yet.</Text>}
      {detail.data.replies.map(reply => <Paper key={reply.id} withBorder p="sm">
        <Stack gap="xs"><Author item={reply} /><Markdown>{reply.content_md}</Markdown></Stack>
      </Paper>)}
    </Stack>
    <Modal opened={confirm} onClose={() => { if (!busy) setConfirm(false) }} title="Delete this post?">
      <Stack>
        <Text size="sm">This also removes the replies and votes on the post.</Text>
        {error && <Alert role="alert" color="red">{error}</Alert>}
        <Group justify="flex-end">
          <Button variant="default" disabled={busy} onClick={() => setConfirm(false)}>Cancel</Button>
          <Button color="red" loading={busy} onClick={remove}>Delete post</Button>
        </Group>
      </Stack>
    </Modal>
  </Paper>
}

export default function DiscussionsPanel({ problemId, initialPostId = null }) {
  const { user, session } = useAuth()
  const location = useLocation()
  const loginState = { from: location.pathname + location.search + location.hash }
  const [search, setSearch] = useSearchParams()
  const selectedCategory = search.get('category')
  const category = ['general', 'solutions', 'bugs'].includes(selectedCategory) ? selectedCategory : 'general'

  function changeCategory(value) {
    if (!value || value === category) return
    const next = new URLSearchParams(search)
    next.set('category', value)
    next.delete('post')
    setSearch(next, { replace: true })
    changePage(0)
    setCreating(false)
  }
  const [sort, setSort] = useState('newest')
  const [offset, setOffset] = useState(0)
  const [creating, setCreating] = useState(false)
  const [openId, setOpenId] = useState(null)
  const [linkedId, setLinkedId] = useState(initialPostId)
  const path = `/api/problems/${problemId}/discussions`
  const list = useApiResource(`${path}?category=${category}&sort=${sort}&offset=${offset}`, session?.token)

  function changePage(next) {
    setOffset(next)
    setOpenId(null)
    setLinkedId(null)
  }

  async function publish(body) {
    await apiRequest(path, { method: 'POST', authenticated: true, body: { ...body, category } })
    setCreating(false)
    setSort('newest')
    changePage(0)
    list.refresh()
  }

  return <Stack gap="md">
    <Tabs value={category} onChange={changeCategory}>
      <Tabs.List>
        <Tabs.Tab value="general">General</Tabs.Tab>
        <Tabs.Tab value="solutions">Solutions</Tabs.Tab>
        <Tabs.Tab value="bugs">Bugs</Tabs.Tab>
      </Tabs.List>
    </Tabs>
    <Group align="flex-end" justify="space-between">
      <Select label="Sort by" allowDeselect={false} value={sort}
        onChange={value => { setSort(value); changePage(0) }}
        data={[{ value: 'newest', label: 'Newest' }, { value: 'top', label: 'Top' }]} />
      {user ? <Button onClick={() => setCreating(true)} disabled={creating}>New post</Button>
        : <Button component={Link} to="/login" state={loginState} variant="light">Log in to post</Button>}
    </Group>
    {user && creating && <PostEditor mode="new" onSave={publish} onCancel={() => setCreating(false)} />}
    <LoadStatus resource={list} />
    {!linkedId && list.data?.posts.length === 0 && <Text c="dimmed">No posts on this page.</Text>}
    {list.data?.posts.filter(post => post.id !== linkedId).map(post => <Stack key={post.id} gap="xs">
      <PostCard post={post} user={user} loginState={loginState} active={openId === post.id}
        open={() => setOpenId(openId === post.id ? null : post.id)} refresh={list.refresh} />
      {openId === post.id && <PostDetail id={post.id} problemId={problemId} session={session} user={user} refreshList={list.refresh} close={() => setOpenId(null)} />}
    </Stack>)}
    {linkedId && list.data &&
      <PostDetail key={linkedId} id={linkedId} problemId={problemId} session={session} user={user} loginState={loginState}
        standalone refreshList={list.refresh} close={() => setLinkedId(null)} />}
    {(offset > 0 || list.data?.next_offset != null) && <Group>
      <Button variant="default" disabled={!offset || list.loading} onClick={() => changePage(Math.max(0, offset - 20))}>Previous</Button>
      <Button variant="default" disabled={list.data?.next_offset == null} onClick={() => changePage(list.data.next_offset)}>Next</Button>
    </Group>}
  </Stack>
}
