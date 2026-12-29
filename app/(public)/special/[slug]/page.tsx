import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { SPECIAL_ARTICLES } from '@/data/specialArticles'

export default function SpecialArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const articleIndex = SPECIAL_ARTICLES.findIndex((art) => art.slug === slug)
  const article = SPECIAL_ARTICLES[articleIndex]

  if (!article) {
    return notFound()
  }

  const nextInList =
    articleIndex < SPECIAL_ARTICLES.length - 1
      ? SPECIAL_ARTICLES[articleIndex + 1]
      : undefined

  const enrichedArticle = article.nextArticle
    ? article
    : nextInList
      ? { ...article, nextArticle: { title: nextInList.title, slug: nextInList.slug } }
      : article

  return (
    <LabArticleDetailView
      article={enrichedArticle}
      labTitle="武道・哲学研究所"
      basePath="/special"
      tabLabels={{
        basic: '特別コラム',
        applied: '武術×力学',
        program: '実践プログラム',
      }}
    />
  )
}
