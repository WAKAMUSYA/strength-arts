import Link from 'next/link';
import { mainLinks, mobileApps, resourceLinks } from '@/data/site-navigation';
import SiteWordmark from './SiteWordmark';
import { membershipSupportHref, webMembershipsPaused } from '@/data/web-memberships';

const groups = [
  { title: 'サイト案内', links: mainLinks },
  { title: 'コンテンツ', links: resourceLinks },
  { title: 'スマホアプリ', links: mobileApps, fullWidthOnMobile: true },
];

export default function Footer() {
  return (
    <footer className="site-paper border-t border-paper-line bg-paper-muted">
      <div className="site-container">
        <div className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_2fr]">
          <div>
            <SiteWordmark />
            <p className="mt-3 max-w-xs text-sm leading-7">
              身体を、もっと上手く使う。
            </p>
          </div>

          <nav aria-label="フッターナビゲーション" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3">
            {groups.map(({ title, links, fullWidthOnMobile }) => (
              <div key={title} className={fullWidthOnMobile ? 'col-span-2 border-t border-paper-line pt-5 sm:col-span-1 sm:border-0 sm:pt-0' : undefined}>
                <h2 className="mb-3 text-sm font-semibold text-stone-900">{title}</h2>
                <ul className={fullWidthOnMobile ? 'flex flex-wrap gap-x-5 text-sm sm:block sm:space-y-1' : 'space-y-1 text-sm'}>
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="site-focus inline-block rounded-sm py-1.5 leading-6 transition-colors hover:text-red-800">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-paper-line py-5">
          <p className="text-xs leading-6 text-stone-600">
            &copy; {new Date().getFullYear()} STRENGTH ARTS
          </p>
          {webMembershipsPaused && (
            <a href={membershipSupportHref} className="site-focus rounded-sm text-xs leading-6 text-stone-700 underline-offset-4 hover:underline">
              会員・請求のお問い合わせ
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
