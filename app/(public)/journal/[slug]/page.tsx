import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import ArticleRenderer from '@/components/ArticleRenderer'
import { getJournalNotes } from '@/utils/journal'

type PageProps = { params: { slug: string } }

function findNote(slug: string) {
  const note = getJournalNotes().find((entry) => entry.slug === slug)
  if (!note) notFound()
  return note
}

export function generateStaticParams() {
  return getJournalNotes().map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: PageProps): Metadata {
  const { title, summary, publishedAt } = findNote(params.slug)
  const canonical = `https://www.strength-arts.com/journal/${params.slug}`
  return {
    title: `${title} | STRENGTH ARTS ジャーナル`,
    description: summary,
    alternates: { canonical },
    openGraph: { type: 'article', title, description: summary, url: canonical, publishedTime: publishedAt },
  }
}

export default function JournalNotePage({ params }: PageProps) {
  const note = findNote(params.slug)
  return (
    <main className="site-paper site-paper-blue site-lab min-h-screen">
      <article className="site-container max-w-3xl pb-12 pt-5 sm:pb-16 sm:pt-8">
        <Link href="/journal" className="site-focus inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-steel-blue hover:underline">
          <ArrowLeft size={16} aria-hidden="true" /> ジャーナル一覧
        </Link>
        <header className="mb-7 mt-3 border-b border-slate-200 pb-5">
          <time dateTime={note.publishedAt} className="text-sm font-medium text-slate-600">{note.publishedAt}</time>
          <h1 className="mt-2 text-[clamp(1.75rem,4.5vw,2.75rem)] font-bold leading-tight tracking-tight text-slate-950">{note.title}</h1>
        </header>
        <ArticleRenderer content={note.content} theme="paper" />
      </article>
    </main>
  )
}
