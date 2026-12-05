import Link from 'next/link';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import MobileMenu from './MobileMenu';

export const publicLinks = [
  { href: '/experience', label: '体験' },
  { href: '/lab', label: '研究・知識' },
  { href: '/project', label: 'プロダクト' },
  { href: '/about', label: 'SAについて' },
];

export default function Navbar({ isLoggedIn }: { isLoggedIn: boolean }) {
  const signOut = async () => {
    'use server';
    const supabase = createClient();
    await supabase.auth.signOut();
    return redirect('/login');
  };
  return <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-[#111111]/95 text-white backdrop-blur">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
      <Link href="/" className="shrink-0 text-lg font-bold tracking-tighter sm:text-xl">STRENGTH <span className="text-red-500">ARTS</span></Link>
      <nav aria-label="メインナビゲーション" className="hidden items-center gap-5 text-sm lg:flex">{publicLinks.map(link => <Link key={link.href} href={link.href} className="text-zinc-300 transition hover:text-white">{link.label}</Link>)}</nav>
      <div className="hidden items-center gap-4 text-sm lg:flex">{isLoggedIn ? <><Link href="/dashboard" className="rounded-full border border-zinc-600 px-4 py-2 hover:border-white">Dashboard</Link><form action={signOut}><button className="text-zinc-400 hover:text-white">ログアウト</button></form></> : <><Link href="/login" className="text-zinc-400 hover:text-white">ログイン</Link><Link href="/signup" className="rounded-full border border-zinc-600 px-4 py-2 hover:border-white">新規登録</Link></>}</div>
      <MobileMenu isLoggedIn={isLoggedIn} signOutAction={signOut} />
    </div>
  </header>;
}
