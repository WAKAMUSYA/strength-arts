import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { SHOULDER_ARTICLES } from '@/data/shoulderArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '肩幅が広がらない', desc: 'メロンのような丸みが作れない' },
  { label: '肩が痛い', desc: 'プレスやレイズで関節が引っかかる' },
  { label: '首がすくんで痛い', desc: 'サイドレイズで僧帽筋ばかり疲れる' },
  { label: '重量が伸びない', desc: 'ショルダープレスが重くならない' }
]

export default function ShoulderArticlesPage() {
  return (
    <LabArticlesView
      labTitle="肩トレ研究所"
      basePath="/lab/shoulder"
      articleIdPrefix="shoulder"
      articles={SHOULDER_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
