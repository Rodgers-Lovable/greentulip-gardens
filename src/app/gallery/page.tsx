import type { Metadata } from 'next'
import Gallery from '@/views/Gallery'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Photos of GreenTulip Gardens in Nkubu, Meru County: ceremony and reception setups, cottages, lawns, hedged gardens and the river.',
  keywords: 'GreenTulip Gardens gallery, garden photos Kenya, wedding venue photos Meru, event space images, nature photography venue',
  alternates: { canonical: 'https://greentulip.co.ke/gallery' },
}

export default function Page() {
  return <Gallery />
}
