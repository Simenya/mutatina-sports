import Image from 'next/image';
import { site } from '@/lib/content';

const pillars = [
  {
    title: 'Community First',
    body: 'Sixteen parishes, three days, one trophy. The Cup turns rivalry into shared celebration and knits the region together.',
    icon: (
      <path d="M12 21s-7.5-4.6-7.5-9.8A4.7 4.7 0 0 1 12 7.6a4.7 4.7 0 0 1 7.5 3.6C19.5 16.4 12 21 12 21Z" />
    ),
  },
  {
    title: 'Youth Development',
    body: 'Coaches, teachers and students build skill and discipline on the pitch — and carry both well beyond it.',
    icon: (
      <path d="M12 3 2 8l10 5 8-4v6h2V8L12 3ZM6 13.2V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.8l-6 3-6-3Z" />
    ),
  },
  {
    title: 'Lasting Legacy',
    body: 'Golden Ball, Golden Boot, Golden Glove. Recognising excellence so the next generation has someone to chase.',
    icon: (
      <path d="M7 4h10v2h3v3a4 4 0 0 1-3.5 4A5 5 0 0 1 13 16v2h3v2H8v-2h3v-2a5 5 0 0 1-3.5-3A4 4 0 0 1 4 9V6h3V4Zm0 4H6v1a2 2 0 0 0 1 1.7V8Zm10 0v2.7A2 2 0 0 0 18 9V8h-1Z" />
    ),
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <div className="relative aspect-5/4 overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="/img/mut256.webp"
                alt="Mutatina Sports community football"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-4 -bottom-6 hidden rounded-2xl bg-brand px-7 py-6 text-white shadow-xl lg:block">
              <span className="block text-4xl font-black leading-none">3</span>
              <span className="mt-1 block text-xs font-bold uppercase tracking-widest">
                Editions played
              </span>
            </div>
          </div>

          <div>
            <p className="eyebrow text-sm font-bold uppercase tracking-[0.2em] text-brand">
              About Us
            </p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-tight tracking-tight text-ink sm:text-5xl">
              Transforming lives through
              <span className="text-brand"> the power of sports</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-700/80">
              {site.invitation}
            </p>

            <ul className="mt-10 space-y-6">
              {pillars.map((pillar) => (
                <li key={pillar.title} className="flex gap-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                      {pillar.icon}
                    </svg>
                  </span>
                  <span>
                    <h3 className="text-lg font-bold text-ink">{pillar.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-700/70">
                      {pillar.body}
                    </p>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
