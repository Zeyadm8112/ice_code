import type { Metadata } from "next"
import Link from "next/link"
import { getData } from "@/lib/data"
import { getArticles, cleanLocale, articlePath, formatDate, SITE_URL } from "@/lib/articles"
import { Navbar } from "@/components/landing/navbar"
import { Footer } from "@/components/landing/footer"
import { LangSync } from "@/components/lang-sync"

type Props = { searchParams: Promise<{ lang?: string; page?: string }> }

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const locale = cleanLocale((await searchParams).lang)
  const ar = locale === "ar"
  return {
    title: ar ? "المقالات | ICE CODE" : "Articles | ICE CODE",
    description: ar ? "مقالات ودراسات حالة وأخبار من ICE CODE." : "Articles, case studies and news from ICE CODE.",
    alternates: {
      canonical: `${SITE_URL}/articles${ar ? "?lang=ar" : ""}`,
      languages: { en: `${SITE_URL}/articles`, ar: `${SITE_URL}/articles?lang=ar` },
    },
  }
}

export default async function ArticlesPage({ searchParams }: Props) {
  const sp = await searchParams
  const locale = cleanLocale(sp.lang)
  const ar = locale === "ar"
  const page = Math.max(1, Number(sp.page) || 1)
  const [list, social] = await Promise.all([getArticles(locale, page), getData<any>("social")])
  const items = list?.items ?? []
  const pages = list ? Math.ceil(list.total / list.pageSize) : 1
  const q = (p: number) => `/articles?${ar ? "lang=ar&" : ""}page=${p}`

  return (
    <>
      <LangSync lang={locale} />
      <main className="min-h-screen bg-background" dir={ar ? "rtl" : "ltr"} lang={locale}>
        <Navbar />
        <section className="pt-32 pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4 mb-10">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#07223F]">{ar ? "المقالات" : "Articles"}</h1>
              <Link href={ar ? "/articles" : "/articles?lang=ar"} className="text-sm font-medium text-[#1877F2] border border-border rounded-lg px-3 py-2 hover:border-[#1877F2]/40">
                {ar ? "English" : "العربية"}
              </Link>
            </div>

            {items.length === 0 ? (
              <p className="text-muted-foreground py-16 text-center">{ar ? "لا توجد مقالات منشورة بعد." : "No articles published yet."}</p>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {items.map((a) => (
                  <Link key={a.slug} href={articlePath(a.slug, locale)} className="group block border border-border rounded-2xl overflow-hidden bg-white hover:shadow-lg hover:border-[#1877F2]/30 transition-all">
                    {a.cover && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={a.cover.url} alt={a.cover.alt || a.title} width={a.cover.width ?? undefined} height={a.cover.height ?? undefined} loading="lazy" className="w-full h-48 object-cover" />
                    )}
                    <div className="p-6">
                      <div className="text-xs text-muted-foreground mb-2">
                        {[a.category?.name, formatDate(a.publishedAt, locale), `${a.readingMinutes} ${ar ? "د قراءة" : "min read"}`].filter(Boolean).join(" · ")}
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
                {page > 1 && <Link className="px-4 py-2 border border-border rounded-lg" href={q(page - 1)}>{ar ? "السابق" : "Previous"}</Link>}
                <span className="px-4 py-2 text-muted-foreground">{page} / {pages}</span>
                {page < pages && <Link className="px-4 py-2 border border-border rounded-lg" href={q(page + 1)}>{ar ? "التالي" : "Next"}</Link>}
              </nav>
            )}
          </div>
        </section>
        <Footer socialLinks={social} />
      </main>
    </>
  )
}
