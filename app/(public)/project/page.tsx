import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { mobileApps } from '@/data/site-navigation';

export const metadata: Metadata = {
  title: 'プロダクト | STRENGTH ARTS',
  description: 'STRENGTH ARTSのトレーニング・競技・学習を支えるスマホアプリ。',
};

export default function ProjectPage() {
  return (
    <main className="site-paper">
      <section className="site-steel relative overflow-hidden border-b border-steel-line py-16 sm:py-24">
        <div className="hero-background absolute inset-0 bg-[url('/project.png')] bg-cover bg-center opacity-35" aria-hidden="true" />
        <div className="site-steel-photo-shade absolute inset-0" aria-hidden="true" />

        <div className="hero-copy site-container relative">
          <h1 className="site-title">プロダクト</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-zinc-200 sm:text-lg">
            トレーニングや競技、学習を支えるスマホアプリ。
          </p>
          <a href="#mobile-apps" className="site-button site-button-outline site-focus mt-7">アプリ一覧を見る</a>
        </div>
      </section>

      <section id="mobile-apps" aria-labelledby="mobile-apps-title" className="site-steel site-section scroll-mt-16">
        <div className="site-container">
          <h2 id="mobile-apps-title" className="site-heading">スマホアプリ</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mobileApps.map(({ href, label, description, iconSrc, priceLabel }) => (
              <Link key={href} href={href} className="scroll-enter site-panel site-focus group flex flex-col p-6 transition-colors hover:border-steel-accent">
                <Image src={iconSrc} alt="" width={48} height={48} className="h-12 w-12 rounded-xl" />
                <h3 className="mt-4 text-xl font-semibold">{label}</h3>
                {priceLabel && <p className="mt-1 text-sm font-semibold text-steel-accent">{priceLabel}</p>}
                <p className="mb-5 mt-3 text-sm leading-7 text-slate-300">{description}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-steel-accent">
                  アプリの詳細 <ArrowRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}
