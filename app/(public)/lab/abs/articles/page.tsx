import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { ABS_ARTICLES } from '@/data/absArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '腹筋が割れない', desc: 'シックスパックが見えない' },
  { label: 'くびれがない', desc: 'ウエストを細くしたい' },
  { label: '下っ腹が出る', desc: 'ぽっこりお腹をへこませたい' },
  { label: '首が痛くなる', desc: 'クランチで首が疲れる' },
  { label: '腰が痛い', desc: 'レッグレイズで腰を痛める' },
  { label: '重量が伸びない', desc: 'スクワット等で体幹がブレる' }
]

export default function AbsArticlesPage() {
  return (
    <LabArticlesView
      labTitle="腹トレ研究所"
      basePath="/lab/abs"
      articleIdPrefix="abs"
      articles={ABS_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
