import type { Metadata } from "next"
import { SITE_URL, articleUrlPath, articlesPath, homePath, type Lang } from "@/lib/site"
import { getArticle } from "@/lib/articles"

const TEXT = {
  en: {
    title: "ICE CODE — Freeze Your Worries, Let Us Handle It",
    description: "ICE CODE delivers cutting-edge software solutions — from mobile apps and web platforms to AI-powered products — built to scale with your ambitions.",
    og: "Cutting-edge software solutions — mobile apps, web platforms, AI products, and branding services.",
    articles: "Articles | ICE CODE",
    articlesDesc: "Articles, case studies and news from ICE CODE, a software development agency in Suez, Egypt.",
    notFound: "Article not found | ICE CODE",
  },
  ar: {
    title: "آيس كود — جمّد همومك، واترك الأمر لنا",
    description: "آيس كود شركة تطوير برمجيات من السويس، مصر: تطبيقات موبايل ومنصات ويب وحلول ذكاء اصطناعي وهوية بصرية، مبنية لتنمو مع طموحك.",
    og: "حلول برمجية متقدمة: تطبيقات موبايل، منصات ويب، منتجات ذكاء اصطناعي وخدمات هوية بصرية.",
    articles: "المقالات | آيس كود",
    articlesDesc: "مقالات ودراسات حالة وأخبار من آيس كود، شركة تطوير البرمجيات في السويس، مصر.",
    notFound: "المقال غير موجود | آيس كود",
  },
} as const

const abs = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`
const languages = (en: string, ar: string) => ({ en: abs(en), ar: abs(ar), "x-default": abs(en) })

export const verification: Metadata["verification"] = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
}

export function homeMetadata(lang: Lang): Metadata {
  const t = TEXT[lang]
  const url = abs(homePath(lang))
  return {
    metadataBase: new URL(SITE_URL),
    title: t.title,
    description: t.description,
    keywords: ["software development", "mobile apps", "web development", "AI", "branding", "ICE CODE", "Egypt", "Suez", "تطوير برمجيات", "تطبيقات موبايل", "السويس"],
    authors: [{ name: "ICE CODE" }],
    creator: "ICE CODE",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    alternates: { canonical: url, languages: languages("/", "/ar") },
    verification,
    openGraph: { type: "website", title: t.title, description: t.og, url, siteName: "ICE CODE", locale: lang === "ar" ? "ar_EG" : "en_US", alternateLocale: lang === "ar" ? ["en_US"] : ["ar_EG"] },
    twitter: { card: "summary_large_image", title: t.title, description: t.og },
  }
}

export function articlesMetadata(lang: Lang): Metadata {
  const t = TEXT[lang]
  return {
    metadataBase: new URL(SITE_URL),
    title: t.articles, description: t.articlesDesc,
    alternates: { canonical: abs(articlesPath(lang)), languages: languages("/articles", "/ar/articles") },
    openGraph: { type: "website", title: t.articles, description: t.articlesDesc, url: abs(articlesPath(lang)), siteName: "ICE CODE", locale: lang === "ar" ? "ar_EG" : "en_US" },
  }
}

export async function articleMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const a = await getArticle(slug, lang)
  if (!a) return { title: TEXT[lang].notFound, robots: { index: false, follow: false } }
  const url = abs(articleUrlPath(a.slug, lang))
  const alternates: Record<string, string> = { [lang]: url }
  for (const x of a.alternates) if (x.locale === "en" || x.locale === "ar") alternates[x.locale] = abs(articleUrlPath(x.slug, x.locale))
  if (alternates.en) alternates["x-default"] = alternates.en
  const title = a.seo?.title || a.title
  const description = a.seo?.description || a.summary || TEXT[lang].articlesDesc
  const image = a.seo?.ogImage || a.cover?.url
  return {
    metadataBase: new URL(SITE_URL),
    title, description,
    robots: a.seo?.robots?.includes("noindex") ? { index: false, follow: true } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    alternates: { canonical: url, languages: alternates },
    openGraph: {
      type: "article", title: a.seo?.ogTitle || title, description: a.seo?.ogDescription || description, url, siteName: "ICE CODE",
      images: image ? [image] : undefined, publishedTime: a.publishedAt ?? undefined, modifiedTime: a.updatedAt ?? undefined, locale: lang === "ar" ? "ar_EG" : "en_US",
    },
    twitter: { card: "summary_large_image", title: a.seo?.ogTitle || title, description: a.seo?.ogDescription || description, images: image ? [image] : undefined },
  }
}

/** Organization + WebSite + ProfessionalService structured data for the home page of each language. */
export function homeJsonLd(lang: Lang) {
  const url = abs(homePath(lang))
  const t = TEXT[lang]
  return [
    { "@context": "https://schema.org", "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "ICE CODE", alternateName: "آيس كود", url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`, email: "contact@icecodeco.com", telephone: "+201120506082",
      address: { "@type": "PostalAddress", addressLocality: "Suez", addressCountry: "EG" } },
    { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "ICE CODE", inLanguage: ["en", "ar"], publisher: { "@id": `${SITE_URL}/#organization` } },
    { "@context": "https://schema.org", "@type": "ProfessionalService", name: "ICE CODE", url, inLanguage: lang, email: "contact@icecodeco.com", telephone: "+201120506082",
      address: { "@type": "PostalAddress", addressLocality: "Suez", addressCountry: "EG" }, description: t.description,
      knowsAbout: ["Web Development", "Mobile App Development", "UI/UX Design", "AI & Machine Learning", "Cloud Infrastructure", "Branding"] },
  ]
}
