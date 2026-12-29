import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { saTraining } from '@/data/site-navigation'
import { getPublishedTrainingNotes } from '@/utils/sa-training-notes'
import ScreenshotGallery from './ScreenshotGallery'

const siteOrigin = 'https://www.strength-arts.com'
const pageURL = `${siteOrigin}${saTraining.href}`
const shareImage = `${siteOrigin}/sa-training/bench-photo.jpg`
const title = 'SA Training | 買い切りの筋トレ記録アプリ'
const description = '好きに鍛えて、好きに残す。前回の重量と回数を見ながら、その場で記録。積み上げた筋トレの記録はファイルで手元に残せて、普段使うAIにも共有できます。'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: pageURL },
  openGraph: {
    title,
    description,
    url: pageURL,
    type: 'website',
    images: [{ url: shareImage, width: 1400, height: 1050, alt: 'ジムでバーベルを支えるSA Trainingの開発者' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage],
  },
}

const trainingFlow = [
  {
    title: '空いている器具から選ぶ',
    text: '部位と器具から種目を選びます。いつものメニューはテンプレートにでき、混んでいる日は途中で種目を入れ替えられます。',
  },
  {
    title: '前回の重量を見て、今日のセットを記録',
    text: '種目を開けば、前回の重量と回数が見えます。今日の値を入れて「記録」を押すと、休憩タイマーが始まります。',
  },
  {
    title: '次のトレーニングに活かす',
    text: 'カレンダーや種目別の履歴で、鍛えた日や自己ベスト、総重量の推移を確認できます。フォームの気づきは種目やセットのメモに残せます。',
  },
]

const questions = [
  {
    title: '細かいメニューを決めていなくても使えますか？',
    text: 'ジムに着いてから、部位と空いている器具を選ぶだけで始められます。重量と回数だけでも記録でき、細かく残したい日はRIRやドロップセットも入力できます。',
  },
  {
    title: '書き出したファイルは何に使えますか？',
    text: '記録を表計算ソフトで開いたり、アプリの外に保管したりできます。CSVをSA Trainingに読み戻す機能はありません。',
  },
  {
    title: '記録はどこに保存されますか？',
    text: 'トレーニング記録はiPhone内に保存されます。利用にアカウント登録は不要です。共有する記録は自分で選べます。',
  },
]

function AppStoreLink() {
  return (
    <a href={saTraining.appStoreHref} className="site-button site-button-primary site-focus">
      App Storeで購入する <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  )
}

export default function SATrainingProjectPage() {
  const notes = getPublishedTrainingNotes().slice(0, 3)

  return (
    <main className="site-steel min-h-screen">
      <section className="border-b border-steel-line">
        <div className="site-container grid items-center gap-10 pb-14 pt-10 sm:pb-20 sm:pt-14 md:grid-cols-[1fr_0.96fr] lg:gap-16">
          <div>
            <Link
              href="/project#mobile-apps"
              className="site-focus inline-flex items-center gap-2 rounded-sm py-2 text-sm text-zinc-300 hover:text-steel-accent"
            >
              <ArrowLeft size={16} aria-hidden="true" /> アプリ一覧へ
            </Link>

            <div className="mt-6 flex items-center gap-3 sm:mt-8">
              <Image src={saTraining.iconSrc} alt="" width={52} height={52} className="h-11 w-11 rounded-xl sm:h-[52px] sm:w-[52px]" />
              <p className="text-lg font-semibold text-white">{saTraining.label}</p>
            </div>

            <h1 className="site-title mt-5 text-white">
              <span className="block">好きに鍛えて、</span>
              <span className="block">好きに残す。</span>
            </h1>
            <p className="mt-5 max-w-[32rem] text-base leading-8 text-zinc-200 sm:text-lg">
              前回の重量と回数を見ながら、その場で1セットずつ記録。
              空いている器具や、その日の気分に合わせて使える筋トレ記録アプリです。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
              <AppStoreLink />
              <p className="text-sm text-zinc-300">
                <strong className="font-semibold text-white">{saTraining.priceLabel}</strong>
                <span className="block text-xs">日本のApp Store・iPhone向け</span>
              </p>
            </div>
          </div>

          <figure className="relative isolate mx-auto aspect-[6/5] w-full max-w-[34rem] overflow-hidden rounded-2xl border border-steel-line bg-steel-surface">
            <Image
              src="/sa-training/bench-photo.jpg"
              alt="ジムでバーベルを支えるSA Trainingの開発者"
              fill
              priority
              sizes="(min-width: 1024px) 510px, (min-width: 768px) 43vw, 92vw"
              className="object-cover object-[70%_center]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
            <Image
              src="/sa-training/workout.png"
              alt="前回のセットと今回の重量・回数が見られるトレーニング中の画面"
              width={720}
              height={1566}
              priority
              sizes="(min-width: 1024px) 175px, (min-width: 768px) 15vw, 31vw"
              className="absolute bottom-[7%] left-[6%] h-auto w-[34%] rounded-[12%] border border-white/25 bg-black shadow-2xl"
            />
          </figure>
        </div>
      </section>

      <section className="site-section site-container">
        <div className="grid items-center gap-9 md:grid-cols-[minmax(0,1fr)_minmax(17rem,20rem)] lg:gap-20">
          <div>
            <h2 className="site-heading text-white">前回が分かると、<br className="sm:hidden" />今日が決まる。</h2>
            <dl className="mt-7 divide-y divide-steel-line border-y border-steel-line">
              {trainingFlow.map(({ title, text }) => (
                <div key={title} className="py-5">
                  <dt className="text-lg font-semibold text-white">{title}</dt>
                  <dd className="mt-2 max-w-xl text-sm leading-7 text-zinc-200 sm:text-base">{text}</dd>
                </div>
              ))}
            </dl>
          </div>

          <ScreenshotGallery />
        </div>
      </section>

      <section className="site-section border-y border-steel-line bg-steel-surface/45">
        <div className="site-container grid items-center gap-9 md:grid-cols-[260px_1fr] lg:gap-20">
          <div className="md:col-start-2 md:row-start-1">
            <h2 className="site-heading text-white">積み上げた記録を、<br className="sm:hidden" />手元に残す。</h2>

            <div className="mt-7 max-w-2xl space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white">アプリの外にも保管できる</h3>
                <p className="mt-2 leading-8 text-zinc-200">
                  日付・種目・重量・回数などをファイル（CSV）に書き出せます。
                  表計算ソフトで見返せるので、使っている環境が変わっても記録を自分の手元に残せます。
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">普段使っているAIに渡せる</h3>
                <p className="mt-2 leading-8 text-zinc-200">
                  見せたい期間や種目を選び、内容を確認してからコピーやファイルで共有できます。
                  「最近ベンチプレスは伸びている？」と、実際の記録をもとに相談できます。
                </p>
              </div>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[240px] md:col-start-1 md:row-start-1">
            <Image
              src="/sa-training/ai-share.png"
              alt="AIに共有する前に、選んだ期間とトレーニング記録を確認できるプレビュー"
              width={720}
              height={1566}
              sizes="240px"
              className="h-auto w-full rounded-2xl border border-steel-line"
            />
          </figure>
        </div>
      </section>

      <section className="site-section site-container">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <h2 className="site-heading text-white">僕がジムで欲しかったもの。</h2>
            <p className="mt-5 leading-8 text-zinc-200">
              ジムに着いて、空いている器具を見てから何をするか決める。そんな日の「あれ、前回は何kgだったっけ？」が、このアプリを作ったきっかけです。
            </p>
            <p className="mt-4 leading-8 text-zinc-200">
              S&amp;Cコーチの僕自身も、普段のトレーニングで使っています。競技者から趣味で鍛える人まで、使う人たちの声を聞きながら改善を続けています。
            </p>
          </div>
          <article className="site-panel p-6">
            <p className="site-kicker">アップデート 2.1</p>
            <h2 className="mt-3 text-xl font-semibold text-white">記録と振り返りを、もっと手軽に</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-200">
              トレーニング画面を見直しました。メモ検索、AI共有、全画面の休憩タイマー、プレート計算などのツールを追加しています。
            </p>
            <a href={saTraining.appStoreHref} className="site-focus mt-3 inline-flex items-center gap-2 rounded-sm py-2 text-sm font-semibold text-steel-accent hover:text-white">
              App Storeで更新履歴を見る <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      {notes.length > 0 && (
        <section id="development-notes" aria-labelledby="development-notes-title" className="scroll-mt-20 border-y border-steel-line bg-steel-surface/45">
          <div className="site-section site-container">
            <h2 id="development-notes-title" className="site-heading text-white">開発ノート</h2>
            <ul className="mt-7 grid gap-4 md:grid-cols-2">
              {notes.map(({ slug, title, summary, publishedAt }) => (
                <li key={slug}>
                  <Link href={`${saTraining.href}/notes/${slug}`} className="site-panel site-focus flex h-full items-center justify-between gap-5 p-6 transition-colors hover:border-steel-accent">
                    <div>
                      <time dateTime={publishedAt} className="text-sm text-zinc-300">{publishedAt}</time>
                      <h3 className="mt-2 text-lg font-semibold text-white">{title}</h3>
                      <p className="mt-2 text-sm leading-7 text-zinc-200">{summary}</p>
                    </div>
                    <ArrowRight className="shrink-0 text-steel-accent" size={20} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="site-section site-container">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="site-heading text-white">よくある質問</h2>
            <div className="mt-6 divide-y divide-steel-line border-y border-steel-line">
              {questions.map(({ title, text }) => (
                <details key={title} className="group">
                  <summary className="site-focus flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm py-4 font-medium text-white [&::-webkit-details-marker]:hidden">
                    {title} <ChevronDown size={16} className="shrink-0 text-steel-accent group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="pb-4 text-sm leading-7 text-zinc-200">{text}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="site-panel p-6 sm:p-8">
            <h2 className="site-heading text-white">次の1セットから。</h2>
            <p className="mt-4 leading-8 text-zinc-200">
              次のトレーニングで、まずは1セット記録してみてください。
              <span className="mt-2 block text-sm">
                <strong className="font-semibold text-white">{saTraining.priceLabel}</strong>（日本のApp Store）
              </span>
            </p>
            <div className="mt-6"><AppStoreLink /></div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href={`${saTraining.href}/support`} className="site-focus rounded-sm py-2 underline decoration-steel-line underline-offset-4 hover:text-steel-accent">サポート</Link>
              <Link href={`${saTraining.href}/privacy`} className="site-focus rounded-sm py-2 underline decoration-steel-line underline-offset-4 hover:text-steel-accent">プライバシーポリシー</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
