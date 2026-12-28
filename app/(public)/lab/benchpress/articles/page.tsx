import { redirect } from 'next/navigation'
import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'
import { benchpressLessons, benchpressPath, benchpressTopicGroups } from '@/data/benchpressCourse'

const OBSTACLES: LabObstacle[] = [
  { label: '胸に入らない', desc: '大胸筋に刺激を集中させたい' },
  { label: '肩が痛い', desc: '挙上時に肩前面に違和感がある' },
  { label: '停滞した', desc: 'MAX重量が数ヶ月更新されていない' },
  { label: '腰が反る', desc: 'アーチ形成で腰が痛む・浮いてしまう' },
]

const lectureSlugs = new Set(benchpressLessons.map(({ article }) => article.slug))
const articles = BENCHPRESS_ARTICLES.filter(({ slug }) => !lectureSlugs.has(slug))

export default function BenchpressArticlesPage({
  searchParams,
}: {
  searchParams: { obstacle?: string | string[] }
}) {
  const obstacle = searchParams.obstacle
  if (typeof obstacle === 'string' && !articles.some((article) => article.type !== 'program' && article.obstacleTag === obstacle)) {
    const lesson = BENCHPRESS_ARTICLES.find((article) => lectureSlugs.has(article.slug) && article.obstacleTag === obstacle)
    if (lesson) redirect(`${benchpressPath}/${lesson.slug}`)
  }

  return (
    <LabArticlesView
      labTitle="ベンチプレス研究所"
      basePath={benchpressPath}
      articleIdPrefix="benchpress"
      description="気になるテーマの記事や、練習に使うプログラムを探せます。"
      articles={articles}
      topicGroups={benchpressTopicGroups}
      obstacles={OBSTACLES}
    />
  )
}
