import { Alert, Anchor, Badge, Button, Container, Group, Loader, Paper, Progress, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import useApiResource from '../lib/useApiResource'
import { DIFFICULTY_COLORS, SECTIONS } from '../practice/languages'

function ProblemRow({ problem, signedIn }) {
  return <Paper p="md" withBorder>
    <Group justify="space-between" wrap="nowrap">
      <Anchor component={Link} to={`/problems/${problem.id}`}>{problem.title}</Anchor>
      <Group gap="xs" wrap="nowrap">
        {signedIn && problem.solved && <Badge color="green" variant="filled">Solved ✓</Badge>}
        {signedIn && !problem.solved && problem.attempted && <Badge color="yellow" variant="light">Attempted</Badge>}
        <Badge variant="light" color={DIFFICULTY_COLORS[problem.difficulty]}>{problem.difficulty}</Badge>
      </Group>
    </Group>
  </Paper>
}

export default function ProblemsPage() {
  const { user, session } = useAuth()
  const { data, loading, error, refresh } = useApiResource('/api/problems', session?.token)
  const problems = data?.problems ?? []
  const sections = SECTIONS
    .map(section => ({ ...section, problems: problems.filter(problem => (problem.language ?? null) === section.id) }))
    .filter(section => section.problems.length > 0)
  const solved = problems.filter(problem => problem.solved).length

  return <Container size="md" py="xl">
    <Stack gap="lg">
      <Stack gap={4}>
        <Title order={1}>Practice problems</Title>
        <Text c="dimmed">Pick a language section and work through its problems. Each one checks your code against hidden tests.</Text>
      </Stack>
      {user && data && <Paper p="md" withBorder>
        <Stack gap={6}>
          <Text fw={600}>You&apos;ve solved {solved} of {problems.length} problems</Text>
          <Progress value={problems.length ? (100 * solved) / problems.length : 0} color="green" aria-label="Problems solved" />
        </Stack>
      </Paper>}
      {sections.length > 1 && <Group gap="xs">
        {sections.map(section => <Button key={section.title} component="a" href={`#section-${section.id ?? 'any'}`} variant="light" size="xs">
          {section.title}
        </Button>)}
      </Group>}
      {loading && <Loader aria-label="Loading problems" />}
      {error && <Alert color="red" role="alert">{error} <Button size="xs" variant="light" onClick={refresh}>Retry</Button></Alert>}
      {data?.problems.length === 0 && <Text c="dimmed">No practice problems are available yet.</Text>}
      {sections.map(section => {
        const done = section.problems.filter(problem => problem.solved).length
        return <Stack key={section.title} gap="sm" component="section" id={`section-${section.id ?? 'any'}`} aria-labelledby={`heading-${section.id ?? 'any'}`}>
          <Group justify="space-between" align="flex-end">
            <Stack gap={0}>
              <Title order={2} id={`heading-${section.id ?? 'any'}`}>{section.title}</Title>
              <Text size="sm" c="dimmed">{section.description}</Text>
            </Stack>
            {user && <Text size="sm" c="dimmed">{done} / {section.problems.length} solved</Text>}
          </Group>
          {section.problems.map(problem => <ProblemRow key={problem.id} problem={problem} signedIn={Boolean(user)} />)}
        </Stack>
      })}
    </Stack>
  </Container>
}
