import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { CHEST_ARTICLES } from '@/data/chestArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '胸に効かない', desc: '腕や肩ばかりが疲れる' },
  { label: '内側が発達しない', desc: '大胸筋の谷間を作りたい' },
  { label: '上部が薄い', desc: '鎖骨下の大胸筋上部を鍛えたい' },
  { label: '重量が伸びない', desc: 'プレス系種目の重量が停滞' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-chest-1',
    title: '異なる傾斜角での大胸筋上部・下部の筋電図分析',
    journal: 'European Journal of Applied Physiology',
    year: 2021,
    doi: '10.1007/s00421-021-04678-x',
    findings: 'インクライン30度が大胸筋上部の活性化に最も効果的であり、それ以上の角度では三角筋前部の関与が顕著になる。',
    citationCount: 45,
    tag: '角度力学'
  },
  {
    id: 'res-chest-2',
    title: 'ダンベル vs バーベル：ベンチプレス中の筋活動比較',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2017,
    doi: '10.1519/JSC.0000000000001880',
    findings: 'バーベルプレスは大胸筋全体の強い張力を生み出す（高重量の挙上）のに優れるが、ダンベルプレスは大胸筋内側への収縮刺激を有意に高める。',
    citationCount: 112,
    tag: 'EMG比較'
  },
  {
    id: 'res-chest-3',
    title: 'マインドマッスルコネクションが胸部の筋活動に与える影響',
    journal: 'European Journal of Sport Science',
    year: 2016,
    doi: '10.1080/17461391.2015.1073144',
    findings: '大胸筋の収縮に意識を向ける（内的焦点）だけで、60%1RMの負荷において大胸筋の筋活動レベルが約22%向上することが確認された。',
    citationCount: 89,
    tag: '神経・運動連鎖'
  },
  {
    id: 'res-chest-4',
    title: 'ダンベルフライとベンチプレスの大胸筋動員パターンの違い',
    journal: 'International Journal of Sports Medicine',
    year: 2020,
    doi: '10.1055/a-1152-3211',
    findings: 'ダンベルフライは最大伸展位（ボトム）における大胸筋の筋活動が最も高まるが、トップポジションでの負荷低下が著しい。ストレッチ種目としての有効性が示唆。',
    citationCount: 34,
    tag: '種目間比較'
  },
  {
    id: 'res-chest-5',
    title: '大胸筋下部へのアプローチ：ディップス vs デクラインプレス',
    journal: 'Journal of Biomechanics',
    year: 2019,
    doi: '10.1016/j.jbiomech.2019.01.023',
    findings: '前傾姿勢を維持した加重ディップスは、デクラインベンチプレスと比較して大胸筋下部および前鋸筋の活動レベルが同等以上に高く、体幹の安定性にも寄与する。',
    citationCount: 56,
    tag: '下部線維アプローチ'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "ベンチプレス研究所",
    "desc": "フォーム、バーの軌道、肩への負担、プログラム設計。",
    "href": "/lab/benchpress"
  },
  {
    "title": "肩研究所",
    "desc": "三角筋前・中・後部の選択的肥大と肩関節の安定性。",
    "href": "/lab/shoulder"
  },
  {
    "title": "背中研究所",
    "desc": "広背筋・僧帽筋の働きと肩甲骨の連動コントロール。",
    "href": "/lab/back"
  }
]

export const course = {
  title: "胸トレ研究所",
  description: "大胸筋の解剖と力学をもとに、プレスやフライのフォーム、種目選びを考えます。",
  image: "/chest/chest10.jpg",
  basePath: "/lab/chest",
  articles: CHEST_ARTICLES,
  essaySlugs: ["mind-muscle-connection", "sns-fake-workout-forms", "anatomical-differences-chest"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
