'use client'

import { SparkleCanvas } from './SparkleCanvas'
import { FireworksCanvas } from './FireworksCanvas'
import { HeartsCanvas } from './HeartsCanvas'
import { SpringCanvas } from './SpringCanvas'
import { FlagCanvas } from './FlagCanvas'
import { StarsCanvas } from './StarsCanvas'
import { Crescent } from './Crescent'
import { isEid, isNational } from './groups'
import { useSeason, usePrefersReducedMotion } from './SeasonProvider'

export function SeasonHeroEffects() {
  const state = useSeason()
  const reduced = usePrefersReducedMotion()
  if (!state || state.phase !== 'full') return null
  if (isEid(state.season)) {
    return (
      <>
        <Crescent />
        {!reduced && <StarsCanvas />}
      </>
    )
  }
  if (reduced) return null
  if (state.season === 'christmas') return <SparkleCanvas />
  if (state.season === 'valentines') return <HeartsCanvas />
  if (state.season === 'easter') return <SpringCanvas />
  if (state.season === 'newyear') return <FireworksCanvas />
  if (isNational(state.season)) return <FlagCanvas light={state.season === 'labourday'} />
  return null
}
