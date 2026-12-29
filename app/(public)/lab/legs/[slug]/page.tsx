import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { LEG_ARTICLES } from '@/data/legArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={LEG_ARTICLES} slug={params.slug} />
}
