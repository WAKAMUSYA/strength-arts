'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import LabIntro from '@/components/LabIntro'
import {
  ArrowRight,
  Clock
} from 'lucide-react'
import { SPECIAL_ARTICLES } from '@/data/specialArticles'

const OBSTACLES = [
  { label: '力みが抜けない', desc: 'どうしても居着いてしまう' },
  { label: 'スピードが出ない', desc: '爆発力や発勁の感覚が掴めない' },
  { label: '軸がブレる', desc: '丹田とIAPのコントロール不良' },
  { label: '目的を見失った', desc: 'ただ重いものを挙げることに疑問がある' }
]


const RELATED_LABS = [
  { title: 'ベンチプレス研究所', label: 'Bench Press Hub', slug: 'benchpress', glowColor: 'hover:border-purple-500/40 hover:bg-purple-950/10' },
  { title: 'スクワット研究所', label: 'Squat Hub', slug: 'squat', glowColor: 'hover:border-red-500/40 hover:bg-red-950/10' },
  { title: '脚トレ研究所', label: 'Legs Training Hub', slug: 'legs', glowColor: 'hover:border-amber-500/40 hover:bg-amber-950/10' }
]

export default function SpecialLab() {

  const mustReadArticles = useMemo(() => {
    return SPECIAL_ARTICLES.filter(art => art.type === 'basic')
  }, [])

  const columnArticles = useMemo(() => {
    return SPECIAL_ARTICLES.filter(art => art.type === 'applied')
  }, [])

  const programArticles = useMemo(() => {
    return SPECIAL_ARTICLES.filter(art => art.type === 'program')
  }, [])

  return (
    <main className="min-h-screen bg-lab-canvas text-white selection:bg-indigo-900 selection:text-white pb-32">

      <LabIntro
        title="武道・哲学研究所"
        description="スポーツ科学と武道・哲学の両方から、脱力、落下、丹田、発勁といった身体操作を探究します。"
        image="/special.jpg"
        archiveHref="/special/articles"
        sections={['columns', 'biomechanics', 'practice', 'questions']}
      />

      {/* ----------------- SECTION ②: EXCLUSIVE ARTICLES ----------------- */}
      <section id="columns" className="scroll-mt-16 py-12 sm:py-16 border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="space-y-2 mb-6">
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              特別コラム
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-zinc-300">
              この研究所でしか読めない、哲学と身体操作に関する深淵な考察。
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mustReadArticles.slice(0, 3).map(art => (
              <Link
                key={art.id}
                href={`/special/${art.slug}`}
                className="site-focus min-w-0 bg-lab-panel border border-zinc-700 hover:border-zinc-500 rounded-xl p-4 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-xl hover:bg-lab-hover cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-lab-inset">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                    <img
                      src={art.image}
                      alt=""
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-zinc-300">
                      <span className="uppercase tracking-widest text-indigo-500 font-semibold">{art.category}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-indigo-400 transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-zinc-300 leading-relaxed font-light line-clamp-3">
                      {art.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-zinc-700 flex items-center justify-between text-[10px] font-mono text-zinc-300">
                  <span className="bg-lab-inset text-zinc-300 border border-zinc-700 px-2.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-semibold">LEVEL: {art.level}</span>
                  <span className="text-zinc-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all flex items-center gap-1 font-bold">
                    探究する <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <Link href="/special/articles?tab=basic" className="site-button site-button-outline site-focus mt-5">
            特別コラムをすべて見る <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ----------------- SECTION ③: 武術・身体操作の応用 ----------------- */}
      <section id="biomechanics" className="scroll-mt-16 py-12 sm:py-16 bg-lab-section border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-indigo-500 tracking-wider uppercase block">
              MARTIAL ARTS CROSSOVER
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              武術とバイオメカニクスの融合
            </h2>
            <p className="text-xs text-zinc-300 max-w-xl mx-auto leading-relaxed font-light">
              西洋のウエイトトレーニング理論を、東洋の武道・身体操作の視点で再構築する。
            </p>
          </div>

          <div className="overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950 flex gap-6 -mx-6 px-6">
            {columnArticles.map((art) => (
              <Link
                key={art.id}
                href={`/special/${art.slug}`}
                className="w-[280px] md:w-[350px] shrink-0 bg-lab-panel border border-zinc-700 hover:border-indigo-900/50 rounded-xl p-4 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-xl hover:bg-lab-hover cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-lab-inset">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                    <img
                      src={art.image}
                      alt={art.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 opacity-60 grayscale-[50%] group-hover:grayscale-0"
                    />
                    <span className="absolute top-2 left-2 z-20 text-[8px] font-extrabold text-zinc-300 bg-zinc-900/90 border border-zinc-700 px-2 py-0.5 rounded tracking-widest uppercase">
                      CROSSOVER
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[9px] font-mono text-zinc-300">
                      <span className="uppercase tracking-widest text-indigo-500 font-semibold">{art.category}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-indigo-400 transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-zinc-300 leading-relaxed font-light line-clamp-3">
                      {art.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-zinc-700 flex items-center justify-between text-[10px] font-mono text-zinc-300">
                  <span className="bg-lab-inset text-zinc-300 border border-zinc-700 px-2.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-semibold">LEVEL: {art.level}</span>
                  <span className="text-zinc-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all flex items-center gap-1 font-bold">
                    探究する <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------- SECTION ④: 実践行法（プログラム） ----------------- */}
      <section id="practice" className="scroll-mt-16 py-12 sm:py-16 border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-indigo-500 tracking-wider uppercase block">
              TRAINING PROTOCOLS
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              武術的プログラム
            </h2>
            <p className="text-xs text-zinc-300 max-w-xl mx-auto leading-relaxed font-light">
              脱力と床反力を身体に叩き込むための、筋肥大を目的としない特殊な鍛錬法。
            </p>
          </div>

          <div className="overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950 flex gap-6 -mx-6 px-6">
            {programArticles.map((art) => (
              <Link
                key={art.id}
                href={`/special/${art.slug}`}
                className="w-[280px] md:w-[350px] shrink-0 bg-lab-panel border border-zinc-700 hover:border-indigo-900/50 rounded-xl p-4 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-xl hover:bg-lab-hover cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-lab-inset">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                    <img
                      src={art.image}
                      alt={art.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 opacity-60 grayscale-[70%] group-hover:grayscale-0"
                    />
                    <span className="absolute top-2 left-2 z-20 text-[8px] font-extrabold text-white bg-indigo-600/90 border border-indigo-500 px-2 py-0.5 rounded tracking-widest uppercase">
                      PROTOCOL
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[9px] font-mono text-zinc-300">
                      <span className="uppercase tracking-widest text-indigo-500 font-semibold">{art.category}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-indigo-400 transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-zinc-300 leading-relaxed font-light line-clamp-3">
                      {art.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-zinc-700 flex items-center justify-between text-[10px] font-mono text-zinc-300">
                  <span className="bg-lab-inset text-zinc-300 border border-zinc-700 px-2.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-semibold">LEVEL: {art.level}</span>
                  <span className="text-zinc-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all flex items-center gap-1 font-bold">
                    行法を見る <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------- SECTION ⑤: 哲学的な壁から探す ----------------- */}
      <section id="questions" className="scroll-mt-16 py-12 sm:py-16 bg-lab-section border-b border-zinc-700">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-indigo-500 tracking-wider uppercase block">
              DIAGNOSTIC NETWORK
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              悩み・壁から探す
            </h2>
            <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed font-light">
              現在の悩みを選択すると、関連する解決策を表示します。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
            {OBSTACLES.map((obs) => (
              <Link
                href={`/special/articles?obstacle=${obs.label}`}
                key={obs.label}
                className="p-4 rounded-xl border border-zinc-700 bg-lab-panel text-left flex flex-col justify-between hover:border-indigo-500 hover:bg-indigo-950/20 hover:shadow-xl hover:shadow-indigo-500/10 text-zinc-300 transition-all duration-300 group cursor-pointer block"
              >
                <div className="space-y-2">
                  <span className="text-[8px] font-extrabold font-mono tracking-widest uppercase block text-zinc-400 group-hover:text-indigo-500">
                    OBSTACLE
                  </span>
                  <h3 className="text-xs md:text-sm font-bold leading-tight group-hover:text-white">
                    {obs.label}
                  </h3>
                </div>
                <p className="text-[10px] leading-relaxed font-light mt-4 block text-zinc-400 group-hover:text-zinc-300">
                  {obs.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ----------------- SECTION ⑥: 関連研究所 (Related Portals) ----------------- */}
      <section id="related" className="scroll-mt-16 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-indigo-500 tracking-wider uppercase block">
              RESEARCH NETWORK
            </span>
            <h2 className="text-2xl font-black text-white tracking-tight">
              関連ページ
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              他の部位や種目に特化した専門研究ページへ進みます。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {RELATED_LABS.map((lab) => (
              <Link
                href={`/lab/${lab.slug}`}
                key={lab.slug}
                className={`group p-5 rounded-xl border border-zinc-700 bg-lab-panel text-center transition-all duration-300 block shadow-md hover:shadow-xl ${lab.glowColor}`}
              >
                <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-widest block mb-1.5">
                  SA PORTAL HUB
                </span>
                <div className="flex items-center justify-center gap-1">
                  <h3 className="text-sm font-bold text-zinc-300 group-hover:text-white transition-colors">
                    {lab.title}
                  </h3>
                </div>
                <p className="text-[10px] text-zinc-300 leading-relaxed font-light mt-1">
                  {lab.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}
