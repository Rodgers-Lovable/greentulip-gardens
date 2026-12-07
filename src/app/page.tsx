import type { Metadata } from 'next'
import Index from '@/views/Index'

export const metadata: Metadata = {
  title: { absolute: 'GreenTulip Gardens - Garden Wedding Venue in Meru, Kenya' },
  description: 'Garden wedding and events venue in Nkubu, Meru County. Ceremonies for up to 500 guests, picnics, eight cottages, team building and photoshoots beside a river.',
  keywords: 'garden venue Meru, wedding venue Kenya, picnics Meru, accommodation Nkubu, team building venue, photography location Kenya',
  alternates: { canonical: 'https://greentulip.co.ke/' },
}

export default function Page() {
  return <Index />
}
