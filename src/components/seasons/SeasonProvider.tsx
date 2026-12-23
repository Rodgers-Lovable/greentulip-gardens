'use client'

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from 'react'
import { seasons } from '@/content/seasons'
import { getActiveSeason, type SeasonPhase } from '@/lib/seasons'

interface SeasonState {
  season: string
  phase: SeasonPhase
  /** True when forced by ?season= in the URL. */
  preview: boolean
}

const SeasonContext = createContext<SeasonState | null>(null)

export const useSeason = () => useContext(SeasonContext)

// Snapshot is a string so React can compare it by value. Empty on the server.
function readSnapshot() {
  const params = new URLSearchParams(window.location.search)
  const override = { season: params.get('season'), phase: params.get('phase') }
  const active = getActiveSeason(new Date(), seasons, override)
  if (!active) return ''
  return `${active.season}|${active.phase}|${override.season ? 1 : 0}`
}

function subscribe(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    document.removeEventListener('visibilitychange', onChange)
    window.removeEventListener('popstate', onChange)
  }
}

export function SeasonProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, readSnapshot, () => '')

  const state = useMemo<SeasonState | null>(() => {
    if (!snapshot) return null
    const [season, phase, preview] = snapshot.split('|')
    return { season, phase: phase as SeasonPhase, preview: preview === '1' }
  }, [snapshot])

  useEffect(() => {
    const root = document.documentElement
    if (!state) return
    root.dataset.season = state.season
    root.dataset.seasonPhase = state.phase
    return () => {
      delete root.dataset.season
      delete root.dataset.seasonPhase
    }
  }, [state])

  return <SeasonContext.Provider value={state}>{children}</SeasonContext.Provider>
}

const query = '(prefers-reduced-motion: reduce)'

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', cb)
      return () => mq.removeEventListener('change', cb)
    },
    () => window.matchMedia(query).matches,
    () => true,
  )
}
