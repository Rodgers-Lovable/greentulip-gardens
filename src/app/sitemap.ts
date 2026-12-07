import type { MetadataRoute } from 'next'
import companyData from '@/data/company.json'

const baseUrl = companyData.company.contact.website

const routes: {
  path: string
  priority: number
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'
}[] = [
  { path: '/', priority: 1, changeFrequency: 'weekly' },
  { path: '/about', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/experiences', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/experiences/weddings', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/experiences/picnics', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/experiences/accommodation', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/experiences/team-building', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/experiences/photoshoots', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/packages', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/gallery', priority: 0.7, changeFrequency: 'weekly' },
  { path: '/book', priority: 0.9, changeFrequency: 'daily' },
  { path: '/location', priority: 0.6, changeFrequency: 'yearly' },
  { path: '/faqs', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path === '/' ? '' : path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
