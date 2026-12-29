import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { GOLF_ARTICLES } from '@/data/golfArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={GOLF_ARTICLES} slug={params.slug} />
}
