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
    <header className="site-steel sticky top-0 z-50 border-b border-steel-line">
      <div className="site-container flex h-14 items-center justify-between gap-4 lg:gap-8">
        <SiteWordmark onDark />
        <nav aria-label="メインナビゲーション" className="ml-auto hidden items-center gap-6 lg:flex">
          {mainLinks.map(({ href, label }) => (
            <Link key={href} href={href} className="site-focus rounded-sm py-2 text-sm font-medium text-zinc-200 transition-colors hover:text-white">
              {label}
            </Link>
          ))}
        </nav>

        {!webMembershipsPaused && (
          <div className="hidden items-center gap-4 text-sm lg:flex">
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="site-button site-button-outline site-focus">ダッシュボード</Link>
                <form action={signOut}>
                  <button className="site-focus rounded-sm py-2 text-zinc-200 hover:text-white">ログアウト</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="site-focus rounded-sm py-2 text-zinc-200 hover:text-white">ログイン</Link>
                <Link href="/signup" className="site-button site-button-outline site-focus">新規登録</Link>
              </>
            )}
          </div>
        )}

        <MobileMenu isLoggedIn={isLoggedIn} signOutAction={signOut} />
      </div>
    </header>
  );
}
