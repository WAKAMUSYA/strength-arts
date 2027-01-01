import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function JournalEntries({ entries }: {
  entries: readonly {
    href: string
    title: string
    summary: string
    publishedAt: string
    category: string
  }[]
}) {
  return (
    <ul className="divide-y divide-slate-200 border-y border-slate-200">
      {entries.map(({ href, title, summary, publishedAt, category }) => (
        <li key={href}>
          <Link href={href} className="site-focus group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 py-4 hover:bg-white/60 sm:py-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 text-xs font-medium text-slate-600">
                <time dateTime={publishedAt}>{publishedAt.replace(/-/g, '.')}</time>
                <span className="text-steel-blue">{category}</span>
              </div>
              <h3 className="mt-1.5 text-base font-semibold leading-snug text-slate-900 group-hover:text-steel-blue sm:text-lg">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-700">{summary}</p>
            </div>
            <ArrowRight size={17} className="shrink-0 text-steel-blue" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  )
}
