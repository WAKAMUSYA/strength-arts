import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { POWER_ARTICLES } from '@/data/powerArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={POWER_ARTICLES} slug={params.slug} />
}
