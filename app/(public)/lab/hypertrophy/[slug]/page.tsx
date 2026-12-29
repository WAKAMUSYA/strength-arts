import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { HYPERTROPHY_ARTICLES } from '@/data/hypertrophyArticles'
import { course } from '../course'

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={HYPERTROPHY_ARTICLES} slug={params.slug} />
}
