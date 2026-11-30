
import { useState } from 'react'
import {
  Alert,
  Avatar,
  Burger,
  Button,
  Container,
  Divider,
  Drawer,
  Group,
  Loader,
  Menu,
  Stack,
  Text,
  useMantineColorScheme,
} from '@mantine/core'

import { Link, NavLink, useLocation } from 'react-router'
import { useAuth } from '../auth/AuthContext'

const links = [
  {
    label: 'Courses',
    to: '/courses',
    items: [
      { label: 'Browse All Courses', to: '/courses' },
      { label: 'My Courses', to: '/courses/my-courses' },
      { label: 'Popular Courses', to: '/courses/popular' },
    ],
  },
  {
    label: 'Practice',
    to: '/practice',
    items: [
      { label: 'Practice Problems', to: '/practice' },
      { label: 'My Progress', to: '/practice/progress' },
      { label: 'Daily Challenges', to: '/practice/challenges' },
    ],
  },
  {
    label: 'Competitions',
    to: '/competitions',
    items: [
      { label: 'All Competitions', to: '/competitions' },
      { label: 'Leaderboard', to: '/competitions/leaderboard' },
      { label: 'Upcoming Events', to: '/competitions/upcoming' },
    ],
  },
]

function Navbar() {
  const location = useLocation()
  const { user, session, loading, error, logout, retry } = useAuth()

  const [busy, setBusy] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const [opened, setOpened] = useState(false)

  // Light / Dark mode
  const { colorScheme, toggleColorScheme } = useMantineColorScheme()
  const isDark = colorScheme === 'dark'

  const loginState = /^\/(login|signup)$/.test(location.pathname)
    ? location.state
    : {
        from:
          location.pathname +
          location.search +
          location.hash,
      }

  async function handleLogout() {
    setBusy(true)
    setLogoutError('')

    try {
      await logout()
      setOpened(false)
    } catch (error) {
      setLogoutError(error.message)
    } finally {
      setBusy(false)
    }
  }

  function closeMenu() {
    setOpened(false)
  }

  // Reusable navigation links
  
function NavigationLinks({ vertical = false }) {
  return (
    <Group
      gap="xs"
      wrap="wrap"
      style={vertical ? { alignItems: 'stretch' } : undefined}
    >
      {links.map((link) => (
        <Menu
          key={link.to}
          trigger={vertical ? 'click' : 'hover'}
          openDelay={150}
          closeDelay={300}
          position="bottom-start"
          shadow="md"
          width={200}
        >
          <Menu.Target>
            <Button
              variant="subtle"
              color="green"
              c={isDark ? '#FFFFFF' : '#000000'}
              size="compact-sm"
              fullWidth={vertical}
              rightSection="⌄"
            >
              {link.label}
            </Button>
          </Menu.Target>

          <Menu.Dropdown>
            {link.items.map((item) => (
              <Menu.Item
                key={item.to}
                component={Link}
                to={item.to}
                onClick={closeMenu}
              >
                {item.label}
              </Menu.Item>
            ))}
          </Menu.Dropdown>
        </Menu>
      ))}
    </Group>
  )
}


  // Reusable authentication controls
  function AuthControls() {
    return (
      <>
        {loading ? (
          <Loader size="sm" aria-label="Loading account" />
        ) : user ? (
          <Menu position="bottom-end" shadow="md" width={220}>
            <Menu.Target>
              <Button
                variant="light"
                leftSection={
                  <Avatar size={24} radius="xl" color="indigo">
                    {user.username.slice(0, 1).toUpperCase()}
                  </Avatar>
                }
              >
                {user.username}
              </Button>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>
                Signed in as {user.username}
              </Menu.Label>

              <Menu.Item
                color="red"
                disabled={busy}
                onClick={handleLogout}
              >
                {busy ? 'Logging out…' : 'Log out'}
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        ) : session ? (
          <Button
            variant="light"
            loading={busy}
            onClick={handleLogout}
          >
            Log out
          </Button>
        ) : (
          <>
            <Button
              component={Link}
              to="/login"
              state={loginState}
              variant="default"
              size="sm"
              onClick={closeMenu}
            >
              Log in
            </Button>

            <Button
              component={Link}
              to="/signup"
              state={loginState}
              size="sm"
              onClick={closeMenu}
            >
              Sign up
            </Button>
          </>
        )}
      </>
    )
  }

  return (
    <header
      style={{
        borderBottom: '1px solid var(--mantine-color-default-border)',
        backgroundColor: 'var(--mantine-color-body)',
      }}
    >
      <Container size="100%" px="sm" py="sm">

        {/* Desktop Navbar */}
        <Group
          justify="space-between"
          gap="sm"
          visibleFrom="sm"
        >
          <Group gap="xs">
            <Button
              component={Link}
              to="/"
              variant="subtle"
              color="green"
              c={isDark ? '#FFFFFF' : '#000000'}
              size="lg"
            >
              Middle-Man Solutions
            </Button>

            <NavigationLinks />
          </Group>

          <Group gap="xs">
            <Button
              variant="default"
              size="sm"
              radius="md"
              onClick={toggleColorScheme}
              aria-label={
                isDark ? 'Switch to light mode' : 'Switch to dark mode'
              }
            >
              {isDark ? 'Light' : 'Dark'}
            </Button>

            <AuthControls />
          </Group>
        </Group>

        {/* Mobile Navbar */}
        <Group
          justify="space-between"
          hiddenFrom="sm"
          wrap="nowrap"
        >
          <Button
            component={Link}
            to="/"
            variant="subtle"
            color="green"
            c={isDark ? '#FFFFFF' : '#000000'}
            size="md"
          >
            Middle-Man Solutions
          </Button>

          <Group gap="xs" wrap="nowrap">
            <Button
              variant="default"
              size="sm"
              radius="md"
              onClick={toggleColorScheme}
            >
              {isDark ? 'Light' : 'Dark'}
            </Button>

            <Burger
              opened={opened}
              onClick={() => setOpened((current) => !current)}
              aria-label={opened ? 'Close navigation' : 'Open navigation'}
              size="sm"
            />
          </Group>
        </Group>

        {/* Mobile Drawer */}
        <Drawer
          opened={opened}
          onClose={closeMenu}
          title="Navigation"
          position="right"
          size="280px"
          overlayProps={{ opacity: 0.5, blur: 2 }}
        >
          <Stack gap="md">
            <NavigationLinks vertical />

            <Divider />

            <AuthControls />
          </Stack>
        </Drawer>

        {/* Authentication Errors */}
        {(error || logoutError) && (
          <Alert color="red" mt="sm" role="alert">
            <Stack gap="xs">
              <Text size="sm">
                {logoutError || error}
              </Text>

              {error && (
                <Button
                  variant="light"
                  size="xs"
                  onClick={retry}
                >
                  Retry loading account
                </Button>
              )}
            </Stack>
          </Alert>
        )}

      </Container>
    </header>
  )
}

export default Navbar