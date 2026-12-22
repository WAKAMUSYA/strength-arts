import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { createClient } from '@/utils/supabase/server'
import NextTopLoader from 'nextjs-toploader'
import { webMembershipsPaused } from '@/data/web-memberships'

export const metadata: Metadata = {
  title: 'STRENGTH ARTS',
  description: '身体の可能性と上達を探究するSTRENGTH ARTS。小さな身体実験から、自分の動きに目を向けてみましょう。',
  openGraph: { title: 'STRENGTH ARTS', description: 'まだ知らない、自分の身体へ。身体の可能性と上達を探究する場所。', type: 'website' },
  applicationName: 'STRENGTH ARTS',
  appleWebApp: {
    capable: false,
    title: 'STRENGTH ARTS',
    statusBarStyle: 'default',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isLoggedIn = !webMembershipsPaused && !!(await createClient().auth.getUser()).data.user;

  return (
    <html lang="ja">
      <body className="bg-slate-50 text-gray-900 min-h-screen flex flex-col">
        <NextTopLoader color="#f87171" showSpinner={false} />
        <Navbar isLoggedIn={isLoggedIn} />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
