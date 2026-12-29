import Link from 'next/link';

export default function SiteWordmark({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link href="/" className={`site-focus inline-block w-fit shrink-0 text-xl font-bold tracking-tight ${onDark ? 'text-white' : 'text-stone-900'}`}>
      STRENGTH <span className={onDark ? 'text-red-400' : 'text-red-800'}>ARTS</span>
    </Link>
  );
}
