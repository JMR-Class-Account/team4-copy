import { useState } from 'react'
import { Alert, Anchor, Button, Container, Divider, Paper, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { apiRequest, safeReturnPath } from '../lib/api'
import { TypingText } from '../components/TypingText.jsx'
import classes from './LoginPage.module.css'


function LoginPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const signup = location.pathname === '/signup'
  const { session, login } = useAuth()
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const destination = safeReturnPath(location.state?.from)

  if (session) return <Navigate to={destination} replace />

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    const validation = {}
    const cleanEmail = email.trim()
    if (!/^[^\s@\x00-\x1f]+@[^\s@\x00-\x1f]+\.[^\s@\x00-\x1f]+$/.test(cleanEmail) || cleanEmail.length > 320) validation.email = 'Enter a valid email address.'
    if (signup && !/^[A-Za-z0-9_]{3,50}$/.test(username.trim())) validation.username = 'Use 3–50 letters, numbers, or underscores.'
    const length = Array.from(password).length
    if (!length || length > 128 || (signup && length < 15)) validation.password = signup ? 'Use 15–128 characters.' : 'Enter your password (up to 128 characters).'
    setErrors(validation)
    setError('')
    if (Object.keys(validation).length) return
    setBusy(true)
    try {
      if (signup) {
        await apiRequest('/api/users/register', { method: 'POST', body: { username: username.trim(), email: cleanEmail, password } })
        setPassword('')
        setNotice('Account created! Log in with your email and password.')
        navigate('/login', { replace: true, state: location.state })
      } else {
        await login(cleanEmail, password)
        navigate(destination, { replace: true })
      }
    } catch (error) {
      setError(error.message)
    } finally { setBusy(false) }
  }

  return (
    <Container size={460} py={{ base: 32, sm: 64 }}>
      <Text ta="center" c="brand" fw={700} size="sm" tt="uppercase" mb="xs">Care to join us?</Text>
      <Title order={1} ta="center">
        <TypingText text={signup ? 'Create your account.' : 'Please verify credentials.'} />
      </Title>
      <Text ta="center" c="dimmed" mt="xs" mb="xl">{signup ? 'What should we call you?.' : 'Matter of procedure.'}</Text>
      <Paper withBorder shadow="sm" radius="lg" p={{ base: 'lg', sm: 'xl' }} className={classes.formCard}>
        <form onSubmit={submit} noValidate aria-label={signup ? 'Sign up' : 'Log in'}>
          <Stack gap="md">
            {notice && <Alert role="status">{notice}</Alert>}
            {signup && <TextInput label="Username" placeholder="ken_dinh" autoComplete="username" value={username} onChange={e => setUsername(e.target.value)} error={errors.username} disabled={busy} required />}
            <TextInput label="Email" placeholder="you@example.com" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} error={errors.email} disabled={busy} required />
            <PasswordInput label="Password" placeholder={signup ? 'Create a password' : 'Your password'} autoComplete={signup ? 'new-password' : 'current-password'} description={signup ? '15–128 characters. Spaces and passphrases are welcome.' : undefined} value={password} onChange={e => setPassword(e.target.value)} error={errors.password} disabled={busy} visibilityToggleButtonProps={{ 'aria-label': 'Show or hide password' }} required />
            {error && <Alert color="red" title={signup ? 'Could not create account' : 'Could not log in'} role="alert">{error}</Alert>}
            <Button type="submit" fullWidth size="md" loading={busy}>{signup ? 'Create account' : 'Log in'}</Button>
          </Stack>
        </form>
        <Divider my="lg" />
        <Text size="sm" ta="center">
          {signup ? 'Already have an account? ' : 'New here? '}
          <Anchor component={Link} to={signup ? '/login' : '/signup'} state={location.state} aria-disabled={busy} onClick={e => {
            if (busy) { e.preventDefault(); return }
            setError(''); setErrors({}); setNotice(''); setPassword('')
          }}>{signup ? 'Log in' : 'Create an account'}</Anchor>
        </Text>
      </Paper>
      <Text size="sm" ta="center" mt="lg"><Anchor component={Link} to="/">Back to home</Anchor></Text>
    </Container>
  )
}
export default LoginPage
