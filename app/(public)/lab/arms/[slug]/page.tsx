import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { ARM_ARTICLES } from '@/data/armArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={ARM_ARTICLES} slug={params.slug} />
}
