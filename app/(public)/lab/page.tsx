import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const big3Labs = [
  { id: 'benchpress', title: 'ベンチプレス研究所', desc: 'フォーム、力学的支点、肩関節インピンジメント予防、プログラミング。', href: '/lab/benchpress' },
  { id: 'squat', title: 'スクワット研究所', desc: '骨格アライメントの崩れ、バットウィンク、トリプルエクステンションの力学。', href: '/lab/squat' },
  { id: 'deadlift', title: 'デッドリフト研究所', desc: 'ヒップヒンジの習得、広背筋の動員、床から重量を引き剥がすメカニズム。', href: '/lab/deadlift' },
  { id: 'power', title: 'クリーン＆スナッチ研究所', desc: '瞬発力とボディコントロール。五輪リフティングの叡智を体系化。', href: '/lab/power' },
  { id: 'ziju', title: '自重トレーニング研究所', desc: 'バイオメカニクスに基づく自重トレーニングの真髄。プッシュアップ、懸垂、ピストルスクワット。', href: '/lab/ziju' },
]

const bodyLabs = [
  { id: 'chest', title: '胸トレ研究所', desc: '大胸筋の解剖学的走行、最適なストレッチと収縮ポジション。', href: '/lab/chest' },
  { id: 'back', title: '背中トレ研究所', desc: '広背筋・僧帽筋の機能解剖、肩甲骨の連動と軌道制御。', href: '/lab/back' },
  { id: 'shoulder', title: '肩トレ研究所', desc: '三角筋前・中・後部の選択的肥大、肩関節の安定性強化。', href: '/lab/shoulder' },
  { id: 'arms', title: '腕トレ研究所', desc: '上腕二頭筋・三頭筋のバイオメカニクス、モーメントアームの最大化。', href: '/lab/arms' },
  { id: 'legs', title: '脚トレ研究所', desc: '大腿四頭筋・ハムストリングス・臀部の特異的肥大理論。', href: '/lab/legs' },
  { id: 'abs', title: '腹筋研究所', desc: '体幹の屈曲と安定化、腹直筋・腹斜筋のコントラクション。', href: '/lab/abs' },
]

const sportsLabs = [
  { id: 'golf', title: 'ゴルフ研究所', desc: 'スイングの力学、床反力と回旋、飛距離アップのバイオメカニクス。', href: '/lab/golf' },
  { id: 'athlete', title: 'アスリート能力研究所', desc: '競技パフォーマンス向上、スピード・アジリティ・パワーのスポーツ科学。', href: '/athlete/performance' },
]

const goalLabs = [
  { id: 'hypertrophy', title: '筋肥大研究所', desc: '筋量増加のメカニズム、筋タンパク質合成とボリューム理論。', href: '/lab/hypertrophy' },
]

const specialLabs = [
  { id: 'special', title: '武道・哲学研究所', desc: '筋力を超えた「勁」と、精神修養としての身体操作を探究。', href: '/special' },
]

const labGroups = [
  { title: 'BIG3・リフティング系', labs: big3Labs },
  { title: '部位別トレーニング', labs: bodyLabs },
  { title: '競技別特化', labs: sportsLabs },
  { title: '目的別', labs: goalLabs },
  { title: 'スペシャル・特化型', labs: specialLabs },
]

export const metadata: Metadata = {
  title: '研究所 | STRENGTH ARTS',
  description: 'トレーニング、競技別のパフォーマンス、身体操作など、各分野に特化した研究所。',
}

export default function LabPage() {
  return (
    <main className="bg-[#111111] text-white">
      <section className="relative overflow-hidden border-b border-zinc-800 py-16 sm:py-24">
        <div className="hero-background absolute inset-0 bg-[url('/coach.jpg')] bg-cover bg-center opacity-35" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/90 to-[#111111]/40" aria-hidden="true" />
        <div className="hero-copy site-container relative">
          <h1 className="site-title">研究所</h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-zinc-200 sm:text-lg">
            トレーニング、競技別のパフォーマンス、身体操作など、各分野に特化した研究所。
          </p>
        </div>
      </section>

      <div className="site-section site-container space-y-12 sm:space-y-16">
        {labGroups.map(({ title, labs }) => (
          <section key={title}>
            <h2 className="site-heading">{title}</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {labs.map(({ id, title, desc, href }) => (
                <Link key={id} href={href} className="site-panel site-focus group block p-6 transition-colors hover:border-red-400/60">
                  <h3 className="flex justify-between gap-3 text-lg font-semibold">
                    {title}
                    <ArrowRight size={18} className="mt-1 shrink-0 text-red-400 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-200">{desc}</p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
