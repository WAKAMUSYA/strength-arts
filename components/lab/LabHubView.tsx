import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  ExternalLink,
} from 'lucide-react'
import LabIntro from '@/components/LabIntro'
import { webMembershipsPaused } from '@/data/web-memberships'
import type {
  LabArticle,
  LabObstacle,
  LabRelatedLink,
  LabResearchPaper,
  LabTabLabels,
} from './types'

type IntroSectionId =
  | 'basics'
  | 'roadmap'
  | 'applied'
  | 'questions'
  | 'programs'
  | 'research'
  | 'columns'
  | 'biomechanics'
  | 'practice'
  | 'goals'

interface LabHubViewProps {
  title: string
  description: string
  image: string
  basePath: string
  articles: readonly LabArticle[]
  obstacles?: readonly LabObstacle[]
  papers?: readonly LabResearchPaper[]
  relatedLabs?: readonly LabRelatedLink[]
  introSections?: readonly IntroSectionId[]
  tabLabels?: LabTabLabels
  basicSectionId?: string
  appliedSectionId?: string
  programSectionId?: string
}

export default function LabHubView({
  title,
  description,
  image,
  basePath,
  articles,
  obstacles = [],
  papers = [],
  relatedLabs = [],
  introSections,
  tabLabels,
  basicSectionId = 'basics',
  appliedSectionId = 'applied',
  programSectionId = 'programs',
}: LabHubViewProps) {
  const basicArticles = articles.filter((art) => art.type === 'basic')
  const appliedArticles = articles.filter((art) => art.type === 'applied')
  const programArticles = articles.filter((art) => art.type === 'program')
  const roadmapSteps = articles
    .filter((art) => typeof art.roadmapNumber === 'number')
    .sort((a, b) => (a.roadmapNumber || 0) - (b.roadmapNumber || 0))

  const hasObstacleLinks =
    obstacles.length > 0 &&
    basicArticles.some((art) => Boolean(art.obstacleTag))

  const labels = {
    basic: tabLabels?.basic ?? '基本理論',
    applied: tabLabels?.applied ?? '応用・探究',
    program: tabLabels?.program ?? '実践プログラム',
  }

  const computedSections: IntroSectionId[] = introSections
    ? [...introSections]
    : [
        ...(basicArticles.length > 0 ? (['basics'] as const) : []),
        ...(roadmapSteps.length > 0 ? (['roadmap'] as const) : []),
        ...(appliedArticles.length > 0 ? (['applied'] as const) : []),
        ...(obstacles.length > 0 ? (['questions'] as const) : []),
        ...(programArticles.length > 0 ? (['programs'] as const) : []),
        ...(papers.length > 0 ? (['research'] as const) : []),
      ]

  const archiveHref = `${basePath}/articles`

  return (
    <main className="site-paper site-paper-blue min-h-screen pb-20">
      <LabIntro
        title={title}
        description={description}
        image={image}
        archiveHref={archiveHref}
        sections={computedSections}
      />

      {/* ① 基本理論 */}
      {basicArticles.length > 0 && (
        <section
          id={basicSectionId}
          className="scroll-mt-20 border-b border-paper-line py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="site-kicker">FUNDAMENTALS</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  {labels.basic}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-stone-700 sm:text-base">
                  最初に押さえておきたい、フォームと力学の土台になる講義。
                </p>
              </div>
              <Link
                href={`${archiveHref}?tab=basic`}
                className="site-focus hidden items-center gap-1.5 text-sm font-semibold text-steel-blue hover:underline sm:inline-flex"
              >
                すべて見る（{basicArticles.length}本）
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {basicArticles.slice(0, 3).map((art) => (
                <Link
                  key={art.id}
                  href={`${basePath}/${art.slug}`}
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
                        <span className="font-semibold text-steel-blue">{art.category}</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={13} aria-hidden="true" />
                          {art.readTime}
                        </span>
                      </div>
                      <h3 className="mt-2 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue sm:text-lg">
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
                href={`${archiveHref}?tab=basic`}
                className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
              >
                {labels.basic}をすべて見る（{basicArticles.length}本）
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ② 順番に学ぶ（ロードマップ） */}
      {roadmapSteps.length > 0 && (
        <section
          id="roadmap"
          className="scroll-mt-20 border-b border-paper-line bg-paper-muted/50 py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="mb-6">
              <p className="site-kicker">ROADMAP</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                順番に学ぶ
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">
                基礎から実戦までを{roadmapSteps.length}ステップで体系化。迷ったらSTEP 01から順に読み進めてください。
              </p>
            </div>

            <ol className="grid gap-3 md:grid-cols-2">
              {roadmapSteps.map((st) => {
                const stepNum = String(st.roadmapNumber ?? 0).padStart(2, '0')
                return (
                  <li key={st.id}>
                    <Link
                      href={`${basePath}/${st.slug}`}
                      className="site-panel site-focus group flex h-full items-start gap-4 p-4 transition-colors hover:border-steel-blue sm:p-5"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-steel-wash text-base font-bold text-steel-blue transition-colors group-hover:bg-steel-blue group-hover:text-white">
                        {stepNum}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-stone-600">
                          <span className="font-semibold text-steel-blue">STEP {stepNum}</span>
                          <span>{st.level}</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock size={12} aria-hidden="true" />
                            {st.readTime}
                          </span>
                        </div>
                        <h3 className="mt-1 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue">
                          {st.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-sm leading-6 text-stone-600">
                          {st.desc}
                        </p>
                      </div>
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-stone-400 transition-all group-hover:translate-x-0.5 group-hover:text-steel-blue"
                      />
                    </Link>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
      )}

      {/* ③ 応用・探究 */}
      {appliedArticles.length > 0 && (
        <section
          id={appliedSectionId}
          className="scroll-mt-20 border-b border-paper-line py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="site-kicker">APPLIED INQUIRY</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  {labels.applied}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-stone-700 sm:text-base">
                  もう一段深く踏み込む、専門的な考察と応用コラム。
                </p>
              </div>
              <Link
                href={`${archiveHref}?tab=applied`}
                className="site-focus hidden items-center gap-1.5 text-sm font-semibold text-steel-blue hover:underline sm:inline-flex"
              >
                すべて見る（{appliedArticles.length}本）
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {appliedArticles.slice(0, 6).map((col) => (
                <Link
                  key={col.id}
                  href={`${basePath}/${col.slug}`}
                  className="site-panel site-focus group flex flex-col justify-between p-5 transition-colors hover:border-steel-blue"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
                      <span className="font-semibold text-steel-blue">{col.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock size={13} aria-hidden="true" />
                        {col.readTime}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue">
                      {col.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
                      {col.desc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-paper-line pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {col.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-paper-muted px-2 py-0.5 text-xs font-medium text-stone-700"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="shrink-0 text-stone-400 transition-all group-hover:translate-x-0.5 group-hover:text-steel-blue"
                    />
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <Link
                href={`${archiveHref}?tab=applied`}
                className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
              >
                {labels.applied}をすべて見る（{appliedArticles.length}本）
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ④ 悩み・壁から探す */}
      {obstacles.length > 0 && (
        <section
          id="questions"
          className="scroll-mt-20 border-b border-paper-line bg-paper-muted/50 py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="mb-6">
              <p className="site-kicker">TROUBLESHOOTING</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                悩み・壁から探す
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">
                いま感じている課題を選ぶと、関連するコラムを絞り込んで表示します。
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {obstacles.map((obs) => {
                const count = hasObstacleLinks
                  ? basicArticles.filter((a) => a.obstacleTag === obs.label).length
                  : 0
                const href = hasObstacleLinks
                  ? `${archiveHref}?tab=basic&obstacle=${encodeURIComponent(obs.label)}`
                  : `${archiveHref}?tab=basic`

                return (
                  <Link
                    key={obs.label}
                    href={href}
                    className="site-panel site-focus group flex flex-col justify-between p-5 transition-colors hover:border-steel-blue"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-base font-bold text-stone-900 group-hover:text-steel-blue">
                          {obs.label}
                        </h3>
                        {count > 0 && (
                          <span className="rounded-full bg-steel-wash px-2.5 py-0.5 text-xs font-semibold text-steel-blue">
                            {count}本
                          </span>
                        )}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-stone-600">{obs.desc}</p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-steel-blue">
                      解決コラムを見る
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ⑤ 実践プログラム */}
      {programArticles.length > 0 && (
        <section
          id={programSectionId}
          className="scroll-mt-20 border-b border-paper-line py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="site-kicker">TRAINING PROGRAMS</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  {labels.program}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-stone-700 sm:text-base">
                  目的に合わせて設計された、実践でそのまま使える具体的なトレーニング計画。
                </p>
              </div>
              <Link
                href={`${archiveHref}?tab=program`}
                className="site-focus hidden items-center gap-1.5 text-sm font-semibold text-steel-blue hover:underline sm:inline-flex"
              >
                プログラム一覧へ
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {programArticles.map((art, idx) => (
                <Link
                  key={art.id}
                  href={`${basePath}/${art.slug}`}
                  className="site-panel site-focus group flex flex-col overflow-hidden transition-colors hover:border-steel-blue"
                >
                  {art.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone-200">
                      <img
                        src={art.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-steel-blue px-2.5 py-1 text-xs font-semibold text-white">
                        PROGRAM {String(idx + 1).padStart(2, '0')}
                      </span>
                      {webMembershipsPaused && (
                        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-stone-700">
                          会員向け・休止中
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-600">
                        <span className="font-semibold text-steel-blue">{art.category}</span>
                        <span className="inline-flex items-center gap-1">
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
                      <span className="inline-flex items-center gap-1">
                        詳細を見る
                        <ArrowRight
                          size={14}
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ⑥ 研究データ */}
      {papers.length > 0 && (
        <section
          id="research"
          className="scroll-mt-20 border-b border-paper-line bg-paper-muted/50 py-12 sm:py-16"
        >
          <div className="site-container">
            <div className="mb-6">
              <p className="site-kicker">EVIDENCE</p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                研究データ
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">
                主要なスポーツ科学論文の要点を整理しています。
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {papers.map((paper) => (
                <article
                  key={paper.id}
                  className="site-panel flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-steel-wash px-2.5 py-0.5 text-xs font-semibold text-steel-blue">
                        {paper.tag}
                      </span>
                      <span className="text-xs text-stone-600">
                        {paper.journal} ({paper.year})
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold leading-snug text-stone-900">
                      {paper.title}
                    </h3>
                    <div className="mt-3 rounded-xl border border-paper-line bg-paper-base/70 p-3.5 text-sm leading-6 text-stone-700">
                      <span className="mb-1 block text-xs font-bold text-stone-900">
                        主な知見
                      </span>
                      {paper.findings}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-paper-line pt-3 text-xs text-stone-600">
                    <span>被引用数目安：{paper.citationCount}</span>
                    <a
                      href={`https://doi.org/${paper.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-focus inline-flex items-center gap-1 font-semibold text-steel-blue hover:underline"
                    >
                      論文（DOI）を見る
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ⑦ 関連研究所・下部導線 */}
      <section id="related" className="scroll-mt-20 py-12 sm:py-16">
        <div className="site-container">
          {relatedLabs.length > 0 && (
            <>
              <div className="mb-6">
                <p className="site-kicker">RELATED LABS</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                  関連する研究所
                </h2>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {relatedLabs.map((lab) => (
                  <Link
                    key={lab.href}
                    href={lab.href}
                    className="site-panel site-focus group flex items-start justify-between gap-3 p-5 transition-colors hover:border-steel-blue"
                  >
                    <div>
                      <h3 className="text-base font-bold text-stone-900 group-hover:text-steel-blue">
                        {lab.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-6 text-stone-600">{lab.desc}</p>
                    </div>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-steel-blue transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </Link>
                ))}
              </div>
            </>
          )}

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href={archiveHref}
              className="site-button site-focus bg-steel-blue text-white hover:bg-[#1e3d60]"
            >
              全コラム一覧を見る（{articles.length}本）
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
