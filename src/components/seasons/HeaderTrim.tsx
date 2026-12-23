'use client'

import { Heart } from 'lucide-react'
import { useSeason, usePrefersReducedMotion } from './SeasonProvider'
import { isEid, isNational } from './groups'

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

const lanterns = Array.from({ length: 16 }, (_, i) => ({
  left: `${((i + 0.5) / 16) * 100}%`,
  drop: i % 2 === 0 ? 'h-1.5' : 'h-3',
  delay: `${((i * 5) % 7) * 0.3}s`,
}))

function Lantern() {
  return (
    <svg viewBox="0 0 12 20" className="h-4 w-2.5" aria-hidden="true">
      <rect x="4" y="0" width="4" height="2" fill="#b9770e" />
      <path d="M2 4 Q6 1 10 4 L9 6 H3z" fill="#b9770e" />
      <path d="M3 6 H9 Q11 11 9 16 H3 Q1 11 3 6z" fill="#f0c14b" stroke="#b9770e" strokeWidth="0.8" />
      <path d="M6 6 V16 M4 6 Q3 11 4 16 M8 6 Q9 11 8 16" stroke="#b9770e" strokeWidth="0.5" fill="none" />
      <rect x="3" y="16" width="6" height="2" fill="#047857" />
    </svg>
  )
}

function Lanterns({ lead, animate }: { lead: boolean; animate: boolean }) {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-px bg-gold/70" />
      {lanterns.map((l, i) => (
        <span
          key={i}
          className="absolute top-0 -translate-x-1/2"
          style={{ left: l.left }}
        >
          <span
            className={`flex origin-top flex-col items-center ${animate ? 'animate-lantern-sway' : ''} ${lead ? 'opacity-80' : ''}`}
            style={{ animationDelay: l.delay }}
          >
            <span className={`w-px bg-gold/70 ${l.drop}`} />
            <span className="drop-shadow-[0_0_4px_rgb(240_193_75/0.8)]">
              <Lantern />
            </span>
          </span>
        </span>
      ))}
    </>
  )
}

function Ribbon({ animate }: { animate: boolean }) {
  const wave = 'M0 8 C15 2 15 2 30 8 S45 14 60 8'
  return (
    <div className="absolute inset-x-0 top-0 h-4 overflow-hidden">
      <svg
        className={`h-4 ${animate ? 'animate-ribbon-wave' : ''}`}
        style={{ width: 'calc(100% + 60px)' }}
        aria-hidden="true"
      >
        <defs>
          <pattern id="kenya-ribbon" width="60" height="16" patternUnits="userSpaceOnUse">
            <path d={wave} transform="translate(0 -4.5)" fill="none" stroke="#111111" strokeWidth="3" />
            <path d={wave} transform="translate(0 -2.2)" fill="none" stroke="#ffffff" strokeWidth="1.4" />
            <path d={wave} fill="none" stroke="#bb1a1a" strokeWidth="3" />
            <path d={wave} transform="translate(0 2.2)" fill="none" stroke="#ffffff" strokeWidth="1.4" />
            <path d={wave} transform="translate(0 4.5)" fill="none" stroke="#006600" strokeWidth="3" />
          </pattern>
        </defs>
        <rect width="100%" height="16" fill="url(#kenya-ribbon)" />
      </svg>
    </div>
  )
}

export function HeaderTrim() {
  const state = useSeason()
  const reduced = usePrefersReducedMotion()
  if (!state) return null
  const { season } = state
  const lead = state.phase === 'lead'
  const animate = !lead && !reduced

  let trim: React.ReactNode = null
  let height = 'h-4'
  if (season === 'valentines') trim = <Hearts lead={lead} />
  else if (season === 'easter') trim = <Bunting lead={lead} />
  else if (isNational(season)) trim = <Ribbon animate={animate} />
  else if (isEid(season)) {
    trim = <Lanterns lead={lead} animate={animate} />
    height = 'h-8'
  }
  if (!trim) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-full z-10 overflow-hidden ${height}`}
    >
      {trim}
    </div>
  )
}
