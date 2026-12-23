'use client'

import { useEffect, type RefObject } from 'react'

export interface Scene {
  /** dt in seconds, capped. Sizes are CSS pixels. */
  frame(ctx: CanvasRenderingContext2D, w: number, h: number, dt: number): void
}

export type SceneFactory = (opts: { small: boolean }) => Scene

/**
 * Runs a canvas scene. Pauses when off-screen or the tab is hidden.
 * Pass `watch` to observe a different element for visibility (the hero).
 */
export function useCanvasScene(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  factory: SceneFactory,
  active = true,
) {
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const scene = factory({ small: window.innerWidth < 640 })
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let visible = true

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      scene.frame(ctx, w, h, dt)
      raf = requestAnimationFrame(tick)
    }

    const sync = () => {
      cancelAnimationFrame(raf)
      if (visible && !document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    io.observe(canvas)
    document.addEventListener('visibilitychange', sync)
    sync()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [canvasRef, factory, active])
}
