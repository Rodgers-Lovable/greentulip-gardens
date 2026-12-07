import type { Metadata } from 'next'
import Experiences from '@/views/Experiences'

export const metadata: Metadata = {
  title: 'Experiences',
  description: 'Weddings, picnics, cottage stays, team building and photoshoots at GreenTulip Gardens in Nkubu, Meru County, Kenya.',
  keywords: 'GreenTulip Gardens experiences, wedding venue Meru, picnic venue Kenya, team building Meru, photoshoot location Kenya, accommodation Nkubu',
  alternates: { canonical: 'https://greentulip.co.ke/experiences' },
}

export default function Page() {
  return <Experiences />
}
