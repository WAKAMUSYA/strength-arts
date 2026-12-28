import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Bookmark,
  ChevronDown,
  Info,
  CheckCircle2,
  AlertTriangle,
  Lock,
  List,
} from 'lucide-react'
import { webMembershipsPaused } from '@/data/web-memberships'
import { ArticleInteractions } from '@/app/components/sa/ArticleInteractions'
import type { LabArticle, LabTabLabels } from './types'

interface LabArticleDetailViewProps {
  article: LabArticle
  labTitle: string
  basePath: string
  articleId: string
  isLocked: boolean
  isFavorite: boolean
  isRead: boolean
  isLoggedIn: boolean
  tabLabels?: LabTabLabels
  navigation?: { href: string; label: string; category: string }
  lecture?: {
    position: string
    reflection: string
    related?: { slug: string; title: string }
  }
}

function SectionLinks({ sections }: { sections: LabArticle['sections'] }) {
  return (
    <ul className="divide-y divide-slate-200">
      {sections.map((section, index) => (
        <li key={index}>
          <a
            href={`#section-${index + 1}`}
            className="site-focus flex min-h-11 items-center rounded-md px-2 py-2 text-sm leading-6 text-stone-800 hover:bg-slate-50 hover:text-steel-blue hover:underline"
          >
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function LabArticleDetailView({
  article,
  labTitle,
  basePath,
  articleId,
  isLocked,
  isFavorite,
  isRead,
  isLoggedIn,
  tabLabels,
  navigation,
  lecture,
}: LabArticleDetailViewProps) {
  const labels = {
    basic: tabLabels?.basic ?? '基本理論',
    applied: tabLabels?.applied ?? '応用・探究',
    program: tabLabels?.program ?? '実践プログラム',
  }

  const backHref = navigation?.href ?? `${basePath}/articles?tab=${article.type}`
  const typeLabel = navigation?.category ?? labels[article.type]
  const backLabel = navigation?.label ?? `${typeLabel}一覧`
  const hasContents = !isLocked && article.sections.length >= 2

  const getNoteStyle = (type: 'warning' | 'info' | 'success') => {
    switch (type) {
      case 'warning':
        return {
          container: 'bg-amber-50 border-amber-300 text-amber-950',
          title: 'text-amber-950',
          icon: <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />,
        }
      case 'success':
        return {
          container: 'bg-emerald-50 border-emerald-300 text-emerald-950',
          title: 'text-emerald-950',
          icon: <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700" aria-hidden="true" />,
        }
      case 'info':
      default:
        return {
          container: 'bg-steel-wash/70 border-steel-blue/30 text-stone-900',
          title: 'text-steel-blue',
          icon: <Info size={18} className="mt-0.5 shrink-0 text-steel-blue" aria-hidden="true" />,
        }
    }
  }

  return (
    <main className="site-paper site-paper-blue site-lab min-h-screen pb-16">
      <nav
        aria-label="記事ナビゲーション"
        className="sticky top-[var(--lab-nav-top)] z-30 border-b border-slate-200 bg-white/95 backdrop-blur"
      >
        <div className="site-container flex min-h-12 items-center justify-between gap-3">
          <Link
            href={backHref}
            className="site-focus inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-steel-blue hover:underline"
          >
            <ArrowLeft size={16} className="shrink-0" aria-hidden="true" />
            {backLabel}
          </Link>
          <Link href={basePath} className="site-focus hidden min-h-11 items-center text-sm font-medium text-stone-700 hover:underline lg:inline-flex">
            {labTitle}
          </Link>
          {hasContents && (
            <a href="#article-toc" className="site-focus inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-steel-blue hover:underline lg:hidden">
              <List size={17} aria-hidden="true" /> 目次
            </a>
          )}
        </div>
      </nav>

      <article className="site-container break-words pt-6 sm:pt-10">
        <header className="mx-auto max-w-5xl border-b border-slate-200 pb-5 sm:pb-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-stone-600">
            <span className="font-semibold text-steel-blue">{typeLabel}</span>
            {lecture && <span>{lecture.position}</span>}
            {!lecture && typeof article.roadmapNumber === 'number' && (
              <span>STEP {String(article.roadmapNumber).padStart(2, '0')}</span>
            )}
            <span>{article.level}</span>
            <span className="inline-flex items-center gap-1"><Clock size={14} aria-hidden="true" /> {article.readTime}</span>
          </div>

          <h1 className="mt-2 max-w-4xl text-[clamp(1.65rem,4.5vw,2.75rem)] font-bold leading-tight tracking-tight text-slate-950">
            {article.title}
          </h1>

          {article.subtitle && (
            <p className="mt-2 max-w-3xl text-base leading-7 text-stone-700 sm:text-lg">
              {article.subtitle}
            </p>
          )}
        </header>

        {isLocked ? (
          <section className="site-panel mx-auto mt-6 max-w-3xl p-6 text-center sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-steel-wash text-steel-blue">
              <Lock size={26} aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-stone-900">
              SA会員向けコンテンツ
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-stone-700 sm:text-base">
              {webMembershipsPaused
                ? 'ウェブ会員サービスの休止に伴い、この実践プログラムの提供を休止しています。'
                : !isLoggedIn
                  ? '閲覧権限をお持ちの方はログインしてください。月額PROプランの新規受付は終了しました。'
                  : 'この実践プログラムには閲覧権限が必要です。月額PROプランの新規受付は終了しました。'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {!isLoggedIn ? (
                <Link
                  href={webMembershipsPaused ? '/project#mobile-apps' : '/login'}
                  className="site-button site-focus bg-steel-blue text-white hover:bg-[#1e3d60]"
                >
                  {webMembershipsPaused ? 'アプリ一覧を見る' : 'ログインする'}
                </Link>
              ) : (
                <Link
                  href="/free"
                  className="site-button site-focus bg-steel-blue text-white hover:bg-[#1e3d60]"
                >
                  無料資料を見る
                </Link>
              )}
              <Link
                href={backHref}
                className="site-button site-button-outline site-focus bg-paper-base text-stone-900"
              >
                一覧へ戻る
              </Link>
            </div>
          </section>
        ) : (
          <div className={`mx-auto mt-5 max-w-5xl gap-8 sm:mt-7 ${hasContents ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start' : ''}`}>
            {hasContents && (
              <aside id="article-outline" className="site-panel mb-4 scroll-mt-32 p-2 lg:sticky lg:top-32 lg:col-start-2 lg:row-start-1 lg:mb-0 lg:max-h-[calc(100dvh-8rem)] lg:overflow-auto lg:p-3">
                <details className="group lg:hidden">
                  <summary className="site-focus flex min-h-11 cursor-pointer list-none items-center gap-2 px-2 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                    <List size={17} className="text-steel-blue" aria-hidden="true" />
                    目次
                    <span className="text-sm font-medium text-stone-600">{article.sections.length}項目</span>
                    <ChevronDown size={18} className="ml-auto text-steel-blue group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <nav id="article-toc" aria-label="この記事の目次" className="scroll-mt-44">
                    <SectionLinks sections={article.sections} />
                  </nav>
                </details>
                <nav aria-label="この記事の目次" className="hidden lg:block">
                  <p className="px-2 pb-2 text-sm font-bold text-steel-blue">目次</p>
                  <SectionLinks sections={article.sections} />
                </nav>
              </aside>
            )}

            <div className="mx-auto w-full max-w-3xl min-w-0 space-y-6 lg:col-start-1 lg:row-start-1">
              <section
                aria-labelledby="summary-heading"
                className="rounded-r-xl border-l-4 border-steel-blue bg-steel-wash/60 px-4 py-4 sm:px-5 sm:py-5"
              >
                <h2 id="summary-heading" className="text-sm font-bold text-steel-blue">この記事の要約</h2>
                <p className="mt-1.5 whitespace-pre-line text-base leading-[1.9] text-stone-800">
                  {article.overview}
                </p>
              </section>

              {article.image && (
                <img src={article.image} alt="" className="aspect-[2/1] w-full rounded-xl object-cover" />
              )}

              <div className="rounded-xl bg-white px-3 py-5 sm:px-7 sm:py-8">
                <div className="space-y-8 sm:space-y-10">
                  {article.sections.map((sect, idx) => {
                    const noteStyle = sect.note ? getNoteStyle(sect.note.type) : null
                    return (
                      <section
                        key={idx}
                        id={`section-${idx + 1}`}
                        className="scroll-mt-32 space-y-4 border-b border-slate-200 pb-7 last:border-0 last:pb-0 sm:pb-9"
                      >
                        <h2 className="text-lg font-bold leading-snug text-slate-950 sm:text-[1.35rem]">
                          {sect.title}
                        </h2>

                        <div className="space-y-4">
                          {sect.paragraphs.map((p, pIdx) => (
                            <p
                              key={pIdx}
                              className="whitespace-pre-line text-base leading-[1.95] text-slate-800 sm:text-[17px]"
                            >
                              {p}
                            </p>
                          ))}
                        </div>

                        {sect.note && noteStyle && (
                          <div
                            className={`flex gap-3 rounded-xl border p-4 sm:p-5 ${noteStyle.container}`}
                          >
                            {noteStyle.icon}
                            <div className="min-w-0 space-y-1.5">
                              <p className={`text-sm font-bold ${noteStyle.title}`}>
                                {sect.note.title}
                              </p>
                              <p className="whitespace-pre-line text-sm leading-7 sm:text-[15px]">
                                {sect.note.content}
                              </p>
                            </div>
                          </div>
                        )}

                        {sect.bullets && sect.bullets.length > 0 && (
                          <ul className="space-y-3 rounded-xl border border-paper-line bg-paper-panel/70 p-4 sm:p-5">
                            {sect.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex items-start gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-steel-blue text-xs font-bold text-white"
                                >
                                  ✓
                                </span>
                                <span className="text-[15px] leading-7 text-stone-800 sm:text-base">
                                  {bullet}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </section>
                    )
                  })}
                </div>
              </div>

              {article.conclusion && (
                <section
                  aria-labelledby="conclusion-heading"
                  className="rounded-2xl bg-steel-canvas p-6 text-steel-silver sm:p-8"
                >
                  <h2
                    id="conclusion-heading"
                    className="flex items-center gap-2 text-sm font-bold text-steel-accent"
                  >
                    <Bookmark size={16} aria-hidden="true" />
                    まとめ
                  </h2>
                  <p className="mt-3 whitespace-pre-line text-[15px] leading-[1.9] text-steel-silver/95 sm:text-base">
                    {article.conclusion}
                  </p>
                </section>
              )}

              {(!webMembershipsPaused || isLoggedIn) && (
                <ArticleInteractions
                  articleId={articleId}
                  initialIsFavorite={isFavorite}
                  initialIsRead={isRead}
                  theme="paper"
                />
              )}
            </div>
          </div>
        )}

        <footer className="mx-auto mt-8 max-w-5xl space-y-4 border-t border-slate-200 pt-6">
          {!isLocked && lecture && (
            <section className="rounded-xl border-l-4 border-steel-blue bg-steel-wash/60 px-4 py-4 sm:p-5">
              <h2 className="font-bold text-steel-blue">次の練習で確かめること</h2>
              <p className="mt-1.5 text-base leading-7 text-slate-800">{lecture.reflection}</p>
            </section>
          )}
          {!isLocked && (article.tags.length > 0 || article.obstacleTag) && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-stone-600">
              {article.obstacleTag && !lecture && !navigation && (
                <Link
                  href={`${basePath}/articles?tab=basic&obstacle=${encodeURIComponent(article.obstacleTag)}`}
                  className="site-focus inline-flex min-h-11 items-center font-semibold text-steel-blue underline underline-offset-4"
                >
                  {article.obstacleTag}に関する記事
                </Link>
              )}
              {article.tags.map((tag) => <span key={tag}>#{tag}</span>)}
            </div>
          )}
          {article.nextArticle && (
            <Link
              href={`${basePath}/${article.nextArticle.slug}`}
              className="site-panel site-focus group flex items-center justify-between gap-4 p-5 transition-colors hover:border-steel-blue"
            >
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-steel-blue">
                  {lecture ? '次の講義' : '次の記事を読む'}
                </span>
                <span className="mt-1 block text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue sm:text-lg">
                  {article.nextArticle.title}
                </span>
              </div>
              <ArrowRight
                size={20}
                aria-hidden="true"
                className="shrink-0 text-steel-blue transition-transform group-hover:translate-x-1"
              />
            </Link>
          )}

          {!isLocked && lecture?.related && (
            <Link
              href={`${basePath}/${lecture.related.slug}`}
              className="site-panel site-focus group flex items-center justify-between gap-4 p-4 hover:border-steel-blue sm:p-5"
            >
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-steel-blue">あわせて読む</span>
                <span className="mt-1 block font-semibold leading-snug text-slate-900 group-hover:text-steel-blue">{lecture.related.title}</span>
              </span>
              <ArrowRight size={17} className="shrink-0 text-steel-blue" aria-hidden="true" />
            </Link>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={backHref}
              className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {backLabel}へ戻る
            </Link>
            <Link
              href={basePath}
              className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
            >
              {labTitle}トップへ
            </Link>
          </div>
        </footer>
      </article>
    </main>
  )
}
