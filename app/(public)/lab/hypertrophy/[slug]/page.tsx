import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { HYPERTROPHY_ARTICLES } from '@/data/hypertrophyArticles'

export default function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = HYPERTROPHY_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  return (
    <LabArticleDetailView
      article={article}
      labTitle="筋肥大研究所"
      basePath="/lab/hypertrophy"
    />
  )
}
