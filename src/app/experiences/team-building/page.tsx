import type { Metadata } from 'next'
import TeamBuilding from '@/views/experiences/TeamBuilding'

export const metadata: Metadata = {
  title: 'Team Building & Retreats',
  description: 'Team building and corporate events at GreenTulip Gardens in Meru: an indoor hall with projectors and sound, lawns for outdoor sessions, groups of up to 200.',
  keywords: 'team building Meru Kenya, corporate retreat Nkubu, conference venue Meru County, outdoor team activities Kenya, corporate events',
  alternates: { canonical: 'https://greentulip.co.ke/experiences/team-building' },
}

export default function Page() {
  return <TeamBuilding />
}
