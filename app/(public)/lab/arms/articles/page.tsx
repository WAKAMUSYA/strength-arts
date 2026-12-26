import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { ARM_ARTICLES } from '@/data/armArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '腕が太くならない', desc: 'Tシャツの袖が余ってしまう' },
  { label: '二頭筋に効かない', desc: '前腕ばかり疲れてしまう' },
  { label: '三頭筋に効かない', desc: 'プレスダウンで腕の裏が熱くならない' },
  { label: '重量が伸びない', desc: 'カールの重量が全く上がらない' }
]

export default function ArmsArticlesPage() {
  return (
    <LabArticlesView
      labTitle="腕トレ研究所"
      basePath="/lab/arms"
      articleIdPrefix="arms"
      articles={ARM_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
