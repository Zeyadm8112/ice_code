import { CONTENT_TAG } from "@/lib/data"

const API = (process.env.NEXT_PUBLIC_PM_API || "https://icemanagmentpo.runasp.net").replace(/\/$/, "")
const ORG = process.env.NEXT_PUBLIC_PM_ORG || "ice-code"
export const SITE_URL = "https://icecodeco.com"

export type Locale = "en" | "ar"
export const cleanLocale = (v?: string | string[]): Locale => (v === "ar" ? "ar" : "en")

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
  seo: { title: string; description?: string | null; robots: string; ogTitle?: string | null; ogDescription?: string | null; ogImage?: string | null; jsonLd: string[] }
}
export interface ArticleList { items: ArticleSummary[]; total: number; page: number; pageSize: number }

async function get<T>(path: string): Promise<T | null> {
  if (!API) return null
  try {
    const res = await fetch(`${API}/public/v1/${ORG}${path}`, { next: { revalidate: 300, tags: [CONTENT_TAG] } })
    return res.ok ? ((await res.json()) as T) : null
  } catch {
    return null
  }
}

export const getArticles = (locale: Locale, page = 1, pageSize = 12) =>
  get<ArticleList>(`/articles?locale=${locale}&page=${page}&pageSize=${pageSize}`)

export const getArticle = (slug: string, locale: Locale) =>
  get<Article>(`/articles/${encodeURIComponent(slug)}?locale=${locale}`)

export const articlePath = (slug: string, locale: Locale) => `/articles/${slug}${locale === "ar" ? "?lang=ar" : ""}`

export function formatDate(iso: string | null | undefined, locale: Locale) {
  if (!iso) return ""
  return new Date(iso).toLocaleDateString(locale === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" })
}
