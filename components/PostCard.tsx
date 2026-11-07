import Image from 'next/image';
import Link from 'next/link';
import type { Post } from '@/lib/content';

export default function PostCard({
  post,
  priority = false,
}: {
  post: Post;
  priority?: boolean;
}) {
  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5 transition duration-300
                 focus-within:ring-2 focus-within:ring-brand
                 hover:shadow-2xl hover:shadow-ink/10 sm:hover:-translate-y-1.5
                 active:scale-[0.99] active:shadow-md"
    >
      <div className="relative aspect-16/10 overflow-hidden bg-ink-800">
        <Image
          src={post.cover}
          alt=""
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          {post.categories.map((cat) => (
            <span
              key={cat}
              className="rounded-full bg-brand-soft px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-brand"
            >
              {cat}
            </span>
          ))}
        </div>

        <h3 className="mt-4 text-lg font-black uppercase leading-snug tracking-tight text-ink sm:text-xl">
          {/* The ::after stretches this single link over the whole card, so the
              entire card is one large tap target without duplicating links. */}
          <Link
            href={`/blog/${post.slug}`}
            className="transition after:absolute after:inset-0 after:content-[''] group-hover:text-brand focus:outline-none"
          >
            {post.title}
          </Link>
        </h3>

        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-700/70">
          {post.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-ink/5 pt-5 text-xs font-semibold uppercase tracking-wide text-ink-700/45">
          <span className="flex items-center gap-2">
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span aria-hidden>·</span>
            <span>{post.readingTime}</span>
          </span>

          {/* Visual affordance only — the stretched link above handles the click. */}
          <span
            aria-hidden
            className="inline-flex items-center gap-1.5 font-bold text-brand transition group-hover:gap-2.5"
          >
            Read more
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="h-3.5 w-3.5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </article>
  );
}
