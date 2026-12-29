import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronDown, FileText } from 'lucide-react'
import ArticleRow from './ArticleRow'
import Topics from './Topics'
import { courseHref, getCourseLibrary, type CourseArticle, type CourseSearchParams, type CourseTab, type LabCourse } from './course'

const tabs = [
  { id: 'lectures', label: '基礎講義' },
  { id: 'guide', label: '実践ガイド' },
  { id: 'essays', label: 'SAの考察' },
] as const

export default function LabCourseView({ course, searchParams }: {
  course: LabCourse
  searchParams: CourseSearchParams & { topic?: string }
}) {
  const { lectures, guides, programs, essays } = getCourseLibrary(course)
  const chapterSize = course.chapterSize ?? 4
  const chapters = Array.from({ length: Math.ceil(lectures.length / chapterSize) }, (_, index) =>
    lectures.slice(index * chapterSize, (index + 1) * chapterSize),
  )
  const activeTab: CourseTab = searchParams.tab === 'essays' && essays.length ? 'essays'
    : ['guide', 'topics', 'program'].includes(searchParams.tab ?? '') ? 'guide' : 'lectures'
  const obstacle = typeof searchParams.obstacle === 'string' ? searchParams.obstacle : undefined
  const goal = typeof searchParams.goal === 'string' && course.goalMatches ? searchParams.goal : undefined
  const filter = goal ?? obstacle
  const showPrograms = searchParams.topic === 'programs' || searchParams.tab === 'program'
  const visibleTabs = essays.length ? tabs : tabs.filter(({ id }) => id !== 'essays')
  const articles = activeTab === 'essays' ? essays : filter ? course.articles.filter((article) => (
    (!obstacle || article.obstacleTag === obstacle) && (!goal || course.goalMatches?.(article, goal))
  )) : guides
  const featured = filter ? [] : articles.slice(0, 3)
  const articleHref = (slug: string) => `${course.basePath}/${slug}`
  const renderRow = (article: CourseArticle) => (
    <ArticleRow href={articleHref(article.slug)} title={article.title} image={article.image} detail={article.readTime} />
  )
  const row = (article: CourseArticle) => ({
    href: articleHref(article.slug),
    title: article.title,
    image: article.image,
    readTime: article.readTime,
    featured: featured.includes(article),
    searchText: [article.title, article.subtitle, article.desc, article.category, ...(article.tags ?? [])].join(' ').toLowerCase(),
  })
  const filters = course.goals?.map((label) => ({ label, goal: label }))
    ?? course.obstacles?.map(({ label }) => ({ label, obstacle: label }))
    ?? []
  const searchLabel = activeTab === 'essays' ? 'SAの考察を検索' : 'ガイド記事を検索'

  return (
    <main className="site-paper site-paper-blue site-lab pb-12">
      <header className="site-steel site-steel-halo border-b border-steel-line">
        <div className="site-container pb-5 pt-3 sm:pb-8 sm:pt-5">
          <Link href="/lab" className="site-focus inline-flex min-h-11 items-center gap-2 text-sm font-medium text-steel-silver/90 hover:underline">
            <ArrowLeft size={16} aria-hidden="true" />研究所一覧
          </Link>
          <div className="mt-2 grid items-center gap-5 md:grid-cols-[1fr_1.1fr] md:gap-9 lg:gap-14">
            <div>
              <h1 className="text-[clamp(1.75rem,4.5vw,3.25rem)] font-bold leading-tight tracking-tight">{course.title}</h1>
              <p className="mt-3 max-w-md text-base leading-7 text-steel-silver/90 sm:text-lg">{course.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 sm:mt-5">
                {lectures[0] && (
                  <Link href={articleHref(lectures[0].slug)} className="site-button site-focus bg-steel-silver text-steel-canvas hover:bg-steel-accent">
                    第1講から始める <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
                <Link href={courseHref(course, 'guide')} className="site-focus inline-flex min-h-11 items-center text-sm font-semibold text-steel-accent underline underline-offset-4">
                  実践ガイドを見る
                </Link>
              </div>
            </div>
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-steel-surface md:aspect-[5/3]">
              <Image src={course.image} alt="" fill priority sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </header>

      <div className="site-container space-y-6 py-7 sm:py-10">
        <section id="roadmap" aria-label="研究所のコンテンツ" className="scroll-mt-20">
          <nav aria-label="コンテンツの切り替え" className={`grid gap-1 rounded-xl border border-slate-200 bg-white p-1 ${visibleTabs.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {visibleTabs.map(({ id, label }) => (
              <Link
                key={id}
                href={courseHref(course, id)}
                scroll={false}
                aria-current={activeTab === id ? 'page' : undefined}
                className={`site-focus flex min-h-11 items-center justify-center rounded-lg px-1 py-2 text-center text-[13px] font-semibold sm:text-base ${activeTab === id ? 'bg-steel-blue text-white' : 'text-slate-700 hover:bg-slate-100'}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {activeTab === 'lectures' ? (
            <div className="mt-4 grid gap-4 lg:grid-cols-3">
              {chapters.map((lessons, chapterIndex) => {
                const start = chapterIndex * chapterSize
                const title = course.chapterTitles?.[chapterIndex]
                return (
                  <section key={start} aria-labelledby={`chapter-${start}`} className="site-panel self-start overflow-hidden">
                    <div className="grid grid-cols-[minmax(0,1fr)_6rem] border-b border-slate-200 sm:grid-cols-[minmax(0,1fr)_8rem]">
                      <div className="p-4">
                        {title && <p className="text-sm font-semibold text-steel-blue">第{chapterIndex + 1}章</p>}
                        <h2 id={`chapter-${start}`} className="text-lg font-bold leading-snug text-slate-900">{title ?? `第${chapterIndex + 1}章`}</h2>
                      </div>
                      <div className="relative min-h-16 bg-slate-200">
                        <Image src={lessons[0].image ?? course.image} alt="" fill sizes="128px" className="object-cover" />
                      </div>
                    </div>
                    <ol start={start + 1} className="divide-y divide-slate-200 px-4">
                      {lessons.map((lesson, index) => (
                        <li key={lesson.slug}>
                          <Link href={articleHref(lesson.slug)} className="site-focus group flex min-h-12 items-center gap-3 rounded-sm py-3 hover:text-steel-blue">
                            <span className="shrink-0 text-sm font-semibold tabular-nums text-steel-blue">第{start + index + 1}講</span>
                            <span className="min-w-0 flex-1 text-sm font-semibold leading-snug sm:text-base">{lesson.title}</span>
                            <ArrowRight size={15} className="shrink-0 text-steel-blue" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ol>
                  </section>
                )
              })}
            </div>
          ) : (
            <>
              {activeTab === 'essays' && <p className="mt-4 text-sm leading-6 text-slate-700">SA独自の問いから動きや練習を掘り下げる考察コラム。</p>}
              {filter && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-700">
                  <span>「{filter}」に関する記事</span>
                  <Link href={courseHref(course, 'guide')} scroll={false} className="site-focus inline-flex min-h-11 items-center font-semibold text-steel-blue underline">絞り込みを解除</Link>
                </div>
              )}
              {activeTab === 'guide' && !filter && filters.length > 0 && (
                <details className="mt-4 text-sm">
                  <summary className="site-focus flex min-h-11 cursor-pointer items-center font-semibold text-steel-blue">{course.goals ? '目的から探す' : '悩みから探す'} <ChevronDown size={16} className="ml-2" aria-hidden="true" /></summary>
                  <ul className="flex flex-wrap gap-2 pb-2">
                    {filters.map(({ label, ...filterParams }) => (
                      <li key={label}><Link href={courseHref(course, 'guide', filterParams)} scroll={false} className="site-button site-button-outline site-focus bg-white">{label}</Link></li>
                    ))}
                  </ul>
                </details>
              )}
              {(articles.length > 0 || filter) && (
                <Topics
                  key={`${activeTab}-${filter ?? ''}`}
                  groups={[{ id: activeTab, title: activeTab === 'essays' ? 'ほかの考察' : 'ガイド記事', articles: articles.map(row) }]}
                  activeGroup={filter ? activeTab : undefined}
                  searchLabel={searchLabel}
                  featured={featured.length > 0 && (
                    <ul className="mt-4 grid gap-3 lg:grid-cols-3">
                      {featured.map((article) => <li key={article.slug} className="site-panel">{renderRow(article)}</li>)}
                    </ul>
                  )}
                />
              )}
              {activeTab === 'guide' && !filter && course.resource && (
                <Link href={course.resource.href} className="site-panel site-focus mt-4 flex items-center gap-2 p-4 font-semibold text-steel-blue hover:underline">
                  <FileText size={17} className="shrink-0" aria-hidden="true" />{course.resource.title}
                </Link>
              )}
              {activeTab === 'guide' && !filter && programs.length > 0 && (
                <details id="programs" open={showPrograms} className="site-panel group mt-4 scroll-mt-20 overflow-hidden">
                  <summary className="site-focus flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 focus-visible:outline-offset-[-3px] [&::-webkit-details-marker]:hidden">
                    <span className="flex-1 font-bold">実践プログラム</span>
                    <span className="text-sm text-slate-600">{programs.length}本</span>
                    <ChevronDown size={17} className="text-steel-blue group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <ul className="divide-y divide-slate-200 border-t border-slate-200">
                    {programs.map((article) => <li key={article.slug}>{renderRow(article)}</li>)}
                  </ul>
                </details>
              )}
            </>
          )}
        </section>

        {course.papers && course.papers.length > 0 && (
          <details id="research" className="scroll-mt-20 border-y border-slate-200">
            <summary className="site-focus flex min-h-12 cursor-pointer items-center gap-2 text-sm font-semibold">
              研究データ <ChevronDown size={16} className="text-steel-blue" aria-hidden="true" />
            </summary>
            <ul className="divide-y divide-slate-200">
              {course.papers.map((paper) => (
                <li key={paper.id} className="space-y-2 py-4">
                  <h2 className="font-semibold leading-snug">{paper.title}</h2>
                  <p className="text-sm text-slate-600">{paper.journal}（{paper.year}）</p>
                  <p className="text-sm leading-7 text-slate-700">{paper.findings}</p>
                  <a href={`https://doi.org/${paper.doi}`} className="site-focus inline-flex min-h-11 items-center text-sm font-semibold text-steel-blue underline">論文（DOI）を見る</a>
                </li>
              ))}
            </ul>
          </details>
        )}

        {course.relatedLabs && course.relatedLabs.length > 0 && (
          <nav id="related" aria-label="関連研究所" className="flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-2">
            {course.relatedLabs.map((item) => (
              <Link key={item.href} href={item.href} className="site-focus inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-steel-blue hover:underline">
                {item.title}<ArrowRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </nav>
        )}
      </div>
    </main>
  )
}
