import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function ArticleRow({ href, title, image, detail }: {
  href: string
  title: string
  image?: string
  detail?: string
}) {
  return (
    <Link href={href} className="site-focus group flex h-full items-center gap-3 rounded-lg p-3 hover:bg-slate-50 focus-visible:outline-offset-[-3px] sm:gap-4 sm:p-4">
      {image && <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded-lg bg-slate-200">
        <Image src={image} alt="" fill sizes="80px" className="object-cover" />
      </div>}
      <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-slate-900 group-hover:text-steel-blue">
        {title}
        {detail && <span className="mt-1 block text-xs font-medium text-slate-600">{detail}</span>}
      </span>
      <ArrowRight size={16} className="shrink-0 text-steel-blue" aria-hidden="true" />
    </Link>
  )
}
