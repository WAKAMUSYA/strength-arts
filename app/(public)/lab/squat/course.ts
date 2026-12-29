import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { SQUAT_ARTICLES } from '@/data/squatArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '重量が伸びない', desc: 'ある重量から全く挙がらない' },
  { label: '深くしゃがめない', desc: 'パラレルまで下りない' },
  { label: '腰が痛い', desc: 'バットウィンクや腰椎の痛み' },
  { label: '停滞した', desc: 'プラトーに陥っている' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-sq-1',
    title: 'スクワットの深さが大臀筋および大腿四頭筋の筋電図活動に与える影響',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2002,
    doi: '10.1519/1533-4287(2002)016<0428:TEOSDO>2.0.CO;2',
    findings: '大臀筋の筋活動は、大腿が床と平行になるパラレルスクワットで最大となり、それ以上深くしゃがんでも有意な増加は見られない。四頭筋の活動は深さに比例して増加する。',
    citationCount: 452,
    tag: 'しゃがみの深さ'
  },
  {
    id: 'res-sq-2',
    title: 'ハイバーとローバーのキネマティクスおよびキネティクス比較',
    journal: 'Journal of Human Kinetics',
    year: 2017,
    doi: '10.1515/hukin-2017-0027',
    findings: 'ローバースクワットはハイバーに比べ、股関節伸展モーメントが有意に大きく、膝関節伸展モーメントが小さい。これにより、背面筋群の出力がより要求される。',
    citationCount: 184,
    tag: 'バーポジション'
  },
  {
    id: 'res-sq-3',
    title: 'ウェイトリフティングベルトが腹腔内圧（IAP）に及ぼす影響',
    journal: 'Medicine and Science in Sports and Exercise',
    year: 1989,
    doi: '10.1249/00005768-198904000-00010',
    findings: '高重量のスクワット中にベルトを着用することで腹腔内圧（IAP）が有意に上昇し、脊柱にかかる圧縮力が減少し、体幹の安定性が高まる。',
    citationCount: 356,
    tag: '腹圧 (IAP)'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "ベンチプレス研究所",
    "desc": "フォーム、バーの軌道、肩への負担、プログラム設計。",
    "href": "/lab/benchpress"
  },
  {
    "title": "デッドリフト研究所",
    "desc": "ヒップヒンジ、広背筋の連動、床から引き上げる技術。",
    "href": "/lab/deadlift"
  },
  {
    "title": "脚トレ研究所",
    "desc": "大腿四頭筋・ハムストリングス・臀部の機能解剖と負荷設計。",
    "href": "/lab/legs"
  }
]

export const course = {
  title: "スクワット研究所",
  description: "骨盤の動き、足首の可動性、膝との連動を手がかりに、スクワットのフォームを考えます。",
  image: "/squat/sq1.jpg",
  basePath: "/lab/squat",
  articles: SQUAT_ARTICLES,
  essaySlugs: ["martial-arts-itsuki", "tanden-vs-iap", "hakkei-and-triple-extension"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
  chapterSize: 3,
  chapterTitles: ["構えとしゃがみ方", "身体を支えて立ち上がる"],
} satisfies LabCourse
