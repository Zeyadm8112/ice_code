import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getData } from "@/lib/data"
import { getArticle, cleanLocale, articlePath, formatDate, SITE_URL } from "@/lib/articles"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { LangSync } from "@/components/lang-sync"

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ lang?: string }> }

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params
  const locale = cleanLocale((await searchParams).lang)
  const a = await getArticle(slug, locale)
  if (!a) return { title: "Not found", robots: { index: false } }
  const url = `${SITE_URL}${articlePath(a.slug, locale)}`
  const languages: Record<string, string> = { [locale]: url }
  for (const alt of a.alternates) {
    const l = cleanLocale(alt.locale)
    languages[l] = `${SITE_URL}${articlePath(alt.slug, l)}`
  }
  const title = a.seo.title || a.title
  const description = a.seo.description || a.summary || undefined
  return {
    title,
    description,
    robots: a.seo.robots?.includes("noindex") ? { index: false, follow: true } : { index: true, follow: true },
    alternates: { canonical: url, languages },
    openGraph: {
      type: "article",
      title: a.seo.ogTitle || title,
      description: a.seo.ogDescription || description,
      url,
      images: a.seo.ogImage ? [a.seo.ogImage] : a.cover ? [a.cover.url] : undefined,
      publishedTime: a.publishedAt ?? undefined,
      locale: locale === "ar" ? "ar_EG" : "en_US",
    },
  }
}

export default async function ArticlePage({ params, searchParams }: Props) {
  const { slug } = await params
  const locale = cleanLocale((await searchParams).lang)
  const ar = locale === "ar"
  const [a, social] = await Promise.all([getArticle(slug, locale), getData<any>("social")])
  if (!a) notFound()
  const other = a.alternates.find((x) => x.locale !== locale)

  return (
    <>
      <LangSync lang={locale} />
      {a.seo.jsonLd?.map((j, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j.replace(/</g, "\\u003c") }} />
      ))}
      <main className="min-h-screen bg-background" dir={ar ? "rtl" : "ltr"} lang={locale}>
        <Navbar />
        <article className="pt-32 pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between gap-4 text-sm mb-6">
              <Link href={ar ? "/articles?lang=ar" : "/articles"} className="text-[#1877F2] hover:underline">
                {ar ? "← كل المقالات" : "← All articles"}
              </Link>
              {other && (
                <Link href={articlePath(other.slug, cleanLocale(other.locale))} className="text-muted-foreground hover:text-[#1877F2]">
                  {other.locale === "ar" ? "العربية" : "English"}
                </Link>
              )}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#07223F] leading-tight mb-4">{a.title}</h1>
            <div className="text-sm text-muted-foreground mb-8">
              {[a.authorName, formatDate(a.publishedAt, locale), `${a.readingMinutes} ${ar ? "د قراءة" : "min read"}`].filter(Boolean).join(" · ")}
            </div>
            {a.cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.cover.url} alt={a.cover.alt || a.title} width={a.cover.width ?? undefined} height={a.cover.height ?? undefined} className="w-full rounded-2xl mb-10" />
            )}
            {/* Body HTML is written by staff in the Project Manager editor. */}
            <div className="article-body" dangerouslySetInnerHTML={{ __html: a.bodyHtml || "" }} />

            {a.related.length > 0 && (
              <aside className="mt-16 border-t border-border pt-8">
                <h2 className="text-xl font-bold text-[#07223F] mb-4">{ar ? "اقرأ أيضًا" : "Related articles"}</h2>
                <ul className="space-y-3">
                  {a.related.map((r) => (
                    <li key={r.slug}>
                      <Link href={articlePath(r.slug, locale)} className="text-[#1877F2] hover:underline">{r.title}</Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </article>
        <Footer socialLinks={social} />
      </main>
    </>
  )
}
