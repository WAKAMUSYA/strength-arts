import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { DEADLIFT_ARTICLES } from '@/data/deadliftArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '重量が伸びない', desc: '床から全く浮かない、または膝下で止まる' },
  { label: '腰が痛い', desc: '引いた翌日に腰痛がひどい' },
  { label: '背中が曲がる', desc: 'ラウンドバックしてしまう' },
  { label: 'グリップが持たない', desc: '手が滑ってバーを落としてしまう' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-dl-1',
    title: 'コンベンショナルとスモウ・デッドリフトのキネマティクスとキネティクスの比較',
    journal: 'Medicine and Science in Sports and Exercise',
    year: 2000,
    doi: '10.1097/00005768-200007000-00013',
    findings: 'コンベンショナルはL4/L5脊椎セグメントにかかるせん断力がスモウよりも有意に大きく、スモウは大腿四頭筋と前脛骨筋の活動が有意に大きいことが判明した。',
    citationCount: 412,
    tag: 'スタンス比較'
  },
  {
    id: 'res-dl-2',
    title: 'デッドリフトにおけるグリップ幅が筋活動と挙上距離に及ぼす影響',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2011,
    doi: '10.1519/JSC.0b013e3181f710b8',
    findings: 'グリップ幅を狭くすると挙上距離が短縮され、バイオメカニクス的仕事量が減少するが、広背筋への要求は維持される。',
    citationCount: 154,
    tag: 'グリップ幅'
  },
  {
    id: 'res-dl-3',
    title: 'デッドリフト時の脊柱起立筋とハムストリングスの同時活動（Co-activation）',
    journal: 'Journal of Biomechanics',
    year: 2018,
    doi: '10.1016/j.jbiomech.2017.11.004',
    findings: 'ヒップヒンジの最下点において、脊柱起立筋のアイソメトリック収縮とハムストリングスの伸張性収縮の強い共収縮が、骨盤の安定性に不可欠である。',
    citationCount: 221,
    tag: 'ヒップヒンジ'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "ベンチプレス研究所",
    "desc": "フォーム、バーの軌道、肩への負担、プログラム設計。",
    "href": "/lab/benchpress"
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
  title: "デッドリフト研究所",
  description: "ヒップヒンジ、広背筋の使い方、グリップ。床から重量を引き上げる動きを、体の連動から考えます。",
  image: "/dedlift.jpg",
  basePath: "/lab/deadlift",
  articles: DEADLIFT_ARTICLES,
  essaySlugs: ["tanden-and-gravity", "relaxation-and-hakkei", "yin-yang-synchronization"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
  chapterSize: 3,
  chapterTitles: ["構えと足幅", "軌道とフィニッシュ"],
} satisfies LabCourse
