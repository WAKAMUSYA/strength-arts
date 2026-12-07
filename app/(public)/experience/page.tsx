import type { Metadata } from 'next';
import Link from 'next/link';
import { experienceThemes } from '@/data/experiences';

export const metadata: Metadata = { title: '身体で試す | Strength Arts', description: '自分の身体を観察する、小さな実験から始めましょう。' };

export default function ExperiencePage() {
  return <main className="min-h-screen bg-[#111111] text-white">
    <section className="mx-auto max-w-5xl px-5 pb-16 pt-20 sm:pt-28">
      <p className="text-xs font-bold tracking-[0.3em] text-red-400">EXPERIENCE</p>
      <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-6xl">まず、身体で試してみる。</h1>
      <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">知識がなくても始められる、小さな身体実験。感じたことに正解はありません。自分の動きに少しだけ目を向けてみてください。</p>
      <Link href="/experience/hand-raise" className="mt-10 inline-flex rounded-full bg-red-600 px-7 py-4 font-semibold transition hover:bg-red-500">Experiment 001 を試す <span className="ml-4">↗</span></Link>
    </section>
    <section className="border-y border-zinc-800 bg-zinc-950/70 py-16">
      <div className="mx-auto max-w-5xl px-5">
        <p className="text-xs font-bold tracking-[0.3em] text-red-400">CURRENT EXPERIMENT</p>
        <Link href="/experience/hand-raise" className="group mt-6 block rounded-2xl border border-zinc-700 bg-zinc-900 p-8 transition hover:border-red-500 sm:p-10">
          <span className="text-sm text-zinc-400">001 / 認識 / 数分</span>
          <h2 className="mt-4 text-3xl font-semibold">右手を挙げる</h2>
          <p className="mt-4 text-zinc-300">「足までが右手」と考えて、肩の感覚を比べてみます。道具を使う発展ステップもあります。</p>
          <span className="mt-8 inline-block text-sm font-semibold text-red-400 group-hover:text-red-300">体験する →</span>
        </Link>
      </div>
    </section>
    <section className="mx-auto max-w-5xl px-5 py-20">
      <p className="text-xs font-bold tracking-[0.3em] text-red-400">THEMES WE EXPLORE</p>
      <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">探究していること</h2>
      <p className="mt-4 max-w-2xl leading-7 text-zinc-400">完成した理論や科学的な分類ではなく、Strength Artsが問い続けているテーマです。現在公開中の実験は「認識」のひとつです。</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{experienceThemes.map((theme) => <div key={theme.title} className="rounded-xl border border-zinc-800 p-6"><h3 className="text-xl font-semibold">{theme.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-400">{theme.description}</p></div>)}</div>
    </section>
  </main>;
}
