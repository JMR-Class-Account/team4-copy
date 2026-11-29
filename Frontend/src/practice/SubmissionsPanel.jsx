import { useState } from 'react'
import { Alert, Anchor, Button, Code, Group, Loader, Modal, ScrollArea, Stack, Table, Text } from '@mantine/core'
import { Link, useLocation } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import useApiResource from '../lib/useApiResource'
import { languageName } from './languages'
import { VerdictBadge } from './TestResults'

function SubmissionModal({ id, token, onClose, onLoad }) {
  const { data, loading, error } = useApiResource(`/api/submissions/${id}`, token)
  const submission = data?.submission
  return <Modal opened onClose={onClose} title={`Submission #${id}`} size="xl">
    {loading && <Loader size="sm" aria-label="Loading submission" />}
    {error && <Alert color="red" role="alert">{error}</Alert>}
    {submission && <Stack gap="sm">
      <Group gap="sm">
        <VerdictBadge status={submission.status} />
        <Text size="sm">{submission.tests_passed} / {submission.tests_total} tests · {languageName(submission.language)}</Text>
      </Group>
      <Code block>{submission.source_code}</Code>
      {submission.error_output && <Stack gap={4}>
        <Text size="xs" fw={600} c="dimmed">Error output</Text>
        <Code block>{submission.error_output}</Code>
      </Stack>}
      <Group justify="flex-end">
        <Button onClick={() => { onLoad(submission.language, submission.source_code); onClose() }}>Load into editor</Button>
      </Group>
    </Stack>}
  </Modal>
}

// The "Submissions" tab: the signed-in user's past attempts on this problem, newest first.
export default function SubmissionsPanel({ problemId, onLoad }) {
  const { user, session } = useAuth()
  const location = useLocation()
  const [openId, setOpenId] = useState(null)
  const { data, loading, error, refresh } = useApiResource(user ? `/api/problems/${problemId}/submissions/me` : null, session?.token)

  if (!user) return <Text size="sm">
    <Anchor component={Link} to="/login" state={{ from: location.pathname + location.search }}>Log in</Anchor> to see your submissions.
  </Text>
  if (loading) return <Loader size="sm" aria-label="Loading submissions" />
  if (error) return <Alert color="red" role="alert">{error} <Button size="xs" variant="light" onClick={refresh}>Retry</Button></Alert>
  if (!data?.submissions.length) return <Text size="sm" c="dimmed">No submissions yet. Write your code and press Submit.</Text>

  return <>
    <ScrollArea>
      <Table striped highlightOnHover verticalSpacing="xs" miw={480}>
        <Table.Thead>
          <Table.Tr><Table.Th>When</Table.Th><Table.Th>Result</Table.Th><Table.Th>Tests</Table.Th><Table.Th>Language</Table.Th><Table.Th>Time</Table.Th><Table.Th /></Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {data.submissions.map(submission => <Table.Tr key={submission.id}>
            <Table.Td><Text size="sm" component="time" dateTime={submission.created_at}>{new Date(submission.created_at).toLocaleString()}</Text></Table.Td>
            <Table.Td style={{ whiteSpace: 'nowrap' }}><VerdictBadge status={submission.status} size="sm" /></Table.Td>
            <Table.Td style={{ whiteSpace: 'nowrap' }}>{submission.tests_passed} / {submission.tests_total}</Table.Td>
            <Table.Td>{languageName(submission.language)}</Table.Td>
            <Table.Td style={{ whiteSpace: 'nowrap' }}>{submission.execution_time_ms == null ? '—' : `${submission.execution_time_ms} ms`}</Table.Td>
            <Table.Td><Button size="compact-xs" variant="light" onClick={() => setOpenId(submission.id)}>View code</Button></Table.Td>
          </Table.Tr>)}
        </Table.Tbody>
      </Table>
    </ScrollArea>
    {openId && <SubmissionModal id={openId} token={session?.token} onClose={() => setOpenId(null)} onLoad={onLoad} />}
  </>
}
