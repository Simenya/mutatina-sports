import Image from 'next/image';
import Link from 'next/link';
import { posts, site } from '@/lib/content';

const quickLinks = [
  { label: 'Our Blog', href: '/blog' },
  { label: 'Our Mission', href: '/#about' },
  { label: 'Our Team', href: '/#team' },
  { label: 'The Cup', href: '/#cup' },
];

const socials = [
  {
    label: 'LinkedIn',
    href: '#',
    path: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.66c0-1.35-.03-3.09-1.95-3.09-1.95 0-2.25 1.47-2.25 2.99V21h-4V9Z',
  },
  {
    label: 'Facebook',
    href: '#',
    path: 'M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4v-2c0-.55.45-1 1-1Z',
  },
  {
    label: 'X',
    href: '#',
    path: 'M17.5 3h3l-6.6 7.5L21.8 21h-5.9l-4.3-5.6L6.5 21H3.4l7-8L2.6 3h6l3.9 5.2L17.5 3Zm-1.1 16h1.7L7.7 4.8H5.9L16.4 19Z',
  },
];

export default function Footer() {
  const recent = posts.slice(0, 2);

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            {/* White-wordmark variant: the default logo's text is black and
                would disappear against the dark footer. */}
            <Image
              src="/img/logo-light.png"
              alt={site.legalName}
              width={230}
              height={50}
              className="h-10 w-auto"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              {site.mission}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="mt-3 text-sm text-white/60 sm:mt-5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  {/* Generous vertical padding keeps these at a comfortable
                      touch size on phones. */}
                  <Link
                    href={link.href}
                    className="-mx-2 inline-flex min-h-11 items-center px-2 transition hover:text-brand-bright"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Connect With Us
            </h3>
            <div className="mt-5 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white">
              Recent News
            </h3>
            <ul className="mt-5 space-y-5">
              {recent.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group flex items-center gap-4 py-1">
                    <Image
                      src={post.cover}
                      alt=""
                      width={64}
                      height={64}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover"
                    />
                    <span>
                      <span className="block text-sm font-semibold leading-snug text-white/90 transition group-hover:text-brand-bright">
                        {post.title}
                      </span>
                      <span className="mt-1 block text-xs text-white/50">
                        {post.dateLabel}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-7 text-center text-sm text-white/45">
          © Copyrights {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
