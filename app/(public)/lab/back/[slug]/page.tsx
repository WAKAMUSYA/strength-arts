import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { BACK_ARTICLES } from '@/data/backArticles'

export default function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = BACK_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  return (
    <LabArticleDetailView
      article={article}
      labTitle="背中トレ研究所"
      basePath="/lab/back"
    />
  )
}
