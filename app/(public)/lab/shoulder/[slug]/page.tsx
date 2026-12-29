import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { SHOULDER_ARTICLES } from '@/data/shoulderArticles'

export default function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = SHOULDER_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  return (
    <LabArticleDetailView
      article={article}
      labTitle="肩トレ研究所"
      basePath="/lab/shoulder"
    />
  )
}
