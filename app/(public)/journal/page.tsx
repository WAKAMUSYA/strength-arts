import type { Metadata } from 'next'
import JournalEntries from '@/components/JournalEntries'
import { getJournalEntries } from '@/utils/journal'

export const metadata: Metadata = {
  title: 'ジャーナル | STRENGTH ARTS',
  description: 'STRENGTH ARTSの日々の実践、研究、開発の活動記録。',
}

export default function JournalPage() {
  return (
    <main className="site-paper site-paper-blue site-lab min-h-screen">
      <header className="site-steel site-steel-halo border-b border-steel-line">
        <div className="site-container py-9 sm:py-14">
          <h1 className="site-title">ジャーナル</h1>
          <p className="mt-3 max-w-xl text-base leading-7 text-steel-silver/90">日々の実践、研究、開発の活動記録。</p>
        </div>
      </header>
      <section className="site-container max-w-4xl py-7 sm:py-10" aria-labelledby="journal-entries">
        <h2 id="journal-entries" className="sr-only">活動記録一覧</h2>
        <JournalEntries entries={getJournalEntries()} />
      </section>
    </main>
  )
}
