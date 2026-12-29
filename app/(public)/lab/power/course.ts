import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { POWER_ARTICLES } from '@/data/powerArticles'

const OBSTACLES: LabObstacle[] = [
  { label: 'バーが肩まで上がらない', desc: '胸や太ももの高さでバーが止まってしまう' },
  { label: '腕が先に曲がる', desc: 'セカンドプルでアームベンド（腕引き）が起きる' },
  { label: 'キャッチで鎖骨が痛い', desc: 'フロントラックが組めず、手首や鎖骨にバーが当たる' },
  { label: 'パワー（速度）が出ない', desc: 'どうしても動作がゆっくりになってしまう' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-pw-1',
    title: 'オリンピック・ウエイトリフティングとスプリントパフォーマンスの相関関係',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2005,
    doi: '10.1519/00124278-200511000-00010',
    findings: 'クリーンのMAX重量（体重比）と、10mおよび30mスプリントタイムには極めて高い負の相関（重量が上がるほどタイムが縮まる）が見られた。',
    citationCount: 385,
    tag: 'スポーツ転移'
  },
  {
    id: 'res-pw-2',
    title: 'パワークリーンにおけるトリプルエクステンションの生体力学的分析',
    journal: 'Sports Biomechanics',
    year: 2012,
    doi: '10.1080/14763141.2012.671355',
    findings: 'セカンドプルの瞬間、股関節の伸展パワーはスクワットやデッドリフトなど他のどの抵抗トレーニング種目よりも高い値（W/kg）を記録した。',
    citationCount: 294,
    tag: 'RFD/パワー出力'
  },
  {
    id: 'res-pw-3',
    title: 'フックグリップ使用時の前腕筋電図（EMG）分析と運動単位の動員',
    journal: 'International Journal of Sports Science & Coaching',
    year: 2018,
    doi: '10.1177/1747954118771181',
    findings: 'フックグリップ使用時は前腕屈筋群の活動が有意に低下し、結果として下肢から体幹を介したエネルギー伝達効率が向上することが示唆された。',
    citationCount: 122,
    tag: 'グリップ技術'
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
  title: "クリーン＆スナッチ研究所",
  description: "力の立ち上がりや股関節・膝・足首の連動から、クリーンとスナッチの技術を考えます。",
  image: "/power.jpg",
  basePath: "/lab/power",
  articles: POWER_ARTICLES,
  essaySlugs: ["martial-arts-relaxation", "tanden-and-second-pull", "unfixed-footwork-catch-stance"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
