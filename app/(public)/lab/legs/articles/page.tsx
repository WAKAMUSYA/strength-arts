import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { LEG_ARTICLES } from '@/data/legArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '脚が太くならない', desc: 'ズボンがダブつく' },
  { label: '裏ももに効かない', desc: '前ももばかり筋肉痛になる' },
  { label: 'お尻に効かない', desc: 'ヒップアップしたい' },
  { label: '重量が伸びない', desc: 'スクワットが重くならない' },
  { label: 'ふくらはぎが細い', desc: 'カーフが育たない' },
  { label: '腰が痛い', desc: 'スクワットで腰を痛める' }
]

export default function LegsArticlesPage() {
  return (
    <LabArticlesView
      labTitle="脚トレ研究所"
      basePath="/lab/legs"
      articleIdPrefix="legs"
      articles={LEG_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
