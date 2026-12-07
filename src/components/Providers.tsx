'use client'

import { Toaster } from '@/components/ui/toaster'
import ScrollToTop from '@/components/ScrollToTop'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster />
      <ScrollToTop />
      {children}
    </>
  )
}
