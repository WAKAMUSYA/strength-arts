import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react'
import type { LabResearchPaper } from '@/components/lab/types'
import {
  benchpressChapters, benchpressLessons, benchpressPath, benchpressPrograms,
  benchpressEssayGroups, benchpressFeaturedEssays, benchpressThemeArticles, benchpressTopicGroups,
} from '@/data/benchpressCourse'
import { webMembershipsPaused } from '@/data/web-memberships'
import Topics from './Topics'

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

const tabs = [
  { id: 'lectures', title: '基礎講義' },
  { id: 'guide', title: '実践ガイド' },
  { id: 'essays', title: 'SAの考察' },
] as const

export default function BenchpressLabPage({
  searchParams,
}: {
  searchParams: { tab?: string; topic?: string; obstacle?: string }
}) {
  const tab = searchParams.tab
  const activeTab = tab === 'essays' ? 'essays'
    : tab === 'guide' || tab === 'topics' || tab === 'program' ? 'guide' : 'lectures'
  const showPrograms = tab === 'program' || searchParams.topic === 'programs'
  const obstacle = searchParams.obstacle
  const firstLesson = benchpressLessons[0]

  const groupDefinitions = activeTab === 'essays' ? benchpressEssayGroups : benchpressTopicGroups
  const featuredEssays = benchpressFeaturedEssays.flatMap((slug) =>
    benchpressThemeArticles.filter((article) => article.slug === slug),
  )
  const groups = groupDefinitions.map(({ id, title, slugs }) => ({
    id,
    title,
    articles: benchpressThemeArticles
      .filter((article) => slugs.includes(article.slug) && (!obstacle || article.obstacleTag === obstacle))
      .map((article) => ({
        href: `${benchpressPath}/${article.slug}`,
        title: article.title,
        readTime: article.readTime,
        featured: activeTab === 'essays' && benchpressFeaturedEssays.includes(article.slug),
        searchText: [title, article.title, article.subtitle, article.desc, article.category, ...article.tags].join(' ').toLowerCase(),
      })),
  }))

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
                全{benchpressLessons.length}講で、フォームの理由を理解し、自分の挙上を見直す。
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 sm:mt-5">
                {firstLesson && (
                  <Link href={`${benchpressPath}/${firstLesson.article.slug}`} className="site-button site-focus bg-steel-silver text-steel-canvas hover:bg-steel-accent">
                    第1講から始める <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
                <Link href={`${benchpressPath}?tab=guide#roadmap`} className="site-focus inline-flex min-h-11 items-center text-sm font-semibold text-steel-accent underline underline-offset-4">
                  実践ガイドを見る
                </Link>
              </div>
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
        <section id="roadmap" aria-label="研究所のコンテンツ" className="scroll-mt-20">
          <nav aria-label="コンテンツの切り替え" className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-white p-1">
            {tabs.map(({ id, title }) => (
              <Link
                key={id}
                href={`${benchpressPath}${id === 'lectures' ? '' : `?tab=${id}`}#roadmap`}
                scroll={false}
                aria-current={activeTab === id ? 'page' : undefined}
                className={`site-focus flex min-h-11 items-center justify-center rounded-lg px-1 py-2 text-center text-[13px] font-semibold leading-tight sm:text-base ${activeTab === id ? 'bg-steel-blue text-white' : 'text-slate-700 hover:bg-slate-100'}`}
              >
                {title}
              </Link>
            ))}
          </nav>
          {activeTab === 'lectures' && (
            <div className="mt-4 grid gap-4 lg:grid-cols-3 lg:gap-5">
              {benchpressChapters.map((chapter) => (
                <section key={chapter.number} aria-labelledby={`chapter-${chapter.number}`} className="site-panel self-start overflow-hidden">
                  <div className="grid grid-cols-[minmax(0,1fr)_6rem] border-b border-slate-200 sm:grid-cols-[minmax(0,1fr)_8rem]">
                    <div className="p-4 sm:p-5">
                      <p className="text-sm font-semibold text-steel-blue">第{chapter.number}章</p>
                      <h2 id={`chapter-${chapter.number}`} className="mt-1 text-lg font-bold leading-snug text-slate-900">{chapter.title}</h2>
                    </div>
                    <div className="relative min-h-20 bg-slate-200">
                      <Image src={chapter.image} alt="" fill sizes="128px" className="object-cover" />
                    </div>
                  </div>
                  <ol start={chapter.lessons[0]?.number} className="divide-y divide-slate-200 px-4 sm:px-5">
                    {chapter.lessons.map(({ number, title, article }) => (
                      <li key={article.slug}>
                        <Link href={`${benchpressPath}/${article.slug}`} className="site-focus group flex min-h-12 items-center gap-3 rounded-sm py-3">
                          <span className="shrink-0 text-sm font-semibold tabular-nums text-steel-blue">第{number}講</span>
                          <span className="min-w-0 flex-1 text-base font-semibold leading-snug text-slate-900 group-hover:text-steel-blue">{title}</span>
                          <ArrowRight size={15} className="shrink-0 text-steel-blue" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ol>
                </section>
              ))}
            </div>
          )}

          {activeTab === 'guide' && (
            <>
              {obstacle && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-700">
                  <span>「{obstacle}」に関する記事</span>
                  <Link href={`${benchpressPath}?tab=guide#roadmap`} scroll={false} className="site-focus inline-flex min-h-11 items-center font-semibold text-steel-blue underline">
                    絞り込みを解除
                  </Link>
                </div>
              )}
              <Topics
                key={`guide-${obstacle ?? ''}`}
                searchLabel="ガイド記事を検索"
                groups={groups}
                activeGroup={searchParams.topic ?? (obstacle ? groups.find(({ articles }) => articles.length > 0)?.id : undefined)}
              />
              <details id="programs" open={showPrograms} className="site-panel group mt-4 scroll-mt-20 overflow-hidden">
                <summary className="site-focus flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 focus-visible:outline-offset-[-3px] [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1 font-bold text-slate-900">実践プログラム</span>
                  <span className="shrink-0 text-sm text-slate-600">{benchpressPrograms.length}本</span>
                  <ChevronDown size={17} className="shrink-0 text-steel-blue group-open:rotate-180" aria-hidden="true" />
                </summary>
                {webMembershipsPaused && (
                  <p className="border-t border-slate-200 px-4 py-3 text-sm leading-6 text-slate-700">実践プログラムの提供は現在休止中です。</p>
                )}
                <ul className="divide-y divide-slate-200 border-t border-slate-200">
                  {benchpressPrograms.map((article) => (
                    <li key={article.slug}>
                      <Link href={`${benchpressPath}/${article.slug}`} className="site-focus group flex items-center gap-3 p-4 hover:bg-slate-50 focus-visible:outline-offset-[-3px] sm:p-5">
                        <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg bg-slate-200 sm:w-28">
                          <Image src={article.image} alt="" fill sizes="112px" className="object-cover" />
                        </div>
                        <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-slate-900 group-hover:text-steel-blue sm:text-base">
                          {article.title}
                          <span className="mt-1 block text-xs font-medium text-slate-600">{article.level} · {article.readTime}</span>
                        </span>
                        <ArrowRight size={16} className="shrink-0 text-steel-blue" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            </>
          )}

          {activeTab === 'essays' && (
            <div className="mt-4">
              <p className="text-sm leading-6 text-slate-700 sm:text-base">ベンチプレスの動きを、SA独自の問いから掘り下げる考察コラム。</p>
              <Topics
                key="essays"
                groups={groups}
                activeGroup={searchParams.topic}
                searchLabel="SAの考察を検索"
                featured={(
                  <ul className="mt-4 grid gap-3 lg:grid-cols-3">
                    {featuredEssays.map((article) => (
                      <li key={article.slug}>
                        <Link href={`${benchpressPath}/${article.slug}`} className="site-panel site-focus group flex h-full items-center gap-3 p-3 hover:border-steel-blue sm:gap-4 sm:p-4">
                          <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                            <Image src={article.image} alt="" fill sizes="80px" className="object-cover" />
                          </div>
                          <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-slate-900 group-hover:text-steel-blue">{article.title}</span>
                          <ArrowRight size={16} className="shrink-0 text-steel-blue" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              />
            </div>
          )}
        </section>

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
