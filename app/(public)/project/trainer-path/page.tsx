import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, BookOpen, ClipboardCheck, BriefcaseBusiness, ShieldCheck } from 'lucide-react'
import { trainerPath } from '@/data/site-navigation'

export const metadata: Metadata = {
  title: 'トレーナーパス | CPT・CSCSの資格学習と現場実践',
  description: trainerPath.description,
}

const stages = [
  {
    title: '共通基礎',
    text: '解剖学、運動生理学、栄養、トレーニング科学など、指導に必要な基礎知識を講義で学びます。',
    icon: BookOpen,
  },
  {
    title: '資格学習',
    text: 'CPT・CSCSから学習ルートを選び、分野別の四択問題と解説、ミニ模試で理解を確かめます。',
    icon: ClipboardCheck,
  },
  {
    title: '現場での判断',
    text: '食事指導やクライアント対応をケースで学びます。傷害や痛みを扱う場面では、トレーナーの業務範囲と専門職につなぐ判断も学びます。',
    icon: BriefcaseBusiness,
  },
]

const screenshots = [
  { src: '/trainer-path/home.jpg', alt: 'ホーム画面。学習進捗、次のレッスン、正答率が表示されている。', caption: '進捗と正答率を確認' },
  { src: '/trainer-path/quiz.jpg', alt: '資格学習画面。問題文と4つの選択肢、お気に入りボタンが表示されている。', caption: '四択問題で復習' },
  { src: '/trainer-path/field.jpg', alt: '現場編の画面。カウンセリング、現場プログラム、食事などの講義を選べる。', caption: '現場を想定した講義とケース問題' },
]

export default function TrainerPathProjectPage() {
  return (
    <main className="min-h-screen bg-[#111111] text-white selection:bg-teal-900 selection:text-white">
      <section className="site-section site-container border-b border-zinc-800">
        <Link href="/project#mobile-apps" className="site-focus mb-7 inline-flex items-center rounded-sm text-sm text-zinc-300 transition-colors hover:text-teal-300">
          <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
          アプリ一覧へ
        </Link>

        <div className="max-w-3xl">
          <div className="flex items-center gap-4 sm:gap-6">
            <Image src="/trainer-path/icon.jpg" alt="" width={80} height={80} priority className="h-16 w-16 shrink-0 rounded-2xl sm:h-20 sm:w-20" />
            <div>
              <p className="text-sm font-medium text-teal-300">iPhone・iPad向け</p>
              <h1 className="site-title mt-1">{trainerPath.label}</h1>
            </div>
          </div>
          <p className="mt-6 text-xl font-semibold leading-relaxed text-zinc-100 sm:text-2xl">
            CPT・CSCSの資格学習と現場実践
          </p>
          <p className="mt-3 max-w-2xl text-base leading-8 text-zinc-300">
            トレーナーを目指す人と、資格取得後に指導の学びを深めたい人へ。講義や問題演習に加え、実際の指導場面を想定したケース学習に取り組めます。
          </p>
          <a href={trainerPath.appStoreHref} className="site-button site-focus mt-6 bg-teal-300 text-zinc-950 hover:bg-teal-200">
            App Storeで購入する <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <p className="mt-3 text-sm leading-6 text-zinc-400">日本のApp Storeで500円。iOS・iPadOS 18.0以降に対応。</p>
        </div>
      </section>

      <section className="site-section site-container">
        <div className="mb-10">
          <h2 className="site-heading">学びの3段階</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {stages.map((stage) => {
            const Icon = stage.icon
            return (
              <div key={stage.title} className="site-panel p-6">
                <Icon className="mb-5 h-6 w-6 text-teal-400" aria-hidden="true" />
                <h3 className="text-xl font-bold mb-3">{stage.title}</h3>
                <p className="text-sm text-zinc-300 leading-loose">{stage.text}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="trainer-path-screens" className="border-t border-zinc-800 bg-zinc-950">
        <div className="site-section site-container">
          <h2 id="trainer-path-screens" className="site-heading">アプリの画面</h2>
          <p className="mt-4 max-w-2xl text-base leading-8 text-zinc-300">
            ホームで学習の進捗と正答率を確認できます。間違えた問題や、お気に入りに登録した問題を見直せます。
          </p>
          <div className="mt-7 grid justify-items-center gap-x-5 gap-y-8 sm:grid-cols-3">
            {screenshots.map(({ src, alt, caption }) => (
              <figure key={src} className="w-full max-w-[17rem]">
                <Image src={src} alt={alt} width={442} height={960} sizes="(min-width: 1024px) 272px, (min-width: 640px) 30vw, 272px" className="h-auto w-full rounded-2xl border border-zinc-700" />
                <figcaption className="mt-3 text-center text-sm font-medium text-zinc-200">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-zinc-800 bg-zinc-950">
        <div className="site-section site-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-teal-300 mb-3">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white">オフラインで学べる</h2>
            </div>
            <p className="text-sm text-zinc-300 leading-loose">
              教材はアプリに同梱し、学習履歴は端末内に保存します。ログインは不要です。
            </p>
          </div>
          <Link href="/project/trainer-path/privacy" className="inline-flex items-center text-sm text-teal-300 hover:text-teal-200">
            プライバシーについて <ArrowUpRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>

      <section className="site-container space-y-3 py-12 text-sm leading-7 text-zinc-300">
        <p>本アプリは独立した教材であり、資格認定団体の公式アプリではありません。資格取得や実務能力を保証するものではありません。</p>
        <Link href="/project/trainer-path/support" className="inline-flex items-center text-teal-300 hover:text-teal-200">
          サポート・お問い合わせ <ArrowUpRight className="w-4 h-4 ml-2" />
        </Link>
      </section>
    </main>
  )
}
