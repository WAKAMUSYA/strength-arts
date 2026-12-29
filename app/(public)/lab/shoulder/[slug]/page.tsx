import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { SHOULDER_ARTICLES } from '@/data/shoulderArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={SHOULDER_ARTICLES} slug={params.slug} />
}
