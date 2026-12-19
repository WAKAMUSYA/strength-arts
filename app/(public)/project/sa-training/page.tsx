import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Dumbbell, FileDown, History, NotebookText } from 'lucide-react'
import { saTraining } from '@/data/site-navigation'
import { getPublishedTrainingNotes } from '@/utils/sa-training-notes'

export const metadata: Metadata = {
  title: 'SA Training | iPhoneの筋トレ記録アプリ',
  description: '前回の重量や回数を見ながら、今日のトレーニングを記録。SA Trainingは、開発者も日々使っている買い切りのiPhoneアプリです。',
  openGraph: {
    title: 'SA Training | iPhoneの筋トレ記録アプリ',
    description: saTraining.description,
  },
}

const features = [
  {
    icon: Dumbbell,
    title: 'その場で種目を選ぶ',
    text: '鍛えたい部位と空いている器具から選択。オリジナル種目も追加できます。',
  },
  {
    icon: History,
    title: '前回の重量と回数を確認',
    text: '種目やマシンごとの履歴を見ながら、今日の負荷を決められます。',
  },
  {
    icon: NotebookText,
    title: 'セットごとに記録する',
    text: '重量と回数を入力して、休憩時間も確認。保存したセッションは後から振り返れます。',
  },
  {
    icon: FileDown,
    title: '記録を書き出す',
    text: 'CSVに書き出して表計算ソフトで振り返ったり、記録画像にして共有したりできます。',
  },
]

const previews = [
  { src: '/sa-training/screen-2.jpg', alt: '部位・器具別の種目選択画面と、種目ごとの前回記録', caption: '部位と器具から種目を選ぶ' },
  { src: '/sa-training/screen-3.jpg', alt: '過去のトレーニングセッションと記録の書き出しメニュー', caption: 'セッションを振り返り、CSVで書き出す' },
]

export default function SATrainingProjectPage() {
  const notes = getPublishedTrainingNotes().slice(0, 3)

  return (
    <main className="min-h-screen bg-[#111111] text-white">
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-[url('/strength.jpg')] bg-cover bg-center opacity-25" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/95 to-[#111111]/65" aria-hidden="true" />
        <div className="site-section site-container relative grid items-center gap-8 md:grid-cols-[1fr_260px] lg:grid-cols-[1fr_300px]">
          <div>
            <Link href="/project#mobile-apps" className="site-focus inline-flex items-center gap-2 rounded-sm text-sm text-zinc-300 transition-colors hover:text-red-300">
              <ArrowLeft size={16} aria-hidden="true" /> アプリ一覧へ
            </Link>
            <div className="mt-8 flex items-center gap-4">
              <Image src="/sa-training/icon.jpg" alt="" width={64} height={64} className="h-14 w-14 rounded-xl sm:h-16 sm:w-16" />
              <div>
                <p className="site-kicker">iPhone向け・買い切り</p>
                <h1 className="site-title mt-1">{saTraining.label}</h1>
              </div>
            </div>
            <p className="mt-6 text-xl font-semibold leading-relaxed sm:text-3xl">前回の記録を見て、今日のセットを決める。</p>
            <p className="mt-4 max-w-xl leading-8 text-zinc-200">{saTraining.description}</p>
            <a href={saTraining.appStoreHref} className="site-button site-button-primary site-focus mt-7">
              App Storeで購入する <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <Image
            src="/sa-training/screen-1.jpg"
            alt="ジムでのトレーニング風景と、重量や回数をセットごとに記録するSA Trainingの画面"
            width={554}
            height={1200}
            sizes="(min-width: 1024px) 260px, 220px"
            priority
            className="mx-auto h-auto w-[220px] rounded-2xl border border-zinc-700 lg:w-[260px]"
          />
        </div>
      </section>

      <section className="site-section site-container">
        <h2 className="site-heading">ジムで、こう使う。</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="site-panel p-6">
              <Icon size={22} className="text-red-400" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-200">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {previews.map(({ src, alt, caption }) => (
            <figure key={src} className="site-panel flex flex-col items-center gap-4 p-5 sm:p-6">
              <Image src={src} alt={alt} width={554} height={1200} sizes="260px" className="h-auto w-full max-w-[260px] rounded-xl" />
              <figcaption className="text-center text-sm leading-6 text-zinc-200">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="site-section border-y border-zinc-800 bg-zinc-950">
        <div className="site-container grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="site-heading">開発のきっかけ</h2>
            <p className="mt-4 leading-8 text-zinc-200">
              ジムで空いている器具を見て種目を決めるとき、前回の重量や、最後に鍛えた日がすぐ分かると助かる。開発者自身が普段の筋トレで感じた、その困りごとから作り始めました。
            </p>
          </div>
          <article className="site-panel p-6">
            <p className="site-kicker">アップデート</p>
            <h2 className="mt-3 text-xl font-semibold">2.0でマシン別の記録に対応</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-200">
              同じ種目でも、メーカーなどの違いを記録してマシン別に前回の重量を確認できるようになりました。休憩タイマーも改善しています。
            </p>
            <a href={saTraining.appStoreHref} className="site-focus mt-3 inline-flex items-center gap-2 rounded-sm py-2 text-sm font-semibold text-red-300 hover:text-white">
              App Storeで更新履歴を見る <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      {notes.length > 0 && (
        <section id="development-notes" aria-labelledby="development-notes-title" className="site-section scroll-mt-16 border-b border-zinc-800">
          <div className="site-container">
            <h2 id="development-notes-title" className="site-heading">開発ノート</h2>
            <ul className="mt-7 grid gap-4">
              {notes.map(({ slug, title, summary, publishedAt }) => (
                <li key={slug}>
                  <Link href={`${saTraining.href}/notes/${slug}`} className="site-panel site-focus group flex items-center justify-between gap-5 p-6 transition-colors hover:border-red-400/60">
                    <div>
                      <time dateTime={publishedAt} className="text-sm text-zinc-300">{publishedAt}</time>
                      <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-zinc-200">{summary}</p>
                    </div>
                    <ArrowRight className="shrink-0 text-red-400" size={20} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="site-section site-container">
        <h2 className="site-heading">SA Trainingを入手</h2>
        <p className="mt-4 max-w-xl leading-8 text-zinc-200">
          App Storeで買い切り。記録は端末内に保存され、利用にアカウント登録は不要です。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={saTraining.appStoreHref} className="site-button site-button-primary site-focus">
            App Storeで購入する <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <Link href="/project/sa-training/support" className="site-button site-button-outline site-focus">サポート</Link>
          <Link href="/project/sa-training/privacy" className="site-button site-button-outline site-focus">プライバシーポリシー</Link>
        </div>
      </section>
    </main>
  )
}
