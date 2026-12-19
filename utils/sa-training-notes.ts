import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { cache } from 'react'

const notesDirectory = join(process.cwd(), 'content', 'sa-training', 'notes')

type Note = {
  slug: string
  title: string
  summary: string
  publishedAt: string
  version?: string
  content: string
}

function readNote(slug: string): Note | null {
  const source = readFileSync(join(notesDirectory, `${slug}.md`), 'utf8')
  const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
  if (!frontmatter) return null

  const fields = Object.fromEntries(
    Array.from(frontmatter[1].matchAll(/^(\w+):\s*(.+)$/gm), ([, field, value]) => [
      field,
      value.trim().replace(/^"(.*)"$/, '$1'),
    ]),
  )

  const { title, summary, status, publishedAt, version } = fields
  if (status !== 'published' || !title || !summary || !/^\d{4}-\d{2}-\d{2}$/.test(publishedAt)) {
    return null
  }

  const content = source.slice(frontmatter[0].length).trim()
  return { slug, title, summary, publishedAt, version, content }
}

export const getPublishedTrainingNotes = cache(() =>
  readdirSync(notesDirectory, { withFileTypes: true })
    .filter(entry => entry.isFile() && /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(entry.name))
    .map(entry => readNote(entry.name.slice(0, -3)))
    .filter((note): note is Note => note !== null)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
)
