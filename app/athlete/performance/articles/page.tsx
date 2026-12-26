'use client'

import React, { useState, useEffect, useMemo, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  BookOpen,
  Layers,
  Activity,
  Search,
  X,
  FileText,
} from 'lucide-react'
import { PERFORMANCE_ARTICLES } from '@/data/performanceArticles'

type TabType = 'basic' | 'applied' | 'program'

const GOALS = [
  '足を速くしたい',
  'ジャンプ力を上げたい',
  '切り返しを速くしたい',
  '当たり負けしない身体',
  '柔軟性を高めたい',
] as const

function parseTab(value: string | null): TabType {
  if (value === 'applied') return 'applied'
  if (value === 'program') return 'program'
  return 'basic'
}

function ArticlesList() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const goalParam = searchParams.get('goal')

  const [activeTab, setActiveTab] = useState<TabType>(parseTab(searchParams.get('tab')))
  const [selectedGoal, setSelectedGoal] = useState<string | null>(goalParam)
  const [query, setQuery] = useState('')

  useEffect(() => {
    setActiveTab(parseTab(searchParams.get('tab')))
    setSelectedGoal(searchParams.get('goal'))
  }, [searchParams])

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab)
    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set('tab', tab)
    router.replace(`?${newParams.toString()}`, { scroll: false })
  }

  const handleGoalChange = (goal: string | null) => {
    setSelectedGoal(goal)
    const newParams = new URLSearchParams(searchParams.toString())
    if (goal) {
      newParams.set('goal', goal)
    } else {
      newParams.delete('goal')
    }
    router.replace(`?${newParams.toString()}`, { scroll: false })
  }

  const goalFiltered = useMemo(() => {
    let articles = [...PERFORMANCE_ARTICLES]
    if (selectedGoal === '足を速くしたい') {
      articles = articles.filter((a) => a.type === 'sprint' || a.type === 'power')
    } else if (selectedGoal === 'ジャンプ力を上げたい') {
      articles = articles.filter(
        (a) => a.type === 'jump' || a.type === 'power' || a.type === 'strength',
      )
    } else if (selectedGoal === '切り返しを速くしたい') {
      articles = articles.filter((a) => a.type === 'agility' || a.type === 'balance')
    } else if (selectedGoal === '当たり負けしない身体') {
      articles = articles.filter((a) => a.type === 'strength' || a.type === 'balance')
    } else if (selectedGoal === '柔軟性を高めたい') {
      articles = articles.filter((a) => a.type === 'flexibility')
    }
    return articles
  }, [selectedGoal])

  const counts = useMemo(
    () => ({
      basic: goalFiltered.filter((a) => a.level === 'BASIC').length,
      applied: goalFiltered.filter(
        (a) => a.level === 'ADVANCED' || a.level === 'INTERMEDIATE',
      ).length,
      program: goalFiltered.filter((a) => a.level === 'PROGRAM').length,
    }),
    [goalFiltered],
  )

  const currentTabArticles = useMemo(() => {
    const q = query.trim().toLowerCase()
    const byTab =
      activeTab === 'basic'
        ? goalFiltered.filter((a) => a.level === 'BASIC')
        : activeTab === 'applied'
          ? goalFiltered.filter(
              (a) => a.level === 'ADVANCED' || a.level === 'INTERMEDIATE',
            )
          : goalFiltered.filter((a) => a.level === 'PROGRAM')

    if (!q) return byTab
    return byTab.filter((a) =>
      [a.title, a.desc, a.category].join(' ').toLowerCase().includes(q),
    )
  }, [activeTab, goalFiltered, query])

  const tabs: { id: TabType; label: string; count: number; icon: React.ReactNode }[] = [
    { id: 'basic', label: '基本理論', count: counts.basic, icon: <BookOpen size={16} aria-hidden="true" /> },
    { id: 'applied', label: '応用・探究', count: counts.applied, icon: <Layers size={16} aria-hidden="true" /> },
    { id: 'program', label: '実践プログラム', count: counts.program, icon: <Activity size={16} aria-hidden="true" /> },
  ]

  return (
    <div className="site-container py-6 sm:py-10">
      <div
        role="tablist"
        aria-label="コラムカテゴリ"
        className="grid grid-cols-3 gap-1.5 rounded-2xl border border-paper-line bg-paper-panel p-1.5"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`site-focus flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2 text-center text-xs font-semibold transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${
                isActive
                  ? 'bg-steel-blue text-white shadow-sm'
                  : 'text-stone-700 hover:bg-paper-muted hover:text-stone-900'
              }`}
            >
              <span className="hidden sm:inline-flex">{tab.icon}</span>
              <span className="leading-tight">{tab.label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none ${
                  isActive ? 'bg-white/20 text-white' : 'bg-paper-muted text-stone-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mt-4 space-y-4">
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
            placeholder="キーワードで絞り込む（例：スプリント、ジャンプ、アジリティ）"
            aria-label="コラムをキーワード検索"
            className="site-focus min-h-12 w-full rounded-xl border border-paper-line bg-paper-panel pl-10 pr-10 text-sm text-stone-900 placeholder:text-stone-500 sm:text-base"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="検索をクリア"
              className="site-focus absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-stone-500 hover:bg-paper-muted hover:text-stone-900"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div>
          <p className="mb-2 text-xs font-semibold text-stone-600">目的から絞り込む</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleGoalChange(null)}
              className={`site-focus min-h-10 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                selectedGoal === null
                  ? 'border-steel-blue bg-steel-blue text-white'
                  : 'border-paper-line bg-paper-panel text-stone-700 hover:border-steel-blue hover:text-stone-900'
              }`}
            >
              すべて
            </button>
            {GOALS.map((g) => {
              const isActive = selectedGoal === g
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGoalChange(isActive ? null : g)}
                  className={`site-focus min-h-10 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? 'border-steel-blue bg-steel-blue text-white'
                      : 'border-paper-line bg-paper-panel text-stone-700 hover:border-steel-blue hover:text-stone-900'
                  }`}
                >
                  {g}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 mb-4 flex items-center justify-between border-b border-paper-line pb-3 text-sm text-stone-700">
        <p className="font-medium">
          <span className="font-bold text-stone-900">{currentTabArticles.length}</span> 件のコラム
        </p>
        {(selectedGoal || query) && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              if (selectedGoal) handleGoalChange(null)
            }}
            className="site-focus text-xs font-semibold text-steel-blue hover:underline"
          >
            条件をリセット
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {currentTabArticles.map((art) => (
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
              <h2 className="mt-2.5 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue sm:text-lg">
                {art.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-700">{art.desc}</p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-paper-line pt-3 text-xs font-semibold">
              <span className="rounded-md bg-paper-muted px-2 py-0.5 text-stone-700">
                {art.level}
              </span>
              <span className="inline-flex items-center gap-1 text-steel-blue">
                読む
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {currentTabArticles.length === 0 && (
        <div className="site-panel px-6 py-14 text-center">
          <FileText size={36} className="mx-auto text-stone-400" aria-hidden="true" />
          <p className="mt-3 text-base font-semibold text-stone-900">
            条件に一致するコラムが見つかりませんでした
          </p>
          <p className="mt-1 text-sm text-stone-600">
            別のタブや目的フィルターでお試しください。
          </p>
        </div>
      )}
    </div>
  )
}

export default function PerformanceArticlesPage() {
  return (
    <main className="site-paper site-paper-blue min-h-screen pb-20">
      <nav
        aria-label="パンくずナビゲーション"
        className="sticky top-14 z-30 border-b border-paper-line bg-paper-base/95 backdrop-blur-md"
      >
        <div className="site-container flex h-12 items-center justify-between gap-4">
          <Link
            href="/athlete/performance"
            className="site-focus inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-stone-700 hover:text-steel-blue"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            アスリート能力研究所
          </Link>
          <span className="text-xs font-semibold text-stone-600">
            全 {PERFORMANCE_ARTICLES.length} 本
          </span>
        </div>
      </nav>

      <header className="border-b border-paper-line bg-paper-panel/70">
        <div className="site-container py-8 sm:py-10">
          <p className="site-kicker">PERFORMANCE ARCHIVE</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            アスリート能力研究所 コラム一覧
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">
            基本理論・応用コラム・実践プログラムを目的やキーワード別に探せます。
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
        <ArticlesList />
      </Suspense>
    </main>
  )
}
