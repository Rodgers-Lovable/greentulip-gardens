'use client'

import { Toaster } from '@/components/ui/toaster'
import ScrollToTop from '@/components/ScrollToTop'
import { SeasonProvider } from '@/components/seasons/SeasonProvider'
import { SeasonPoster } from '@/components/seasons/SeasonPoster'
import { CursorTrail } from '@/components/seasons/CursorTrail'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SeasonProvider>
      <Toaster />
      <ScrollToTop />
      {children}
      <CursorTrail />
      <SeasonPoster />
    </SeasonProvider>
  )
}
