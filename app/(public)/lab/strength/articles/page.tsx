import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { STRENGTH_ARTICLES } from '@/data/strengthArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '重量が伸びない', desc: 'ある重量から全く挙がらない' },
  { label: '停滞した', desc: 'プラトーに陥っている' },
  { label: '筋肉痛がこない', desc: '効いている感覚が全くない' },
  { label: '神経疲労', desc: 'トレーニングの質が落ちている' }
]

export default function StrengthArticlesPage() {
  return (
    <LabArticlesView
      labTitle="筋力研究所"
      basePath="/lab/strength"
      articleIdPrefix="strength"
      articles={STRENGTH_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
