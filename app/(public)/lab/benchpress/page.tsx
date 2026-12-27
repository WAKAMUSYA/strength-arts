import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import type { LabResearchPaper } from '@/components/lab/types'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'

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

const basePath = '/lab/benchpress'

const topics = [
  { tab: 'basic', title: '基本理論', description: 'フォーム・グリップ・バーの軌道' },
  { tab: 'applied', title: '応用・探究', description: '肩甲骨の使い方・可動域・力の伝え方' },
  { tab: 'program', title: '実践プログラム', description: '練習の組み方と重量アップに向けた計画' },
] as const

export default function BenchpressLabPage() {
  const firstArticle = BENCHPRESS_ARTICLES.find((article) => article.roadmapNumber === 1)

  return (
    <main className="site-paper site-paper-blue site-lab pb-12">
      <header className="site-steel site-steel-halo border-b border-steel-line">
        <div className="site-container pb-5 pt-3 sm:pb-8 sm:pt-5">
          <Link href="/lab" className="site-focus inline-flex min-h-11 items-center gap-2 text-sm font-medium text-steel-silver/90 hover:underline">
            <ArrowLeft size={16} aria-hidden="true" />
            研究所一覧
          </Link>
          <div className="mt-2 grid items-center gap-5 md:grid-cols-[1fr_1.1fr] md:gap-9 lg:gap-14">
            <div>
              <h1 className="text-[clamp(1.75rem,4.5vw,3.25rem)] font-bold leading-tight tracking-tight">
                ベンチプレス研究所
              </h1>
              <p className="mt-3 max-w-md text-base leading-7 text-steel-silver/90 sm:text-lg">
                フォームの基本から、重量を伸ばすための練習まで。
              </p>
              <Link href={`${basePath}/articles`} className="site-button site-focus mt-4 bg-steel-silver text-steel-canvas hover:bg-steel-accent sm:mt-5">
                記事一覧を見る <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-steel-surface md:aspect-[5/3]">
              <Image
                src="/benchpress.jpg"
                alt=""
                fill
                priority
                sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-[center_57%]"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="site-container space-y-7 py-7 sm:space-y-9 sm:py-10">
        <div className="grid gap-7 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-8 lg:gap-12">
          {firstArticle && (
            <section id="roadmap" aria-labelledby="first-article-title" className="scroll-mt-20">
              <h2 id="first-article-title" className="mb-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                最初に読む
              </h2>
              <Link
                href={`${basePath}/${firstArticle.slug}`}
                className="site-panel site-focus group grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] overflow-hidden transition-colors hover:border-steel-blue sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
              >
                {firstArticle.image && (
                  <div className="relative min-h-32 bg-slate-200 sm:min-h-44">
                    <Image
                      src={firstArticle.image}
                      alt=""
                      fill
                      sizes="(min-width: 1152px) 240px, (min-width: 768px) 24vw, 34vw"
                      className="object-cover object-[58%_center]"
                    />
                  </div>
                )}
                <div className="flex flex-col items-start justify-center p-4 sm:p-5">
                  <p className="text-xs font-semibold text-steel-blue">第1回・フォームの基本</p>
                  <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900 group-hover:text-steel-blue sm:text-lg">
                    {firstArticle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{firstArticle.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-steel-blue">
                    記事を読む <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </section>
          )}

          <nav aria-labelledby="topic-title">
            <h2 id="topic-title" className="mb-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              テーマから探す
            </h2>
            <ul className="site-panel divide-y divide-slate-200 px-4 sm:px-5">
              {topics.map(({ tab, title, description }) => (
                <li key={tab}>
                  <Link
                    href={`${basePath}/articles?tab=${tab}`}
                    className="site-focus group flex min-h-14 items-center justify-between gap-4 rounded-md py-3"
                  >
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug text-slate-900 group-hover:text-steel-blue">{title}</span>
                      <span className="mt-0.5 block text-sm leading-6 text-slate-700">{description}</span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-steel-blue" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <details id="research" className="group scroll-mt-20 border-y border-slate-200">
          <summary className="site-focus flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-semibold text-slate-700 [&::-webkit-details-marker]:hidden">
            研究データ
            <ChevronDown size={17} className="shrink-0 text-steel-blue group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="divide-y divide-slate-200">
            {RESEARCH_PAPERS.map((paper) => (
              <li key={paper.id} className="space-y-2 py-4">
                <h2 className="font-semibold leading-snug text-slate-900">{paper.title}</h2>
                <p className="text-sm text-slate-600">{paper.journal}（{paper.year}）</p>
                <p className="text-sm leading-7 text-slate-700">{paper.findings}</p>
                <a
                  href={`https://doi.org/${paper.doi}`}
                  className="site-focus inline-flex min-h-11 items-center text-sm font-semibold text-steel-blue underline underline-offset-4"
                >
                  論文（DOI）を見る
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </main>
  )
}
