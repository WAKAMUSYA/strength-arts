import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'
import { benchpressLessons, benchpressPath, benchpressTopicGroups } from '@/data/benchpressCourse'
import { getSAMemberStatus, getArticleStatus } from '@/app/actions/sa-member'

export default async function ArticleDetailPage({
  params,
}: {
  params: { slug: string }
}) {
  const { slug } = params
  const article = BENCHPRESS_ARTICLES.find((art) => art.slug === slug)

  if (!article) {
    return notFound()
  }

  const { isMember, user } = await getSAMemberStatus()
  const articleId = `benchpress/${slug}`
  const { isFavorite, isRead } = await getArticleStatus(articleId)
  const isLocked = !isMember && article.type === 'program'

  const lessonIndex = benchpressLessons.findIndex((lesson) => lesson.article.slug === slug)
  const lesson = benchpressLessons[lessonIndex]
  const nextLesson = lesson ? benchpressLessons[lessonIndex + 1] : undefined
  const related = lesson && BENCHPRESS_ARTICLES.find((candidate) => candidate.slug === lesson.related)
  const lecture = lesson && {
    position: `第${lesson.number}講 / 全${benchpressLessons.length}講`,
    reflection: lesson.reflection,
    related: related ? { slug: related.slug, title: related.title } : undefined,
  }
  const topic = benchpressTopicGroups.find(({ slugs }) => slugs.includes(slug))
  const category = article.type === 'program' ? '実践プログラム' : 'テーマ別記事'

  return (
    <LabArticleDetailView
      article={lesson ? {
        ...article,
        nextArticle: nextLesson ? { slug: nextLesson.article.slug, title: nextLesson.title } : undefined,
      } : article}
      labTitle="ベンチプレス研究所"
      basePath={benchpressPath}
      navigation={lesson ? {
        href: `${benchpressPath}#roadmap`,
        label: '講義一覧',
        category: lesson.chapterTitle,
      } : {
        href: `${benchpressPath}?tab=${article.type === 'program' ? 'program' : 'topics'}${topic ? `&topic=${topic.id}` : ''}#roadmap`,
        label: category,
        category,
      }}
      lecture={lecture}
      articleId={articleId}
      isLocked={isLocked}
      isFavorite={isFavorite}
      isRead={isRead}
      isLoggedIn={Boolean(user)}
    />
  )
}
