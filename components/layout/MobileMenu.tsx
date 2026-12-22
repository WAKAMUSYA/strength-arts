'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { mainLinks, resourceLinks } from '@/data/site-navigation';
import { webMembershipsPaused } from '@/data/web-memberships';

export default function MobileMenu({
  isLoggedIn,
  signOutAction,
}: {
  isLoggedIn: boolean;
  signOutAction: (formData: FormData) => void;
}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div
      className="lg:hidden"
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        type="button"
        onClick={() => setOpen(value => !value)}
        aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="site-focus inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-300"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      <nav
        id="mobile-navigation"
        hidden={!open}
        aria-label="モバイルナビゲーション"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-paper-line bg-paper-base"
      >
        <div className="site-container space-y-5 py-6">
          <ul className="grid grid-cols-2 gap-2">
            {mainLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="site-panel site-focus block px-3 py-3 text-sm font-semibold hover:border-stone-500">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-2 border-t border-paper-line pt-4">
            {resourceLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="site-focus block rounded-sm p-2 text-sm leading-6 text-stone-700 hover:text-red-800">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-3 border-t border-paper-line pt-4">
            {webMembershipsPaused ? (
              <Link href="/project#mobile-apps" onClick={close} className="site-paper-blue site-button site-button-outline site-focus">アプリを見る</Link>
            ) : isLoggedIn ? (
              <>
                <Link href="/dashboard" onClick={close} className="site-button site-button-outline site-focus">ダッシュボード</Link>
                <form action={signOutAction}>
                  <button type="submit" className="site-button site-focus">ログアウト</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" onClick={close} className="site-button site-focus">ログイン</Link>
                <Link href="/signup" onClick={close} className="site-button site-button-outline site-focus">新規登録</Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
