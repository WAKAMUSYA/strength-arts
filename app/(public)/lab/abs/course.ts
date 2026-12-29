import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { ABS_ARTICLES } from '@/data/absArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '腹筋が割れない', desc: 'シックスパックが見えない' },
  { label: 'くびれがない', desc: 'ウエストを細くしたい' },
  { label: '下っ腹が出る', desc: 'ぽっこりお腹をへこませたい' },
  { label: '首が痛くなる', desc: 'クランチで首が疲れる' },
  { label: '腰が痛い', desc: 'レッグレイズで腰を痛める' },
  { label: '重量が伸びない', desc: 'スクワット等で体幹がブレる' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-abs-1',
    title: '腹直筋上部と下部の部位特異的な筋活動：クランチとレッグレイズの比較',
    journal: 'Physical Therapy',
    year: 1996,
    doi: '10.1093/ptj/76.3.276',
    findings: 'クランチ（体幹屈曲）は腹直筋上部を、レッグレイズ（骨盤後傾）は腹直筋下部を選択的に活性化する。腹直筋は一つの筋肉だが、部位によって動員パターンが異なる。',
    citationCount: 412,
    tag: '腹直筋'
  },
  {
    id: 'res-abs-2',
    title: '異なる体幹トレーニングにおける腹横筋の超音波測定',
    journal: 'Journal of Orthopaedic & Sports Physical Therapy',
    year: 2004,
    doi: '10.2519/jospt.2004.34.8.471',
    findings: 'ドローイン操作は、他の体幹種目と比較して、腹横筋（インナーマッスル）の厚みを最も増加（収縮）させる。',
    citationCount: 285,
    tag: '腹横筋'
  },
  {
    id: 'res-abs-3',
    title: 'ウェイトリフティングベルトが腹腔内圧（IAP）に及ぼす影響',
    journal: 'Medicine and Science in Sports and Exercise',
    year: 1989,
    doi: '10.1249/00005768-198904000-00010',
    findings: '高重量のスクワット中にベルトを着用することで腹腔内圧（IAP）が有意に上昇し、脊柱にかかる圧縮力が減少する。',
    citationCount: 356,
    tag: '腹圧 (IAP)'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "胸トレ研究所",
    "desc": "大胸筋の解剖学的走行、プレス・フライの最適フォーム。",
    "href": "/lab/chest"
  },
  {
    "title": "背中トレ研究所",
    "desc": "広背筋・僧帽筋の働きと肩甲骨の連動コントロール。",
    "href": "/lab/back"
  },
  {
    "title": "肩トレ研究所",
    "desc": "三角筋前・中・後部の選択的肥大と肩関節の安定性。",
    "href": "/lab/shoulder"
  },
  {
    "title": "脚トレ研究所",
    "desc": "大腿四頭筋・ハムストリングス・臀部の機能解剖と負荷設計。",
    "href": "/lab/legs"
  }
]

export const course = {
  title: "腹トレ研究所",
  description: "腹直筋・腹斜筋の働きや体幹の安定性を知り、目的に合った腹筋トレーニングを考えます。",
  image: "/abs/abs1.jpg",
  basePath: "/lab/abs",
  articles: ABS_ARTICLES,
  essaySlugs: ["core-role-in-big-three", "rib-flare-and-breathing-mechanics", "genetics-of-six-pack-shape"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
