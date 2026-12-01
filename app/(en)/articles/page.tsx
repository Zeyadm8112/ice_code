import { ArticleListView } from "@/components/articles-views"
import { getArticles } from "@/lib/articles"
import { getData } from "@/lib/data"
import { articlesMetadata } from "@/lib/seo"

export const metadata = articlesMetadata("en")

export default async function Page({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const page = Math.max(1, Number((await searchParams).page) || 1)
  const [data, social] = await Promise.all([getArticles("en", page), getData<any>("social")])
  return <ArticleListView lang="en" data={data} page={page} social={social} />
}
