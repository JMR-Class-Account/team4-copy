import { useState } from 'react'
import { Alert, Avatar, Button, Container, Group, Loader, Menu, Stack, Text } from '@mantine/core'
import { Link, NavLink, useLocation } from 'react-router'
import { useAuth } from '../auth/AuthContext'

const links = [{ label: 'Courses', to: '/courses' }, { label: 'Practice', to: '/problems' }, { label: 'Competitions', to: '/competitions' }]

function Navbar() {
  const location = useLocation()
  const { user, session, loading, error, logout, retry } = useAuth()
  const [busy, setBusy] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const loginState = /^\/(login|signup)$/.test(location.pathname) ? location.state : { from: location.pathname + location.search + location.hash }

  async function handleLogout() {
    setBusy(true); setLogoutError('')
    try { await logout() } catch (error) { setLogoutError(error.message) }
    finally { setBusy(false) }
  }

  return <header style={{ borderBottom: '1px solid var(--mantine-color-default-border)' }}>
    <Container size="lg" py="sm">
      <Group justify="space-between" gap="sm" wrap="wrap">
        <Group gap="xs" wrap="wrap">
          <Button component={Link} to="/" variant="subtle" fw={800}>Team 4</Button>
          {links.map(link => <Button key={link.to} component={NavLink} to={link.to} variant="subtle" size="compact-sm">{link.label}</Button>)}
        </Group>
        <Group gap="xs">
          {loading ? <Loader size="sm" aria-label="Loading account" /> : user ? (
            <Menu position="bottom-end" shadow="md" width={220}>
              <Menu.Target><Button variant="light" leftSection={<Avatar size={24} radius="xl" color="indigo">{user.username.slice(0, 1).toUpperCase()}</Avatar>}>{user.username}</Button></Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>Signed in as {user.username}</Menu.Label>
                <Menu.Item component={Link} to={`/users/${user.id}/profile`}>Profile</Menu.Item>
                <Menu.Item color="red" disabled={busy} onClick={handleLogout}>{busy ? 'Logging out…' : 'Log out'}</Menu.Item>
              </Menu.Dropdown>
            </Menu>
          ) : session ? <Button variant="light" loading={busy} onClick={handleLogout}>Log out</Button> : <>
            <Button component={Link} to="/login" state={loginState} variant="default" size="sm">Log in</Button>
            <Button component={Link} to="/signup" state={loginState} size="sm">Sign up</Button>
          </>}
        </Group>
      </Group>
      {(error || logoutError) && <Alert color="red" mt="sm" role="alert"><Stack gap="xs"><Text size="sm">{logoutError || error}</Text>{error && <Button variant="light" size="xs" onClick={retry}>Retry loading account</Button>}</Stack></Alert>}
    </Container>
  </header>
}
export default Navbar
