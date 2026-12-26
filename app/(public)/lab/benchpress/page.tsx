import LabHubView from '@/components/lab/LabHubView'
import type { LabObstacle, LabRelatedLink, LabResearchPaper } from '@/components/lab/types'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'

const OBSTACLES: LabObstacle[] = [
  { label: '胸に入らない', desc: '大胸筋に刺激を集中させたい' },
  { label: '肩が痛い', desc: '挙上時に肩前面に違和感がある' },
  { label: '停滞した', desc: 'MAX重量が数ヶ月更新されていない' },
  { label: '腰が反る', desc: 'アーチ形成で腰が痛む・浮いてしまう' },
]

const RESEARCH_PAPERS: LabResearchPaper[] = [
  {
    id: 'res-1',
    title: '限界セット数（ボリューム）と大胸筋肥大の相関関係：ランダム化比較試験',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2022,
    doi: '10.1519/JSC.0000000000004123',
    findings:
      '週あたり10セットと20セットの比較において、漸進的過負荷が維持されている限り、高ボリューム群で大胸筋の横断面積（CSA）が著しく増加した。',
    citationCount: 42,
    tag: 'ボリューム設計',
  },
  {
    id: 'res-2',
    title: '異なるベンチプレス角度（0°, 30°, 45°）が筋肉活性化に及ぼす筋電図（EMG）分析',
    journal: 'European Journal of Sport Science',
    year: 2020,
    doi: '10.1080/17461391.2019.1695952',
    findings:
      '大胸筋上部繊維の活性化は30°のインクラインで最大となり、45°以上では三角筋前部の活性化が急増し大胸筋上部の貢献度は減少した。',
    citationCount: 68,
    tag: '角度力学',
  },
  {
    id: 'res-3',
    title: '挙上速度低下フィードバックによるベンチプレスのプログラム処方と筋力向上率',
    journal: 'International Journal of Sports Physiology and Performance',
    year: 2021,
    doi: '10.1123/ijspp.2020-0321',
    findings:
      '挙上中のバー速度（Velocity Loss）を指標にセット終了を決定することで、過度な疲労を蓄積させることなく最大筋力を向上できることが実証された。',
    citationCount: 31,
    tag: '速度制御（VBT）',
  },
  {
    id: 'res-4',
    title: 'ブリッジの高さが肩関節への圧縮力および剪断ストレスに及ぼす生体力学的モデリング',
    journal: 'Clinical Biomechanics',
    year: 2023,
    doi: '10.1016/j.clinbiomech.2023.105942',
    findings:
      '過度な胸椎伸展ブリッジは挙上距離を約35%削減し、肩関節の最大外転トルクを軽減させる一方で、腰椎部の圧縮ストレスが増加することを示唆した。',
    citationCount: 15,
    tag: '関節応力',
  },
]

const RELATED_LABS: LabRelatedLink[] = [
  {
    "title": "胸トレ研究所",
    "desc": "大胸筋の解剖学的走行、最適なストレッチと収縮ポジション。",
    "href": "/lab/chest"
  },
  {
    "title": "肩トレ研究所",
    "desc": "三角筋前・中・後部の選択的肥大と肩関節の安定性強化。",
    "href": "/lab/shoulder"
  },
  {
    "title": "スクワット研究所",
    "desc": "骨格アライメント、バットウィンク、下半身出力の力学。",
    "href": "/lab/squat"
  }
]

export default function BenchpressLabPage() {
  return (
    <LabHubView
      title="ベンチプレス研究所"
      description="フォーム、バーの軌道、肩への負担、プログラムの組み方を、力学と実践の両面から整理しています。"
      image="/benchpress.jpg"
      basePath="/lab/benchpress"
      articles={BENCHPRESS_ARTICLES}
      obstacles={OBSTACLES}
      papers={RESEARCH_PAPERS}
      relatedLabs={RELATED_LABS}
    />
  )
}
