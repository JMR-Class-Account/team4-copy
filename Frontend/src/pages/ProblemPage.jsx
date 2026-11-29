import { useState } from 'react'
import { Alert, Anchor, Badge, Button, Container, Grid, Group, Loader, Stack, Tabs, Title } from '@mantine/core'
import { Link, useParams, useSearchParams } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import Markdown from '../discussions/Markdown'
import DiscussionsPanel from '../discussions/DiscussionsPanel'
import useApiResource from '../lib/useApiResource'
import CodePanel from '../practice/CodePanel'
import SubmissionsPanel from '../practice/SubmissionsPanel'
import { DIFFICULTY_COLORS, languageName } from '../practice/languages'

const TABS = ['description', 'submissions', 'discussions']

export default function ProblemPage() {
  const { problemId } = useParams()
  const { session } = useAuth()
  const [search, setSearch] = useSearchParams()
  const tab = TABS.includes(search.get('tab')) ? search.get('tab') : 'description'
  const postId = /^[1-9]\d{0,18}$/.test(search.get('post') || '') ? search.get('post') : null
  const { data, loading, error, refresh } = useApiResource(`/api/problems/${encodeURIComponent(problemId)}`, session?.token)
  // Updated by this page after a submit, so the code panel doesn't reload and lose the results.
  const [progress, setProgress] = useState({ problemId: null, solved: false, submissions: 0 })
  const [loaded, setLoaded] = useState(null)

  const problem = data?.problem
  const mine = progress.problemId === problemId ? progress : { solved: false, submissions: 0 }
  const solved = Boolean(problem?.solved || mine.solved)

  function submitted(submission) {
    setProgress({ problemId, solved: mine.solved || submission.status === 'accepted', submissions: mine.submissions + 1 })
  }

  return <Container size="xl" py="xl">
    <Stack>
      <Anchor component={Link} to="/problems">All problems</Anchor>
      {loading && <Loader aria-label="Loading problem" />}
      {error && <Alert color="red" role="alert">{error} <Button size="xs" variant="light" onClick={refresh}>Retry</Button></Alert>}
      {problem && <>
        <Group gap="sm">
          <Title order={1}>{problem.title}</Title>
          <Badge variant="light" color={DIFFICULTY_COLORS[problem.difficulty]}>{problem.difficulty}</Badge>
          <Badge variant="outline" color="gray">{problem.language ? languageName(problem.language) : 'Any language'}</Badge>
          {solved && <Badge color="green" variant="filled">Solved ✓</Badge>}
        </Group>
        <Grid gutter="lg">
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Tabs value={tab} onChange={value => setSearch({ tab: value })} keepMounted={false}>
              <Tabs.List>
                <Tabs.Tab value="description">Description</Tabs.Tab>
                <Tabs.Tab value="submissions">My submissions</Tabs.Tab>
                <Tabs.Tab value="discussions">Discussions</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="description" pt="md"><Markdown>{problem.description_md}</Markdown></Tabs.Panel>
              <Tabs.Panel value="submissions" pt="md">
                <SubmissionsPanel key={`${problemId}:${mine.submissions}`} problemId={problemId}
                  onLoad={(language, source) => setLoaded({ problemId, language, source, at: Date.now() })} />
              </Tabs.Panel>
              <Tabs.Panel value="discussions" pt="md"><DiscussionsPanel key={`${problemId}:${postId}`} problemId={problemId} initialPostId={postId} /></Tabs.Panel>
            </Tabs>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <CodePanel key={problem.id} problem={problem} onSubmitted={submitted} loaded={loaded} />
          </Grid.Col>
        </Grid>
      </>}
    </Stack>
  </Container>
}
