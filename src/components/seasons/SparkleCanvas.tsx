'use client'

import { useRef } from 'react'
import { useCanvasScene, type SceneFactory } from './useCanvasScene'

interface Sparkle {
  x: number
  y: number
  size: number
  vx: number
  vy: number
  phase: number
  speed: number
  hue: string
}

const hues = ['#d99a1c', '#f0c14b', '#b9770e', '#c8102e']

export function drawGlint(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x, y - r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.quadraticCurveTo(x, y, x, y + r)
  ctx.quadraticCurveTo(x, y, x - r, y)
  ctx.quadraticCurveTo(x, y, x, y - r)
  ctx.fill()
}

const makeSparkles: SceneFactory = ({ small }) => {
  const count = small ? 24 : 55
  let items: Sparkle[] | null = null

  return {
    frame(ctx, w, h, dt) {
      if (!items) {
        items = Array.from({ length: count }, (_, i) => ({
          x: Math.random() * w,
          y: Math.random() * h,
          size: 4 + Math.random() * 8,
          vx: (Math.random() - 0.5) * 8,
          vy: -(4 + Math.random() * 10),
          phase: Math.random() * Math.PI * 2,
          speed: 1.2 + Math.random() * 2,
          hue: hues[i % 6 === 0 ? 3 : i % 3],
        }))
      }
      ctx.clearRect(0, 0, w, h)
      for (const s of items) {
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.phase += s.speed * dt
        if (s.y < -s.size) {
          s.y = h + s.size
          s.x = Math.random() * w
        }
        if (s.x < -s.size) s.x = w + s.size
        if (s.x > w + s.size) s.x = -s.size
        const twinkle = 0.5 + 0.5 * Math.sin(s.phase)
        ctx.globalAlpha = 0.25 + 0.75 * twinkle
        ctx.fillStyle = s.hue
        drawGlint(ctx, s.x, s.y, s.size * (0.5 + 0.5 * twinkle))
      }
      ctx.globalAlpha = 1
    },
  }
}

export function SparkleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, makeSparkles)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}
