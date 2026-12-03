import Link from 'next/link';
import { posts } from '@/lib/content';
import PostCard from './PostCard';

export default function News() {
  const latestPosts = [...posts]
    .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
    .slice(0, 3);

  return (
    <section id="news" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-sm font-bold uppercase tracking-[0.2em] text-brand">
              From the Pitch
            </p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-tight tracking-tight text-ink sm:text-5xl">
              Recent news
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-bold uppercase tracking-wide text-ink transition hover:border-brand hover:bg-brand hover:text-white"
          >
            View all
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
