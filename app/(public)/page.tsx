import Link from 'next/link';

const nextSteps = [
  { label: 'RESEARCH', title: '動きを探究する', text: '身体操作やトレーニングを、実践と観察の両方から考える。', href: '/lab' },
  { label: 'LIBRARY', title: '知識を広げる', text: '競技、トレーニング、身体について蓄積したコンテンツ。', href: '/athlete' },
  { label: 'PRODUCTS', title: '実践を支える道具', text: '記録し、考え、共有するためのアプリ。', href: '/project' },
];

export default function Home() {
  return <main className="bg-[#111111] text-white">
    <section className="relative flex min-h-[680px] items-center overflow-hidden px-5 py-24 sm:min-h-[760px]">
      <div className="absolute inset-0 bg-[url('/athlete.jpg')] bg-cover bg-center opacity-35" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/85 to-[#111111]/35" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-6xl">
        <p className="text-xs font-bold tracking-[0.35em] text-red-400">STRENGTH ARTS / EXPLORE YOUR BODY</p>
        <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.28] tracking-tight sm:text-7xl">まだ知らない、<br /><span className="text-red-400">自分の身体へ。</span></h1>
        <p className="mt-8 max-w-xl text-base leading-8 text-zinc-200 sm:text-lg">知ることも、学ぶことも大切。そこから一歩進んで、自分の身体で試してみませんか。Strength Artsは、身体の可能性と上達そのものを探究する場所です。</p>
        <div className="mt-10 flex flex-wrap gap-4"><Link href="/experience/hand-raise" className="rounded-full bg-red-600 px-7 py-4 font-semibold transition hover:bg-red-500">最初の実験を試す ↗</Link><Link href="/experience" className="rounded-full border border-zinc-500 px-7 py-4 transition hover:border-white">体験を見てみる</Link></div>
        <p className="mt-6 text-sm text-zinc-400">約2分。特別な道具はいりません。</p>
      </div>
    </section>
    <section className="border-y border-zinc-800 bg-zinc-950 px-5 py-20 sm:py-28"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
      <div><p className="text-xs font-bold tracking-[0.3em] text-red-400">START WITH EXPERIENCE</p><h2 className="mt-5 text-3xl font-semibold leading-snug sm:text-5xl">身体に、<br />ひとつ問いを置く。</h2></div>
      <div><p className="text-base leading-9 text-zinc-300">普段どおり右手を挙げる。少しだけ捉え方を変え、もう一度挙げる。それだけの実験から、身体の面白さに出会えるかもしれません。何も変わらなくても構いません。</p><Link href="/experience/hand-raise" className="mt-8 inline-block border-b border-red-400 pb-2 font-semibold text-red-400">Experiment 001：右手を挙げる →</Link></div>
    </div></section>
    <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28"><p className="text-xs font-bold tracking-[0.3em] text-red-400">KEEP EXPLORING</p><h2 className="mt-5 text-3xl font-semibold sm:text-4xl">気になったことから、深める。</h2><p className="mt-5 max-w-2xl leading-8 text-zinc-400">答えを急がず、試したことを手がかりに。研究所や記事、実践の道具にもつながっていきます。</p>
      <div className="mt-10 grid gap-5 md:grid-cols-3">{nextSteps.map(item => <Link key={item.label} href={item.href} className="rounded-2xl border border-zinc-800 bg-zinc-950 p-8 transition hover:border-red-500"><p className="text-xs font-bold tracking-[0.25em] text-red-400">{item.label}</p><h3 className="mt-4 text-2xl font-semibold">{item.title}</h3><p className="mt-4 leading-7 text-zinc-400">{item.text}</p><span className="mt-8 inline-block text-sm">見に行く →</span></Link>)}</div>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sm text-zinc-300"><Link href="/bodymake" className="hover:text-red-400">トレーニング →</Link><Link href="/special" className="hover:text-red-400">身体操作 →</Link><Link href="/academy" className="hover:text-red-400">アカデミー →</Link></div>
    </section>
    <section className="border-t border-zinc-800 bg-zinc-950 px-5 py-20 sm:py-28"><div className="mx-auto max-w-6xl"><p className="text-xs font-bold tracking-[0.3em] text-red-400">TOOLS FOR PRACTICE</p><h2 className="mt-5 text-3xl font-semibold sm:text-4xl">探究と実践を支える道具。</h2><p className="mt-5 max-w-2xl leading-8 text-zinc-400">SA Trainingなど、記録し、考え、共有するためのアプリを制作しています。</p><div className="mt-10 grid gap-4 sm:grid-cols-3">{[{ title: 'SA Training', href: '/project/sa-training', text: '日々のトレーニングを記録する。' }, { title: 'Handball Lab', href: '/project/handball-lab', text: 'ハンドボールのプレーを組み立てる。' }, { title: 'Trainer Path', href: '/project/trainer-path', text: '指導を学ぶ道筋をつくる。' }].map(item => <Link key={item.title} href={item.href} className="rounded-xl border border-zinc-800 bg-[#111111] p-7 transition hover:border-red-500"><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-400">{item.text}</p><span className="mt-6 inline-block text-sm text-red-400">詳しく見る →</span></Link>)}</div></div></section>
    <section className="mx-auto max-w-6xl px-5 py-20 sm:py-28"><p className="text-xs font-bold tracking-[0.3em] text-red-400">ABOUT / COACHING</p><h2 className="mt-5 text-3xl font-semibold">一緒に、身体を考える。</h2><p className="mt-5 max-w-2xl leading-8 text-zinc-400">知識を尊重しながら、自分の身体で試し、発見する。Strength Artsの考え方をご紹介します。指導活動の案内は準備中です。</p><Link href="/about" className="mt-7 inline-block text-red-400">Strength Artsについて →</Link></section>
  </main>;
}
