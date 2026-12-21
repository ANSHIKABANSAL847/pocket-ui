'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/**
 * Sub-navigation INSIDE one zone. Uses next/link, so switching tabs is a
 * fast client-side navigation (no reload). next/link automatically adds the
 * zone's basePath, so href="/calendar" becomes "/attendance/calendar".
 */
export function ZoneTabs({ tabs }: { tabs: { href: string; label: string }[] }) {
  const pathname = usePathname(); // path WITHOUT basePath
  return (
    <div className="tabs">
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} className={pathname === t.href ? 'tab active' : 'tab'}>
          {t.label}
        </Link>
      ))}
    </div>
  );
}
