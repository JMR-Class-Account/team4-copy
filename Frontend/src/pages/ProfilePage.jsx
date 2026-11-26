import { useState } from 'react'
import { Alert, Anchor, Badge, Button, Container, Group, Loader, Paper, SimpleGrid, Stack, Text, TextInput, Title } from '@mantine/core'
import { Link, useParams } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { apiRequest } from '../lib/api'
import useApiResource from '../lib/useApiResource'

function EditProfile({ profile, onSaved, onCancel }) {
  const [username, setUsername] = useState(profile.username)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await apiRequest(`/api/users/${profile.id}/profile`, { method: 'PATCH', authenticated: true, body: { username } })
      onSaved()
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  return <Paper component="form" onSubmit={submit} withBorder p="md">
    <Stack>
      {error && <Alert color="red" role="alert">{error}</Alert>}
      <TextInput label="Username" description="3–50 letters, digits, or underscores." value={username}
        required maxLength={50} disabled={busy} onChange={e => setUsername(e.target.value)} />
      <Group>
        <Button type="submit" loading={busy}>Save profile</Button>
        <Button variant="default" disabled={busy} onClick={onCancel}>Cancel</Button>
      </Group>
    </Stack>
  </Paper>
}

export default function ProfilePage() {
  const { userId } = useParams()
  return <Profile key={userId} userId={userId} />
}

function Profile({ userId }) {
  const { user, retry } = useAuth()
  const [editing, setEditing] = useState(false)
  const { data, loading, error, refresh } = useApiResource(`/api/users/${encodeURIComponent(userId)}/profile`)
  const profile = data?.profile
  return <Container size="md" py="xl">
    <Stack>
      {loading && <Loader aria-label="Loading profile" />}
      {error && <Alert color="red" role="alert">{error} <Button size="xs" variant="light" onClick={refresh}>Retry</Button></Alert>}
      {profile && <>
        <Group justify="space-between">
          <Group><Title order={1}>{profile.username}</Title><Badge variant="light">{profile.level}</Badge></Group>
          {user?.id === profile.id && !editing && <Button onClick={() => setEditing(true)}>Edit profile</Button>}
        </Group>
        {user?.id === profile.id && editing && <EditProfile profile={profile}
          onCancel={() => setEditing(false)} onSaved={() => { setEditing(false); refresh(); retry() }} />}
        <SimpleGrid cols={{ base: 1, sm: 3 }}>
          {[['Reputation', profile.reputation], ['Problems solved', profile.problems_solved],
            ['Courses finished', profile.courses_finished ?? 'Not available yet']].map(([label, value]) =>
            <Paper key={label} withBorder p="md"><Text size="sm" c="dimmed">{label}</Text><Text fw={700}>{value}</Text></Paper>)}
        </SimpleGrid>
        <Title order={2} size="h3">Badges</Title>
        {profile.badges.length ? <Group>
          {profile.badges.map(badge => <Badge key={badge.name} title={badge.description} size="lg">{badge.icon} {badge.name}</Badge>)}
        </Group> : <Text c="dimmed">No badges earned yet.</Text>}
        <Title order={2} size="h3">Recent submissions</Title>
        {profile.recent_submissions.length ? profile.recent_submissions.map(item =>
          <Paper key={item.id} withBorder p="sm">
            <Group justify="space-between"><Anchor component={Link} to={`/problems/${item.problem_id}`}>{item.title}</Anchor>
              <Text size="sm">{item.language} · {item.status.replaceAll('_', ' ')} · {new Date(item.created_at).toLocaleDateString()}</Text></Group>
          </Paper>) : <Text c="dimmed">No submissions yet.</Text>}
        <Title order={2} size="h3">Recent posts</Title>
        {profile.recent_posts.length ? profile.recent_posts.map(item =>
          <Paper key={item.id} withBorder p="sm">
            <Group justify="space-between"><Anchor component={Link} to={`/problems/${item.problem_id}?tab=discussions&category=${item.category}&post=${item.id}`}>{item.title}</Anchor>
              <Text size="sm" tt="capitalize">{item.category} · {new Date(item.created_at).toLocaleDateString()}</Text></Group>
          </Paper>) : <Text c="dimmed">No discussion posts yet.</Text>}
      </>}
    </Stack>
  </Container>
}
