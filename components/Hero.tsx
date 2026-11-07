import Image from 'next/image';
import Link from 'next/link';
import { site, stats } from '@/lib/content';

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      {/* Brand video, muted + looping, sitting behind a dark wash */}
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        autoPlay
        muted
        loop
        playsInline
        poster="/img/hero-wide.webp"
      >
        <source src="/video/hero-bg.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink via-ink/90 to-ink/70" />
      <div className="absolute -right-32 -top-32 -z-10 h-[32rem] w-[32rem] rounded-full bg-brand/20 blur-3xl" />

      {/* Tighter top padding so the hero sits close under the navbar; the
          larger bottom padding keeps the section visually balanced. */}
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-28 lg:pt-12">
        <div>
          <p className="eyebrow text-sm font-bold uppercase tracking-[0.2em] text-brand-bright">
            Igniting Innovation
          </p>

          <h1 className="mt-6 text-5xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            What we
            <br />
            <span className="text-brand-bright">stand for</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/70">
            {site.mission}
          </p>

          {/* Full-width stacked buttons on phones, inline from sm up. */}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href="/#get-involved"
              className="rounded-full bg-brand px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-brand/30 transition hover:bg-brand-bright"
            >
              Get Involved
            </Link>
            <Link
              href="/#cup"
              className="rounded-full border border-white/25 px-8 py-4 text-center text-sm font-bold uppercase tracking-wide text-white transition hover:border-white hover:bg-white/10"
            >
              The Mutatina Cup
            </Link>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block text-4xl font-black text-brand-bright">
                    {stat.value}
                  </span>
                  <span className="mt-1 block text-xs font-semibold uppercase tracking-widest text-white/50">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative aspect-4/5 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/50">
            <Image
              src="/img/hero-team.jpg"
              alt="A parish team behind the Mutatina Cup banner before kickoff"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-7 -left-5 hidden w-56 rounded-2xl border border-white/10 bg-ink-800/95 p-5 shadow-2xl backdrop-blur sm:block">
            <Image
              src="/img/football-icon.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10"
            />
            <p className="mt-3 text-sm font-semibold leading-snug text-white">
              16 parishes. One bull trophy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
