import type { Metadata } from 'next'
import Packages from '@/views/Packages'

export const metadata: Metadata = {
  title: 'Packages',
  description: 'Event packages at GreenTulip Gardens in Nkubu, Meru: day outs, celebrations, large weddings, corporate retreats and creative shoots.',
  keywords: 'GreenTulip Gardens packages, event packages Meru, wedding packages Kenya, corporate event packages, garden venue pricing',
  alternates: { canonical: 'https://greentulip.co.ke/packages' },
}

export default function Page() {
  return <Packages />
}
