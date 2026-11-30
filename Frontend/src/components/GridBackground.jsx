import { useEffect, useRef } from 'react'
import { useComputedColorScheme, useMantineTheme } from '@mantine/core'
import classes from './GridBackground.module.css'

/* ── Tunables ─────────────────────────────────────────── */
const CELL_SIZE = 56 // px per grid tile
const ANGLE_DEG = 30 // scroll direction, measured from the +x axis
const SPEED = 12 // px per second (lower = slower)
const SEED = 1337 // change for a different fill pattern
const FILL_CHANCE = 0.06 // fraction of cells that get a faint accent fill
const FILL_ALPHA = 0.28
const LINE_ALPHA = { light: 0.28, dark: 0.34 }
/* ─────────────────────────────────────────────────────── */

/**
 * Deterministic hash of integer cell coordinates -> [0, 1).
 * Because it depends only on the cell's world position, a cell keeps
 * the same look as it scrolls, and the pattern is infinite.
 */
function cellRandom(ix, iy) {
  let h =
    Math.imul(ix, 374761393) ^
    Math.imul(iy, 668265263) ^
    Math.imul(SEED, 1274126177)
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

export function GridBackground() {
  const canvasRef = useRef(null)
  const theme = useMantineTheme()
  const scheme = useComputedColorScheme('dark')
  const color = theme.colors.brand[6]

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reduceMotion = false

    const rad = (ANGLE_DEG * Math.PI) / 180
    const vx = Math.cos(rad) * SPEED
    // Canvas y points down, so negate to scroll up-and-right at +30°.
    // Remove the minus sign to scroll down-and-right instead.
    const vy = -Math.sin(rad) * SPEED

    const start = performance.now()
    let width = 0
    let height = 0
    let frame = 0

    const draw = (now) => {
      const t = reduceMotion ? 0 : (now - start) / 1000
      const sx = vx * t
      const sy = vy * t

      ctx.clearRect(0, 0, width, height)

      // First visible cell (its top-left lands in (-CELL, 0] on screen).
      const ix0 = Math.floor(-sx / CELL_SIZE)
      const iy0 = Math.floor(-sy / CELL_SIZE)
      const cols = Math.ceil(width / CELL_SIZE) + 2
      const rows = Math.ceil(height / CELL_SIZE) + 2

      // Procedural cell fills
      ctx.fillStyle = color
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const ix = ix0 + i
          const iy = iy0 + j
          const r = cellRandom(ix, iy)
          if (r < FILL_CHANCE) {
            ctx.globalAlpha = FILL_ALPHA * (0.4 + 0.6 * (r / FILL_CHANCE))
            ctx.fillRect(
              ix * CELL_SIZE + sx,
              iy * CELL_SIZE + sy,
              CELL_SIZE,
              CELL_SIZE,
            )
          }
        }
      }

      // Grid lines
      ctx.globalAlpha = LINE_ALPHA[scheme]
      ctx.strokeStyle = color
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let i = 0; i < cols; i++) {
        const x = (ix0 + i) * CELL_SIZE + sx
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
      }
      for (let j = 0; j < rows; j++) {
        const y = (iy0 + j) * CELL_SIZE + sy
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
      }
      ctx.stroke()
      ctx.globalAlpha = 1
    }

    const loop = (now) => {
      draw(now)
      frame = requestAnimationFrame(loop)
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }

    resize()
    window.addEventListener('resize', resize)
    if (!reduceMotion) frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [color, scheme])

  return (
    <div className={classes.root} aria-hidden="true">
      <canvas ref={canvasRef} className={classes.canvas} />
      <div className={classes.vignette} />
    </div>
  )
}
