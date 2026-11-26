import { Alert, Anchor, Badge, Button, Container, Group, Loader, Paper, Stack, Text, Title } from '@mantine/core'
import { Link } from 'react-router'
import useApiResource from '../lib/useApiResource'

export default function ProblemsPage() {
  const { data, loading, error, refresh } = useApiResource('/api/problems')
  return <Container size="md" py="xl">
    <Stack>
      <Title order={1}>Practice problems</Title>
      {loading && <Loader aria-label="Loading problems" />}
      {error && <Alert color="red" role="alert">{error} <Button size="xs" variant="light" onClick={refresh}>Retry</Button></Alert>}
      {data?.problems.length === 0 && <Text c="dimmed">No practice problems are available yet.</Text>}
      {data?.problems.map(problem => <Paper key={problem.id} p="md" withBorder>
        <Group justify="space-between">
          <Anchor component={Link} to={`/problems/${problem.id}`}>{problem.title}</Anchor>
          <Badge variant="light">{problem.difficulty}</Badge>
        </Group>
      </Paper>)}
    </Stack>
  </Container>
}
