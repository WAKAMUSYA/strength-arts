import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { LEG_ARTICLES } from '@/data/legArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '脚が太くならない', desc: 'ズボンがダブつく' },
  { label: '裏ももに効かない', desc: '前ももばかり筋肉痛になる' },
  { label: 'お尻に効かない', desc: 'ヒップアップしたい' },
  { label: '重量が伸びない', desc: 'スクワットが重くならない' },
  { label: 'ふくらはぎが細い', desc: 'カーフが育たない' },
  { label: '腰が痛い', desc: 'スクワットで腰を痛める' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-leg-1',
    title: 'スクワットの深さが大臀筋および大腿四頭筋の筋電図活動に与える影響',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2002,
    doi: '10.1519/1533-4287(2002)016<0428:TEOSDO>2.0.CO;2',
    findings: '大臀筋の筋活動は、大腿が床と平行になるパラレルスクワットで最大となり、それ以上深くしゃがんでも有意な増加は見られない。',
    citationCount: 452,
    tag: 'スクワット深度'
  },
  {
    id: 'res-leg-2',
    title: '大腿四頭筋の筋肥大に対するシシースクワットとレッグエクステンションの比較',
    journal: 'European Journal of Applied Physiology',
    year: 2020,
    doi: '10.1007/s00421-020-04301-4',
    findings: '股関節を伸展位に保った状態で行う動作（シシースクワット等）は、大腿直筋の肥大においてレッグエクステンションよりも高い効果を示す。',
    citationCount: 89,
    tag: '大腿直筋'
  },
  {
    id: 'res-leg-3',
    title: 'ハムストリングスの部位別筋活動：レッグカール vs デッドリフト',
    journal: 'Journal of Sports Sciences',
    year: 2015,
    doi: '10.1080/02640414.2014.992037',
    findings: 'ヒンジ動作（RDL等）はハムストリングス近位部（お尻側）を、膝関節屈曲（レッグカール）は遠位部（膝側）を選択的に活性化する。',
    citationCount: 310,
    tag: '裏もも'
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
    "title": "腕トレ研究所",
    "desc": "上腕二頭筋・三頭筋の力学とモーメントアーム最適化。",
    "href": "/lab/arms"
  }
]

export const course = {
  title: "脚トレ研究所",
  description: "大腿四頭筋、ハムストリングス、大臀筋の働きから、脚トレのフォームと種目選びを考えます。",
  image: "/leg/leg1.jpg",
  basePath: "/lab/legs",
  articles: LEG_ARTICLES,
  essaySlugs: ["hamstrings-proximal-vs-distal", "belt-squat-biomechanics", "sumo-vs-conventional-deadlift"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
