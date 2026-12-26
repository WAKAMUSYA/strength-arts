import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { BACK_ARTICLES } from '@/data/backArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '背中に効かない', desc: '腕（二頭筋）ばかりが疲れる' },
  { label: '広がりが出ない', desc: '逆三角形のシルエットが作れない' },
  { label: '厚みが出ない', desc: '背中のデコボコ感・密度が足りない' },
  { label: '腰が痛い', desc: 'ローイングやデッドリフトでの腰の痛み' }
]

export default function BackArticlesPage() {
  return (
    <LabArticlesView
      labTitle="背中トレ研究所"
      basePath="/lab/back"
      articleIdPrefix="back"
      articles={BACK_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
