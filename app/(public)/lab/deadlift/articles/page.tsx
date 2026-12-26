import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { DEADLIFT_ARTICLES } from '@/data/deadliftArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '重量が伸びない', desc: '床から全く浮かない、または膝下で止まる' },
  { label: '腰が痛い', desc: '引いた翌日に腰痛がひどい' },
  { label: '背中が曲がる', desc: 'ラウンドバックしてしまう' },
  { label: 'グリップが持たない', desc: '手が滑ってバーを落としてしまう' }
]

export default function DeadliftArticlesPage() {
  return (
    <LabArticlesView
      labTitle="デッドリフト研究所"
      basePath="/lab/deadlift"
      articleIdPrefix="deadlift"
      articles={DEADLIFT_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
