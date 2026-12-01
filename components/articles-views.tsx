import Link from "next/link"
import { articleUrlPath, articlesPath, type Lang } from "@/lib/site"
import { formatDate, type Article, type ArticleList } from "@/lib/articles"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"

const TXT = {
  en: { title: "Articles", empty: "No articles published yet.", min: "min read", all: "← All articles", related: "Related articles", prev: "Previous", next: "Next", other: "العربية" },
  ar: { title: "المقالات", empty: "لا توجد مقالات منشورة بعد.", min: "د قراءة", all: "كل المقالات →", related: "اقرأ أيضًا", prev: "السابق", next: "التالي", other: "English" },
} as const

export function ArticleListView({ lang, data, page, social }: { lang: Lang; data: ArticleList | null; page: number; social: any }) {
  const t = TXT[lang]
  const items = data?.items ?? []
  const pages = data ? Math.ceil(data.total / data.pageSize) : 1
  const q = (p: number) => `${articlesPath(lang)}?page=${p}`
  return (
    <main className="min-h-screen bg-background" dir={lang === "ar" ? "rtl" : "ltr"}>
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#07223F]">{t.title}</h1>
            <a href={articlesPath(lang === "ar" ? "en" : "ar")} hrefLang={lang === "ar" ? "en" : "ar"} className="text-sm font-medium text-[#1877F2] border border-border rounded-lg px-3 py-2">{t.other}</a>
          </div>
          {items.length === 0 ? (
            <p className="text-muted-foreground py-16 text-center">{t.empty}</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((a, i) => (
                <Link key={a.slug} href={articleUrlPath(a.slug, lang)} className="group block border border-border rounded-2xl overflow-hidden bg-white hover:shadow-lg hover:border-[#1877F2]/30 transition-all">
                  {a.cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={a.cover.url} alt={a.cover.alt || a.title} width={a.cover.width ?? 640} height={a.cover.height ?? 360}
                      loading={i < 3 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "auto"} decoding="async" className="w-full h-48 object-cover" />
                  )}
                  <div className="p-6">
                    <div className="text-xs text-muted-foreground mb-2">
                      {[a.category?.name, formatDate(a.publishedAt, lang), `${a.readingMinutes} ${t.min}`].filter(Boolean).join(" · ")}
                    </div>
                    <h2 className="text-lg font-bold text-[#07223F] group-hover:text-[#1877F2] transition-colors mb-2">{a.title}</h2>
                    {a.summary && <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{a.summary}</p>}
                  </div>
                </Link>
              ))}
            </div>
          )}
          {pages > 1 && (
            <nav className="flex justify-center gap-3 mt-12" aria-label="Pagination">
              {page > 1 && <Link className="px-4 py-2 border border-border rounded-lg" href={q(page - 1)}>{t.prev}</Link>}
              <span className="px-4 py-2 text-muted-foreground">{page} / {pages}</span>
              {page < pages && <Link className="px-4 py-2 border border-border rounded-lg" href={q(page + 1)}>{t.next}</Link>}
            </nav>
          )}
        </div>
      </section>
      <Footer socialLinks={social} />
    </main>
  )
}

export function ArticleView({ lang, a, social }: { lang: Lang; a: Article; social: any }) {
  const t = TXT[lang]
  const other = a.alternates.find((x) => x.locale !== lang && (x.locale === "en" || x.locale === "ar"))
  return (
    <>
      {a.seo?.jsonLd?.map((j, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: j.replace(/</g, "\\u003c") }} />)}
      <main className="min-h-screen bg-background" dir={lang === "ar" ? "rtl" : "ltr"}>
        <Navbar />
        <article className="pt-32 pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between gap-4 text-sm mb-6">
              <Link href={articlesPath(lang)} className="text-[#1877F2] hover:underline">{t.all}</Link>
              {other && <a href={articleUrlPath(other.slug, other.locale as Lang)} hrefLang={other.locale} className="text-muted-foreground hover:text-[#1877F2]">{other.locale === "ar" ? "العربية" : "English"}</a>}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#07223F] leading-tight mb-4">{a.title}</h1>
            <div className="text-sm text-muted-foreground mb-8">
              {[a.authorName, formatDate(a.publishedAt, lang), `${a.readingMinutes} ${t.min}`].filter(Boolean).join(" · ")}
            </div>
            {a.cover && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.cover.url} alt={a.cover.alt || a.title} width={a.cover.width ?? 960} height={a.cover.height ?? 540} fetchPriority="high" decoding="async" className="w-full h-auto rounded-2xl mb-10" />
            )}
            {/* Written by staff in the Project Manager editor. */}
            <div className="article-body" dangerouslySetInnerHTML={{ __html: a.bodyHtml || "" }} />
            {a.related.length > 0 && (
              <aside className="mt-16 border-t border-border pt-8">
                <h2 className="text-xl font-bold text-[#07223F] mb-4">{t.related}</h2>
                <ul className="space-y-3">
                  {a.related.map((r) => <li key={r.slug}><Link href={articleUrlPath(r.slug, lang)} className="text-[#1877F2] hover:underline">{r.title}</Link></li>)}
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
