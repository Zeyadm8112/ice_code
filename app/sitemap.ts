import type { MetadataRoute } from "next"
import { getArticles } from "@/lib/articles"
import { SITE_URL, articleUrlPath, type Lang } from "@/lib/site"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const languages = { en: `${SITE_URL}`, ar: `${SITE_URL}/ar`, "x-default": `${SITE_URL}` }
  const out: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/ar`, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/articles`, changeFrequency: "weekly", priority: 0.7, alternates: { languages: { en: `${SITE_URL}/articles`, ar: `${SITE_URL}/ar/articles`, "x-default": `${SITE_URL}/articles` } } },
    { url: `${SITE_URL}/ar/articles`, changeFrequency: "weekly", priority: 0.7, alternates: { languages: { en: `${SITE_URL}/articles`, ar: `${SITE_URL}/ar/articles`, "x-default": `${SITE_URL}/articles` } } },
  ]
  for (const lang of ["en", "ar"] as Lang[]) {
    const list = await getArticles(lang, 1, 50)
    for (const a of list?.items ?? []) {
      out.push({ url: `${SITE_URL}${articleUrlPath(a.slug, lang)}`, lastModified: a.publishedAt ? new Date(a.publishedAt) : undefined, changeFrequency: "monthly", priority: 0.6 })
    }
  }
  return out
}
