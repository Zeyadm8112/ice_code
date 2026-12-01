import { CONTENT_TAG } from "@/lib/data"
import { PM_API, PM_ORG, type Lang } from "@/lib/site"

export interface ArticleMedia { url: string; alt?: string | null; width?: number | null; height?: number | null }
export interface ArticleSummary {
  slug: string; type: string; locale: string; title: string; summary?: string | null; cover?: ArticleMedia | null
  category?: { slug: string; name: string } | null; tags: { slug: string; name: string }[]
  publishedAt?: string | null; readingMinutes: number; authorName?: string | null
}
export interface Article extends ArticleSummary {
  bodyHtml?: string | null; updatedAt?: string | null
  alternates: { locale: string; slug: string; url: string }[]
  related: ArticleSummary[]
  seo: { title?: string; description?: string | null; robots?: string; ogTitle?: string | null; ogDescription?: string | null; ogImage?: string | null; jsonLd?: string[] }
}
export interface ArticleList { items: ArticleSummary[]; total: number; page: number; pageSize: number }

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${PM_API}/public/v1/${PM_ORG}${path}`, { next: { revalidate: 300, tags: [CONTENT_TAG] } })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

export const getArticles = (lang: Lang, page = 1, pageSize = 12) => get<ArticleList>(`/articles?locale=${lang}&page=${page}&pageSize=${pageSize}`)
export const getArticle = (slug: string, lang: Lang) => get<Article>(`/articles/${encodeURIComponent(slug)}?locale=${lang}`)

export function formatDate(iso: string | null | undefined, lang: Lang) {
  if (!iso) return ""
  return new Date(iso).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" })
}
