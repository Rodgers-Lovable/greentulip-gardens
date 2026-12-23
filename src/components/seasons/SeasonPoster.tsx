'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { Gift, PartyPopper, X } from 'lucide-react'
import { ArchImage } from '@/components/media/ArchImage'
import { Button } from '@/components/ui/button'
import { posterHref, seasons } from '@/content/seasons'
import { getEndingYear } from '@/lib/seasons'
import posterImage from '@/assets/images/cottages-front-lawn.jpg'
import { ChristmasFrame, NewYearFrame } from './PosterFrames'
import { ConfettiCanvas } from './ConfettiCanvas'
import { useSeason } from './SeasonProvider'

const SHOW_DELAY_MS = 3000
const CONFETTI_MS = 5000

export function SeasonPoster() {
  const state = useSeason()
  if (!state || state.phase !== 'full') return null
  return <Poster key={`${state.season}-${state.preview}`} season={state.season} preview={state.preview} />
}

function ConfettiBurst() {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setDone(true), CONFETTI_MS)
    return () => clearTimeout(t)
  }, [])
  return done ? null : <ConfettiCanvas />
}

function Poster({ season, preview }: { season: string; preview: boolean }) {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  const config = seasons.find((s) => s.id === season)
  const ending = getEndingYear(new Date())
  const storageKey = `gt-season-poster:${season}-${ending}`

  useEffect(() => {
    let seen = false
    if (!preview) {
      try {
        seen = localStorage.getItem(storageKey) === '1'
      } catch {}
    }
    if (seen) return
    const t = setTimeout(() => setOpen(true), SHOW_DELAY_MS)
    return () => clearTimeout(t)
  }, [preview, storageKey])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function close() {
    setOpen(false)
    try {
      localStorage.setItem(storageKey, '1')
    } catch {}
  }

  if (!config || !open) return null

  const years = { ending, next: ending + 1 }
  const heading = config.poster.heading(years)
  const Icon = season === 'christmas' ? Gift : PartyPopper
  const Frame = season === 'christmas' ? ChristmasFrame : NewYearFrame

  return (
    <>
      {season === 'newyear' && !reduced && <ConfettiBurst />}
      <motion.div
        role="dialog"
        aria-label={heading}
        initial={reduced ? false : { opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="fixed inset-x-3 bottom-24 z-40 rounded-xl border border-gold/60 bg-cream p-3 shadow-large sm:inset-x-auto sm:right-4 sm:w-80 sm:p-4"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close seasonal greeting"
          autoFocus={false}
          className="absolute right-2 top-2 z-10 flex size-8 items-center justify-center rounded-full bg-cream/90 text-forest shadow-soft transition-colors hover:bg-cream-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="flex gap-3 sm:flex-col">
          <div className="relative w-24 shrink-0 sm:w-full">
            <ArchImage
              src={posterImage}
              alt="Cottages beside the front lawn at GreenTulip Gardens"
              sizes="(min-width: 640px) 320px, 96px"
              aspectClassName="aspect-4/3"
            />
            <div className="hidden sm:block">
              <Frame />
            </div>
          </div>
          <div className="min-w-0 pr-8 sm:pr-0">
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold-text">
              <Icon className="size-3.5" aria-hidden="true" />
              {config.label}
            </p>
            <h2 className="mt-1 font-heading text-base leading-snug text-forest sm:text-xl">{heading}</h2>
            <p className="mt-1 line-clamp-3 text-sm text-muted-foreground sm:line-clamp-none">
              {config.poster.body(years)}
            </p>
            <Button variant="gold" size="sm" className="mt-2 sm:mt-3" asChild>
              <Link href={posterHref} onClick={close}>
                {config.poster.cta}
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </>
  )
}
