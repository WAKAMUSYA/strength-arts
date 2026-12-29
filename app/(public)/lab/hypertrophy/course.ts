import { pdfDetailsHref, trainingPdfs } from '@/data/training-pdfs'
import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { HYPERTROPHY_ARTICLES } from '@/data/hypertrophyArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '筋肉が大きくならない', desc: '筋トレしてもサイズが変わらない' },
  { label: '形が変わらない', desc: '全体的にのっぺりしている' },
  { label: '筋肉痛がこない', desc: '効いている感覚が全くない' },
  { label: '疲労だけ溜まる', desc: '関節が痛くなるだけで発達しない' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-1',
    title: '筋力トレーニングのボリュームと筋肥大の用量反応関係',
    journal: 'Journal of Sports Sciences',
    year: 2017,
    doi: '10.1080/02640414.2016.1210197',
    findings: '週あたりのセット数が多いほど筋肥大効果は高まる傾向にあるが、過剰なボリュームはオーバートレーニングを招く。',
    citationCount: 412,
    tag: 'ボリューム'
  },
  {
    id: 'res-2',
    title: '筋肥大における低負荷と高負荷トレーニングの比較',
    journal: 'European Journal of Sport Science',
    year: 2015,
    doi: '10.1080/17461391.2014.989922',
    findings: '限界まで追い込めば、低負荷（30% 1RM）でも高負荷（80% 1RM）と同等の筋肥大が起こり得る。',
    citationCount: 285,
    tag: '負荷強度'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "胸研究所",
    "desc": "大胸筋の解剖学的走行、プレス・フライの最適フォーム。",
    "href": "/lab/chest"
  },
  {
    "title": "背中研究所",
    "desc": "広背筋・僧帽筋の働きと肩甲骨の連動コントロール。",
    "href": "/lab/back"
  },
  {
    "title": "脚トレ研究所",
    "desc": "大腿四頭筋・ハムストリングス・臀部の機能解剖と負荷設計。",
    "href": "/lab/legs"
  },
  {
    "title": "自重研究所",
    "desc": "プッシュアップや懸垂など、自重種目のバイオメカニクス。",
    "href": "/lab/ziju"
  }
]

export const course = {
  title: "筋肥大研究所",
  description: "筋肉が大きくなる仕組みから、負荷やトレーニング量の決め方、実践プログラムまで。",
  image: "/muscle.jpg",
  basePath: "/lab/hypertrophy",
  articles: HYPERTROPHY_ARTICLES,
  essaySlugs: ["stretch-mediated", "mtor-pathway", "muscle-fibers"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
  resource: { href: pdfDetailsHref('hypertrophy'), title: `資料PDF「${trainingPdfs.hypertrophy.title}」` },
} satisfies LabCourse
