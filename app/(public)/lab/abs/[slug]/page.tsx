import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { ABS_ARTICLES } from '@/data/absArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={ABS_ARTICLES} slug={params.slug} />
}
