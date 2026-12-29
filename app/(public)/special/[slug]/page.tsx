import CourseArticleDetail from '@/components/lab/course/CourseArticleDetail'
import { SPECIAL_ARTICLES } from '@/data/specialArticles'
import { course } from '../course'

const articles = SPECIAL_ARTICLES.map((article, index) => {
  const next = SPECIAL_ARTICLES[index + 1]
  return !article.nextArticle && next
    ? { ...article, nextArticle: { title: next.title, slug: next.slug } }
    : article
})

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  return <CourseArticleDetail course={course} articles={articles} slug={params.slug} />
}
