import type { Metadata } from 'next'
import About from '@/views/About'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'The story of GreenTulip Gardens, a family-owned riverside garden venue in Nkubu, Meru County, Kenya.',
  keywords: 'about GreenTulip Gardens, Meru event venue story, garden venue team Kenya, nature event venue Nkubu',
  alternates: { canonical: 'https://greentulip.co.ke/about' },
}

export default function Page() {
  return <About />
}
