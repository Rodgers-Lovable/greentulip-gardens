'use client'

import { useEffect, useRef, type CSSProperties } from 'react'

const fromTransform = {
  up: (distance: number) => `translateY(${distance}px)`,
  left: () => 'translateX(-20px)',
  right: () => 'translateX(20px)',
  scale: () => 'scale(0.95)',
  pop: () => 'scale(0.8)',
  grow: () => 'scaleX(0)',
}

interface RevealProps {
  as?: 'div' | 'h1' | 'p'
  from?: keyof typeof fromTransform
  distance?: number
  /** Seconds. */
  delay?: number
  /** Seconds. */
  duration?: number
  /** For above-the-fold content: starts visible, animates with CSS, needs no JS. */
  eager?: boolean
  id?: string
  className?: string
  children?: React.ReactNode
}

type Target = { el: HTMLElement; settleMs: number }

const targets = new Map<Element, Target>()
let observer: IntersectionObserver | undefined

// One shared observer for every Reveal on the page.
function getObserver() {
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const target = targets.get(entry.target)
      if (!entry.isIntersecting || !target) continue
      observer?.unobserve(entry.target)
      targets.delete(entry.target)
      target.el.dataset.reveal = 'in'
      // Drop the reveal styles afterwards so the element's own transitions work again.
      setTimeout(() => {
        target.el.dataset.reveal = 'done'
      }, target.settleMs)
    }
  })
  return observer
}

/** Fade-in on scroll. Reduced motion is handled in globals.css. */
export function Reveal({
  as: Tag = 'div',
  from = 'up',
  distance = 20,
  delay = 0,
  duration,
  eager = false,
  id,
  className,
  children,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || eager) return
    const settleMs = ((duration ?? 0.7) + delay) * 1000 + 100
    targets.set(el, { el, settleMs })
    getObserver().observe(el)
    return () => {
      targets.delete(el)
      observer?.unobserve(el)
    }
  }, [delay, duration, eager])

  const style = {
    '--reveal-from': fromTransform[from](distance),
    '--reveal-delay': `${delay}s`,
    ...(duration !== undefined && { '--reveal-duration': `${duration}s` }),
  } as CSSProperties

  return (
    <Tag
      ref={ref as React.Ref<never>}
      id={id}
      data-reveal={eager ? 'eager' : 'hidden'}
      className={className}
      style={style}
    >
      {children}
    </Tag>
  )
}
