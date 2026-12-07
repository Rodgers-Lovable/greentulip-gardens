import type { Metadata } from 'next'
import Photoshoots from '@/views/experiences/Photoshoots'

export const metadata: Metadata = {
  title: 'Photoshoots & Filming',
  description: 'Photoshoots and filming at GreenTulip Gardens in Nkubu, Meru. Hedged gardens, lawns, flower beds and a river, with vehicle access for equipment.',
  keywords: 'photoshoot location Meru Kenya, filming venue Kenya, photography backdrop Nkubu, professional photoshoot garden, nature photography Kenya',
  alternates: { canonical: 'https://greentulip.co.ke/experiences/photoshoots' },
}

export default function Page() {
  return <Photoshoots />
}
