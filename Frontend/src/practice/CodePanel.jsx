import { useEffect, useState } from 'react'
import { Alert, Button, Group, Paper, Select, Stack, Text, Title } from '@mantine/core'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { apiRequest } from '../lib/api'
import CodeEditor from './CodeEditor'
import TestResults from './TestResults'
import { LANGUAGES, languageName, STARTERS } from './languages'

// Unsent code is kept in this browser only, so a refresh doesn't lose it.
const draftKey = (problemId, language) => `team4.draft.${problemId}.${language}`
const LAST_LANGUAGE_KEY = 'team4.language'
const store = {
  get(key) { try { return localStorage.getItem(key) } catch { return null } },
  set(key, value) { try { localStorage.setItem(key, value) } catch { /* Storage may be disabled. */ } },
  remove(key) { try { localStorage.removeItem(key) } catch { /* Storage may be disabled. */ } },
}

function starterFor(problem, language) {
  return problem.language === language && problem.starter_code ? problem.starter_code : STARTERS[language] ?? ''
}

function firstLanguage(problem) {
  if (problem.language) return problem.language
  const last = store.get(LAST_LANGUAGE_KEY)
  return LANGUAGES.some(language => language.id === last) ? last : 'python'
}

// The editor side of a problem page: pick a language, write code, Run the samples, or Submit.
// `loaded` ({ problemId, language, source, at }) replaces the code, e.g. from "Load into editor" on a past submission.
export default function CodePanel({ problem, onSubmitted, loaded }) {
  const { user } = useAuth()
  const location = useLocation()
  const [language, setLanguage] = useState(() => firstLanguage(problem))
  const [code, setCode] = useState(() => store.get(draftKey(problem.id, firstLanguage(problem))) ?? starterFor(problem, firstLanguage(problem)))
  const [busy, setBusy] = useState(null)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loaded || String(loaded.problemId) !== String(problem.id)) return
    setLanguage(loaded.language)
    setCode(loaded.source)
    store.set(draftKey(problem.id, loaded.language), loaded.source)
  }, [loaded, problem.id])

  function edit(next) {
    setCode(next)
    store.set(draftKey(problem.id, language), next)
  }

  function switchLanguage(next) {
    if (!next || next === language) return
    setLanguage(next)
    store.set(LAST_LANGUAGE_KEY, next)
    setCode(store.get(draftKey(problem.id, next)) ?? starterFor(problem, next))
    setResult(null)
  }

  function reset() {
    if (!window.confirm('Replace your code with the starter code? Your current code will be lost.')) return
    store.remove(draftKey(problem.id, language))
    setCode(starterFor(problem, language))
    setResult(null)
  }

  async function send(kind) {
    setBusy(kind)
    setError('')
    setResult(null)
    try {
      const path = `/api/problems/${problem.id}/${kind === 'run' ? 'run' : 'submissions'}`
      const data = await apiRequest(path, { method: 'POST', authenticated: true, body: { language, source: code } })
      setResult(kind === 'run'
        ? { kind, status: data.status, passed: data.tests_passed, total: data.tests_total, timeMs: null, compileOutput: data.compile_output, tests: data.tests }
        : {
          kind, status: data.submission.status, passed: data.submission.tests_passed, total: data.submission.tests_total,
          timeMs: data.submission.execution_time_ms, compileOutput: data.compile_output, tests: data.tests,
        })
      if (kind === 'submit') onSubmitted?.(data.submission)
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(null)
    }
  }

  return <Paper withBorder p="md" radius="md">
    <Stack gap="sm">
      <Group justify="space-between" align="flex-end">
        <Title order={2} size="h4">Your code</Title>
        {problem.language
          ? <Text size="sm" c="dimmed">Language: <b>{languageName(problem.language)}</b></Text>
          : <Select label="Language" data={LANGUAGES.map(l => ({ value: l.id, label: l.name }))} value={language}
            onChange={switchLanguage} allowDeselect={false} w={180} disabled={Boolean(busy)} />}
      </Group>
      {language === 'java' && <Text size="xs" c="dimmed">In Java, your class must be called <b>Main</b>.</Text>}

      <CodeEditor label={`Code (${languageName(language)})`} value={code} onChange={edit} disabled={Boolean(busy)} />

      {user
        ? <Group justify="space-between">
          <Button variant="subtle" color="gray" size="xs" onClick={reset} disabled={Boolean(busy)}>Reset to starter code</Button>
          <Group gap="sm">
            <Button variant="default" onClick={() => send('run')} loading={busy === 'run'} disabled={Boolean(busy) || !code.trim()}>Run</Button>
            <Button onClick={() => send('submit')} loading={busy === 'submit'} disabled={Boolean(busy) || !code.trim()}>Submit</Button>
          </Group>
        </Group>
        : <Alert color="blue">
          <Group justify="space-between">
            <Text size="sm">Log in to run your code and save your submissions.</Text>
            <Button component={Link} to="/login" state={{ from: location.pathname + location.search }} size="xs">Log in</Button>
          </Group>
        </Alert>}

      {busy && <Text size="sm" c="dimmed" aria-live="polite">{busy === 'run' ? 'Running the sample tests…' : 'Checking every test…'}</Text>}
      {error && <Alert color="red" role="alert">{error}</Alert>}
      {result && <TestResults result={result} />}
    </Stack>
  </Paper>
}
