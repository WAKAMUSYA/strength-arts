import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { HYPERTROPHY_ARTICLES } from '@/data/hypertrophyArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '筋肉が大きくならない', desc: '筋トレしてもサイズが変わらない' },
  { label: '形が変わらない', desc: '全体的にのっぺりしている' },
  { label: '筋肉痛がこない', desc: '効いている感覚が全くない' },
  { label: '疲労だけ溜まる', desc: '関節が痛くなるだけで発達しない' }
]

export default function HypertrophyArticlesPage() {
  return (
    <LabArticlesView
      labTitle="筋肥大研究所"
      basePath="/lab/hypertrophy"
      articleIdPrefix="hypertrophy"
      articles={HYPERTROPHY_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
