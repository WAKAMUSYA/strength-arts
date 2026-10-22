import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Handball Lab サポート - STRENGTH ARTS',
  description: 'Handball Labの使い方・不具合・改善要望の連絡先。',
}

const email = 'tamuranaoki425@gmail.com'

export default function HandballLabSupportPage() {
  return (
    <main className="min-h-screen bg-black pb-28 text-white">
      <section className="mx-auto max-w-3xl space-y-8 px-6 pb-16 pt-28">
        <Link href="/project/handball-lab" className="inline-flex items-center text-xs text-cyan-400 hover:text-cyan-300">
          <ArrowLeft className="mr-2 h-4 w-4" />Handball Labへ戻る
        </Link>
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">Support</p>
          <h1 className="text-3xl font-black md:text-5xl">Handball Lab サポート</h1>
          <p className="text-sm leading-loose text-zinc-400">アプリの使い方、不具合、改善要望についてご連絡ください。</p>
        </div>
        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-7">
          <h2 className="flex items-center gap-3 text-xl font-bold"><Mail className="h-5 w-5 text-cyan-400" />メール</h2>
          <a href={`mailto:${email}`} className="break-all text-cyan-400 underline hover:text-cyan-300">{email}</a>
          <p className="text-sm leading-relaxed text-zinc-400">不具合のご連絡には、端末名、iOSバージョン、発生した画面、操作内容を添えてください。</p>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-zinc-400">
          <h2 className="text-xl font-bold text-white">よくある質問</h2>
          <p><strong className="text-white">戦術はどこに保存されますか？</strong><br />端末内のアプリデータとして自動保存されます。</p>
          <p><strong className="text-white">動画はどう保存しますか？</strong><br />アプリの「プレーの流れ」にある「動画」を押し、作成後に「共有・保存」から保存先を選んでください。</p>
        </div>
        <Link href="/project/handball-lab/privacy" className="inline-block text-sm text-cyan-400 underline">プライバシーポリシー</Link>
      </section>
    </main>
  )
}
