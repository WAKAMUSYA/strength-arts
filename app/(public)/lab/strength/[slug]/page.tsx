import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { STRENGTH_ARTICLES } from '@/data/strengthArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={STRENGTH_ARTICLES} slug={params.slug} />
}
