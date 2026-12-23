'use client'

import { useRef } from 'react'
import { useCanvasScene, type SceneFactory } from './useCanvasScene'

interface Piece {
  x: number
  y: number
  vy: number
  sway: number
  phase: number
  spin: number
  w: number
  h: number
  color: string
}

const colors = ['#d99a1c', '#f0c14b', '#b9770e', '#ffffff', '#1e3a8a']

const makeConfetti: SceneFactory = ({ small }) => {
  const count = small ? 40 : 90
  let pieces: Piece[] | null = null

  return {
    frame(ctx, w, h, dt) {
      if (!pieces) {
        pieces = Array.from({ length: count }, () => ({
          x: Math.random() * w,
          y: -Math.random() * h * 0.6,
          vy: 90 + Math.random() * 120,
          sway: 20 + Math.random() * 30,
          phase: Math.random() * Math.PI * 2,
          spin: 2 + Math.random() * 4,
          w: 5 + Math.random() * 5,
          h: 3 + Math.random() * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
        }))
      }
      ctx.clearRect(0, 0, w, h)
      for (const p of pieces) {
        p.y += p.vy * dt
        p.phase += p.spin * dt
        const x = p.x + Math.sin(p.phase * 0.5) * p.sway
        ctx.save()
        ctx.translate(x, p.y)
        ctx.scale(1, Math.cos(p.phase))
        ctx.fillStyle = p.color
        ctx.strokeStyle = 'rgba(120,80,10,0.35)'
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      }
    },
  }
}

export function ConfettiCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, makeConfetti)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 size-full" />
}
