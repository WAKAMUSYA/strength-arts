import { redirect } from 'next/navigation'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'
import { benchpressPath, benchpressThemeArticles } from '@/data/benchpressCourse'

export default function BenchpressArticlesPage({
  searchParams,
}: {
  searchParams: { tab?: string; topic?: string; obstacle?: string }
}) {
  const { tab, topic, obstacle } = searchParams
  if (typeof obstacle === 'string' && !benchpressThemeArticles.some((article) => article.obstacleTag === obstacle)) {
    const lesson = BENCHPRESS_ARTICLES.find((article) => article.roadmapNumber && article.obstacleTag === obstacle)
    if (lesson) redirect(`${benchpressPath}/${lesson.slug}`)
  }

  const params = new URLSearchParams({ tab: tab === 'essays' ? 'essays' : 'guide' })
  if (tab === 'program' && !obstacle) {
    params.set('topic', 'programs')
    redirect(`${benchpressPath}?${params}#programs`)
  }
  if (typeof topic === 'string') params.set('topic', topic)
  if (typeof obstacle === 'string' && benchpressThemeArticles.some((article) => article.obstacleTag === obstacle)) {
    params.set('obstacle', obstacle)
  }
  redirect(`${benchpressPath}?${params}#roadmap`)
}
