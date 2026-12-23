'use client'

import { useSeason, usePrefersReducedMotion } from './SeasonProvider'

const bulbColors = ['#e11d48', '#f59e0b', '#22c55e', '#38bdf8', '#f472b6']

const bulbs = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i / 39) * 100}%`,
  color: bulbColors[i % bulbColors.length],
  drop: i % 2 === 0 ? 'h-2' : 'h-3',
  delay: `${((i * 7) % 11) * 0.18}s`,
}))

export function FairyLights() {
  const state = useSeason()
  const reduced = usePrefersReducedMotion()
  if (!state || state.season !== 'christmas') return null

  const animate = state.phase === 'full' && !reduced

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full z-10 h-5 overflow-hidden"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gold/70" />
      {bulbs.map((bulb, i) => (
        <span
          key={i}
          className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
          style={{ left: bulb.left }}
        >
          <span className={`w-px bg-gold/60 ${bulb.drop}`} />
          <span
            className={`size-1.5 rounded-full ${animate ? 'animate-twinkle' : ''} ${state.phase === 'lead' ? 'opacity-70' : ''}`}
            style={{
              backgroundColor: bulb.color,
              boxShadow: `0 0 6px 1px ${bulb.color}`,
              animationDelay: bulb.delay,
            }}
          />
        </span>
      ))}
    </div>
  )
}
