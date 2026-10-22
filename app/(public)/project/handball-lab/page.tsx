import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, CirclePlay, Film, ShieldCheck, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Handball Lab - STRENGTH ARTS',
  description: 'ハンドボールの戦術をコート上で作成・再生できるiPhoneアプリ。',
}

const features = [
  { icon: Users, title: '配置をつくる', text: '選手をドラッグして攻撃と守備の配置を考えられます。' },
  { icon: CirclePlay, title: '動きを確かめる', text: 'ステップをつなげてプレーを再生できます。' },
  { icon: Film, title: '動画で共有', text: '戦術の動きをMP4として書き出し、共有できます。' },
]

export default function HandballLabPage() {
  return (
    <main className="min-h-screen bg-black pb-28 text-white">
      <section className="mx-auto grid max-w-5xl gap-10 px-6 pb-16 pt-28 md:grid-cols-[1fr_240px] md:items-center">
        <div className="space-y-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">iPhone App</p>
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">Handball Lab</h1>
          <p className="max-w-2xl text-sm leading-loose text-zinc-300 md:text-base">
            ハンドボールのフォーメーションやプレーの流れを、コート上で作成・再生できる戦術アプリです。
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/project/handball-lab/privacy" className="bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-300">
              プライバシーポリシー
            </Link>
            <Link href="/project/handball-lab/support" className="border border-zinc-600 px-5 py-3 text-sm font-bold hover:border-cyan-400">
              サポート
            </Link>
          </div>
        </div>
        <img src="/handball-lab-icon.png" alt="Handball Labのアイコン" className="w-40 rounded-3xl md:w-60" />
      </section>

      <section className="mx-auto max-w-5xl space-y-8 px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
              <Icon className="mb-5 h-7 w-7 text-cyan-400" />
              <h2 className="mb-2 text-lg font-bold">{title}</h2>
              <p className="text-sm leading-relaxed text-zinc-400">{text}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <p className="flex items-center gap-3 text-sm text-zinc-300">
            <ShieldCheck className="h-5 w-5 text-cyan-400" />
            戦術は端末内に保存され、アカウント登録は不要です。
          </p>
          <Link href="/project/handball-lab/privacy" className="inline-flex items-center text-sm font-bold text-cyan-400 hover:text-cyan-300">
            詳しく見る <ArrowUpRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  )
}
