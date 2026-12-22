'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import LabIntro from '@/components/LabIntro'
import {
  ArrowRight,
  Clock,
  ChevronRight,
  ExternalLink,
  BookOpen
} from 'lucide-react'
import { BACK_ARTICLES } from '@/data/backArticles'

interface ResearchPaper {
  id: string
  title: string
  journal: string
  year: number
  doi: string
  findings: string
  citationCount: number
  tag: string
}

const OBSTACLES = [
  { label: '背中に効かない', desc: '腕（二頭筋）ばかりが疲れる' },
  { label: '広がりが出ない', desc: '逆三角形のシルエットが作れない' },
  { label: '厚みが出ない', desc: '背中のデコボコ感・密度が足りない' },
  { label: '腰が痛い', desc: 'ローイングやデッドリフトでの腰の痛み' }
]

const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'res-back-1',
    title: 'ラットプルダウンにおけるグリップ幅と筋活動の関係',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2014,
    doi: '10.1519/JSC.0000000000000202',
    findings: 'ミディアムグリップ（肩幅の1.5倍程度）が、広背筋の活動を最も高める。過度なワイドグリップは可動域を狭め、筋肥大効果を低下させる可能性がある。',
    citationCount: 156,
    tag: 'グリップ幅'
  },
  {
    id: 'res-back-2',
    title: 'チンニング（懸垂）とラットプルダウンのEMG比較',
    journal: 'Research Quarterly for Exercise and Sport',
    year: 2013,
    doi: '10.1080/02701367.2013.762326',
    findings: '自重を用いたチンニングは、同じ相対負荷のラットプルダウンに比べて、体幹安定筋群（腹直筋・脊柱起立筋）の動員が有意に高い。',
    citationCount: 98,
    tag: '種目間比較'
  },
  {
    id: 'res-back-3',
    title: 'グリップの向き（順手・逆手・パラレル）による広背筋活動の差異',
    journal: 'Journal of Strength and Conditioning Research',
    year: 2010,
    doi: '10.1519/JSC.0b013e3181d1569e',
    findings: 'パラレルグリップとアンダーハンド（逆手）グリップは、オーバーハンド（順手）に比べて広背筋下部への筋電図（EMG）活動を優位に高めることが示された。',
    citationCount: 215,
    tag: 'グリップ角度'
  },
  {
    id: 'res-back-4',
    title: 'デッドリフトにおける広背筋のアイソメトリック活動の定量的評価',
    journal: 'European Journal of Applied Physiology',
    year: 2017,
    doi: '10.1007/s00421-017-3603-5',
    findings: 'デッドリフトの引き始めにおいて、広背筋は最大随意収縮（MVC）の約60%のアイソメトリック張力を発揮し、バーベルを体に引き寄せる安定器として機能する。',
    citationCount: 84,
    tag: 'バイオメカニクス'
  },
  {
    id: 'res-back-5',
    title: 'マインド・マッスル・コネクションが広背筋の動員に与える影響',
    journal: 'European Journal of Sport Science',
    year: 2016,
    doi: '10.1080/17461391.2015.1119262',
    findings: '「背中の筋肉を使う」という明確な意識（内的キューイング）を持つことで、持たない場合と比較して広背筋の筋活動レベルが有意に（最大20%）増加した。',
    citationCount: 132,
    tag: '神経伝達'
  }
]

const RELATED_LABS = [
  { title: '胸トレ研究所', label: 'Chest Training Hub', slug: 'chest', glowColor: 'hover:border-red-500/40 hover:bg-red-950/10' },
  { title: 'ベンチプレス研究所', label: 'Bench Press Hub', slug: 'benchpress', glowColor: 'hover:border-blue-500/40 hover:bg-blue-950/10' },
  { title: '肩研究所', label: 'Shoulder Kinetic Hub', slug: 'shoulder', glowColor: 'hover:border-purple-500/40 hover:bg-purple-950/10' }
]

export default function BackLab() {

  const mustReadArticles = useMemo(() => {
    return BACK_ARTICLES.filter(art => art.type === 'basic')
  }, [])

  const columnArticles = useMemo(() => {
    return BACK_ARTICLES.filter(art => art.type === 'applied')
  }, [])

  const roadmapSteps = useMemo(() => {
    return BACK_ARTICLES
      .filter(art => typeof art.roadmapNumber === 'number')
      .sort((a, b) => (a.roadmapNumber || 0) - (b.roadmapNumber || 0))
  }, [])

  const programArticles = useMemo(() => {
    return BACK_ARTICLES.filter(art => art.type === 'program')
  }, [])

  return (
    <main className="min-h-screen bg-lab-canvas text-white selection:bg-emerald-900 selection:text-white pb-32">

      <LabIntro
        title="背中トレ研究所"
        description="広背筋、僧帽筋、大円筋の働きと、肩甲骨の動きから背中のトレーニングを考えます。"
        image="/back/back1.jpg"
        archiveHref="/lab/back/articles"
      />

{/* ----------------- SECTION ②: まず読んでほしい基礎講義 ----------------- */}
      <section id="basics" className="scroll-mt-16 py-12 sm:py-16 border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="space-y-2 mb-6">
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              基本理論
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-zinc-300">
              背中トレの解剖学と力学的アプローチの基本。
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mustReadArticles.slice(0, 3).map(art => (
              <Link
                key={art.id}
                href={`/lab/back/${art.slug}`}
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
                    <div className="flex items-center justify-between text-xs text-zinc-400">
                      <span className="uppercase tracking-widest text-emerald-450 font-semibold">{art.category}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">
                      {art.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-zinc-700 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span className="bg-lab-inset text-zinc-400 border border-zinc-700 px-2.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-semibold">LEVEL: {art.level}</span>
                  <span className="text-zinc-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all flex items-center gap-1 font-bold">
                    探究する <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <Link href="/lab/back/articles?tab=basic" className="site-button site-button-outline site-focus mt-5">
            基本理論をすべて見る <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

{/* ----------------- SECTION ③: 基本から順番に読む「ロードマップ」 ----------------- */}
      <section id="roadmap" className="scroll-mt-16 py-12 sm:py-16 bg-lab-section border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <span className="text-[10px] font-extrabold text-emerald-400 tracking-wider uppercase bg-emerald-950/40 border border-emerald-900/40 px-3 py-1 rounded-full">
              STRUCTURED PATHWAY
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              順番に学ぶ
            </h2>
            <p className="text-xs text-zinc-300 max-w-xl mx-auto leading-relaxed font-light">
              バイオメカニクスに基づく背中トレの習得ステップ。
            </p>
          </div>

          <div className="overflow-x-auto pb-4 -mx-6 px-6 scrollbar-thin scrollbar-thumb-zinc-800">
            <div className="flex gap-5 min-w-max">
              {roadmapSteps.map((st, idx) => (
                <Link
                  key={st.id}
                  href={`/lab/back/${st.slug}`}
                  className="relative w-[280px] shrink-0 bg-lab-panel border border-zinc-700 rounded-xl p-5 hover:border-emerald-900 hover:bg-lab-hover hover:shadow-lg transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  {idx < roadmapSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 bg-lab-panel rounded-full p-1 border border-zinc-700 text-zinc-650 group-hover:text-emerald-400 group-hover:bg-emerald-950/30 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-emerald-600/80 group-hover:text-emerald-400 transition-colors font-mono">
                        0{st.roadmapNumber}
                      </span>
                      <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-widest">
                        STEP {st.roadmapNumber}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[9px] font-mono text-emerald-400/80 uppercase tracking-wide">
                        {st.category}
                      </p>
                      <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors leading-tight">
                        {st.title}
                      </h3>
                      <p className="text-[11px] text-zinc-400 leading-relaxed font-light line-clamp-3">
                        {st.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-3 border-t border-zinc-700 flex items-center justify-between text-[9px] font-mono text-zinc-400">
                    <span>BK-STEP-{st.slug.slice(0, 6)}</span>
                    <span className="text-zinc-400 group-hover:text-emerald-400 font-bold flex items-center gap-0.5">
                      READ <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </section>

{/* ----------------- SECTION ④: 応用・探究 ----------------- */}
      <section id="applied" className="scroll-mt-16 py-12 sm:py-16 border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-emerald-400 tracking-wider uppercase block">
              ADVANCED LECTURE
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              応用・探究
            </h2>
            <p className="text-xs text-zinc-300 max-w-xl mx-auto leading-relaxed font-light">
              バイオメカニクスや生理学の視点から、背中トレのより深い知識を探求します。
            </p>
          </div>

          <div className="overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950 flex gap-6 -mx-6 px-6">
            {columnArticles.map((art) => (
              <Link
                key={art.id}
                href={`/lab/back/${art.slug}`}
                className="w-[280px] md:w-[350px] shrink-0 bg-lab-panel border border-zinc-700 hover:border-emerald-900/50 rounded-xl p-4 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-xl hover:bg-lab-hover cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-lab-inset">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                    <img
                      src={art.image}
                      alt={art.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 opacity-80"
                    />
                    <span className="absolute top-2 left-2 z-20 text-[8px] font-extrabold text-zinc-300 bg-zinc-900/90 border border-zinc-700 px-2 py-0.5 rounded tracking-widest uppercase">
                      ADVANCED
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400">
                      <span className="uppercase tracking-widest text-emerald-450 font-semibold">{art.category}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-light line-clamp-3">
                      {art.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-zinc-700 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span className="bg-lab-inset text-zinc-400 border border-zinc-700 px-2.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-semibold">LEVEL: {art.level}</span>
                  <span className="text-zinc-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all flex items-center gap-1 font-bold">
                    探究する <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

{/* ----------------- SECTION ⑤: 障害・壁から探す ----------------- */}
      <section id="questions" className="scroll-mt-16 py-12 sm:py-16 bg-lab-section border-b border-zinc-700">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-emerald-400 tracking-wider uppercase block">
              DIAGNOSTIC NETWORK
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              悩み・壁から探す
            </h2>
            <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed font-light">
              現在の悩みを選択すると、関連する解決策を表示します。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {OBSTACLES.map((obs) => (
              <Link
                href={`/lab/back/articles?obstacle=${obs.label}`}
                key={obs.label}
                className="p-4 rounded-xl border border-zinc-700 bg-lab-panel text-left flex flex-col justify-between hover:border-emerald-500 hover:bg-emerald-950/20 hover:shadow-xl hover:shadow-emerald-500/10 text-zinc-300 transition-all duration-300 group cursor-pointer block"
              >
                <div className="space-y-2">
                  <span className="text-[8px] font-extrabold font-mono tracking-widest uppercase block text-zinc-400 group-hover:text-emerald-400">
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

{/* ----------------- SECTION ⑥: 実践プログラム ----------------- */}
      <section id="programs" className="scroll-mt-16 py-12 sm:py-16 border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-emerald-400 tracking-wider uppercase block">
              TRAINING PROGRAMS
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              実践プログラム
            </h2>
            <p className="text-xs text-zinc-300 max-w-xl mx-auto leading-relaxed font-light">
              目的別・レベル別に組まれた、効果を最大化するトレーニングメニュー。
            </p>
          </div>

          <div className="overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950 flex gap-6 -mx-6 px-6">
            {programArticles.map((art) => (
              <Link
                key={art.id}
                href={`/lab/back/${art.slug}`}
                className="w-[280px] md:w-[350px] shrink-0 bg-lab-panel border border-zinc-700 hover:border-emerald-900/50 rounded-xl p-4 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-xl hover:bg-lab-hover cursor-pointer"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] w-full rounded-lg overflow-hidden bg-lab-inset">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
                    <img
                      src={art.image}
                      alt={art.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 opacity-80"
                    />
                    <span className="absolute top-2 left-2 z-20 text-[8px] font-extrabold text-white bg-emerald-900/90 border border-emerald-800 px-2 py-0.5 rounded tracking-widest uppercase">
                      PROGRAM
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400">
                      <span className="uppercase tracking-widest text-emerald-450 font-semibold">{art.category}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                    </div>
                    <h3 className="text-sm md:text-base font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed font-light line-clamp-3">
                      {art.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-zinc-700 flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span className="bg-lab-inset text-zinc-400 border border-zinc-700 px-2.5 py-0.5 rounded text-[8px] uppercase tracking-wider font-semibold">LEVEL: {art.level}</span>
                  <span className="text-zinc-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all flex items-center gap-1 font-bold">
                    メニューを見る <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/lab/back/articles"
              className="inline-flex items-center justify-center gap-2 bg-lab-inset hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-900/50 text-zinc-300 hover:text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-md group"
            >
              <BookOpen className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
              全コラム一覧を見る
            </Link>
          </div>
        </div>
      </section>

{/* ----------------- SECTION ⑦: 学術研究レビュー ----------------- */}
      <section id="research" className="scroll-mt-16 py-12 sm:py-16 bg-lab-section border-b border-zinc-700">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center space-y-3 mb-16">
            <span className="text-[10px] font-extrabold text-emerald-400 tracking-wider uppercase bg-emerald-950/40 border border-emerald-900/40 px-3 py-1 rounded-full">
              ACADEMIC DATABASE
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              研究データ
            </h2>
            <p className="text-xs text-zinc-300 max-w-xl mx-auto leading-relaxed font-light">
              背中トレに関する重要エビデンスを要約。
            </p>
          </div>

          <div className="overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-zinc-950 flex gap-6 -mx-6 px-6">
            {RESEARCH_PAPERS.map((paper) => (
              <div
                key={paper.id}
                className="w-[280px] md:w-[350px] shrink-0 bg-lab-panel border border-zinc-700 rounded-xl p-6 hover:shadow-xl hover:bg-lab-hover hover:border-zinc-500 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between border-b border-zinc-700 pb-3">
                    <div className="space-y-1">
                      <span className="text-[8px] font-mono text-zinc-400 bg-lab-inset px-2 py-0.5 rounded uppercase tracking-widest border border-zinc-700">
                        DOI SEARCHABLE
                      </span>
                      <h4 className="text-[10px] font-mono text-zinc-400 mt-1">
                        {paper.journal} ({paper.year})
                      </h4>
                    </div>
                    <span className="text-[8px] font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-900/50 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                      {paper.tag}
                    </span>
                  </div>

                  <h3 className="text-sm md:text-base font-extrabold text-white leading-snug group-hover:text-emerald-400 transition-colors">
                    {paper.title}
                  </h3>

                  <div className="p-4 rounded-lg bg-black border border-zinc-700 text-xs md:text-sm text-zinc-300 leading-relaxed font-light shadow-inner">
                    <span className="font-bold text-zinc-300 block mb-1 text-xs">【生体力学的知見・エビデンス】</span>
                    {paper.findings}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-700 flex items-center justify-between text-[9px] font-mono text-zinc-400">
                  <span>CITATIONS: {paper.citationCount}</span>
                  <a
                    href={`https://doi.org/${paper.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-zinc-300 hover:text-emerald-400 transition-colors font-bold"
                  >
                    論文ページへ飛ぶ <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* ----------------- SECTION ⑧: 関連研究所 (Related Portals) ----------------- */}
      <section id="related" className="scroll-mt-16 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="text-[10px] font-extrabold text-emerald-400 tracking-wider uppercase block">
              RESEARCH NETWORK
            </span>
            <h2 className="text-2xl font-black text-white tracking-tight">
              関連ページ
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed font-light">
              他の部位や種目に特化した専門研究ページへ進みます。
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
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
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light mt-1">
                  {lab.label}
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/bodymake"
              className="text-xs font-mono font-bold text-zinc-400 hover:text-emerald-400 transition-colors inline-flex items-center gap-1.5"
            >
              <ChevronRight className="w-3.5 h-3.5 rotate-180" /> BACK TO BODYMAKE MAIN
            </Link>
          </div>

        </div>
      </section>

                                                    </main>
  )
}
