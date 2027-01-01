import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import ArticleRenderer from '@/components/ArticleRenderer'
import { saTraining } from '@/data/site-navigation'
import { getPublishedTrainingNotes } from '@/utils/sa-training-notes'

type PageProps = { params: { slug: string } }

export function generateStaticParams() {
  return getPublishedTrainingNotes().map(({ slug }) => ({ slug }))
}

function getNote(slug: string) {
  const note = getPublishedTrainingNotes().find(note => note.slug === slug)
  if (!note) notFound()
  return note
}

export function generateMetadata({ params }: PageProps): Metadata {
  const note = getNote(params.slug)
  const title = `${note.title} | SA Training 開発ノート`
  const url = `https://www.strength-arts.com${saTraining.href}/notes/${note.slug}`

  return {
    title,
    description: note.summary,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title,
      description: note.summary,
      url,
      publishedTime: note.publishedAt,
    },
  }
}

export default function TrainingNotePage({ params }: PageProps) {
  const note = getNote(params.slug)

  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <article className="site-section mx-auto max-w-3xl px-5 sm:px-8">
        <Link href={`${saTraining.href}#development-notes`} className="site-focus inline-flex items-center gap-2 rounded-sm text-sm text-zinc-300 hover:text-red-300">
          <ArrowLeft size={16} aria-hidden="true" /> SA Trainingの開発ノートへ
        </Link>
        <header className="mb-10 mt-8 border-b border-zinc-800 pb-8 sm:mt-10">
          <p className="site-kicker">SA Training 開発ノート</p>
          <h1 className="mt-4 text-3xl font-semibold leading-snug tracking-tight sm:text-5xl">{note.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-zinc-300">
            <time dateTime={note.publishedAt}>{note.publishedAt}</time>
            {note.version && <span>バージョン {note.version}</span>}
          </div>
        </header>
        <ArticleRenderer content={note.content} />
        <Link href="/journal" className="site-focus mt-8 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-steel-accent underline underline-offset-4">
          <ArrowLeft size={16} aria-hidden="true" /> ジャーナルを見る
        </Link>
      </article>
    </main>
  )
}
