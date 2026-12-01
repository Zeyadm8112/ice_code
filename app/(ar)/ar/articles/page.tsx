import { ArticleListView } from "@/components/articles-views"
import { getArticles } from "@/lib/articles"
import { getData } from "@/lib/data"
import { articlesMetadata } from "@/lib/seo"

export const metadata = articlesMetadata("ar")

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(1, Number((await searchParams).page) || 1)
  const [data, social] = await Promise.all([getArticles("ar", page), getData<any>("social")])
  return <ArticleListView lang="ar" data={data} page={page} social={social} />
}
