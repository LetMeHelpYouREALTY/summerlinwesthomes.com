'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ExternalLink } from 'lucide-react';
import { BUSINESS, gbpProfileHref } from '@/lib/business';
import { getRouteSeo } from '@/lib/route-seo';

/**
 * Visible luxury breadcrumb trail paired with SSR BreadcrumbList JSON-LD
 * emitted by <PageSchema /> (avoiding duplicate BreadcrumbList scripts).
 */
export default function BreadcrumbTrail() {
  const pathname = usePathname() || '/';
  const seo = getRouteSeo(pathname);

  const crumbs =
    pathname === '/'
      ? [{ href: '/', label: seo.breadcrumbLabel }]
      : [
          { href: '/', label: 'Summerlin West Homes' },
          { href: pathname, label: seo.breadcrumbLabel },
        ];

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-[#c6a769]/25 bg-[#faf8f4] px-4 py-2 text-xs text-[#475569]"
    >
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-1.5">
        {crumbs.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-1.5">
            {index > 0 ? (
              <span aria-hidden="true" className="text-[#8f6c2e]">
                /
              </span>
            ) : null}
            {index === crumbs.length - 1 ? (
              <span className="font-semibold text-[#0b1226]">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                prefetch={false}
                className="transition hover:text-[#0b1226] hover:underline"
              >
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
        <li className="ml-auto hidden items-center gap-3 sm:flex">
          <span>
            {BUSINESS.phoneDisplay} · {BUSINESS.streetAddress}, NV{' '}
            {BUSINESS.postalCode}
          </span>
          <a
            href={gbpProfileHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#8f6c2e] hover:underline"
          >
            <span>Google Profile</span>
            <ExternalLink className="h-3 w-3" aria-hidden />
          </a>
        </li>
      </ol>
    </nav>
  );
}
