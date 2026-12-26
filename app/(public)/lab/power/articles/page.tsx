import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { POWER_ARTICLES } from '@/data/powerArticles'

const OBSTACLES: LabObstacle[] = [
  { label: 'バーが肩まで上がらない', desc: '胸や太ももの高さでバーが止まってしまう' },
  { label: '腕が先に曲がる', desc: 'セカンドプルでアームベンド（腕引き）が起きる' },
  { label: 'キャッチで鎖骨が痛い', desc: 'フロントラックが組めず、手首や鎖骨にバーが当たる' },
  { label: 'パワー（速度）が出ない', desc: 'どうしても動作がゆっくりになってしまう' }
]

export default function PowerArticlesPage() {
  return (
    <LabArticlesView
      labTitle="クリーン＆スナッチ研究所"
      basePath="/lab/power"
      articleIdPrefix="power"
      articles={POWER_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
