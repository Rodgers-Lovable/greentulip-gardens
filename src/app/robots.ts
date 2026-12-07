import type { MetadataRoute } from 'next'
import companyData from '@/data/company.json'

const baseUrl = companyData.company.contact.website

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
