import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, posts, site } from '@/lib/content';
import PostCard from '@/components/PostCard';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: {
      type: 'article',
      url: `/blog/${post.slug}/`,
      title: post.title,
      description: post.excerpt,
      ...(post.date ? { publishedTime: post.date } : {}),
      section: post.categories[0],
      tags: post.categories,
      images: [{ url: post.cover, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
    },
  };
}

export default async function BlogPost({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: `${site.url}${post.cover}`,
    ...(post.date
      ? { datePublished: post.date, dateModified: post.date }
      : {}),
    mainEntityOfPage: `${site.url}/blog/${post.slug}/`,
    articleSection: post.categories,
    inLanguage: 'en-UG',
    author: { '@id': `${site.url}/#organization` },
    publisher: { '@id': `${site.url}/#organization` },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {/* Header */}
      <section className="relative isolate overflow-hidden bg-ink py-16 text-white lg:py-24">
        <Image
          src={post.cover}
          alt=""
          fill
          sizes="100vw"
          priority
          className="-z-20 object-cover opacity-20"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/90 to-ink/70" />

        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-white/60 transition hover:text-brand-bright"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
              <path d="M19 12H5M11 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            All posts
          </Link>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            {post.categories.map((cat) => (
              <span
                key={cat}
                className="rounded-full bg-brand/20 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-bright"
              >
                {cat}
              </span>
            ))}
          </div>

          <h1 className="mt-5 text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-5xl">
            {post.title}
          </h1>

          {post.date && post.dateLabel ? (
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold uppercase tracking-wide text-white/50">
              <time dateTime={post.date}>{post.dateLabel}</time>
            </div>
          ) : null}
        </div>
      </section>

      {/* Body */}
      <article className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          {post.body.map((block, i) => {
            switch (block.type) {
              case 'h':
                return (
                  <h2
                    key={i}
                    className="mt-12 text-2xl font-black uppercase leading-snug tracking-tight text-ink first:mt-0 sm:text-3xl"
                  >
                    {block.text}
                  </h2>
                );
              case 'p':
                return (
                  <p key={i} className="mt-6 text-[17px] leading-[1.8] text-ink-700/85">
                    {block.text}
                  </p>
                );
              case 'img':
                return (
                  <figure key={i} className="my-12">
                    <Image
                      src={block.src}
                      alt={block.alt}
                      width={1000}
                      height={780}
                      sizes="(max-width: 768px) 100vw, 48rem"
                      className="w-full rounded-[1.5rem] object-cover shadow-lg"
                    />
                  </figure>
                );
              case 'list':
                return (
                  <ul key={i} className="mt-6 space-y-3">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[17px] leading-relaxed text-ink-700/85"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                );
              case 'quote':
                return (
                  <blockquote
                    key={i}
                    className="my-10 rounded-[1.5rem] border-l-4 border-brand bg-brand-soft/50 p-7"
                  >
                    <p className="text-lg italic leading-relaxed text-ink">
                      “{block.text}”
                    </p>
                    <footer className="mt-4 text-sm font-bold uppercase tracking-wide text-ink">
                      {block.author}
                      <span className="ml-2 font-semibold normal-case tracking-normal text-ink-700/55">
                        {block.role}
                      </span>
                    </footer>
                  </blockquote>
                );
            }
          })}
        </div>
      </article>

      {/* Related */}
      <section className="border-t border-ink/5 bg-brand-soft/30 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-2xl font-black uppercase tracking-tight text-ink sm:text-3xl">
            Keep reading
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
