'use client'

import React, { useState, useEffect, useMemo, Suspense } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Layers,
  Clock,
  Bookmark,
  Activity,
  CheckCircle2,
  Search,
  X,
  FileText,
  Lock,
} from 'lucide-react'
import { BENCHPRESS_ARTICLES } from '@/data/benchpressArticles'
import { getBulkArticleStatus, getSAMemberStatus } from '@/app/actions/sa-member'
import { webMembershipsPaused } from '@/data/web-memberships'

type TabType = 'basic' | 'applied' | 'program'

const OBSTACLES = [
  { label: '胸に入らない', desc: '大胸筋に刺激を集中させたい' },
  { label: '肩が痛い', desc: '挙上時に肩前面に違和感がある' },
  { label: '停滞した', desc: 'MAX重量が数ヶ月更新されていない' },
  { label: '腰が反る', desc: 'アーチ形成で腰が痛む・浮いてしまう' },
] as const

function parseTab(value: string | null): TabType {
  if (value === 'applied') return 'applied'
  if (value === 'program') return 'program'
  return 'basic'
}

function ArticlesContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const initialObstacle = searchParams.get('obstacle') || null
  const initialTab: TabType = initialObstacle ? 'basic' : parseTab(searchParams.get('tab'))

  const [activeTab, setActiveTab] = useState<TabType>(initialTab)
  const [selectedObstacle, setSelectedObstacle] = useState<string | null>(initialObstacle)
  const [query, setQuery] = useState('')

  const [statuses, setStatuses] = useState<
    Record<string, { isFavorite: boolean; isRead: boolean }>
  >({})
  const [isMember, setIsMember] = useState<boolean | null>(null)

  useEffect(() => {
    const fetchStatuses = async () => {
      const ids = BENCHPRESS_ARTICLES.map((art) => `benchpress/${art.slug}`)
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
  }, [])

  useEffect(() => {
    const obsParam = searchParams.get('obstacle')
    if (obsParam) {
      setSelectedObstacle(obsParam)
      setActiveTab('basic')
      return
    }
    setSelectedObstacle(null)
    setActiveTab(parseTab(searchParams.get('tab')))
  }, [searchParams])

  const counts = useMemo(
    () => ({
      basic: BENCHPRESS_ARTICLES.filter((a) => a.type === 'basic').length,
      applied: BENCHPRESS_ARTICLES.filter((a) => a.type === 'applied').length,
      program: BENCHPRESS_ARTICLES.filter((a) => a.type === 'program').length,
    }),
    [],
  )

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab)
    if (tab !== 'basic') {
      setSelectedObstacle(null)
    }
    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set('tab', tab)
    if (tab !== 'basic') {
      newParams.delete('obstacle')
    }
    router.replace(`?${newParams.toString()}`, { scroll: false })
  }

  const handleObstacleChange = (obstacle: string | null) => {
    setSelectedObstacle(obstacle)
    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set('tab', 'basic')
    if (obstacle) {
      newParams.set('obstacle', obstacle)
    } else {
      newParams.delete('obstacle')
    }
    router.replace(`?${newParams.toString()}`, { scroll: false })
  }

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase()
    return BENCHPRESS_ARTICLES.filter((art) => {
      if (art.type !== activeTab) return false
      if (activeTab === 'basic' && selectedObstacle && art.obstacleTag !== selectedObstacle) {
        return false
      }
      if (!q) return true
      const haystack = [art.title, art.subtitle, art.desc, art.category, ...art.tags]
        .join(' ')
        .toLowerCase()
      return haystack.includes(q)
    })
  }, [activeTab, selectedObstacle, query])

  const tabs: { id: TabType; label: string; count: number; icon: React.ReactNode }[] = [
    {
      id: 'basic',
      label: '基本理論',
      count: counts.basic,
      icon: <BookOpen size={16} aria-hidden="true" />,
    },
    {
      id: 'applied',
      label: '応用・探究',
      count: counts.applied,
      icon: <Layers size={16} aria-hidden="true" />,
    },
    {
      id: 'program',
      label: '実践プログラム',
      count: counts.program,
      icon: <Activity size={16} aria-hidden="true" />,
    },
  ]

  return (
    <div className="site-container py-6 sm:py-10">
      {/* タブ切替 */}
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
            placeholder="キーワードで絞り込む（例：肩、手首、ブリッジ、停滞）"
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

        {activeTab === 'basic' && (
          <div>
            <p className="mb-2 text-xs font-semibold text-stone-600">
              悩み・壁から絞り込む
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleObstacleChange(null)}
                className={`site-focus min-h-10 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  selectedObstacle === null
                    ? 'border-steel-blue bg-steel-blue text-white'
                    : 'border-paper-line bg-paper-panel text-stone-700 hover:border-steel-blue hover:text-stone-900'
                }`}
              >
                すべて（{counts.basic}）
              </button>
              {OBSTACLES.map((obs) => {
                const isActive = selectedObstacle === obs.label
                const obsCount = BENCHPRESS_ARTICLES.filter(
                  (a) => a.type === 'basic' && a.obstacleTag === obs.label,
                ).length
                return (
                  <button
                    key={obs.label}
                    type="button"
                    onClick={() => handleObstacleChange(isActive ? null : obs.label)}
                    className={`site-focus min-h-10 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'border-steel-blue bg-steel-blue text-white'
                        : 'border-paper-line bg-paper-panel text-stone-700 hover:border-steel-blue hover:text-stone-900'
                    }`}
                  >
                    {obs.label}（{obsCount}）
                  </button>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* 件数表示バー */}
      <div className="mt-6 mb-4 flex items-center justify-between border-b border-paper-line pb-3 text-sm text-stone-700">
        <p className="font-medium">
          <span className="font-bold text-stone-900">{filteredArticles.length}</span> 件のコラム
          {selectedObstacle && (
            <span className="ml-2 text-xs text-steel-blue">
              「{selectedObstacle}」で絞り込み中
            </span>
          )}
        </p>
        {(selectedObstacle || query) && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              if (selectedObstacle) handleObstacleChange(null)
            }}
            className="site-focus text-xs font-semibold text-steel-blue hover:underline"
          >
            条件をリセット
          </button>
        )}
      </div>

      {/* 記事リスト */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredArticles.map((art) => {
          const articleId = `benchpress/${art.slug}`
          const isRead = statuses[articleId]?.isRead
          const isFavorite = statuses[articleId]?.isFavorite
          const isProgramLocked = art.type === 'program' && isMember === false

          return (
            <Link
              key={art.id}
              href={`/lab/benchpress/${art.slug}`}
              className="site-panel site-focus group flex flex-col justify-between p-5 transition-colors hover:border-steel-blue"
            >
              <div>
                {/* メタ情報 */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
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
                      <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800 border border-emerald-200">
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

                {/* タイトルと概要 */}
                <h2 className="mt-3 text-base font-bold leading-snug text-stone-900 group-hover:text-steel-blue sm:text-lg">
                  {art.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-700">
                  {art.desc}
                </p>
              </div>

              {/* フッター */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-paper-line pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {art.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-paper-base px-2 py-0.5 text-xs text-stone-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-steel-blue">
                  読む
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      {filteredArticles.length === 0 && (
        <div className="site-panel py-14 px-6 text-center">
          <FileText size={36} className="mx-auto text-stone-400" aria-hidden="true" />
          <p className="mt-3 text-base font-semibold text-stone-900">
            条件に一致するコラムが見つかりませんでした
          </p>
          <p className="mt-1 text-sm text-stone-600">
            別のキーワードやタブでお試しください。
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              if (selectedObstacle) handleObstacleChange(null)
            }}
            className="site-button site-button-outline site-focus mt-5 bg-paper-base text-stone-900"
          >
            絞り込みをリセット
          </button>
        </div>
      )}
    </div>
  )
}

export default function BenchpressArticlesPage() {
  return (
    <main className="site-paper site-paper-blue min-h-screen pb-20">
      {/* スティッキーナビ（Navbar h-14 の直下に密着） */}
      <nav
        aria-label="パンくずナビゲーション"
        className="sticky top-14 z-30 border-b border-paper-line bg-paper-base/95 backdrop-blur-md"
      >
        <div className="site-container flex h-12 items-center justify-between gap-4">
          <Link
            href="/lab/benchpress"
            className="site-focus inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-stone-700 hover:text-steel-blue"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            ベンチプレス研究所
          </Link>
          <span className="text-xs font-semibold text-stone-600">
            全 {BENCHPRESS_ARTICLES.length} 本
          </span>
        </div>
      </nav>

      {/* ヘッダー */}
      <header className="border-b border-paper-line bg-paper-panel/70">
        <div className="site-container py-8 sm:py-10">
          <p className="site-kicker">BENCHPRESS ARCHIVE</p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            ベンチプレス研究所 コラム一覧
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">
            基本理論・応用コラム・実践プログラムをカテゴリや悩み別に探せます。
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
        <ArticlesContent />
      </Suspense>
    </main>
  )
}
