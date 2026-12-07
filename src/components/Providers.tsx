'use client'

import { MotionConfig } from 'framer-motion'
import { Toaster } from '@/components/ui/toaster'
import { Layout } from '@/components/layout/Layout'
import ScrollToTop from '@/components/ScrollToTop'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Toaster />
      <ScrollToTop />
      <Layout>{children}</Layout>
    </MotionConfig>
  )
}
