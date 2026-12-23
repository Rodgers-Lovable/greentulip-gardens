'use client'

import { useRef } from 'react'
import { useCanvasScene, type SceneFactory } from './useCanvasScene'

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  max: number
  color: string
}

const palette = ['#d99a1c', '#f0c14b', '#b9770e', '#ffffff', '#1e3a8a', '#e8b4a0']

const makeFireworks: SceneFactory = ({ small }) => {
  const perBurst = small ? 28 : 56
  let sparks: Spark[] = []
  let clock = 0
  let next = 0.3
  let fired = 0

  const burst = (w: number, h: number) => {
    const cx = w * (0.15 + Math.random() * 0.7)
    const cy = h * (0.12 + Math.random() * 0.45)
    const main = palette[Math.floor(Math.random() * palette.length)]
    for (let i = 0; i < perBurst; i++) {
      const angle = (i / perBurst) * Math.PI * 2 + Math.random() * 0.1
      const speed = 70 + Math.random() * 90
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        max: 1.1 + Math.random() * 0.7,
        color: Math.random() < 0.3 ? palette[Math.floor(Math.random() * palette.length)] : main,
      })
    }
  }

  return {
    frame(ctx, w, h, dt) {
      clock += dt
      if (clock >= next) {
        burst(w, h)
        fired++
        // Opening volley of 4 bursts, then one every few seconds.
        next = clock + (fired < 4 ? 0.35 + Math.random() * 0.5 : 2.5 + Math.random() * 2.5)
      }
      // Fade previous frame for trails.
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.22)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'source-over'

      sparks = sparks.filter((s) => s.life < s.max)
      for (const s of sparks) {
        s.life += dt
        s.vx *= 0.985
        s.vy = s.vy * 0.985 + 60 * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        const a = 1 - s.life / s.max
        ctx.globalAlpha = a
        ctx.fillStyle = s.color
        ctx.shadowColor = '#d99a1c'
        ctx.shadowBlur = s.color === '#ffffff' ? 6 : 0
        ctx.beginPath()
        ctx.arc(s.x, s.y, 1.2 + a * 1.6, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.shadowBlur = 0
      ctx.globalAlpha = 1
    },
  }
}

export function FireworksCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, makeFireworks)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}
