import React from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Bookmark,
  Compass,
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
}: LabArticleDetailViewProps) {
  const labels = {
    basic: tabLabels?.basic ?? '基本理論',
    applied: tabLabels?.applied ?? '応用・探究',
    program: tabLabels?.program ?? '実践プログラム',
  }

  const backHref = `${basePath}/articles?tab=${article.type}`
  const typeLabel = labels[article.type]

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
    <main className="site-paper site-paper-blue min-h-screen pb-24">
      <nav
        aria-label="記事ナビゲーション"
        className="sticky top-14 z-30 border-b border-paper-line bg-paper-base/95 backdrop-blur-md"
      >
        <div className="mx-auto flex h-12 max-w-3xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            href={backHref}
            className="site-focus inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-stone-700 hover:text-steel-blue"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{typeLabel}一覧</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-semibold text-stone-600">
            {typeof article.roadmapNumber === 'number' && (
              <span className="rounded-md bg-steel-wash px-2 py-0.5 text-steel-blue">
                STEP {String(article.roadmapNumber).padStart(2, '0')}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Clock size={13} aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </div>
      </nav>

      <article className="mx-auto max-w-3xl px-4 pt-6 sm:px-6 sm:pt-10">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-steel-blue px-3 py-1 text-white">
              {typeLabel}
            </span>
            <span className="rounded-full border border-paper-line bg-paper-panel px-3 py-1 text-stone-700">
              レベル：{article.level}
            </span>
            {article.obstacleTag && (
              <Link
                href={`${basePath}/articles?tab=basic&obstacle=${encodeURIComponent(article.obstacleTag)}`}
                className="site-focus rounded-full bg-steel-wash px-3 py-1 text-steel-blue hover:underline"
              >
                悩み：{article.obstacleTag}
              </Link>
            )}
          </div>

          <h1 className="text-2xl font-bold leading-snug tracking-tight text-stone-900 sm:text-4xl sm:leading-tight">
            {article.title}
          </h1>

          {article.subtitle && (
            <p className="text-base leading-7 text-stone-700 sm:text-lg">
              {article.subtitle}
            </p>
          )}

          {article.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-paper-muted px-2.5 py-1 text-xs font-medium text-stone-700"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {article.image && (
            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-paper-line bg-stone-200">
              <img
                src={article.image}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          )}
        </header>

        {isLocked ? (
          <section className="mt-8 rounded-2xl border border-paper-line bg-paper-panel p-6 text-center sm:p-10">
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
          <div className="mt-8 space-y-6">
            <section
              aria-labelledby="summary-heading"
              className="rounded-2xl border border-steel-blue/25 bg-steel-wash/50 p-5 sm:p-6"
            >
              <h2
                id="summary-heading"
                className="flex items-center gap-2 text-sm font-bold text-steel-blue"
              >
                <Compass size={17} aria-hidden="true" />
                この記事の要約
              </h2>
              <p className="mt-2.5 whitespace-pre-line text-[15px] leading-[1.85] text-stone-800 sm:text-base">
                {article.overview}
              </p>
            </section>

            {article.sections.length >= 2 && (
              <nav
                aria-label="この記事の目次"
                className="rounded-2xl border border-paper-line bg-paper-panel p-5"
              >
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-600">
                  <List size={15} aria-hidden="true" />
                  目次
                </p>
                <ol className="mt-3 space-y-2">
                  {article.sections.map((sect, idx) => (
                    <li key={idx}>
                      <a
                        href={`#section-${idx + 1}`}
                        className="site-focus flex items-baseline gap-2 rounded-md py-1 text-sm font-medium text-stone-800 hover:text-steel-blue hover:underline"
                      >
                        <span className="font-mono text-xs font-bold text-steel-blue">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{sect.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className="rounded-2xl border border-paper-line bg-[#faf9f7] px-5 py-7 sm:px-9 sm:py-10">
              <div className="space-y-12">
                {article.sections.map((sect, idx) => {
                  const noteStyle = sect.note ? getNoteStyle(sect.note.type) : null
                  return (
                    <section
                      key={idx}
                      id={`section-${idx + 1}`}
                      className="scroll-mt-32 space-y-5"
                    >
                      <h2 className="border-l-4 border-steel-blue pl-3.5 text-lg font-bold leading-snug text-stone-900 sm:text-2xl">
                        {sect.title}
                      </h2>

                      <div className="space-y-4">
                        {sect.paragraphs.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="whitespace-pre-line text-[15.5px] leading-[1.9] text-stone-800 sm:text-[16.5px]"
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
        )}

        <footer className="mt-10 space-y-4 border-t border-paper-line pt-8">
          {article.nextArticle && (
            <Link
              href={`${basePath}/${article.nextArticle.slug}`}
              className="site-panel site-focus group flex items-center justify-between gap-4 p-5 transition-colors hover:border-steel-blue"
            >
              <div className="min-w-0">
                <span className="block text-xs font-semibold text-steel-blue">
                  次の記事を読む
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

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href={backHref}
              className="site-button site-button-outline site-focus w-full justify-center bg-paper-panel text-stone-900 sm:w-auto"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              {typeLabel}一覧へ戻る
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
