import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, BookOpen } from 'lucide-react'
import LabSectionLinks from './LabSectionLinks'

const sectionLabels = {
  basics: '基本理論',
  roadmap: '順番に学ぶ',
  applied: '応用・探究',
  questions: '悩み・壁から探す',
  programs: '実践プログラム',
  research: '研究データ',
  columns: '特別コラム',
  biomechanics: '武術とバイオメカニクスの融合',
  practice: '武術的プログラム',
  goals: '目的・壁から探す',
} as const

const standardSections = ['basics', 'roadmap', 'applied', 'questions', 'programs', 'research'] as const

type Props = {
  title: string
  description: string
  image: string
  archiveHref: string
  sections?: readonly (keyof typeof sectionLabels)[]
  sportsLink?: boolean
}

export default function LabIntro({
  title,
  description,
  image,
  archiveHref,
  sections = standardSections,
  sportsLink,
}: Props) {
  return (
    <header className="site-paper site-paper-blue border-b border-paper-line">
      <div className="site-container py-8 sm:py-12">
        <div className="grid items-center gap-7 md:grid-cols-[1fr_0.85fr] lg:gap-12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-stone-700">
              <Link href="/lab" className="site-focus inline-flex min-h-10 items-center gap-2 rounded-sm hover:text-steel-blue">
                <ArrowLeft size={16} aria-hidden="true" /> 研究所一覧
              </Link>
              {sportsLink && (
                <Link href="/athlete" className="site-focus inline-flex min-h-10 items-center gap-2 rounded-sm hover:text-steel-blue">
                  競技別一覧
                </Link>
              )}
            </div>
            <h1 className="mt-3 text-[clamp(1.9rem,5vw,3.5rem)] font-semibold leading-[1.2] tracking-tight">{title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-stone-700">{description}</p>
            <Link href={archiveHref} className="site-button site-focus mt-5 bg-steel-blue text-white hover:bg-[#1e3d60]">
              <BookOpen size={17} aria-hidden="true" /> コラム一覧を見る
            </Link>
          </div>
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-stone-200 md:aspect-[4/3]">
            <Image src={image} alt="" fill priority sizes="(min-width: 1152px) 470px, (min-width: 768px) 44vw, 94vw" className="object-cover" />
          </div>
        </div>
        <LabSectionLinks
          label="この研究所の目次"
          links={sections.map(id => ({ id, title: sectionLabels[id] }))}
          className="mt-7 border-t border-paper-line pt-4"
        />
      </div>
    </header>
  )
}
