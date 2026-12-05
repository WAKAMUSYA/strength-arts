'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/experience', label: '体験' },
  { href: '/lab', label: '研究・知識' },
  { href: '/project', label: 'プロダクト' },
  { href: '/about', label: 'SAについて' },
];

export default function MobileMenu({ isLoggedIn, signOutAction }: { isLoggedIn: boolean; signOutAction?: (formData: FormData) => void }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  return <div className="lg:hidden">
    <button type="button" onClick={() => setOpen(value => !value)} aria-label={open ? 'メニューを閉じる' : 'メニューを開く'} aria-expanded={open} aria-controls="mobile-navigation" className="rounded p-2 text-white">{open ? <X /> : <Menu />}</button>
    {open && <nav id="mobile-navigation" aria-label="モバイルナビゲーション" className="fixed inset-x-0 top-16 z-50 flex h-[calc(100dvh-4rem)] flex-col gap-6 overflow-y-auto border-t border-zinc-800 bg-[#111111] px-7 py-8 text-lg">
      {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
      <div className="h-px bg-zinc-800" />
      <Link href="/athlete" onClick={() => setOpen(false)} className="text-zinc-300">競技別</Link><Link href="/bodymake" onClick={() => setOpen(false)} className="text-zinc-300">トレーニング</Link><Link href="/special" onClick={() => setOpen(false)} className="text-zinc-300">身体操作</Link><Link href="/academy" onClick={() => setOpen(false)} className="text-zinc-300">アカデミー</Link>
      <div className="h-px bg-zinc-800" />
      {isLoggedIn ? <><Link href="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>{signOutAction && <form action={signOutAction}><button type="submit">ログアウト</button></form>}</> : <><Link href="/login" onClick={() => setOpen(false)}>ログイン</Link><Link href="/signup" onClick={() => setOpen(false)}>新規登録</Link></>}
    </nav>}
  </div>;
}
