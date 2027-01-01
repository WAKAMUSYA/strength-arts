import Link from 'next/link';
import { mainLinks, mobileApps, siteTagline } from '@/data/site-navigation';
import { pdfDirectoryPath } from '@/data/training-pdfs';
import SiteWordmark from './SiteWordmark';
import { membershipSupportHref, webMembershipsPaused } from '@/data/web-memberships';

const groups = [
  { title: 'サイト案内', links: [...mainLinks, { href: pdfDirectoryPath, label: '資料・PDF' }] },
  { title: 'スマホアプリ', links: mobileApps },
];

export default function Footer() {
  return (
    <footer className="site-paper border-t border-paper-line bg-paper-muted">
      <div className="site-container">
        <div className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_2fr]">
          <div>
            <SiteWordmark />
            <p className="mt-3 max-w-xs text-sm leading-7">
              {siteTagline}
            </p>
          </div>

          <nav aria-label="フッターナビゲーション" className="grid grid-cols-2 gap-x-6 gap-y-8">
            {groups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="mb-3 text-sm font-semibold text-stone-900">{title}</h2>
                <ul className="space-y-1 text-sm">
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
