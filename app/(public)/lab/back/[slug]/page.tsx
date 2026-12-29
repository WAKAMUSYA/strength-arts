import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { BACK_ARTICLES } from '@/data/backArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={BACK_ARTICLES} slug={params.slug} />
}
