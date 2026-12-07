'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

const ScrollToTop = () => {
  const pathname = usePathname()

  useEffect(() => {
    // Leave hash links (/packages#grand-event) to the browser.
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default ScrollToTop
