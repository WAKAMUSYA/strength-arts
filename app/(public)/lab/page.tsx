import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, ChevronRight, FileText } from 'lucide-react'
import LabSectionLinks from '@/components/LabSectionLinks'
import { pdfDetailsHref, pdfDirectoryPath, trainingPdfs } from '@/data/training-pdfs'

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
  { id: 'strength', title: '筋力研究所', desc: '神経系の適応、絶対筋力と相対筋力、効率よく挙上するための技術。', href: '/lab/strength' },
]

const specialLabs = [
  { id: 'special', title: '武道・哲学研究所', desc: '筋力を超えた「勁」と、精神修養としての身体操作を探究。', href: '/special' },
]

const labGroups = [
  { id: 'exercises', title: '種目別', labs: big3Labs },
  { id: 'body-parts', title: '部位別', labs: bodyLabs },
  { id: 'goals', title: '目的別', labs: goalLabs },
  { id: 'sports', title: '競技別', labs: sportsLabs },
  { id: 'movement', title: '武道・身体操作', labs: specialLabs },
]

export const metadata: Metadata = {
  title: 'ラボ | STRENGTH ARTS',
  description: 'トレーニング、競技別のパフォーマンス、身体操作など、各分野に特化した研究所。',
}

export default function LabPage() {
  return (
    <main className="site-paper site-paper-blue site-lab">
      <section aria-labelledby="lab-title" className="site-steel relative isolate overflow-hidden border-b border-steel-line">
        <div className="absolute inset-x-0 top-0 h-64 md:inset-y-0 md:left-[28%] md:h-auto">
          <Image
            src="/home-lab.jpg"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 72vw, 100vw"
            className="object-cover object-[40%_43%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,#10151d_242px)] md:bg-[linear-gradient(to_right,#10151d_28%,#10151de6_41%,#10151d33_75%),linear-gradient(to_top,#10151d99,transparent_40%)]"
        />
        <div className="site-container relative pb-8 pt-36 sm:pb-10 md:flex md:min-h-[410px] md:items-center md:py-14">
          <div className="max-w-xl">
            <h1 id="lab-title" className="site-title text-white">ラボ</h1>
            <p className="mt-4 text-base leading-7 text-steel-silver sm:text-lg">
              トレーニングの基本から、競技のパフォーマンスや身体操作まで。気になる種目やテーマから研究所を探せます。
            </p>
            <LabSectionLinks
              label="研究所のカテゴリ"
              links={labGroups.map(({ id, title }) => ({ id, title }))}
              className="mt-5 [&_a]:bg-steel-canvas/85"
            />
            <Link href="/experience" className="site-focus mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-steel-accent underline underline-offset-4">
              身体実験を試す <ChevronRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <div className="site-container space-y-8 py-7 sm:space-y-12 sm:py-12">
        {labGroups.map(({ id: category, title, labs }) => (
          <section key={category} id={category} aria-labelledby={`${category}-title`} className="scroll-mt-20">
            <h2 id={`${category}-title`} className="mb-3 text-xl font-bold tracking-tight sm:mb-4 sm:text-2xl">{title}</h2>
            <ul className="site-panel grid overflow-hidden sm:grid-cols-2 [&>li+li]:border-t [&>li]:border-slate-200 sm:[&>li:nth-child(2)]:border-t-0 sm:[&>li:nth-child(even)]:border-l">
              {labs.map(({ id, title, desc, href }) => (
                <li key={id}>
                  <Link href={href} className="site-focus group grid h-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 transition-colors hover:bg-slate-50 focus-visible:outline-offset-[-3px] sm:p-5">
                    <div>
                      <h3 className="text-base font-semibold leading-7 group-hover:text-steel-blue sm:text-lg">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-stone-600">{desc}</p>
                    </div>
                    <ChevronRight size={18} className="mt-1 text-steel-blue motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section aria-labelledby="lab-resources-title" className="border-t border-slate-200 pt-6 sm:pt-8">
          <h2 id="lab-resources-title" className="mb-3 text-xl font-bold tracking-tight sm:text-2xl">資料・関連サイト</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href={pdfDirectoryPath} className="site-panel site-focus group flex items-start gap-3 p-4 hover:border-steel-blue">
              <FileText size={19} className="mt-0.5 shrink-0 text-steel-blue" aria-hidden="true" />
              <span>
                <span className="block font-bold group-hover:text-steel-blue">資料・PDF</span>
                <span className="mt-1 block text-sm leading-6 text-slate-700">トレーニングや身体についての資料を読む・保存する。</span>
              </span>
            </Link>
            <div className="site-panel px-4 py-2">
              <a href="https://backpain.strength-arts.com/" target="_blank" rel="noopener noreferrer" className="site-focus flex min-h-11 items-center gap-2 rounded-sm font-bold hover:text-steel-blue">
                腰痛からの復帰 <ArrowUpRight size={16} className="text-steel-blue" aria-hidden="true" /><span className="sr-only">（新しいタブで開く）</span>
              </a>
              <Link href={pdfDetailsHref('backpain')} className="site-focus inline-flex min-h-11 items-center text-sm font-medium text-steel-blue underline underline-offset-4">
                関連PDF「{trainingPdfs.backpain.title}」
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
