import { join } from 'node:path'
import { cache } from 'react'
import { readPublishedNotes } from './published-notes'

export const getPublishedTrainingNotes = cache(() =>
  readPublishedNotes(join(process.cwd(), 'content', 'sa-training', 'notes')),
)
