import type { Metadata } from 'next'
import Weddings from '@/views/experiences/Weddings'

export const metadata: Metadata = {
  title: 'Weddings & Ceremonies',
  description: 'Garden wedding venue in Meru, Kenya. Ceremonies and receptions at GreenTulip Gardens in Nkubu for up to 500 guests, with tents on hire and indoor space for rain.',
  keywords: 'wedding venue Meru Kenya, garden wedding Nkubu, outdoor wedding ceremony, bridal venue Meru County, wedding reception Kenya',
  alternates: { canonical: 'https://greentulip.co.ke/experiences/weddings' },
}

export default function Page() {
  return <Weddings />
}
