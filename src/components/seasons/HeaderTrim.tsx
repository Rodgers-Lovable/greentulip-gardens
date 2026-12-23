'use client'

import { Heart } from 'lucide-react'
import { useSeason } from './SeasonProvider'

const heartTones = ['text-rose-600', 'text-pink-400', 'text-rose-800', 'text-pink-300']
const hearts = Array.from({ length: 28 }, (_, i) => ({
  left: `${((i + 0.5) / 28) * 100}%`,
  tone: heartTones[i % heartTones.length],
  size: i % 2 === 0 ? 'size-2.5' : 'size-2',
  drop: i % 2 === 0 ? 'h-1.5' : 'h-2.5',
}))

const flagColors = ['#c4a1e8', '#f7d774', '#9ad0a0', '#f5a8c8', '#a8d4f0']
const flags = Array.from({ length: 22 }, (_, i) => ({
  left: `${((i + 0.5) / 22) * 100}%`,
  color: flagColors[i % flagColors.length],
}))

function Hearts({ lead }: { lead: boolean }) {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-px bg-pink-300/80" />
      {hearts.map((h, i) => (
        <span
          key={i}
          className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
          style={{ left: h.left }}
        >
          <span className={`w-px bg-pink-300/80 ${h.drop}`} />
          <Heart className={`${h.size} ${h.tone} ${lead ? 'opacity-70' : ''}`} fill="currentColor" strokeWidth={0} />
        </span>
      ))}
    </>
  )
}

function Bunting({ lead }: { lead: boolean }) {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-px bg-violet-300/80" />
      {flags.map((f, i) => (
        <span
          key={i}
          className={`absolute top-0 -translate-x-1/2 ${lead ? 'opacity-80' : ''}`}
          style={{
            left: f.left,
            borderLeft: '7px solid transparent',
            borderRight: '7px solid transparent',
            borderTop: `12px solid ${f.color}`,
          }}
        />
      ))}
    </>
  )
}

export function HeaderTrim() {
  const state = useSeason()
  if (!state || (state.season !== 'valentines' && state.season !== 'easter')) return null
  const lead = state.phase === 'lead'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full z-10 h-4 overflow-hidden"
    >
      {state.season === 'valentines' ? <Hearts lead={lead} /> : <Bunting lead={lead} />}
    </div>
  )
}
