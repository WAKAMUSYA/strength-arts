import { join } from 'node:path'
import { cache } from 'react'
import { saTraining } from '@/data/site-navigation'
import { readPublishedNotes } from './published-notes'
import { getPublishedTrainingNotes } from './sa-training-notes'

export const getJournalNotes = cache(() =>
  readPublishedNotes(join(process.cwd(), 'content', 'journal')),
)

export const getJournalEntries = cache(() => [
  ...getJournalNotes().map(({ slug, title, summary, publishedAt }) => ({
    title, summary, publishedAt, category: '活動記録', href: `/journal/${slug}`,
  })),
  ...getPublishedTrainingNotes().map(({ slug, title, summary, publishedAt }) => ({
    title, summary, publishedAt, category: '開発ノート', href: `${saTraining.href}/notes/${slug}`,
  })),
].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)))
