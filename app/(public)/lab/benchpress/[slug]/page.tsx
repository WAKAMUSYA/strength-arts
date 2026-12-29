import { notFound } from 'next/navigation'
import LabArticleDetailView from '@/components/lab/LabArticleDetailView'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'
import { benchpressEssayGroups, benchpressFeaturedEssays, benchpressLessons, benchpressPath, benchpressTopicGroups, isBenchpressEssay } from '@/data/benchpressCourse'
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
  const isEssay = isBenchpressEssay(slug)
  const topicGroups = isEssay ? benchpressEssayGroups : benchpressTopicGroups
  const topic = topicGroups.find(({ slugs }) => slugs.includes(slug))
  const libraryTab = isEssay ? 'essays' : 'guide'
  const category = isEssay ? 'SAの考察' : '実践ガイド'
  const libraryParams = new URLSearchParams({ tab: libraryTab })
  if (article.type === 'program') {
    libraryParams.set('topic', 'programs')
  } else if (topic && !benchpressFeaturedEssays.includes(slug)) {
    libraryParams.set('topic', topic.id)
  }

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
        label: '基礎講義',
        category: lesson.chapterTitle,
      } : {
        href: `${benchpressPath}?${libraryParams}#${article.type === 'program' ? 'programs' : 'roadmap'}`,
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
