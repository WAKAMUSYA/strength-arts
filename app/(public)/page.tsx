import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { saTraining, siteTaglineLines } from '@/data/site-navigation';
import JournalEntries from '@/components/JournalEntries';
import { getJournalEntries } from '@/utils/journal';

export default function Home() {
  const latestEntries = getJournalEntries().slice(0, 3);

  return (
    <main className="site-paper">
      <section className="site-steel relative isolate flex overflow-hidden border-b border-steel-line py-20 sm:min-h-[610px] sm:items-center sm:py-28">
        <div className="hero-background site-steel-home-photo absolute inset-0 bg-[url('/athlete.jpg')] bg-cover bg-[position:54%_center] opacity-[0.85] saturate-50 md:left-[24%]" aria-hidden="true" />
        <div className="site-steel-photo-shade absolute inset-0" aria-hidden="true" />

        <div className="hero-copy site-container relative">
          <h1 className="max-w-4xl text-[clamp(2rem,7.6vw,4.5rem)] font-bold leading-tight tracking-tight text-white">
            {siteTaglineLines.map((line) => <span key={line} className="inline-block">{line}</span>)}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-steel-silver/95 sm:mt-6 sm:text-lg">
            まだ知らない、自分の身体へ。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/lab" className="site-button site-button-outline site-focus border-steel-accent bg-steel-surface">
              ラボを見る <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/project" className="site-button site-button-outline site-focus">
              プロダクトを見る
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-app" className="site-steel site-section border-b border-steel-line">
        <div className="site-container">
          <div className="scroll-enter site-panel grid gap-7 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8 sm:p-10">
            <Image src="/sa-training/icon.jpg" alt="" width={128} height={128} className="w-20 rounded-2xl sm:w-32" />
            <div>
              <p className="site-kicker">iPhone向け・{saTraining.priceLabel}</p>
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

      <section aria-labelledby="home-lab" className="site-steel relative isolate overflow-hidden border-b border-steel-line">
        <div className="absolute inset-x-0 top-0 h-80 md:inset-0 md:h-auto">
          <Image
            src="/home-lab.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[32%_44%] md:object-[center_43%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_5%,#10151d_315px)] md:bg-[linear-gradient(to_right,transparent_25%,#10151dfa_72%)]"
        />
        <div className="site-container relative pb-12 pt-52 md:grid md:min-h-[460px] md:grid-cols-2 md:items-center md:py-16">
          <div className="md:col-start-2 md:pl-8">
            <h2 id="home-lab" className="site-heading text-white">ラボ</h2>
            <p className="mt-3 max-w-sm text-base leading-7 text-steel-silver">
              種目やテーマから、トレーニングの基礎講義、実践ガイド、SAの考察を探せます。
            </p>
            <Link href="/lab" className="site-button site-focus mt-5 bg-steel-silver text-steel-canvas hover:bg-steel-accent">
              ラボ一覧を見る <ArrowRight size={16} aria-hidden="true" />
            </Link>

            <Link href="/experience/hand-raise" className="site-panel site-focus group mt-7 grid max-w-md grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-4 transition-colors hover:border-steel-accent sm:p-5">
              <div>
                <p className="text-sm font-semibold text-steel-accent">身体実験</p>
                <h3 className="mt-1 text-lg font-semibold text-white">右手を挙げる</h3>
                <p className="mt-1 text-sm leading-6 text-steel-silver">「足までが右手」と考えて挙げると、肩の感覚はどう変わるでしょうか。</p>
              </div>
              <ArrowRight size={17} className="shrink-0 text-steel-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="home-journal" className="site-paper-blue site-lab site-section">
        <div className="site-container">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
            <h2 id="home-journal" className="site-heading">ジャーナル</h2>
            <Link href="/journal" className="site-focus inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-steel-blue hover:underline">
              活動記録をすべて見る <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <JournalEntries entries={latestEntries} />
        </div>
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
