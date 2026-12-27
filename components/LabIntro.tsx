import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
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
  firstArticleHref?: string
}

export default function LabIntro({
  title,
  description,
  image,
  archiveHref,
  sections = standardSections,
  sportsLink,
  firstArticleHref,
}: Props) {
  return (
    <header className="site-steel site-steel-halo border-b border-steel-line">
      <div className="site-container py-6 sm:py-10">
        <div className="grid items-center gap-7 md:grid-cols-[1fr_0.85fr] lg:gap-12">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium text-steel-silver/85">
              <Link href="/lab" className="site-focus inline-flex min-h-10 items-center gap-2 rounded-sm hover:text-white">
                <ArrowLeft size={16} aria-hidden="true" /> 研究所一覧
              </Link>
              {sportsLink && (
                <Link href="/athlete" className="site-focus inline-flex min-h-10 items-center gap-2 rounded-sm hover:text-white">
                  競技別一覧
                </Link>
              )}
            </div>
            <h1 className="mt-2 text-[clamp(1.75rem,5vw,3.5rem)] font-semibold leading-[1.2] tracking-tight">{title}</h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-steel-silver/90">{description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {firstArticleHref && (
                <Link href={firstArticleHref} className="site-button site-focus bg-steel-silver px-3 text-steel-canvas hover:bg-steel-accent sm:px-5">
                  最初の記事を読む <ArrowRight size={16} aria-hidden="true" />
                </Link>
              )}
              <Link href={archiveHref} className={`site-button site-focus px-3 sm:px-5 ${firstArticleHref ? 'site-button-outline' : 'bg-steel-silver text-steel-canvas hover:bg-steel-accent'}`}>
                <BookOpen size={16} aria-hidden="true" /> 記事を探す
              </Link>
            </div>
          </div>
          <div className="relative hidden aspect-[2/1] overflow-hidden rounded-xl bg-steel-surface md:block md:aspect-[16/10]">
            <Image src={image} alt="" fill sizes="(min-width: 1152px) 470px, (min-width: 768px) 44vw, 94vw" className="object-cover" />
          </div>
        </div>
        <LabSectionLinks
          label="この研究所の目次"
          links={sections.map(id => ({ id, title: sectionLabels[id] }))}
          className="mt-5 border-t border-steel-line pt-4 sm:mt-7"
        />
      </div>
    </header>
  )
}
