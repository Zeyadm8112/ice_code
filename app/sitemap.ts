import { MetadataRoute } from 'next'
import { getArticles, articlePath, SITE_URL } from '@/lib/articles'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/articles`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/articles?lang=ar`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
  ]
  for (const locale of ['en', 'ar'] as const) {
    const list = await getArticles(locale, 1, 50)
    for (const a of list?.items ?? []) {
      entries.push({
        url: `${SITE_URL}${articlePath(a.slug, locale)}`,
        lastModified: a.publishedAt ? new Date(a.publishedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      })
    }
  }
  return entries
}
