import type { LabCourse } from '@/components/lab/course/course'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { STRENGTH_ARTICLES } from '@/data/strengthArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '重量が伸びない', desc: 'ある重量から全く挙がらない' },
  { label: '停滞した', desc: 'プラトーに陥っている' },
  { label: '筋肉痛がこない', desc: '効いている感覚が全くない' },
  { label: '神経疲労', desc: 'トレーニングの質が落ちている' }
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-str-1',
    title: 'レジスタンストレーニング初期における神経系適応の寄与',
    journal: 'Journal of Applied Physiology',
    year: 1988,
    doi: '10.1152/jappl.1988.64.4.1590',
    findings: 'トレーニング開始から最初の数週間において、筋力の向上は主に神経系の適応（運動単位の動員増加と発火頻度の向上）によるものであり、筋肥大の寄与は小さい。',
    citationCount: 1250,
    tag: '神経適応'
  },
  {
    id: 'res-str-2',
    title: '線形および非線形ピリオダイゼーションが最大筋力に及ぼす影響',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2002,
    doi: '10.1519/1533-4287(2002)016<0250:ACOMUA>2.0.CO;2',
    findings: '非線形（波状）ピリオダイゼーションは、従来の線形ピリオダイゼーションと比較して、ベンチプレスおよびスクワットの1RMを有意に向上させる。',
    citationCount: 485,
    tag: 'プログラム'
  },
  {
    id: 'res-str-3',
    title: '異なる強度のトレーニングが筋肥大および最大筋力に与える影響',
    journal: 'Medicine and Science in Sports and Exercise',
    year: 2015,
    doi: '10.1249/MSS.0000000000000672',
    findings: '高強度・低回数のトレーニングは最大筋力（1RM）の向上において低強度・高回数を上回るが、筋肥大の程度には両グループ間で有意な差は見られなかった。',
    citationCount: 890,
    tag: 'トレーニング強度'
  }
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "筋肥大研究所",
    "desc": "筋量増加のメカニズム、ボリューム・強度設計の理論。",
    "href": "/lab/hypertrophy"
  },
  {
    "title": "スクワット研究所",
    "desc": "骨格アライメント、しゃがみの深さ、下半身出力の力学。",
    "href": "/lab/squat"
  },
  {
    "title": "ベンチプレス研究所",
    "desc": "フォーム、バーの軌道、肩への負担、プログラム設計。",
    "href": "/lab/benchpress"
  }
]

export const course = {
  title: "筋力研究所",
  description: "神経系の適応や絶対筋力と相対筋力の違いから、力を発揮するための練習を考えます。",
  image: "/strength.jpg",
  basePath: "/lab/strength",
  articles: STRENGTH_ARTICLES,
  essaySlugs: ["specificity-and-transfer", "equipped-vs-raw", "post-activation-potentiation"],
  obstacles: OBSTACLES,
  papers: RESEARCH_PAPERS,
  relatedLabs: RELATED_LABS,
} satisfies LabCourse
