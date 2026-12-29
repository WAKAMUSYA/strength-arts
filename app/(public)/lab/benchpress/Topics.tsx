'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, ChevronDown, Search } from 'lucide-react'

export interface TopicGroup {
  id: string
  title: string
  articles: { href: string; title: string; readTime: string; searchText: string; featured?: boolean }[]
}

export default function Topics({ groups, activeGroup, searchLabel, featured }: {
  groups: TopicGroup[]
  activeGroup?: string
  searchLabel: string
  featured?: ReactNode
}) {
  const [query, setQuery] = useState('')
  const keyword = query.trim().toLowerCase()
  const visibleGroups = groups.map(({ articles, ...group }) => ({
    ...group,
    articles: articles.filter((article) => keyword ? article.searchText.includes(keyword) : !article.featured),
  })).filter(({ articles }) => articles.length > 0)

  return (
    <>
      <label className="relative mt-4 block max-w-md">
        <span className="sr-only">{searchLabel}</span>
        <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={searchLabel}
          className="site-focus min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 pl-10 text-base"
        />
      </label>
      {!keyword && featured}
      {visibleGroups.length === 0 ? (
        <p role="status" className="mt-4 rounded-xl border border-slate-200 bg-white p-4 text-slate-700">該当する記事がありません。</p>
      ) : (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {visibleGroups.map(({ id, title, articles }) => (
            <details
              key={`${id}-${Boolean(keyword)}-${activeGroup === id}`}
              open={Boolean(keyword) || activeGroup === id}
              className="site-panel group self-start overflow-hidden"
            >
              <summary className="site-focus flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 focus-visible:outline-offset-[-3px] [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 font-bold text-slate-900">{title}</span>
                <span className="shrink-0 text-sm text-slate-600">{articles.length}本</span>
                <ChevronDown size={17} className="shrink-0 text-steel-blue group-open:rotate-180" aria-hidden="true" />
              </summary>
              <ul className="divide-y divide-slate-200 border-t border-slate-200 px-4">
                {articles.map(({ href, title: articleTitle, readTime }) => (
                  <li key={href}>
                    <Link href={href} className="site-focus flex min-h-12 items-center gap-3 rounded-sm py-3 hover:text-steel-blue">
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium leading-snug">{articleTitle}</span>
                        <span className="mt-1 block text-xs text-slate-600">{readTime}</span>
                      </span>
                      <ArrowRight size={15} className="shrink-0 text-steel-blue" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      )}
    </>
  )
}
