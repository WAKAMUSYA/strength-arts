import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { SQUAT_ARTICLES } from '@/data/squatArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '重量が伸びない', desc: 'ある重量から全く挙がらない' },
  { label: '深くしゃがめない', desc: 'パラレルまで下りない' },
  { label: '腰が痛い', desc: 'バットウィンクや腰椎の痛み' },
  { label: '停滞した', desc: 'プラトーに陥っている' }
]

export default function SquatArticlesPage() {
  return (
    <LabArticlesView
      labTitle="スクワット研究所"
      basePath="/lab/squat"
      articleIdPrefix="squat"
      articles={SQUAT_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
