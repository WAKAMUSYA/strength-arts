import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { SPECIAL_ARTICLES } from '@/data/specialArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '力みが抜けない', desc: 'どうしても居着いてしまう' },
  { label: 'スピードが出ない', desc: '爆発力や発勁の感覚が掴めない' },
  { label: '軸がブレる', desc: '丹田とIAPのコントロール不良' },
  { label: '目的を見失った', desc: 'ただ重いものを挙げることに疑問がある' },
]

export default function SpecialArticlesPage() {
  return (
    <LabArticlesView
      labTitle="武道・哲学研究所"
      description="特別コラム・武術とバイオメカニクス・武術的プログラムをカテゴリや悩み別に探せます。"
      basePath="/special"
      articleIdPrefix="special"
      articles={SPECIAL_ARTICLES}
      obstacles={OBSTACLES}
      tabLabels={{
        basic: '特別コラム',
        applied: '武術×力学',
        program: '実践プログラム',
      }}
    />
  )
}
