import { Alert, Anchor, Badge, Button, Container, Group, Loader, Stack, Tabs, Title } from '@mantine/core'
import { Link, useParams, useSearchParams } from 'react-router'
import Markdown from '../discussions/Markdown'
import DiscussionsPanel from '../discussions/DiscussionsPanel'
import useApiResource from '../lib/useApiResource'

export default function ProblemPage() {
  const { problemId } = useParams()
  const [search, setSearch] = useSearchParams()
  const tab = search.get('tab') === 'discussions' ? 'discussions' : 'description'
  const postId = /^[1-9]\d{0,18}$/.test(search.get('post') || '') ? search.get('post') : null
  const { data, loading, error, refresh } = useApiResource(`/api/problems/${encodeURIComponent(problemId)}`)
  return <Container size="md" py="xl">
    <Stack>
      <Anchor component={Link} to="/problems">All problems</Anchor>
      {loading && <Loader aria-label="Loading problem" />}
      {error && <Alert color="red" role="alert">{error} <Button size="xs" variant="light" onClick={refresh}>Retry</Button></Alert>}
      {data && <>
        <Group><Title order={1}>{data.problem.title}</Title><Badge variant="light">{data.problem.difficulty}</Badge></Group>
        <Tabs value={tab} onChange={value => setSearch({ tab: value })} keepMounted={false}>
          <Tabs.List>
            <Tabs.Tab value="description">Description</Tabs.Tab>
            <Tabs.Tab value="discussions">Discussions</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="description" pt="md"><Markdown>{data.problem.description_md}</Markdown></Tabs.Panel>
          <Tabs.Panel value="discussions" pt="md"><DiscussionsPanel key={`${problemId}:${postId}`} problemId={problemId} initialPostId={postId} /></Tabs.Panel>
        </Tabs>
      </>}
    </Stack>
  </Container>
}
