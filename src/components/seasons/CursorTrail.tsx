'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { drawHeart } from './HeartsCanvas'
import { drawGlint } from './SparkleCanvas'
import { drawStar } from './StarsCanvas'
import { isEid, isNational } from './groups'
import { useSeason, usePrefersReducedMotion } from './SeasonProvider'

type Shape = 'glint' | 'heart' | 'star' | 'petal' | 'square' | 'dot'

interface TrailStyle {
  shape: Shape | Shape[]
  colors: string[]
  /** Every nth particle uses `color` instead of a base colour. */
  accent?: { color: string; every: number }
  outline?: string
  glow?: string
  size: [number, number]
  /** Pixels the pointer travels between particles. */
  gap: number
  gravity: number
}

const gold = ['#d99a1c', '#f0c14b', '#b9770e']
const flagColors = ['#111111', '#bb1a1a', '#006600', '#ffffff', '#bb1a1a', '#006600']

const styles: Record<string, TrailStyle> = {
  christmas: { shape: 'glint', colors: gold, accent: { color: '#c8102e', every: 5 }, size: [8, 13], gap: 10, gravity: 20 },
  newyear: {
    shape: 'glint',
    colors: ['#d99a1c', '#f0c14b', '#ffffff', '#ffffff'],
    outline: 'rgba(185,119,14,0.8)',
    glow: 'rgba(217,154,28,0.9)',
    size: [8, 13],
    gap: 10,
    gravity: 20,
  },
  valentines: {
    shape: 'heart',
    colors: ['#e11d48', '#f472b6', '#f9a8c0', '#d99a1c', '#fb7185'],
    outline: 'rgba(159,18,57,0.4)',
    size: [10, 16],
    gap: 11,
    gravity: -25,
  },
  easter: {
    shape: 'petal',
    colors: ['#b48ae0', '#f4c542', '#f48fb8', '#7fc48a'],
    outline: 'rgba(60,30,90,0.45)',
    size: [7, 10],
    gap: 10,
    gravity: 30,
  },
  national: {
    shape: ['square', 'dot'],
    colors: flagColors,
    outline: 'rgba(17,17,17,0.6)',
    size: [6, 9],
    gap: 9,
    gravity: 60,
  },
  labour: {
    shape: ['square', 'dot'],
    colors: flagColors,
    outline: 'rgba(17,17,17,0.6)',
    size: [6, 9],
    gap: 18,
    gravity: 60,
  },
  eid: {
    shape: 'star',
    colors: gold,
    accent: { color: '#0f7a55', every: 4 },
    outline: 'rgba(120,80,10,0.4)',
    size: [7, 11],
    gap: 10,
    gravity: 15,
  },
}

function styleFor(season: string): TrailStyle | null {
  if (isNational(season)) {
    return season === 'labourday' ? styles.labour : styles.national
  }
  if (isEid(season)) return styles.eid
  return styles[season] ?? null
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  age: number
  life: number
  size: number
  rot: number
  spin: number
  shape: Shape
  color: string
}

const MAX_PARTICLES = 50
const finePointer = '(hover: hover) and (pointer: fine)'
const textTarget = 'input, textarea, select, [contenteditable=""], [contenteditable="true"]'

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle, style: TrailStyle) {
  const t = p.age / p.life
  const size = p.size * (1 - 0.6 * t)
  ctx.globalAlpha = Math.min(1, (1 - t) * 1.6)
  ctx.fillStyle = p.color
  ctx.shadowColor = style.glow ?? 'transparent'
  ctx.shadowBlur = style.glow ? 6 : 0
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.rot)
  switch (p.shape) {
    case 'glint':
      drawGlint(ctx, 0, 0, size)
      break
    case 'heart':
      drawHeart(ctx, 0, 0, size)
      break
    case 'star':
      drawStar(ctx, 0, 0, size)
      break
    case 'petal':
      ctx.beginPath()
      ctx.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2)
      ctx.fill()
      break
    case 'square':
      ctx.beginPath()
      ctx.rect(-size / 2, -size / 2, size, size)
      ctx.fill()
      break
    case 'dot':
      ctx.beginPath()
      ctx.arc(0, 0, size / 2, 0, Math.PI * 2)
      ctx.fill()
      break
  }
  if (style.outline) {
    ctx.shadowBlur = 0
    ctx.strokeStyle = style.outline
    ctx.lineWidth = 1
    ctx.stroke()
  }
  ctx.restore()
}

function Trail({ style }: { style: TrailStyle }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const particles: Particle[] = []
    let raf = 0
    let last = 0
    let count = 0
    let lastX = 0
    let lastY = 0
    let travelled = 0
    let hasLast = false

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.age += dt
        if (p.age >= p.life) {
          particles.splice(i, 1)
          continue
        }
        p.vy += style.gravity * dt
        p.x += p.vx * dt
        p.y += p.vy * dt
        p.rot += p.spin * dt
        drawParticle(ctx, p, style)
      }
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
      raf = particles.length && !document.hidden ? requestAnimationFrame(tick) : 0
    }

    const start = () => {
      if (raf || document.hidden) return
      last = performance.now()
      raf = requestAnimationFrame(tick)
    }

    const spawn = (x: number, y: number) => {
      if (particles.length >= MAX_PARTICLES) particles.shift()
      const shapes = Array.isArray(style.shape) ? style.shape : [style.shape]
      const accent = style.accent && count % style.accent.every === 0
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 30,
        vy: (Math.random() - 0.5) * 20 - 6,
        age: 0,
        life: 0.6 + Math.random() * 0.3,
        size: style.size[0] + Math.random() * (style.size[1] - style.size[0]),
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 6,
        shape: shapes[count % shapes.length],
        color: accent && style.accent ? style.accent.color : style.colors[count % style.colors.length],
      })
      count++
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (e.target instanceof Element && e.target.closest(textTarget)) {
        hasLast = false
        return
      }
      if (!hasLast) {
        lastX = e.clientX
        lastY = e.clientY
        hasLast = true
        return
      }
      travelled += Math.hypot(e.clientX - lastX, e.clientY - lastY)
      lastX = e.clientX
      lastY = e.clientY
      if (travelled < style.gap) return
      travelled = 0
      spawn(e.clientX, e.clientY)
      start()
    }

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else if (particles.length) start()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [style])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 size-full" />
}

function useFinePointer() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(finePointer)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(finePointer).matches,
    () => false,
  )
}

export function CursorTrail() {
  const state = useSeason()
  const reduced = usePrefersReducedMotion()
  const fine = useFinePointer()
  if (!state || state.phase !== 'full' || reduced || !fine) return null
  const style = styleFor(state.season)
  return style ? <Trail style={style} /> : null
}
