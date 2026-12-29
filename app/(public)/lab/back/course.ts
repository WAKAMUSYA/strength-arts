import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { BACK_ARTICLES } from '@/data/backArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '背中に効かない', desc: '腕（二頭筋）ばかりが疲れる' },
  { label: '広がりが出ない', desc: '逆三角形のシルエットが作れない' },
  { label: '厚みが出ない', desc: '背中のデコボコ感・密度が足りない' },
  { label: '腰が痛い', desc: 'ローイングやデッドリフトでの腰の痛み' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-back-1',
    title: 'ラットプルダウンにおけるグリップ幅と筋活動の関係',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2014,
    doi: '10.1519/JSC.0000000000000202',
    findings: 'ミディアムグリップ（肩幅の1.5倍程度）が、広背筋の活動を最も高める。過度なワイドグリップは可動域を狭め、筋肥大効果を低下させる可能性がある。',
    citationCount: 156,
    tag: 'グリップ幅'
  },
  {
    id: 'res-back-2',
    title: 'チンニング（懸垂）とラットプルダウンのEMG比較',
    journal: 'Research Quarterly for Exercise and Sport',
    year: 2013,
    doi: '10.1080/02701367.2013.762326',
    findings: '自重を用いたチンニングは、同じ相対負荷のラットプルダウンに比べて、体幹安定筋群（腹直筋・脊柱起立筋）の動員が有意に高い。',
    citationCount: 98,
    tag: '種目間比較'
  },
  {
    id: 'res-back-3',
    title: 'グリップの向き（順手・逆手・パラレル）による広背筋活動の差異',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2010,
    doi: '10.1519/JSC.0b013e3181d1569e',
    findings: 'パラレルグリップとアンダーハンド（逆手）グリップは、オーバーハンド（順手）に比べて広背筋下部への筋電図（EMG）活動を優位に高めることが示された。',
    citationCount: 215,
    tag: 'グリップ角度'
  },
  {
    id: 'res-back-4',
    title: 'デッドリフトにおける広背筋のアイソメトリック活動の定量的評価',
    journal: 'European Journal of Applied Physiology',
    year: 2017,
    doi: '10.1007/s00421-017-3603-5',
    findings: 'デッドリフトの引き始めにおいて、広背筋は最大随意収縮（MVC）の約60%のアイソメトリック張力を発揮し、バーベルを体に引き寄せる安定器として機能する。',
    citationCount: 84,
    tag: 'バイオメカニクス'
  },
  {
    id: 'res-back-5',
    title: 'マインド・マッスル・コネクションが広背筋の動員に与える影響',
    journal: 'European Journal of Sport Science',
    year: 2016,
    doi: '10.1080/17461391.2015.1119262',
    findings: '「背中の筋肉を使う」という明確な意識（内的キューイング）を持つことで、持たない場合と比較して広背筋の筋活動レベルが有意に（最大20%）増加した。',
    citationCount: 132,
    tag: '神経伝達'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "胸トレ研究所",
    "desc": "大胸筋の解剖学的走行、プレス・フライの最適フォーム。",
    "href": "/lab/chest"
  },
  {
    "title": "ベンチプレス研究所",
    "desc": "フォーム、バーの軌道、肩への負担、プログラム設計。",
    "href": "/lab/benchpress"
  },
  {
    "title": "肩研究所",
    "desc": "三角筋前・中・後部の選択的肥大と肩関節の安定性。",
    "href": "/lab/shoulder"
  }
]

export const course = {
  title: "背中トレ研究所",
  description: "広背筋、僧帽筋、大円筋の働きと、肩甲骨の動きから背中のトレーニングを考えます。",
  image: "/back/back1.jpg",
  basePath: "/lab/back",
  articles: BACK_ARTICLES,
  essaySlugs: ["dorian-yates-blood-and-guts", "cheating-biomechanics", "thoracic-rotation-row"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
