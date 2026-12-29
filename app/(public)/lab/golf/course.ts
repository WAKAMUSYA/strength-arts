import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { GOLF_ARTICLES } from '@/data/golfArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '飛距離が伸びない', desc: 'ヘッドスピードが上がらず、ボール初速が出ない' },
  { label: 'スライスが直らない', desc: '軌道がアウトサイドインになり、フェースが開く' },
  { label: 'ダフリ・トップが出る', desc: 'アーリーエクステンション（起き上がり）が起きている' },
  { label: '腰や背中が痛い', desc: '関節の役割分担ができず、腰椎を過剰に捻っている' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-golf-1',
    title: 'ゴルフスイングにおけるキネマティック・シーケンスとクラブヘッド速度の相関',
    journal: 'Journal of Sports Sciences',
    year: 2008,
    doi: '10.1080/02640410801930194',
    findings: 'プロゴルファーはアマチュアに比べ、骨盤→胸郭→腕→クラブの順序での加速と減速（シーケンス）が極めて明確であり、これがヘッドスピードの決定的な要因であった。',
    citationCount: 412,
    tag: '運動連鎖'
  },
  {
    id: 'res-golf-2',
    title: 'ダウンスイング時の垂直方向の床反力（GRF）と飛距離の関係',
    journal: 'Sports Biomechanics',
    year: 2016,
    doi: '10.1080/14763141.2016.1142491',
    findings: 'PGAツアー選手のデータ解析により、左足への強烈な垂直方向の床反力（体重の約2倍）が、骨盤の回転速度およびクラブヘッド速度の増大と強く相関することが判明した。',
    citationCount: 325,
    tag: '床反力/GRF'
  },
  {
    id: 'res-golf-3',
    title: 'ゴルフスイングにおけるアーリーエクステンションの生体力学的要因と腰椎への負荷',
    journal: 'International Journal of Sports Physical Therapy',
    year: 2020,
    doi: '10.26603/ijspt20200588',
    findings: '股関節（特にリードレッグ）の内旋可動域の制限がアーリーエクステンションの主原因であり、これは腰椎への過剰なストレス（腰痛）に直結することが示唆された。',
    citationCount: 154,
    tag: '障害予防'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "デッドリフト研究所",
    "desc": "ヒップヒンジ、広背筋の連動、床から引き上げる技術。",
    "href": "/lab/deadlift"
  },
  {
    "title": "スクワット研究所",
    "desc": "骨格アライメント、しゃがみの深さ、下半身出力の力学。",
    "href": "/lab/squat"
  },
  {
    "title": "脚トレ研究所",
    "desc": "大腿四頭筋・ハムストリングス・臀部の機能解剖と負荷設計。",
    "href": "/lab/legs"
  }
]

export const course = {
  title: "ゴルフ研究所",
  description: "地面から受ける力や体の回旋を手がかりに、ゴルフスイングの飛距離と正確性を考えます。",
  image: "/golf.jpg",
  basePath: "/lab/golf",
  articles: GOLF_ARTICLES,
  essaySlugs: ["target-oriented-immersion", "tool-embodiment-and-affordance"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
