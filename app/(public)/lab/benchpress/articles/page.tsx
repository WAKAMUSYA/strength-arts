import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '胸に入らない', desc: '大胸筋に刺激を集中させたい' },
  { label: '肩が痛い', desc: '挙上時に肩前面に違和感がある' },
  { label: '停滞した', desc: 'MAX重量が数ヶ月更新されていない' },
  { label: '腰が反る', desc: 'アーチ形成で腰が痛む・浮いてしまう' },
]

export default function BenchpressArticlesPage() {
  return (
    <LabArticlesView
      labTitle="ベンチプレス研究所"
      basePath="/lab/benchpress"
      articleIdPrefix="benchpress"
      articles={BENCHPRESS_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
