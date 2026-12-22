import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { resourceLinks, saTraining } from '@/data/site-navigation';

const nextSteps = [
  { label: '研究', title: '動きを探究する', text: '身体操作やトレーニングを、実践と観察の両方から考える。', href: '/lab' },
  { label: '記事', title: '知識を広げる', text: '競技、トレーニング、身体について蓄積したコンテンツ。', href: '/athlete' },
  { label: 'プロダクト', title: '実践を支える道具', text: '記録し、考え、共有するためのアプリ。', href: '/project' },
];

export default function Home() {
  return (
    <main className="site-paper">
      <section className="site-steel relative isolate flex overflow-hidden border-b border-steel-line py-20 sm:min-h-[610px] sm:items-center sm:py-28">
        <div className="hero-background site-steel-home-photo absolute inset-0 bg-[url('/athlete.jpg')] bg-cover bg-[position:54%_center] opacity-[0.85] saturate-50 md:left-[24%]" aria-hidden="true" />
        <div className="site-steel-photo-shade absolute inset-0" aria-hidden="true" />

        <div className="hero-copy site-container relative">
          <h1 className="max-w-4xl text-[clamp(2.25rem,8vw,4.5rem)] font-semibold leading-[1.3] tracking-tight">
            まだ知らない、<br />
            <span className="text-steel-silver">自分の身体へ。</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-zinc-200 sm:text-lg">
            知ることも、学ぶことも大切。そこから一歩進んで、自分の身体で試してみませんか。STRENGTH ARTSは、身体の可能性と上達そのものを探究する場所です。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={saTraining.href} className="site-button site-button-outline site-focus border-steel-accent bg-steel-surface">
              SA Trainingを見る <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/experience" className="site-button site-button-outline site-focus">
              体験を見てみる
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-app" className="site-steel site-section border-b border-steel-line">
        <div className="site-container">
          <div className="scroll-enter site-panel grid gap-7 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-10">
            <Image src="/sa-training/icon.jpg" alt="" width={128} height={128} className="w-20 rounded-2xl sm:w-32" />
            <div>
              <p className="site-kicker">iPhone向け・買い切り</p>
              <h2 id="featured-app" className="site-heading mt-3">{saTraining.label}</h2>
              <p className="mt-3 max-w-2xl leading-8 text-slate-300">{saTraining.description}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href={saTraining.href} className="site-button site-button-outline site-focus">
                  アプリの詳細 <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={saTraining.appStoreHref} className="site-button site-button-primary site-focus">
                  App Storeで購入する <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-paper-blue site-section border-b border-paper-line bg-paper-muted">
        <div className="site-container grid gap-6 md:grid-cols-2 md:items-center">
          <div className="scroll-enter">
            <p className="site-kicker">身体実験</p>
            <h2 className="site-heading mt-3">身体に、ひとつ問いを置く。</h2>
          </div>
          <div className="scroll-enter">
            <p className="text-base leading-8 text-stone-700">
              普段どおり右手を挙げる。次は「足までが右手」だと考えて挙げる。肩の感覚はどうでしょうか。
            </p>
            <Link href="/experience/hand-raise" className="site-focus mt-4 inline-flex items-center gap-2 rounded-sm py-2 font-semibold text-steel-blue underline-offset-4 hover:underline">
              実験 001　右手を挙げる <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="site-paper-blue site-section site-container">
        <h2 className="site-heading">気になったことから、深める。</h2>
        <p className="mt-4 max-w-2xl leading-8 text-stone-700">
          答えを急がず、試したことを手がかりに。研究所や記事、実践の道具にもつながっていきます。
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {nextSteps.map(({ label, title, text, href }) => (
            <Link key={href} href={href} className="scroll-enter site-panel site-focus group flex flex-col p-6 transition-colors hover:border-steel-blue">
              <p className="site-kicker">{label}</p>
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mb-5 mt-3 leading-7 text-stone-700">{text}</p>
              <ArrowRight className="mt-auto text-steel-blue motion-safe:transition-transform motion-safe:group-hover:translate-x-1" size={20} aria-hidden="true" />
            </Link>
          ))}
        </div>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-stone-700">
          {resourceLinks.filter(({ href }) => href !== '/athlete').map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className="site-focus inline-block rounded-sm py-2 hover:text-steel-blue">{label}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="site-paper-blue site-section site-container border-t border-paper-line">
        <p className="site-kicker">SAについて</p>
        <h2 className="site-heading mt-3">一緒に、身体を考える。</h2>
        <p className="mt-4 max-w-2xl leading-8 text-stone-700">
          知識を尊重しながら、自分の身体で試し、発見する。STRENGTH ARTSの考え方をご紹介します。指導活動の案内は準備中です。
        </p>
        <Link href="/about" className="site-button site-button-outline site-focus mt-6">
          STRENGTH ARTSについて <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
