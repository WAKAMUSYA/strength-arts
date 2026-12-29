import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { ARM_ARTICLES } from '@/data/armArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '腕が太くならない', desc: 'Tシャツの袖が余ってしまう' },
  { label: '二頭筋に効かない', desc: '前腕ばかり疲れてしまう' },
  { label: '三頭筋に効かない', desc: 'プレスダウンで腕の裏が熱くならない' },
  { label: '重量が伸びない', desc: 'カールの重量が全く上がらない' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-arm-1',
    title: '上腕三頭筋の長頭に対する肩関節角度の影響',
    journal: 'European Journal of Applied Physiology',
    year: 2018,
    doi: '10.1007/s00421-018-3858-3',
    findings: '肩関節を180度屈曲（腕を頭上に上げた状態）で行うエクステンションは、肩関節を0度（腕を下ろした状態）で行うよりも三頭筋長頭の筋肥大を有意に促進する。',
    citationCount: 156,
    tag: '挙上角度'
  },
  {
    id: 'res-arm-2',
    title: '血流制限（BFR）が上腕二頭筋の筋肥大に与える影響',
    journal: 'Journal of Applied Physiology',
    year: 2000,
    doi: '10.1152/jappl.2000.88.1.61',
    findings: '低負荷（1RMの20%）であっても、血流制限を行うことで高負荷トレーニングと同等の筋肥大および筋力向上効果が得られる。',
    citationCount: 890,
    tag: 'BFR'
  },
  {
    id: 'res-arm-3',
    title: '上腕二頭筋におけるスピネイト（回外）の重要性',
    journal: 'Journal of Sports Sciences',
    year: 2015,
    doi: '10.1080/02640414.2014.992036',
    findings: 'ダンベルカール中に前腕を回外（スピネイト）させる動作を加えることで、単なる屈曲よりも上腕二頭筋短頭の筋電図活動が最大で30%増加する。',
    citationCount: 210,
    tag: 'フォーム'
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
  }
]

export const course = {
  title: "腕トレ研究所",
  description: "上腕二頭筋と上腕三頭筋の働きから、腕を鍛える種目の選び方や負荷のかけ方を考えます。",
  image: "/arm/arm1.jpg",
  basePath: "/lab/arms",
  articles: ARM_ARTICLES,
  essaySlugs: ["fat-grip-irradiation-law", "triceps-longhead-lats-connection", "arm-cheating-negatives"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
