import type { Metadata } from 'next'
import Accommodation from '@/views/experiences/Accommodation'

export const metadata: Metadata = {
  title: 'Accommodation',
  description: 'Stay overnight at GreenTulip Gardens in Nkubu, Meru County. Eight cottages with private bathrooms, bed only or bed and breakfast, and garden views.',
  keywords: 'accommodation Nkubu, garden cottages Meru Kenya, overnight stay Meru County, bed and breakfast Kenya, nature lodge Meru',
  alternates: { canonical: 'https://greentulip.co.ke/experiences/accommodation' },
}

export default function Page() {
  return <Accommodation />
}
