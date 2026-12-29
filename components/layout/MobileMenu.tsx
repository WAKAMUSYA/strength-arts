'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { mainLinks } from '@/data/site-navigation';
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
        className="site-focus inline-flex h-11 w-11 items-center justify-center rounded-lg border border-steel-line text-white transition-colors hover:border-steel-accent hover:bg-steel-surface"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      <nav
        id="mobile-navigation"
        hidden={!open}
        aria-label="モバイルナビゲーション"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-b border-steel-line bg-steel-canvas"
      >
        <div className="site-container space-y-5 py-6">
          <ul className="grid grid-cols-2 gap-2">
            {mainLinks.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="site-panel site-focus block px-3 py-3 text-sm font-semibold hover:border-steel-accent">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {!webMembershipsPaused && (
            <div className="flex flex-wrap items-center gap-3 border-t border-steel-line pt-4">
              {isLoggedIn ? (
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
          )}
        </div>
      </nav>
    </div>
  );
}
