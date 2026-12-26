'use client'

import React, { useTransition } from 'react'
import { Bookmark, CheckCircle2 } from 'lucide-react'
import { toggleFavoriteArticle, markArticleAsRead } from '@/app/actions/sa-member'

type Props = {
  articleId: string
  initialIsFavorite: boolean
  initialIsRead: boolean
  theme?: 'dark' | 'paper'
}

export function ArticleInteractions({
  articleId,
  initialIsFavorite,
  initialIsRead,
  theme = 'dark',
}: Props) {
  const [isPendingFav, startTransitionFav] = useTransition()
  const [isPendingRead, startTransitionRead] = useTransition()
  const isPaper = theme === 'paper'

  const handleToggleFavorite = () => {
    startTransitionFav(async () => {
      try {
        await toggleFavoriteArticle(articleId)
      } catch (e) {
        console.error(e)
        alert('エラーが発生しました。ログインしているか確認してください。')
      }
    })
  }

  const handleMarkAsRead = () => {
    if (initialIsRead) return // すでに既読なら何もしない
    startTransitionRead(async () => {
      try {
        await markArticleAsRead(articleId)
      } catch (e) {
        console.error(e)
        alert('エラーが発生しました。ログインしているか確認してください。')
      }
    })
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-3 mt-8 pt-6 border-t ${
        isPaper ? 'border-paper-line' : 'border-zinc-900'
      }`}
    >
      <button
        onClick={handleToggleFavorite}
        disabled={isPendingFav}
        className={`flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
          initialIsFavorite
            ? isPaper
              ? 'bg-steel-blue hover:bg-[#1e3d60] text-white'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
            : isPaper
              ? 'bg-paper-panel hover:bg-paper-muted text-stone-800 border border-paper-line'
              : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800'
        }`}
      >
        <Bookmark className={`w-4 h-4 ${initialIsFavorite ? 'fill-current' : ''}`} />
        {isPendingFav ? '処理中...' : initialIsFavorite ? 'お気に入りから外す' : 'お気に入りに保存'}
      </button>

      <button
        onClick={handleMarkAsRead}
        disabled={initialIsRead || isPendingRead}
        className={`flex min-h-11 items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
          initialIsRead
            ? isPaper
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 cursor-default'
              : 'bg-emerald-950/30 text-emerald-500 border border-emerald-900/50 cursor-default'
            : isPaper
              ? 'bg-paper-panel hover:bg-paper-muted text-stone-800 border border-paper-line'
              : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800'
        }`}
      >
        <CheckCircle2 className="w-4 h-4" />
        {isPendingRead ? '処理中...' : initialIsRead ? '既読済み' : '既読にする'}
      </button>
    </div>
  )
}
