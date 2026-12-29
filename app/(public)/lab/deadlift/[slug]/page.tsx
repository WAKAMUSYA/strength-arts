import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { DEADLIFT_ARTICLES } from '@/data/deadliftArticles'

export default function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = DEADLIFT_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  return (
    <LabArticleDetailView
      article={article}
      labTitle="デッドリフト研究所"
      basePath="/lab/deadlift"
    />
  )
}
