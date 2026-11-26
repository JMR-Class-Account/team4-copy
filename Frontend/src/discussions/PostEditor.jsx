import { useState } from 'react'
import { Alert, Button, Group, Paper, Stack, Tabs, Text, Textarea, TextInput } from '@mantine/core'
import Markdown from './Markdown'

export default function PostEditor({ mode, post, onSave, onCancel }) {
  const [title, setTitle] = useState(post?.title || '')
  const [body, setBody] = useState(post?.content_md || '')
  const [tab, setTab] = useState('write')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const isReply = mode === 'reply'
  const action = isReply ? 'Post reply' : mode === 'edit' ? 'Save changes' : 'Publish post'

  async function submit(event) {
    event.preventDefault()
    if (busy || !body.trim() || (!isReply && !title.trim())) return
    setBusy(true)
    setError('')
    try {
      await onSave(isReply ? { content_md: body } : { title, content_md: body })
    } catch (failure) {
      setError(failure.message)
    } finally {
      setBusy(false)
    }
  }

  return <Paper component="form" onSubmit={submit} withBorder p="md" radius="md">
    <Stack gap="sm">
      {error && <Alert color="red" role="alert">{error}</Alert>}
      {!isReply && <TextInput label="Title" value={title} maxLength={200} required disabled={busy} onChange={e => setTitle(e.target.value)} />}
      <Tabs value={tab} onChange={setTab}>
        <Tabs.List>
          <Tabs.Tab value="write">Write</Tabs.Tab>
          <Tabs.Tab value="preview">Preview</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="write" pt="sm">
          <Textarea label={isReply ? 'Reply' : 'Post body'} description="Markdown supported. Use fenced code blocks and name the language for highlighting."
            value={body} maxLength={20000} rows={5}
            disabled={busy} onChange={e => setBody(e.target.value)} />
        </Tabs.Panel>
        <Tabs.Panel value="preview" pt="sm">
          {body.trim() ? <Markdown>{body}</Markdown> : <Text c="dimmed">Nothing to preview yet.</Text>}
        </Tabs.Panel>
      </Tabs>
      <Group justify="flex-end">
        <Button variant="default" type="button" onClick={onCancel} disabled={busy}>Cancel</Button>
        <Button type="submit" loading={busy} disabled={!body.trim() || (!isReply && !title.trim())}>{action}</Button>
      </Group>
    </Stack>
  </Paper>
}
