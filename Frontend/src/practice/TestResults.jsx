import { Accordion, Alert, Badge, Code, Group, Stack, Text } from '@mantine/core'
import { verdict } from './languages'

function Output({ label, text }) {
  return <Stack gap={4}>
    <Text size="xs" fw={600} c="dimmed">{label}</Text>
    <Code block>{text === '' ? '(nothing)' : text}</Code>
  </Stack>
}

export function VerdictBadge({ status, size = 'md' }) {
  const { label, color } = verdict(status)
  // max-content: inside narrow table cells Mantine would otherwise cut the label off ("ACCEP…").
  return <Badge color={color} size={size} variant="filled" style={{ width: 'max-content', flexShrink: 0 }}>{label}</Badge>
}

// Shows what came back from Run (sample tests only) or Submit (every test).
// result = { kind: 'run' | 'submit', status, passed, total, timeMs, compileOutput, tests }
export default function TestResults({ result }) {
  const tests = result.tests.map((test, index) => ({ ...test, number: test.position ?? index + 1, sample: test.is_sample ?? true }))
  const openByDefault = tests.filter(test => test.sample && test.verdict !== 'accepted').map(test => String(test.number))

  return <Stack gap="sm" aria-live="polite">
    <Group gap="sm">
      <VerdictBadge status={result.status} size="lg" />
      <Text fw={600}>{result.passed} / {result.total} {result.kind === 'run' ? 'sample tests' : 'tests'} passed</Text>
      {result.timeMs != null && <Text size="sm" c="dimmed">slowest test {result.timeMs} ms</Text>}
    </Group>
    {result.kind === 'run'
      ? <Text size="sm" c="dimmed">Run only checks the sample tests and doesn&apos;t save anything. Submit checks every test and records your result.</Text>
      : <Text size="sm" c="dimmed">Saved to your submissions.{result.status === 'accepted' ? ' Nice work, this problem is solved!' : ''}</Text>}

    {result.status === 'compile_error' && <Alert color="red" title="Your code did not compile">
      <Code block>{result.compileOutput || 'No details from the compiler.'}</Code>
    </Alert>}

    {tests.length > 0 && <Accordion multiple defaultValue={openByDefault} variant="separated">
      {tests.map(test => <Accordion.Item key={test.number} value={String(test.number)}>
        <Accordion.Control>
          <Group gap="sm">
            <Text size="sm" fw={600}>{test.sample ? 'Sample' : 'Hidden'} test {test.number}</Text>
            <VerdictBadge status={test.verdict} size="sm" />
            {test.time_ms != null && <Text size="xs" c="dimmed">{test.time_ms} ms</Text>}
          </Group>
        </Accordion.Control>
        <Accordion.Panel>
          {test.sample
            ? <Stack gap="xs">
              <Output label="Input" text={test.input} />
              <Output label="Expected output" text={test.expected_output} />
              <Output label="Your output" text={test.stdout ?? ''} />
              {test.stderr && <Output label="Error output" text={test.stderr} />}
            </Stack>
            : <Text size="sm" c="dimmed">Hidden tests keep their input and answer secret, so you can&apos;t just print the expected answers.</Text>}
        </Accordion.Panel>
      </Accordion.Item>)}
    </Accordion>}
  </Stack>
}
