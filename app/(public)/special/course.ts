import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink } from '@/components/lab/types'
import { SPECIAL_ARTICLES } from '@/data/specialArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '力みが抜けない', desc: 'どうしても居着いてしまう' },
  { label: 'スピードが出ない', desc: '爆発力や発勁の感覚が掴めない' },
  { label: '軸がブレる', desc: '丹田とIAPのコントロール不良' },
  { label: '目的を見失った', desc: 'ただ重いものを挙げることに疑問がある' },
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    title: 'ベンチプレス研究所',
    desc: 'フォーム、バーの軌道、肩への負担、プログラム設計。',
    href: '/lab/benchpress',
  },
  {
    title: 'スクワット研究所',
    desc: '骨格アライメント、しゃがみの深さ、下半身出力の力学。',
    href: '/lab/squat',
  },
  {
    title: '脚トレ研究所',
    desc: '大腿四頭筋・ハムストリングス・臀部の機能解剖と負荷設計。',
    href: '/lab/legs',
  },
]

export const course = {
  title: "武道・哲学研究所",
  description: "スポーツ科学と武道・哲学の両方から、脱力、落下、丹田、発勁といった身体操作を探究します。",
  image: "/special.jpg",
  basePath: "/special",
  articles: SPECIAL_ARTICLES,
  essaySlugs: ["relaxation-and-power", "martial-arts-itsuki", "tanden-vs-iap", "hakkei-and-triple-extension", "zen-and-muscle-connection", "zanshin-and-nervous-system", "fascia-and-meridians", "tensegrity-structure", "martial-arts-alignment", "flow-state-tension", "tanden-core-power", "kendo-grip-philosophy", "aikido-inertia-control", "reducing-interference-mechanics"],
  obstacles: OBSTACLES,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
