import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { SHOULDER_ARTICLES } from '@/data/shoulderArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '肩幅が広がらない', desc: 'メロンのような丸みが作れない' },
  { label: '肩が痛い', desc: 'プレスやレイズで関節が引っかかる' },
  { label: '首がすくんで痛い', desc: 'サイドレイズで僧帽筋ばかり疲れる' },
  { label: '重量が伸びない', desc: 'ショルダープレスが重くならない' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-sh-1',
    title: '肩関節の外転角度と三角筋中部のEMG活動の相関',
    journal: 'Journal of Biomechanics',
    year: 2012,
    doi: '10.1016/j.jbiomech.2012.08.005',
    findings: '腕を横に開く際、60度〜90度の範囲で三角筋中部の活動が最大化し、それ以上上げると僧帽筋上部の関与が優位になる。',
    citationCount: 142,
    tag: '挙上角度'
  },
  {
    id: 'res-sh-2',
    title: 'アーノルドプレス vs ダンベルショルダープレスの筋電図分析',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2017,
    doi: '10.1519/JSC.0000000000001705',
    findings: 'アーノルドプレスは通常のショルダープレスと比較して、三角筋前部および中部の活動時間を有意に延長させる（TUTが長い）ことが示された。',
    citationCount: 89,
    tag: '種目比較'
  },
  {
    id: 'res-sh-3',
    title: 'スキャプラプレーンでの挙上がインピンジメントに与える影響',
    journal: 'Clinical Biomechanics',
    year: 2015,
    doi: '10.1016/j.clinbiomech.2015.03.011',
    findings: '腕を体の真横ではなく、前方約30度（肩甲骨面）で挙上することで、肩峰下のスペースが確保され、インピンジメントのリスクが大幅に減少する。',
    citationCount: 205,
    tag: '怪我予防'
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
    "title": "腕トレ研究所",
    "desc": "上腕二頭筋・三頭筋の力学とモーメントアーム最適化。",
    "href": "/lab/arms"
  }
]

export const course = {
  title: "肩トレ研究所",
  description: "三角筋の前部・中部・後部の働きと、肩関節の安定性を踏まえたトレーニングを考えます。",
  image: "/shoulder/shoulder1.jpg",
  basePath: "/lab/shoulder",
  articles: SHOULDER_ARTICLES,
  essaySlugs: ["lateral-raise-pinky-up", "rear-delt-scapular-kinematics", "overhead-press-kinetic-chain"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
