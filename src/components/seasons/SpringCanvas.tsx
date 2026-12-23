'use client'

import { useRef } from 'react'
import { useCanvasScene, type SceneFactory } from './useCanvasScene'

interface Petal {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  rot: number
  spin: number
  phase: number
  color: string
}

interface Butterfly {
  x: number
  y: number
  vx: number
  baseY: number
  size: number
  phase: number
  flap: number
  color: string
}

const petalColors = ['#b48ae0', '#f4c542', '#f48fb8', '#7fc48a', '#c9a7ee']
const wingColors = ['#a875e0', '#f4a6c8', '#f4c542', '#7fb8e8']

const makeSpring: SceneFactory = ({ small }) => {
  const petalCount = small ? 22 : 45
  const butterflyCount = small ? 2 : 4
  let petals: Petal[] | null = null
  let butterflies: Butterfly[] | null = null

  const newPetal = (w: number, h: number, anywhere: boolean): Petal => ({
    x: anywhere ? Math.random() * w : -20,
    y: anywhere ? Math.random() * h : Math.random() * h * 0.6,
    vx: 18 + Math.random() * 30,
    vy: 10 + Math.random() * 22,
    size: 5 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 3,
    phase: Math.random() * Math.PI * 2,
    color: petalColors[Math.floor(Math.random() * petalColors.length)],
  })

  const newButterfly = (w: number, h: number, i: number): Butterfly => ({
    x: Math.random() * w,
    y: 0,
    vx: (i % 2 ? 1 : -1) * (22 + Math.random() * 20),
    baseY: h * (0.2 + Math.random() * 0.5),
    size: 11 + Math.random() * 6,
    phase: Math.random() * Math.PI * 2,
    flap: 0,
    color: wingColors[i % wingColors.length],
  })

  return {
    frame(ctx, w, h, dt) {
      if (!petals) petals = Array.from({ length: petalCount }, () => newPetal(w, h, true))
      if (!butterflies) butterflies = Array.from({ length: butterflyCount }, (_, i) => newButterfly(w, h, i))
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i]
        p.phase += dt * 1.5
        p.x += (p.vx + Math.sin(p.phase) * 14) * dt
        p.y += (p.vy + Math.cos(p.phase * 0.8) * 8) * dt
        p.rot += p.spin * dt
        if (p.x > w + 20 || p.y > h + 20) {
          petals[i] = newPetal(w, h, false)
          continue
        }
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.cos(p.phase)))
        ctx.globalAlpha = 0.8
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }

      for (const b of butterflies) {
        b.phase += dt * 1.1
        b.flap += dt * 14
        b.x += b.vx * dt
        b.y = b.baseY + Math.sin(b.phase * 1.7) * 28
        if (b.vx > 0 && b.x > w + 30) b.x = -30
        if (b.vx < 0 && b.x < -30) b.x = w + 30
        const spread = Math.abs(Math.cos(b.flap))
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(Math.sin(b.phase * 1.7) * 0.2)
        ctx.globalAlpha = 0.9
        ctx.fillStyle = b.color
        ctx.strokeStyle = 'rgba(60,30,90,0.45)'
        ctx.lineWidth = 1
        for (const dir of [-1, 1]) {
          ctx.save()
          ctx.scale(dir * Math.max(spread, 0.12), 1)
          ctx.beginPath()
          ctx.ellipse(b.size * 0.55, -b.size * 0.3, b.size * 0.6, b.size * 0.45, -0.4, 0, Math.PI * 2)
          ctx.ellipse(b.size * 0.4, b.size * 0.35, b.size * 0.4, b.size * 0.3, 0.5, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
          ctx.restore()
        }
        ctx.strokeStyle = '#4a2c6b'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(0, -b.size * 0.5)
        ctx.lineTo(0, b.size * 0.5)
        ctx.stroke()
        ctx.restore()
      }
      ctx.globalAlpha = 1
    },
  }
}

export function SpringCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, makeSpring)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}
