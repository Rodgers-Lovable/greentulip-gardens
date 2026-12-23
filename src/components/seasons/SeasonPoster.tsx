'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { Egg, Gift, Heart, PartyPopper, X, type LucideIcon } from 'lucide-react'
import type { StaticImageData } from 'next/image'
import type { ComponentType } from 'react'
import { ArchImage } from '@/components/media/ArchImage'
import { Button } from '@/components/ui/button'
import { posterHref, seasons } from '@/content/seasons'
import { getEndingYear } from '@/lib/seasons'
import lawnImage from '@/assets/images/cottages-front-lawn.jpg'
import tulipImage from '@/assets/images/tulip.jpg'
import groundsImage from '@/assets/images/grounds1.jpeg'
import { ChristmasFrame, EasterFrame, NewYearFrame, ValentinesFrame } from './PosterFrames'
import { ConfettiCanvas } from './ConfettiCanvas'
import { HeartsBurstCanvas } from './HeartsCanvas'
import { useSeason } from './SeasonProvider'

interface PosterLook {
  icon: LucideIcon
  frame: ComponentType
  image: StaticImageData
  alt: string
}

const looks: Record<string, PosterLook> = {
  christmas: { icon: Gift, frame: ChristmasFrame, image: lawnImage, alt: 'Cottages beside the front lawn at GreenTulip Gardens' },
  newyear: { icon: PartyPopper, frame: NewYearFrame, image: lawnImage, alt: 'Cottages beside the front lawn at GreenTulip Gardens' },
  valentines: { icon: Heart, frame: ValentinesFrame, image: tulipImage, alt: 'A pink flower in bloom in the garden' },
  easter: { icon: Egg, frame: EasterFrame, image: groundsImage, alt: 'Manicured lawn and flower beds in the grounds of GreenTulip Gardens' },
}

const SHOW_DELAY_MS = 3000
const CONFETTI_MS = 5000

export function SeasonPoster() {
  const state = useSeason()
  if (!state || state.phase !== 'full') return null
  return <Poster key={`${state.season}-${state.preview}`} season={state.season} preview={state.preview} />
}

function Burst({ season }: { season: string }) {
  const [done, setDone] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setDone(true), CONFETTI_MS)
    return () => clearTimeout(t)
  }, [])
  if (done) return null
  return season === 'valentines' ? <HeartsBurstCanvas /> : <ConfettiCanvas />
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
  const look = looks[season] ?? looks.newyear
  const { icon: Icon, frame: Frame } = look

  return (
    <>
      {(season === 'newyear' || season === 'valentines') && !reduced && <Burst season={season} />}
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
              src={look.image}
              alt={look.alt}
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
