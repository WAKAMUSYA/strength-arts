'use client'

import React, { useState, useEffect, useMemo, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Clock,
  Bookmark,
  CheckCircle2,
  Search,
  X,
  FileText,
  Lock,
} from 'lucide-react'
import { getBulkArticleStatus, getSAMemberStatus } from '@/app/actions/sa-member'
import { webMembershipsPaused } from '@/data/web-memberships'
import type { LabArticle, LabObstacle, LabTabLabels } from './types'

type TabType = LabArticle['type'] | 'all' | 'topics'

interface LabArticlesViewProps {
  labTitle: string
  description?: string
  basePath: string
  articleIdPrefix: string
  articles: readonly LabArticle[]
  obstacles?: readonly LabObstacle[]
  tabLabels?: LabTabLabels
  defaultTab?: 'basic' | 'all'
  topicGroups?: readonly { id: string; title: string; slugs: readonly string[] }[]
}

function parseTab(value: string | null, defaultTab: 'basic' | 'all' | 'topics'): TabType {
  if (defaultTab === 'topics' && value !== 'program') return 'topics'
  if (value === 'basic') return 'basic'
  if (value === 'applied') return 'applied'
  if (value === 'program') return 'program'
  return defaultTab
}

function ArticlesContent({
  basePath,
  articleIdPrefix,
  articles,
  obstacles = [],
  tabLabels,
  defaultTab = 'basic',
  topicGroups,
}: Omit<LabArticlesViewProps, 'labTitle' | 'description'>) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const hasTopics = Boolean(topicGroups)
  const initialObstacle = searchParams.get('obstacle') || null
  const initialTab: TabType = initialObstacle ? (hasTopics ? 'topics' : 'basic') : parseTab(searchParams.get('tab'), hasTopics ? 'topics' : defaultTab)

  const [activeTab, setActiveTab] = useState<TabType>(initialTab)
  const [selectedObstacle, setSelectedObstacle] = useState<string | null>(initialObstacle)
  const [query, setQuery] = useState('')
  const topic = topicGroups?.find(({ id }) => id === searchParams.get('topic'))
  const showObstacle = activeTab === 'basic' || (activeTab === 'topics' && Boolean(selectedObstacle))

  const [statuses, setStatuses] = useState<
    Record<string, { isFavorite: boolean; isRead: boolean }>
  >({})
  const [isMember, setIsMember] = useState<boolean | null>(webMembershipsPaused ? false : null)

  useEffect(() => {
    const fetchStatuses = async () => {
      const ids = articles.map((art) => `${articleIdPrefix}/${art.slug}`)
      try {
        const res = await getBulkArticleStatus(ids)
        setStatuses(res)
      } catch (e) {
        console.error(e)
      }
    }

    const checkAuth = async () => {
      try {
        const status = await getSAMemberStatus()
        setIsMember(status.isMember)
      } catch (e) {
        console.error(e)
      }
    }

    checkAuth()
    fetchStatuses()
  }, [articles, articleIdPrefix])

  useEffect(() => {
    const obsParam = searchParams.get('obstacle')
    if (obsParam) {
      setSelectedObstacle(obsParam)
      setActiveTab(hasTopics ? 'topics' : 'basic')
      return
    }
    setSelectedObstacle(null)
    setActiveTab(parseTab(searchParams.get('tab'), hasTopics ? 'topics' : defaultTab))
  }, [searchParams, defaultTab, hasTopics])

  const counts = useMemo(
    () => ({
      basic: articles.filter((a) => a.type === 'basic').length,
      applied: articles.filter((a) => a.type === 'applied').length,
      program: articles.filter((a) => a.type === 'program').length,
    }),
    [articles],
  )

  const hasObstacleTags = useMemo(
    () =>
      obstacles.length > 0 &&
      articles.some((a) => a.type === 'basic' && Boolean(a.obstacleTag)),
    [articles, obstacles],
  )

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab)
    if (tab !== 'basic') {
      setSelectedObstacle(null)
    }
    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set('tab', tab)
    if (tab !== 'topics') newParams.delete('topic')
    if (tab !== 'basic') {
      newParams.delete('obstacle')
    }
    router.replace(`?${newParams.toString()}`, { scroll: false })
  }

  const handleObstacleChange = (obstacle: string | null) => {
    setSelectedObstacle(obstacle)
    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set('tab', hasTopics ? 'topics' : 'basic')
    newParams.delete('topic')
    if (obstacle) {
      newParams.set('obstacle', obstacle)
    } else {
      newParams.delete('obstacle')
    }
    router.replace(`?${newParams.toString()}`, { scroll: false })
  }

  const clearFilters = () => {
    setQuery('')
    if (selectedObstacle || topic) handleObstacleChange(null)
  }

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter((art) => {
      if (activeTab === 'topics' ? art.type === 'program' : activeTab !== 'all' && art.type !== activeTab) return false
      if (topic && activeTab === 'topics' && !topic.slugs.includes(art.slug)) return false
      if (showObstacle && selectedObstacle && art.obstacleTag !== selectedObstacle) return false
      if (!q) return true
      const haystack = [art.title, art.subtitle ?? '', art.desc, art.category, ...art.tags]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [articles, activeTab, selectedObstacle, query, showObstacle, topic])

  const tabs: { id: TabType; label: string; count: number }[] = [
    {
      id: 'basic',
      label: tabLabels?.basic ?? '基本理論',
      count: counts.basic,
    },
    {
      id: 'applied',
      label: tabLabels?.applied ?? '応用・探究',
      count: counts.applied,
    },
    {
      id: 'program',
      label: tabLabels?.program ?? '実践プログラム',
      count: counts.program,
    },
  ]

  if (hasTopics) {
    tabs.splice(0, 2, { id: 'topics', label: 'テーマ別記事', count: counts.basic + counts.applied })
  } else if (defaultTab === 'all') {
    tabs.unshift({ id: 'all', label: 'すべて', count: articles.length })
  }

  return (
    <div className="site-container py-5 sm:py-8">
      {/* タブ切替 */}
      <div
        role="group"
        aria-label="コラムカテゴリ"
        className={`grid gap-1 rounded-xl border border-slate-200 bg-white p-1 ${hasTopics ? 'grid-cols-2' : defaultTab === 'all' ? 'grid-cols-4' : 'grid-cols-3'}`}
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`site-focus flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-2 text-center text-[13px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${
                isActive
                  ? 'bg-steel-blue text-white shadow-sm'
                  : 'text-stone-700 hover:bg-paper-muted hover:text-stone-900'
              }`}
            >
              <span className="leading-tight">{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-paper-muted text-stone-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* キーワード検索 + 悩みフィルター */}
      <div className="mt-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,15rem)]">
        <div className="relative">
          <Search
            size={18}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-500"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="キーワードで絞り込む"
            aria-label="コラムをキーワード検索"
            className="site-focus min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-10 pr-12 text-base text-stone-900 placeholder:text-stone-500 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="検索をクリア"
              className="site-focus absolute right-0.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-lg text-stone-500 hover:bg-paper-muted hover:text-stone-900"
            >
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>

        {activeTab === 'topics' && topicGroups && !selectedObstacle && (
          <div className="relative">
            <select
              aria-label="テーマで絞り込む"
              value={topic?.id ?? ''}
              onChange={(event) => {
                const params = new URLSearchParams(searchParams.toString())
                params.set('tab', 'topics')
                if (event.target.value) params.set('topic', event.target.value)
                else params.delete('topic')
                router.replace(`?${params.toString()}`, { scroll: false })
              }}
              className="site-focus min-h-12 w-full appearance-none rounded-xl border border-slate-300 bg-white pl-3 pr-9 text-base font-medium text-stone-800"
            >
              <option value="">すべてのテーマ</option>
              {topicGroups.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
            </select>
            <ChevronDown size={17} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone-600" aria-hidden="true" />
          </div>
        )}
        {showObstacle && hasObstacleTags && (
          <div className="relative">
            <select
              aria-label="悩み・壁から絞り込む"
              value={selectedObstacle ?? ''}
              onChange={(event) => handleObstacleChange(event.target.value || null)}
              className="site-focus min-h-12 w-full appearance-none rounded-xl border border-slate-300 bg-white pl-3 pr-9 text-base font-medium text-stone-800"
            >
              <option value="">すべての悩み・壁</option>
              {selectedObstacle && !obstacles.some((obstacle) => obstacle.label === selectedObstacle) && (
                <option value={selectedObstacle}>{selectedObstacle}</option>
              )}
              {obstacles.map(({ label }) => (
                <option key={label} value={label}>
                  {label}（{articles.filter((art) => art.type === 'basic' && art.obstacleTag === label).length}件）
                </option>
              ))}
            </select>
            <ChevronDown size={17} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone-600" aria-hidden="true" />
          </div>
        )}
      </div>

      {/* 件数表示バー */}
      <div className="mt-3 flex min-h-11 items-center justify-between gap-2 pb-1 text-sm text-stone-700">
        <p role="status" className="font-medium">
          <span className="font-bold text-stone-900">{filteredArticles.length}</span> 件の記事
          {selectedObstacle && (
            <span className="ml-2 text-xs text-steel-blue">
              「{selectedObstacle}」で絞り込み中
            </span>
          )}
        </p>
        {(selectedObstacle || query || (activeTab === 'topics' && topic)) && (
          <button
            type="button"
            onClick={clearFilters}
            className="site-focus min-h-11 shrink-0 px-2 text-sm font-semibold text-steel-blue hover:underline"
          >
            条件をリセット
          </button>
        )}
      </div>

      {/* 記事リスト */}
      {filteredArticles.length > 0 && (
        <ul aria-label="検索結果" className="site-panel divide-y divide-slate-200 overflow-hidden">
          {filteredArticles.map((art) => {
            const articleId = `${articleIdPrefix}/${art.slug}`
            const isRead = statuses[articleId]?.isRead
            const isFavorite = statuses[articleId]?.isFavorite
            const isProgramLocked = art.type === 'program' && isMember === false

            return (
              <li key={art.id}>
                <Link
                  href={`${basePath}/${art.slug}`}
                  className="site-focus group flex items-center gap-3 px-4 py-4 transition-colors hover:bg-slate-50 focus-visible:outline-offset-[-3px] sm:gap-6 sm:px-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {typeof art.roadmapNumber === 'number' && (
                          <span className="rounded-md bg-steel-wash px-2 py-0.5 font-bold text-steel-blue">
                            STEP {String(art.roadmapNumber).padStart(2, '0')}
                          </span>
                        )}
                        <span className="rounded-md bg-paper-muted px-2 py-0.5 font-semibold text-stone-700">
                          {art.level}
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
                            <CheckCircle2 size={12} aria-hidden="true" />
                            既読
                          </span>
                        )}
                        {isFavorite && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-steel-wash px-2 py-0.5 font-semibold text-steel-blue">
                            <Bookmark size={12} className="fill-current" aria-hidden="true" />
                            保存済
                          </span>
                        )}
                        {isProgramLocked && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-stone-200 px-2 py-0.5 font-semibold text-stone-700">
                            <Lock size={12} aria-hidden="true" />
                            {webMembershipsPaused ? '会員向け・休止中' : '会員限定'}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 text-stone-600">
                        <Clock size={13} aria-hidden="true" />
                        {art.readTime}
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue sm:text-lg">
                      {art.title}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-sm leading-6 text-stone-700">
                      {art.desc}
                    </p>
                  </div>

                  <ChevronRight size={18} className="shrink-0 text-steel-blue" aria-hidden="true" />
                </Link>
              </li>
            )
          })}
        </ul>
      )}

      {filteredArticles.length === 0 && (
        <div className="site-panel px-6 py-14 text-center">
          <FileText size={36} className="mx-auto text-stone-400" aria-hidden="true" />
          <p className="mt-3 text-base font-semibold text-stone-900">
            条件に一致する記事が見つかりませんでした
          </p>
          <p className="mt-1 text-sm text-stone-600">
            別のキーワードやタブでお試しください。
          </p>
          {(selectedObstacle || query || (activeTab === 'topics' && topic)) && (
            <button
              type="button"
              onClick={clearFilters}
              className="site-button site-button-outline site-focus mt-5 bg-paper-base text-stone-900"
            >
              絞り込みをリセット
            </button>
          )}
        </div>
      )}
    </div>
  )
}

export default function LabArticlesView({
  labTitle,
  description = 'カテゴリやキーワードから記事を探せます。',
  basePath,
  articleIdPrefix,
  articles,
  obstacles = [],
  tabLabels,
  defaultTab = 'basic',
  topicGroups,
}: LabArticlesViewProps) {
  return (
    <main className="site-paper site-paper-blue site-lab min-h-screen pb-16">
      <header className="site-steel site-steel-halo border-b border-steel-line">
        <div className="site-container pb-5 pt-3 sm:pb-7 sm:pt-5">
          <Link
            href={basePath}
            className="site-focus inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-steel-silver/90 hover:text-white"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {labTitle}
          </Link>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">記事一覧</h1>
            <span className="text-sm text-steel-silver/80">全 {articles.length} 本</span>
          </div>
          {topicGroups && (
            <Link href={`${basePath}#roadmap`} className="site-focus mt-1 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-steel-accent underline underline-offset-4">
              講義一覧へ
            </Link>
          )}
          <p className="mt-2 max-w-2xl text-sm leading-6 text-steel-silver/90 sm:text-base">
            {description}
          </p>
        </div>
      </header>

      <Suspense
        fallback={
          <div className="site-container py-16 text-center text-sm text-stone-600">
            コラム一覧を読み込んでいます...
          </div>
        }
      >
        <ArticlesContent
          basePath={basePath}
          articleIdPrefix={articleIdPrefix}
          articles={articles}
          obstacles={obstacles}
          tabLabels={tabLabels}
          defaultTab={defaultTab}
          topicGroups={topicGroups}
        />
      </Suspense>
    </main>
  )
}
