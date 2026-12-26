import LabArticlesView from '@/components/lab/LabArticlesView'
import type { LabObstacle } from '@/components/lab/types'
import { GOLF_ARTICLES } from '@/data/golfArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '飛距離が伸びない', desc: 'ヘッドスピードが上がらず、ボール初速が出ない' },
  { label: 'スライスが直らない', desc: '軌道がアウトサイドインになり、フェースが開く' },
  { label: 'ダフリ・トップが出る', desc: 'アーリーエクステンション（起き上がり）が起きている' },
  { label: '腰や背中が痛い', desc: '関節の役割分担ができず、腰椎を過剰に捻っている' }
]

export default function GolfArticlesPage() {
  return (
    <LabArticlesView
      labTitle="ゴルフ研究所"
      basePath="/lab/golf"
      articleIdPrefix="golf"
      articles={GOLF_ARTICLES}
      obstacles={OBSTACLES}
    />
  )
}
