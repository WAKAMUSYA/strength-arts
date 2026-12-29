import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { ZIJU_ARTICLES } from '@/data/zijuArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={ZIJU_ARTICLES} slug={params.slug} />
}
