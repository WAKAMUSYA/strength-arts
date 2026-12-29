import type { Metadata } from 'next'
import Image from 'next/image'
import { ArrowUpRight, Download } from 'lucide-react'
import { pdfDirectoryPath, trainingPdfs } from '@/data/training-pdfs'

const publicFileHref = (fileName: string) => `${pdfDirectoryPath}/${encodeURIComponent(fileName)}`

export const metadata: Metadata = {
  title: '資料・PDF | STRENGTH ARTS',
  description: '筋肥大、腰痛、女性のトレーニング、高校ハンドボール選手のトレーニングについてのPDF資料。',
}

export default function PdfLibraryPage() {
  return (
    <main className="site-paper site-paper-blue site-lab min-h-screen pb-12">
      <header className="site-steel site-steel-halo border-b border-steel-line">
        <div className="site-container py-8 sm:py-12">
          <h1 className="site-title">資料・PDF</h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-steel-silver/90">
            トレーニングや身体についての資料を、ブラウザで読んだり、手元に保存したりできます。
          </p>
        </div>
      </header>
      <ul aria-label="PDF資料一覧" className="site-container grid gap-4 py-6 sm:grid-cols-2 sm:py-9">
        {Object.entries(trainingPdfs).map(([id, { title, description, fileName, cover }]) => {
          const href = publicFileHref(fileName)
          return (
            <li key={id} id={id} className="site-panel grid scroll-mt-24 grid-cols-[minmax(0,5rem)_minmax(0,1fr)] items-start gap-3 p-3.5 sm:grid-cols-[minmax(0,6rem)_minmax(0,1fr)] sm:gap-4 sm:p-5">
              <div className="relative aspect-[3/4] overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                <Image src={publicFileHref(cover)} alt="" fill sizes="(min-width: 640px) 96px, 80px" className="object-contain" />
              </div>
              <div className="min-w-0">
                <h2 className="text-base font-bold leading-snug text-slate-900 sm:text-lg">{title}</h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-700">{description}</p>
                <div className="mt-2 flex flex-wrap gap-x-3">
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${title}のPDFを新しいタブで読む`} className="site-focus inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-steel-blue underline underline-offset-4">
                    PDFを読む <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a href={href} download={fileName} aria-label={`${title}のPDFを保存`} className="site-focus inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-steel-blue hover:underline">
                    保存 <Download size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
