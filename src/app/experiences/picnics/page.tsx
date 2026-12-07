import type { Metadata } from 'next'
import Picnics from '@/views/experiences/Picnics'

export const metadata: Metadata = {
  title: 'Picnics & Day Outs',
  description: 'Picnics and day outs at GreenTulip Gardens in Nkubu, Meru. Lawns, walking paths and a children\'s play area, for groups of 2 to 100. Bring your own food.',
  keywords: 'picnic venue Meru Kenya, day out Nkubu, garden picnic Kenya, outdoor relaxation Meru County, nature day trip',
  alternates: { canonical: 'https://greentulip.co.ke/experiences/picnics' },
}

export default function Page() {
  return <Picnics />
}
