import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { ABS_ARTICLES } from '@/data/absArticles'
import { getSAMemberStatus, getArticleStatus } from '@/app/actions/sa-member'

export default async function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = ABS_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  const { isMember, user } = await getSAMemberStatus()
  const articleId = `abs/${slug}`
  const { isFavorite, isRead } = await getArticleStatus(articleId)
  const isLocked = !isMember && article.type === 'program'

  return (
    <LabArticleDetailView
      article={article}
      labTitle="腹トレ研究所"
      basePath="/lab/abs"
      articleId={articleId}
      isLocked={isLocked}
      isFavorite={isFavorite}
      isRead={isRead}
      isLoggedIn={Boolean(user)}
    />
  )
}
