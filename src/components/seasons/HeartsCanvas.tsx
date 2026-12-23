'use client'

import { useRef } from 'react'
import { useCanvasScene, type SceneFactory } from './useCanvasScene'

interface Heart {
  x: number
  y: number
  size: number
  vy: number
  sway: number
  phase: number
  speed: number
  color: string
  alpha: number
}

const colors = ['#e11d48', '#f472b6', '#be123c', '#d99a1c', '#fb7185', '#f9a8c0']

export function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath()
  ctx.moveTo(x, y + s * 0.35)
  ctx.bezierCurveTo(x - s * 0.6, y - s * 0.1, x - s * 0.35, y - s * 0.6, x, y - s * 0.25)
  ctx.bezierCurveTo(x + s * 0.35, y - s * 0.6, x + s * 0.6, y - s * 0.1, x, y + s * 0.35)
  ctx.fill()
}

function makeHearts(mode: 'hero' | 'burst'): SceneFactory {
  return ({ small }) => {
    const count = mode === 'hero' ? (small ? 14 : 28) : small ? 22 : 40
    let items: Heart[] | null = null

    const spawn = (w: number, h: number, anywhere: boolean): Heart => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 20 + Math.random() * (mode === 'burst' ? h * 0.4 : 30),
      size: mode === 'hero' ? 10 + Math.random() * 20 : 14 + Math.random() * 22,
      vy: -(mode === 'hero' ? 16 + Math.random() * 22 : 110 + Math.random() * 150),
      sway: 8 + Math.random() * 16,
      phase: Math.random() * Math.PI * 2,
      speed: 0.6 + Math.random() * 1.2,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: mode === 'hero' ? 0.35 + Math.random() * 0.35 : 0.85,
    })

    return {
      frame(ctx, w, h, dt) {
        if (!items) items = Array.from({ length: count }, () => spawn(w, h, mode === 'hero'))
        ctx.clearRect(0, 0, w, h)
        for (let i = 0; i < items.length; i++) {
          const p = items[i]
          p.y += p.vy * dt
          p.phase += p.speed * dt
          if (p.y < -p.size) {
            if (mode === 'hero') items[i] = spawn(w, h, false)
            continue
          }
          ctx.globalAlpha = p.alpha * (mode === 'hero' ? Math.min(1, Math.max(0.2, p.y / (h * 0.25))) : 1)
          ctx.fillStyle = p.color
          drawHeart(ctx, p.x + Math.sin(p.phase) * p.sway, p.y, p.size)
        }
        ctx.globalAlpha = 1
      },
    }
  }
}

const heroHearts = makeHearts('hero')
const burstHearts = makeHearts('burst')

export function HeartsCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, heroHearts)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}

export function HeartsBurstCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, burstHearts)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 size-full" />
}
