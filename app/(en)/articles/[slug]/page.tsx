import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ArticleView } from "@/components/articles-views"
import { getArticle } from "@/lib/articles"
import { getData } from "@/lib/data"
import { articleMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return articleMetadata((await params).slug, "en")
}

export default async function Page({ params }: Props) {
  const [a, social] = await Promise.all([getArticle((await params).slug, "en"), getData<any>("social")])
  if (!a) notFound()
  return <ArticleView lang="en" a={a} social={social} />
}
