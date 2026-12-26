import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { POWER_ARTICLES } from '@/data/powerArticles'
import { getSAMemberStatus, getArticleStatus } from '@/app/actions/sa-member'

export default async function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = POWER_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  const { isMember, user } = await getSAMemberStatus()
  const articleId = `power/${slug}`
  const { isFavorite, isRead } = await getArticleStatus(articleId)
  const isLocked = !isMember && article.type === 'program'

  return (
    <LabArticleDetailView
      article={article}
      labTitle="クリーン＆スナッチ研究所"
      basePath="/lab/power"
      articleId={articleId}
      isLocked={isLocked}
      isFavorite={isFavorite}
      isRead={isRead}
      isLoggedIn={Boolean(user)}
    />
  )
}
