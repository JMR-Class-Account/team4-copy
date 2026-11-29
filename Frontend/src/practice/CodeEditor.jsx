import { useRef } from 'react'
import { Textarea } from '@mantine/core'

const INDENT = '    '

// A plain code box: monospace, no spell check, and Tab indents instead of leaving the box.
// Press Esc first to move on with Tab (so keyboard users are never stuck in the editor).
export default function CodeEditor({ value, onChange, label, disabled }) {
  const escaped = useRef(false)

  function onKeyDown(event) {
    if (event.key === 'Escape') { escaped.current = true; return }
    if (event.key !== 'Tab' || escaped.current || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey) {
      escaped.current = false
      return
    }
    event.preventDefault()
    const box = event.currentTarget
    const { selectionStart: start, selectionEnd: end } = box
    onChange(value.slice(0, start) + INDENT + value.slice(end))
    requestAnimationFrame(() => box.setSelectionRange(start + INDENT.length, start + INDENT.length))
  }

  return <Textarea
    label={label}
    description="Tab indents. Press Esc, then Tab, to leave the editor."
    value={value}
    onChange={event => onChange(event.currentTarget.value)}
    onKeyDown={onKeyDown}
    disabled={disabled}
    autosize
    minRows={14}
    maxRows={30}
    spellCheck={false}
    autoCapitalize="off"
    autoComplete="off"
    autoCorrect="off"
    styles={{ input: { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace', fontSize: 14, lineHeight: 1.5 } }}
  />
}
