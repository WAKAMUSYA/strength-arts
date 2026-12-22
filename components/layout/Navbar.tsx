import Link from 'next/link';
import { redirect } from 'next/navigation';
import { mainLinks } from '@/data/site-navigation';
import { createClient } from '@/utils/supabase/server';
import MobileMenu from './MobileMenu';
import SiteWordmark from './SiteWordmark';
import { webMembershipsPaused } from '@/data/web-memberships';

export default function Navbar({ isLoggedIn }: { isLoggedIn: boolean }) {
  const signOut = async () => {
    'use server';
    const supabase = createClient();
    await supabase.auth.signOut();
    return redirect('/login');
  };

  return (
    <header className="site-paper sticky top-0 z-50 border-b border-paper-line bg-paper-base/95 backdrop-blur">
      <div className="site-container flex h-16 items-center justify-between gap-6">
        <SiteWordmark />
        <nav aria-label="メインナビゲーション" className="hidden items-center gap-6 lg:flex">
          {mainLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="site-focus rounded-sm py-2 text-sm font-medium text-stone-700 transition-colors hover:text-red-800">
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 text-sm lg:flex">
          {webMembershipsPaused ? (
            <Link href="/project#mobile-apps" className="site-paper-blue site-button site-button-outline site-focus">アプリを見る</Link>
          ) : isLoggedIn ? (
            <>
              <Link href="/dashboard" className="site-button site-button-outline site-focus">ダッシュボード</Link>
              <form action={signOut}>
                <button className="site-focus rounded-sm py-2 text-stone-700 hover:text-red-800">ログアウト</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="site-focus rounded-sm py-2 text-stone-700 hover:text-red-800">ログイン</Link>
              <Link href="/signup" className="site-button site-button-outline site-focus">新規登録</Link>
            </>
          )}
        </div>

        <MobileMenu isLoggedIn={isLoggedIn} signOutAction={signOut} />
      </div>
    </header>
  );
}
