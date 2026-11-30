import { useEffect, useState } from 'react'
import classes from './TypingText.module.css'

export function TypingText({ text, speed = 70, delay = 300 }) {
  const [count, setCount] = useState(0)

  useEffect(() => {

    setCount(0)
    let interval
    const start = setTimeout(() => {
      interval = setInterval(() => {
        setCount((c) => {
          if (c >= text.length) {
            clearInterval(interval)
            return c
          }
          return c + 1
        })
      }, speed)
    }, delay)

    return () => {
      clearTimeout(start)
      clearInterval(interval)
    }
  }, [text, speed, delay])

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className={classes.cursor} aria-hidden="true" />
      {/* Invisible remainder reserves the final width, so nothing jumps while typing. */}
      <span aria-hidden="true" style={{ visibility: 'hidden' }}>
        {text.slice(count)}
      </span>
    </span>
  )
}
