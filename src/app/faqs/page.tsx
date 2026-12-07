import type { Metadata } from 'next'
import FAQs from '@/views/FAQs'
import { faqCategories } from '@/data/faqs'

export const metadata: Metadata = {
  title: 'FAQs - Frequently Asked Questions',
  description: 'Find answers to common questions about booking, pricing, facilities, and services at GreenTulip Gardens venue in Meru, Kenya.',
  keywords: 'GreenTulip Gardens FAQ, venue questions, booking information, pricing details, venue services, event planning',
  alternates: { canonical: 'https://greentulip.co.ke/faqs' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqCategories.flatMap((category) =>
    category.questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  ),
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <FAQs />
    </>
  )
}
