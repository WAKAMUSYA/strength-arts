'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useId, useRef, useState } from 'react'

const screens = [
  { file: 'home', title: 'ホーム', alt: '部位別のカードと直近7日の完了セット数が並ぶホーム画面' },
  { file: 'exercises', title: '種目選択', alt: 'フリーウエイトの種目一覧と、種目ごとの前回重量・回数' },
  { file: 'workout', title: 'セット入力', alt: '重量・回数・RIRの入力欄と休憩タイマーがあるトレーニング画面' },
  { file: 'calendar', title: 'カレンダー履歴', alt: 'トレーニングした日が分かるカレンダーと保存済み記録' },
  { file: 'progress', title: '種目別の推移', alt: 'ベンチプレスの自己ベストと総重量の推移グラフ' },
  { file: 'memos', title: 'メモ検索', alt: '日付ごとのトレーニングメモとキーワード検索欄' },
  { file: 'ai-share', title: 'AI共有', alt: '共有するトレーニング記録を確認できるプレビュー画面' },
  { file: 'share-image', title: '記録画像', alt: '記録をまとめた画像のプレビューと保存ボタン' },
  { file: 'plates', title: 'プレート計算', alt: '重量別のプレートを選び、バー込みの合計を確認する画面' },
  { file: 'saccade', title: 'サッカード', alt: '左右に並んだ視線の目印と残り時間を表示する画面' },
]

export default function ScreenshotGallery() {
  const trackID = useId()
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const last = screens.length - 1

  function show(index: number) {
    const viewport = track.current
    if (!viewport) return
    const next = Math.min(last, Math.max(0, index))
    viewport.scrollTo({ left: next * viewport.clientWidth })
  }

  return (
    <section aria-label="SA Trainingの使用画面" className="mx-auto w-full min-w-0 max-w-[20rem]">
      <div className="mb-2 flex items-center justify-between gap-4">
        <p className="text-sm font-semibold text-white">アプリの画面</p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="前の画面"
            aria-controls={trackID}
            disabled={active === 0}
            onClick={() => show(active - 1)}
            className="site-focus grid h-11 w-11 place-items-center rounded-lg border border-steel-line text-white transition-colors enabled:hover:bg-steel-surface disabled:opacity-40"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="次の画面"
            aria-controls={trackID}
            disabled={active === last}
            onClick={() => show(active + 1)}
            className="site-focus grid h-11 w-11 place-items-center rounded-lg border border-steel-line text-white transition-colors enabled:hover:bg-steel-surface disabled:opacity-40"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id={trackID}
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="スクリーンショット。左右にスワイプするか左右の矢印キーで切り替え"
        className="site-focus flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-2xl motion-reduce:scroll-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={({ currentTarget }) => {
          const index = Math.round(currentTarget.scrollLeft / currentTarget.clientWidth)
          setActive(Math.min(last, Math.max(0, index)))
        }}
        onKeyDown={(event) => {
          const target = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: last }[event.key]
          if (target === undefined) return
          event.preventDefault()
          show(target)
        }}
      >
        {screens.map(({ file, alt }, index) => (
          <div key={file} aria-hidden={active !== index} className="min-w-0 shrink-0 basis-full snap-center snap-always">
            <Image
              src={`/sa-training/${file}.png`}
              alt={alt}
              width={720}
              height={1566}
              sizes="(max-width: 300px) 80vw, 240px"
              className="mx-auto h-auto w-full max-w-[240px] rounded-2xl border border-steel-line bg-black"
            />
          </div>
        ))}
      </div>

      <p role="status" className="mt-3 flex justify-between gap-3 text-sm text-zinc-200">
        <span className="font-semibold text-white">{screens[active].title}</span>
        <span className="tabular-nums">{active + 1} / {screens.length}</span>
      </p>
      <div className="mt-1 grid grid-cols-10">
        {screens.map(({ file, title }, index) => (
          <button
            key={file}
            type="button"
            aria-label={`${title}を表示`}
            aria-current={active === index ? 'true' : undefined}
            aria-controls={trackID}
            onClick={() => show(index)}
            className="site-focus group grid min-h-11 place-items-center rounded-sm"
          >
            <span aria-hidden="true" className="h-1.5 w-2 rounded-full bg-zinc-500 transition-colors group-hover:bg-steel-accent group-aria-[current=true]:w-4 group-aria-[current=true]:bg-steel-accent" />
          </button>
        ))}
      </div>
    </section>
  )
}
