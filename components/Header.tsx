'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/#about' },
  { label: 'The Cup', href: '/#cup' },
  { label: 'Team', href: '/#team' },
  { label: 'Blog', href: '/blog' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled
          ? 'bg-white/95 shadow-lg shadow-ink/10 backdrop-blur-md'
          : 'bg-white'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          className="flex min-h-11 shrink-0 items-center"
          aria-label="Mutatina Sports home"
        >
          <Image
            src="/img/logo-white.webp"
            alt="Mutatina Sports logo"
            width={512}
            height={512}
            priority
            className="h-12 w-12 object-contain"
          />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wide text-ink/70 transition hover:bg-brand-soft hover:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/#get-involved"
            className="hidden rounded-full bg-brand px-6 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-brand/30 transition hover:bg-brand-bright sm:inline-flex"
          >
            Get Involved
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition hover:bg-brand-soft lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  open ? 'top-1/2 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current transition-opacity ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition-all ${
                  open ? 'top-1/2 -rotate-45' : 'bottom-0'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile drawer. Grid-rows 0fr→1fr animates to the content's own height,
          so the menu can grow without being clipped by a fixed max-height. */}
      <div
        inert={!open}
        className={`grid bg-white transition-[grid-template-rows] duration-300 lg:hidden ${
          open
            ? 'grid-rows-[1fr] border-t border-ink/10'
            : 'grid-rows-[0fr] border-t border-transparent'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <ul className="space-y-1 px-5 py-4 sm:px-8">
            {nav.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-wide text-ink/75 transition hover:bg-brand-soft hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/#get-involved"
                className="block rounded-full bg-brand px-6 py-3 text-center text-sm font-bold uppercase tracking-wide text-white"
              >
                Get Involved
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
