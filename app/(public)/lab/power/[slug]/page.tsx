import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { POWER_ARTICLES } from '@/data/powerArticles'

export default function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = POWER_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  return (
    <LabArticleDetailView
      article={article}
      labTitle="クリーン＆スナッチ研究所"
      basePath="/lab/power"
    />
  )
}
