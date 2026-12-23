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
  len: number
  width: number
  streamer: boolean
  color: string
}

const colors = ['#111111', '#bb1a1a', '#006600', '#ffffff', '#bb1a1a', '#006600']

function makeFlags(light: boolean): SceneFactory {
  return ({ small }) => {
    const count = Math.round((small ? 22 : 48) * (light ? 0.45 : 1))
    const speed = light ? 0.55 : 1
    let pieces: Piece[] | null = null

    const spawn = (w: number, h: number, i: number, initial: boolean): Piece => {
      const streamer = i % 3 === 0
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : -20 - Math.random() * 60,
        vy: (streamer ? 40 + Math.random() * 40 : 55 + Math.random() * 70) * speed,
        sway: 14 + Math.random() * 24,
        phase: Math.random() * Math.PI * 2,
        spin: (streamer ? 1.2 : 2 + Math.random() * 3) * speed,
        len: streamer ? 36 + Math.random() * 30 : 7 + Math.random() * 5,
        width: streamer ? 3 : 4 + Math.random() * 3,
        streamer,
        color: colors[i % colors.length],
      }
    }

    return {
      frame(ctx, w, h, dt) {
        if (!pieces) pieces = Array.from({ length: count }, (_, i) => spawn(w, h, i, true))
        ctx.clearRect(0, 0, w, h)
        pieces.forEach((p, i) => {
          p.y += p.vy * dt
          p.phase += p.spin * dt
          if (p.y > h + 70) pieces![i] = spawn(w, h, i, false)
          const x = p.x + Math.sin(p.phase * 0.5) * p.sway
          ctx.strokeStyle = 'rgba(17,17,17,0.45)'
          ctx.fillStyle = p.color
          if (p.streamer) {
            ctx.lineWidth = p.width + 1.5
            ctx.strokeStyle = 'rgba(17,17,17,0.35)'
            ctx.beginPath()
            ctx.moveTo(x, p.y)
            ctx.bezierCurveTo(x + 10 * Math.sin(p.phase), p.y + p.len * 0.3, x - 10 * Math.sin(p.phase), p.y + p.len * 0.6, x, p.y + p.len)
            ctx.stroke()
            ctx.lineWidth = p.width
            ctx.strokeStyle = p.color
            ctx.stroke()
          } else {
            ctx.save()
            ctx.translate(x, p.y)
            ctx.rotate(p.phase)
            ctx.scale(1, Math.cos(p.phase * 1.3))
            ctx.lineWidth = 1
            ctx.fillRect(-p.width / 2, -p.len / 2, p.width, p.len)
            ctx.strokeRect(-p.width / 2, -p.len / 2, p.width, p.len)
            ctx.restore()
          }
        })
      },
    }
  }
}

const heavy = makeFlags(false)
const light = makeFlags(true)

export function FlagCanvas({ light: isLight = false }: { light?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useCanvasScene(ref, isLight ? light : heavy)
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" />
}
