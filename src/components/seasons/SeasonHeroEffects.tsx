'use client'

import { SparkleCanvas } from './SparkleCanvas'
import { FireworksCanvas } from './FireworksCanvas'
import { useSeason, usePrefersReducedMotion } from './SeasonProvider'

export function SeasonHeroEffects() {
  const state = useSeason()
  const reduced = usePrefersReducedMotion()
  if (!state || state.phase !== 'full' || reduced) return null
  if (state.season === 'christmas') return <SparkleCanvas />
  if (state.season === 'newyear') return <FireworksCanvas />
  return null
}
