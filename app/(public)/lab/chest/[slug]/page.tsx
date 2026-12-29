import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { CHEST_ARTICLES } from '@/data/chestArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={CHEST_ARTICLES} slug={params.slug} />
}
