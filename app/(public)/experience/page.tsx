import type { Metadata } from 'next';
import Link from 'next/link';
import { experienceThemes } from '@/data/experiences';

export const metadata: Metadata = { title: '身体で試す | STRENGTH ARTS', description: '自分の身体を観察する、小さな実験から始めましょう。' };

export default function ExperiencePage() {
  return <main className="min-h-screen bg-[#111111] text-white">
    <section className="site-section site-container">
      <h1 className="site-title">まず、身体で試してみる。</h1>
      <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">知識がなくても始められる、小さな身体実験。感じたことに正解はありません。自分の動きに少しだけ目を向けてみてください。</p>
      <Link href="/experience/hand-raise" className="site-button site-button-primary site-focus mt-7">Experiment 001 を試す <span className="ml-4">↗</span></Link>
    </section>
    <section className="site-section border-y border-zinc-800 bg-zinc-950">
      <div className="site-container">
        <p className="site-kicker">CURRENT EXPERIMENT</p>
        <Link href="/experience/hand-raise" className="site-panel site-focus group mt-5 block p-6 transition-colors hover:border-red-400/60 sm:p-8">
          <span className="text-sm text-zinc-300">001 / 認識 / 数分</span>
          <h2 className="mt-4 text-3xl font-semibold">右手を挙げる</h2>
          <p className="mt-4 text-zinc-300">「足までが右手」と考えて、肩の感覚を比べてみます。道具を使う発展ステップもあります。</p>
          <span className="mt-8 inline-block text-sm font-semibold text-red-400 group-hover:text-red-300">体験する →</span>
        </Link>
      </div>
    </section>
    <section className="site-section site-container">
      <p className="site-kicker">THEMES WE EXPLORE</p>
      <h2 className="site-heading mt-4">探究していること</h2>
      <p className="mt-4 max-w-2xl leading-7 text-zinc-300">完成した理論や科学的な分類ではなく、STRENGTH ARTSが問い続けているテーマです。現在公開中の実験は「認識」のひとつです。</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{experienceThemes.map((theme) => <div key={theme.title} className="site-panel p-6"><h3 className="text-xl font-semibold">{theme.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-300">{theme.description}</p></div>)}</div>
    </section>
  </main>;
}
