'use client'

import { useRef } from 'react'
import { useCanvasScene, type SceneFactory } from './useCanvasScene'

interface Star {
  x: number
  y: number
  r: number
  phase: number
  speed: number
  color: string
}

const tones = ['#d99a1c', '#b9770e', '#f0c14b', '#0f7a55']

export function drawStar(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const rad = i % 2 === 0 ? r : r * 0.45
    ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad)
  }
  ctx.closePath()
  ctx.fill()
}

const makeStars: SceneFactory = ({ small }) => {
  const count = small ? 18 : 40
  let stars: Star[] | null = null

  return {
    frame(ctx, w, h, dt) {
      if (!stars) {
        stars = Array.from({ length: count }, (_, i) => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 4 + Math.random() * 7,
          phase: Math.random() * Math.PI * 2,
          speed: 1 + Math.random() * 2,
          color: tones[i % 4 === 3 ? 3 : i % 3],
        }))
      }
      ctx.clearRect(0, 0, w, h)
      for (const s of stars) {
        s.phase += s.speed * dt
        const t = 0.5 + 0.5 * Math.sin(s.phase)
        ctx.globalAlpha = 0.2 + 0.8 * t
        ctx.fillStyle = s.color
        ctx.shadowColor = s.color
        ctx.shadowBlur = 6 * t
        drawStar(ctx, s.x, s.y, s.r * (0.6 + 0.5 * t))
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
    },
  }
}

export function StarsCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, makeStars)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}
