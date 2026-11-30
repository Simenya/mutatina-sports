import type { Metadata } from 'next';
import { posts } from '@/lib/content';
import PostCard from '@/components/PostCard';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Tournament reports, parish rivalries and news from the Mutatina Sports Development Foundation.',
  alternates: { canonical: '/blog/' },
  openGraph: {
    type: 'website',
    url: '/blog/',
    title: 'Mutatina Sports Blog',
    description:
      'Tournament reports, community stories and football news from the Mutatina Cup in Sheema North.',
  },
};

export default function BlogIndex() {
  return (
    <>
      <section className="bg-ink py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow text-sm font-bold uppercase tracking-[0.2em] text-brand-bright">
            Our Blog
          </p>
          <h1 className="mt-5 text-4xl font-black uppercase leading-tight tracking-tight sm:text-6xl">
            News &amp; match reports
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            Every edition of the Mutatina Cup, written up from the pitch —
            champions, penalties, Golden Boots and the parishes behind them.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <PostCard key={post.slug} post={post} priority={i === 0} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
