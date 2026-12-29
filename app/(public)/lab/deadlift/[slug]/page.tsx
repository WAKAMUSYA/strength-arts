import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { DEADLIFT_ARTICLES } from '@/data/deadliftArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={DEADLIFT_ARTICLES} slug={params.slug} />
}
