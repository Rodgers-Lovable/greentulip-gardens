import type { Metadata } from 'next'
import BookNow from '@/views/BookNow'
import { eventTypeBySlug } from '@/lib/event-types'
import { marketingEnabled } from '@/lib/marketing-contacts'

export const metadata: Metadata = {
  title: 'Check Availability',
  description: 'Check availability at GreenTulip Gardens. Tell us about your event and our team will be in touch within 24 hours to discuss your requirements.',
  keywords: 'book GreenTulip Gardens, event booking Meru Kenya, wedding venue booking, garden event reservation',
  alternates: { canonical: 'https://greentulip.co.ke/book' },
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { type } = await searchParams
  const slug = Array.isArray(type) ? type[0] : type
  const key = slug?.toLowerCase()
  const eventType = key && Object.hasOwn(eventTypeBySlug, key) ? eventTypeBySlug[key] : undefined

  return (
    <BookNow key={eventType ?? 'none'} initialEventType={eventType} offersEnabled={marketingEnabled()} />
  )
}
