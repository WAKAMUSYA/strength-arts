import Link from 'next/link';

export default function SiteWordmark() {
  return (
    <Link href="/" className="site-focus inline-block w-fit shrink-0 text-xl font-bold tracking-tight text-white">
      STRENGTH <span className="text-red-400">ARTS</span>
    </Link>
  );
}
