import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import LabIntro from '@/components/LabIntro'
import { PERFORMANCE_ARTICLES } from '@/data/performanceArticles'

const GOALS = [
  { label: '足を速くしたい', desc: 'スタートダッシュと最高速度の向上' },
  { label: 'ジャンプ力を上げたい', desc: '垂直跳びや滞空時間の最大化' },
  { label: '切り返しを速くしたい', desc: 'アジリティと減速能力の強化' },
  { label: '当たり負けしない身体', desc: '絶対筋力とコアスタビリティ' },
  { label: '柔軟性を高めたい', desc: '可動域とモビリティの獲得' },
] as const

export default function PerformanceLabPage() {
  const basicArticles = PERFORMANCE_ARTICLES.filter((art) => art.level === 'BASIC')
  const advancedArticles = PERFORMANCE_ARTICLES.filter(
    (art) => art.level === 'INTERMEDIATE' || art.level === 'ADVANCED',
  )
  const programArticles = PERFORMANCE_ARTICLES.filter((art) => art.level === 'PROGRAM')

  return (
    <main className="site-paper site-paper-blue min-h-screen pb-20">
      <LabIntro
        title="アスリート能力研究所"
        description="スプリント、ジャンプ、敏捷性、柔軟性。競技を支える身体能力と、その伸ばし方を探究します。"
        image="/athlete.jpg"
        archiveHref="/athlete/performance/articles"
        sections={['basics', 'applied', 'programs', 'goals']}
        sportsLink
      />

      {/* ① 基本理論 */}
      <section id="basics" className="scroll-mt-20 border-b border-paper-line py-12 sm:py-16">
        <div className="site-container">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="site-kicker">FUNDAMENTALS</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                基本理論
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-stone-700 sm:text-base">
                スピード・跳躍力・切り返しの土台になるスポーツ科学の基礎。
              </p>
            </div>
            <Link
              href="/athlete/performance/articles?tab=basic"
              className="site-focus hidden items-center gap-1.5 text-sm font-semibold text-steel-blue hover:underline sm:inline-flex"
            >
              すべて見る（{basicArticles.length}本）
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {basicArticles.slice(0, 6).map((art) => (
              <Link
                key={art.id}
                href={`/athlete/performance/${art.slug}`}
                className="site-panel site-focus group flex flex-col overflow-hidden transition-colors hover:border-steel-blue"
              >
                {art.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                    <img
                      src={art.image}
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-stone-800 shadow-sm">
                      {art.level}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
                      <span className="truncate font-semibold text-steel-blue">{art.category}</span>
                      <span className="inline-flex shrink-0 items-center gap-1">
                        <Clock size={13} aria-hidden="true" />
                        {art.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                      {art.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-paper-line pt-3 text-xs font-semibold text-steel-blue">
                    <span>記事を読む</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/athlete/performance/articles?tab=basic"
              className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
            >
              基本理論をすべて見る（{basicArticles.length}本）
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ② 応用・探究 */}
      <section id="applied" className="scroll-mt-20 border-b border-paper-line bg-paper-muted/50 py-12 sm:py-16">
        <div className="site-container">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="site-kicker">APPLIED SCIENCE</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                応用・探究
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-stone-700 sm:text-base">
                競技パフォーマンスをもう一段引き上げるための発展理論。
              </p>
            </div>
            <Link
              href="/athlete/performance/articles?tab=applied"
              className="site-focus hidden items-center gap-1.5 text-sm font-semibold text-steel-blue hover:underline sm:inline-flex"
            >
              すべて見る（{advancedArticles.length}本）
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {advancedArticles.slice(0, 6).map((art) => (
              <Link
                key={art.id}
                href={`/athlete/performance/${art.slug}`}
                className="site-panel site-focus group flex flex-col justify-between p-5 transition-colors hover:border-steel-blue"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
                    <span className="truncate font-semibold text-steel-blue">{art.category}</span>
                    <span className="inline-flex shrink-0 items-center gap-1">
                      <Clock size={13} aria-hidden="true" />
                      {art.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                    {art.desc}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-paper-line pt-3 text-xs font-semibold text-steel-blue">
                  <span>レベル：{art.level}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6">
            <Link
              href="/athlete/performance/articles?tab=applied"
              className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
            >
              応用・探究をすべて見る（{advancedArticles.length}本）
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ③ 実践プログラム */}
      {programArticles.length > 0 && (
        <section id="programs" className="scroll-mt-20 border-b border-paper-line py-12 sm:py-16">
          <div className="site-container">
            <div className="mb-6">
              <p className="site-kicker">TRAINING PROGRAMS</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                実践プログラム
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-stone-700 sm:text-base">
                現場の練習にそのまま取り入れられる具体的なメニュー設計。
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {programArticles.map((art) => (
                <Link
                  key={art.id}
                  href={`/athlete/performance/${art.slug}`}
                  className="site-panel site-focus group flex flex-col justify-between p-5 transition-colors hover:border-steel-blue"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
                      <span className="truncate font-semibold text-steel-blue">{art.category}</span>
                      <span className="inline-flex shrink-0 items-center gap-1">
                        <Clock size={13} aria-hidden="true" />
                        {art.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                      {art.desc}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-paper-line pt-3 text-xs font-semibold text-steel-blue">
                    <span>プログラムを見る</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ④ 目的・壁から探す */}
      <section id="goals" className="scroll-mt-20 py-12 sm:py-16">
        <div className="site-container">
          <div className="mb-6">
            <p className="site-kicker">BY GOAL</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              目的・壁から探す
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-stone-700 sm:text-base">
              伸ばしたい身体能力を選ぶと、関連する研究コラムを絞り込んで表示します。
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GOALS.map((goal) => (
              <Link
                key={goal.label}
                href={`/athlete/performance/articles?goal=${encodeURIComponent(goal.label)}`}
                className="site-panel site-focus group flex flex-col justify-between p-5 transition-colors hover:border-steel-blue"
              >
                <div>
                  <h3 className="text-base font-bold text-stone-900 group-hover:text-steel-blue">
                    {goal.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-6 text-stone-600">{goal.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-steel-blue">
                  関連コラムを見る
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/athlete/performance/articles"
              className="site-button site-focus bg-steel-blue text-white hover:bg-[#1e3d60]"
            >
              全コラム一覧を見る（{PERFORMANCE_ARTICLES.length}本）
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="/lab"
              className="site-button site-button-outline site-focus bg-paper-panel text-stone-900"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              研究所一覧へ戻る
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
