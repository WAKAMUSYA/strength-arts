import { notFound } from 'next/navigation'
import LabArticleDetailView from '../LabArticleDetailView'
import type { LabArticle } from '../types'
import { courseArticleNavigation, getCourseLibrary, type LabCourse } from './course'

export default function CourseArticleDetail({
  course,
  articles,
  slug,
}: {
  course: LabCourse
  articles: readonly LabArticle[]
  slug: string
}) {
  const article = articles.find((candidate) => candidate.slug === slug)
  if (!article) notFound()

  const { lectures, guides, essays } = getCourseLibrary(course)
  const index = lectures.findIndex((lesson) => lesson.slug === slug)
  const next = index >= 0 ? lectures[index + 1] : undefined
  const related = index >= 0 ? [...guides, ...essays].find((candidate) =>
    candidate.category === article.category || candidate.tags?.some((tag) => article.tags.includes(tag)),
  ) : undefined
  const articleView = index < 0 ? article : {
    ...article,
    roadmapNumber: index + 1,
    nextArticle: next ? { slug: next.slug, title: next.title } : undefined,
  }

  return (
    <LabArticleDetailView
      article={articleView}
      labTitle={course.title}
      basePath={course.basePath}
      navigation={courseArticleNavigation(course, article)}
      lecture={index >= 0 ? {
        position: `第${index + 1}講 / 全${lectures.length}講`,
        related,
      } : undefined}
    />
  )
}
