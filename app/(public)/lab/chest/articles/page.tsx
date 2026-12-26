import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { CHEST_ARTICLES } from '@/data/chestArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '胸に効かない', desc: '腕や肩ばかりが疲れる' },
  { label: '内側が発達しない', desc: '大胸筋の谷間を作りたい' },
  { label: '上部が薄い', desc: '鎖骨下の大胸筋上部を鍛えたい' },
  { label: '重量が伸びない', desc: 'プレス系種目の重量が停滞' }
]

export default function ChestArticlesPage() {
  return (
    <LabArticlesView
      labTitle="胸トレ研究所"
      basePath="/lab/chest"
      articleIdPrefix="chest"
      articles={CHEST_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
