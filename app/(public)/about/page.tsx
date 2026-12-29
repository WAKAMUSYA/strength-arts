import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'STRENGTH ARTSについて | STRENGTH ARTS',
  description: '一流やプロを目指す選手が、自分の動きと感覚をつかむために。STRENGTH ARTSの考え方と活動を紹介します。',
};

const activities = [
  { label: 'EXPERIENCE', title: '身体実験をつくる', description: '自分の身体で試し、違いに気づける小さな実験をつくる。', href: '/experience', link: '身体実験を見る' },
  { label: 'RESEARCH & LIBRARY', title: '探究する', description: '科学も、伝承も、感覚論も、知恵も。すべてを手がかりに、身体と上達を探究する。', href: '/lab', link: '研究所を見る' },
  { label: 'PRODUCTS', title: '道具をつくる', description: '記録や学習、競技の実践を支えるアプリや道具をつくる。', href: '/project', link: 'プロダクトを見る' },
  { label: 'PUBLICATION', title: '公開する', description: 'プロになるのに、高いお金はいらない。知識や役に立つものを惜しみなく公開する。', href: '/free', link: '資料・PDFを見る' },
] as const;

export default function AboutPage() {
  return <main className="site-paper min-h-screen">
    <section className="site-photo-hero relative overflow-hidden border-b border-zinc-800 py-16 sm:py-24">
      <div className="absolute inset-0 bg-[url('/sa-logo-maru.png')] bg-[length:440px] bg-no-repeat bg-[position:calc(100%+140px)_center] opacity-15 sm:bg-[length:600px]" aria-hidden="true" />
      <div className="site-container relative">
        <h1 className="site-title">STRENGTH ARTSについて</h1>
        <p className="mt-8 max-w-3xl text-2xl font-medium leading-relaxed sm:text-4xl">一流を目指す人に、<br className="hidden sm:block" />感覚という手がかりを。</p>
        <p className="mt-8 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">STRENGTH ARTSは、一流やプロを目指す選手が、自分の身体で上達の手がかりをつかむための場所です。私たち自身も、その方法を探究し続けています。</p>
      </div>
    </section>

    <section className="site-section site-container grid gap-10 md:grid-cols-[1fr_1.2fr]">
      <div><p className="site-kicker">WHY SENSATION</p><h2 className="site-heading mt-4">詳しいことと、<br />できること。</h2></div>
      <div className="space-y-7 text-base leading-9 text-stone-700 sm:text-lg">
        <p>科学、伝承、感覚論、先人の知恵。形や言葉が違っても、同じ上達を目指すところには通じ合うものがあると考えています。どれも否定せず、手がかりとして受け取ります。</p>
        <p>一方で、身体について詳しく説明できることと、実際に打てる、投げられる、振れることは同じではありません。競技の瞬間に動くのは、選手本人の身体です。</p>
        <p>そのとき本人は何を見て、どう感じているのか。STRENGTH ARTSは、そこから指導を考えます。</p>
      </div>
    </section>

    <section className="site-section border-y border-paper-line bg-paper-muted">
      <div className="site-container">
        <p className="site-kicker">WORDS FROM PLAYERS</p>
        <h2 className="site-heading mt-4 max-w-3xl">動きを語る言葉は、<br />身体の部位だけではない。</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <figure className="site-panel p-6 sm:p-8">
            <blockquote className="text-2xl font-medium leading-relaxed sm:text-3xl">「ボールを100の力で潰しにいく」</blockquote>
            <figcaption className="mt-8 text-sm leading-7 text-stone-700">大谷翔平選手の打撃についての言葉。<a href="https://number.bunshun.jp/articles/-/865048" target="_blank" rel="noopener noreferrer" className="ml-1 text-red-800 underline underline-offset-4 hover:text-red-800">Numberのインタビュー ↗</a></figcaption>
          </figure>
          <figure className="site-panel p-6 sm:p-8">
            <blockquote className="text-2xl font-medium leading-relaxed sm:text-3xl">「感覚的なものだから、うまく表現できない」</blockquote>
            <figcaption className="mt-8 text-sm leading-7 text-stone-700">イチローさんが自身の打撃について語った言葉。<a href="https://number.bunshun.jp/premier/articles/18385" target="_blank" rel="noopener noreferrer" className="ml-1 text-red-800 underline underline-offset-4 hover:text-red-800">Numberのインタビュー ↗</a></figcaption>
          </figure>
        </div>
        <div className="mt-10 max-w-3xl space-y-5 text-base leading-8 text-stone-700 sm:text-lg">
          <p>大谷選手は同じインタビューで、スイングの軌道も具体的に語っています。それでも「潰しにいく」という言葉には、打席でボールをどう捉えるかが表れています。</p>
          <p>腰を切り、重さを使い、肘をたたむ。一度のスイングには多くの動きが重なります。本人がそれらを一つずつ考えて振るとは限りません。私たちが近づきたいのは、動きの形とともに、その動きが生まれるときの感覚です。</p>
        </div>
      </div>
    </section>

    <section className="site-section site-container grid gap-10 md:grid-cols-[1fr_1.2fr]">
      <div><p className="site-kicker">COACHING</p><h2 className="site-heading mt-4">本人が気づけるように、<br />あの手この手で。</h2></div>
      <div className="space-y-7 text-base leading-9 text-stone-700 sm:text-lg">
        <p>高校生を指導する現場でも、一般論だけで一人の動きを決めません。言葉を変え、見方を変え、試し方を変える。本人が自分の身体で違いを感じられるように働きかけます。</p>
        <p>STRENGTH ARTSにとって「感覚を授ける」とは、答えを覚えてもらうことではありません。選手自身が気づき、次の動きを選べるように指導することです。</p>
      </div>
    </section>

    <section className="site-section border-y border-paper-line bg-paper-muted">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="site-kicker">TRY BEFORE YOU EXPLAIN</p>
        <h2 className="site-heading mt-4">わからないまま、動いてみる。</h2>
        <p className="mt-8 text-base leading-9 text-stone-700 sm:text-lg">「足までが右手」と言われても、すぐには意味がわからないかもしれません。それでも、右手を挙げてみることはできます。理解しなければ動けないわけではありません。</p>
        <p className="mt-5 text-base leading-9 text-stone-700 sm:text-lg">わからないものを、わからないものとして扱う。試して、感じて、また考える。その繰り返しから、自分の動きが見えてきます。</p>
        <Link href="/experience/hand-raise" className="site-button site-button-primary site-focus mt-8">最初の身体実験を試す ↗</Link>
      </div>
    </section>

    <section className="site-section site-container">
      <p className="site-kicker">WHAT WE DO</p>
      <h2 className="site-heading mt-4">STRENGTH ARTSの活動</h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-stone-700">個と向き合い、体験と道具をつくる。探究で得たものを、必要な人へ公開する。</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <div className="site-panel p-6"><p className="site-kicker">COACHING</p><h3 className="mt-4 text-xl font-semibold">個と向き合う</h3><p className="mt-4 text-sm leading-7 text-stone-700">理論をそのまま当てはめず、一人ひとりの感覚と目標から指導を組み立てる。</p></div>
        {activities.map(item => <Link key={item.label} href={item.href} className={`site-panel site-focus group p-6 transition-colors hover:border-red-400/60 ${item.label === 'PUBLICATION' ? 'md:col-span-2 lg:col-span-2' : ''}`}><p className="site-kicker">{item.label}</p><h3 className="mt-4 text-xl font-semibold">{item.title}</h3><p className="mt-4 text-sm leading-7 text-stone-700">{item.description}</p><span className="mt-7 inline-block text-sm font-semibold group-hover:text-red-800">{item.link} →</span></Link>)}
      </div>
      <aside aria-labelledby="personal-lab-title" className="mt-8 border-t border-paper-line pt-6">
        <h2 id="personal-lab-title" className="text-lg font-semibold">田村直巳の研究室</h2>
        <p className="mt-2 text-sm leading-7 text-stone-700">個人の研究や日々の記録は、たむ研にまとめています。</p>
        <a href="https://www.tamuranaoki-lab.com/" target="_blank" rel="noopener noreferrer" className="site-focus inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-red-800 underline underline-offset-4">
          たむ研を見る <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only">（新しいタブで開く）</span>
        </a>
      </aside>
    </section>
  </main>;
}
