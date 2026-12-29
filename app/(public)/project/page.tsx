import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, BookOpen, GraduationCap, Microscope, Activity } from 'lucide-react';
import { mobileApps } from '@/data/site-navigation';

export const metadata: Metadata = {
  title: 'プロダクト | STRENGTH ARTS',
  description: 'STRENGTH ARTSのスマホアプリ、学習コンテンツ、関連サイト。',
};

const resources = [
  {
    href: '/academy',
    title: 'アカデミー',
    description: 'NSCAなどの資格対策や、学術的な基礎科学を学べる場所。',
    icon: GraduationCap,
  },
  {
    href: '/free',
    title: '無料コンテンツ',
    description: 'トレーニングや身体についてのまとめ記事、PDFなどの無料配布資料。',
    icon: BookOpen,
  },
  {
    href: 'https://tamuranaoki-lab.com',
    title: 'たむ研',
    description: '田村直巳の研究室。筋力・神経科学・武道などの観点から、筋肥大やパワー向上に関する知見を発信。',
    icon: Microscope,
    external: true,
  },
  {
    href: 'https://backpain.strength-arts.com/',
    title: '腰痛からの復帰を目指す',
    description: '腰痛からの復帰を目指すためのサイト。',
    icon: Activity,
    external: true,
  },
];

export default function ProjectPage() {
  return (
    <main className="site-paper">
      <section className="site-steel relative overflow-hidden border-b border-steel-line py-16 sm:py-24">
        <div className="hero-background absolute inset-0 bg-[url('/project.png')] bg-cover bg-center opacity-35" aria-hidden="true" />
        <div className="site-steel-photo-shade absolute inset-0" aria-hidden="true" />

        <div className="hero-copy site-container relative">
          <h1 className="site-title">プロダクト</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-zinc-200 sm:text-lg">
            トレーニングや競技、学習を支えるアプリとウェブコンテンツ。
          </p>
          <nav aria-label="プロダクトのカテゴリ" className="mt-7 flex flex-wrap gap-3">
            <a href="#mobile-apps" className="site-button site-button-outline site-focus">スマホアプリ</a>
            <a href="#web-resources" className="site-button site-button-outline site-focus">ウェブ・学習コンテンツ</a>
          </nav>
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

      <section id="web-resources" aria-labelledby="web-resources-title" className="site-paper-blue site-section scroll-mt-16 border-t border-paper-line bg-paper-muted">
        <div className="site-container">
          <h2 id="web-resources-title" className="site-heading">ウェブ・学習コンテンツ</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {resources.map(({ href, title, description, icon: Icon, external }) => (
              <Link
                key={href}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="scroll-enter site-panel site-focus group flex items-start gap-4 p-6 transition-colors hover:border-steel-blue"
              >
                <Icon size={20} className="mt-1 shrink-0 text-steel-blue" aria-hidden="true" />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-stone-700">{description}</p>
                </div>
                {external ? (
                  <>
                    <ArrowUpRight size={18} className="mt-1 shrink-0 text-steel-blue" aria-hidden="true" />
                    <span className="sr-only">新しいタブで開く</span>
                  </>
                ) : (
                  <ArrowRight size={18} className="mt-1 shrink-0 text-steel-blue" aria-hidden="true" />
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
