import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { ZIJU_ARTICLES } from '@/data/zijuArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '胸に入らない', desc: '大胸筋に刺激を集中させたい' },
  { label: '肩が痛い', desc: '挙上時に肩前面に違和感がある' },
  { label: '停滞した', desc: 'MAX重量が数ヶ月更新されていない' },
  { label: '腰が反る', desc: 'アーチ形成で腰が痛む・浮いてしまう' }
]

export default function ZijuArticlesPage() {
  return (
    <LabArticlesView
      labTitle="自重トレーニング研究所"
      basePath="/lab/ziju"
      articleIdPrefix="ziju"
      articles={ZIJU_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
