import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://picknispickleball.com'
  const routes = ['', '/development', '/community', '/about', '/contact']

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '/community' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.8,
  }))
}
