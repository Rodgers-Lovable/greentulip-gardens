import type { Metadata } from 'next'
import Accommodation from '@/views/experiences/Accommodation'
import { lodgingJsonLd, serializeJsonLd } from '@/lib/structured-data'

export const metadata: Metadata = {
  title: 'Accommodation',
  description: 'Stay overnight at GreenTulip Gardens in Nkubu, Meru County. Eight cottages with private bathrooms, bed only or bed and breakfast, and garden views.',
  keywords: 'accommodation Nkubu, garden cottages Meru Kenya, overnight stay Meru County, bed and breakfast Kenya, nature lodge Meru',
  alternates: { canonical: 'https://greentulip.co.ke/experiences/accommodation' },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(lodgingJsonLd) }}
      />
      <Accommodation />
    </>
  )
}
