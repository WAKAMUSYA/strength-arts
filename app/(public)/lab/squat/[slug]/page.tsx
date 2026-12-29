import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { SQUAT_ARTICLES } from '@/data/squatArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={SQUAT_ARTICLES} slug={params.slug} />
}
