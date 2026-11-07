import Image from 'next/image';
import { site } from '@/lib/content';

const ways = [
  { title: 'Coach', body: 'Bring your parish team to the Cup and develop players year-round.' },
  { title: 'Volunteer', body: 'Help run fixtures, officiate matches and keep match day moving.' },
  { title: 'Partner', body: 'Back the trophy, the medals and the kit that make each edition possible.' },
];

export default function GetInvolved() {
  return (
    <section id="get-involved" className="relative isolate overflow-hidden bg-ink py-20 text-white lg:py-28">
      <Image
        src="/img/hero-2.webp"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/95 to-ink/75" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow text-sm font-bold uppercase tracking-[0.2em] text-brand-bright">
              Get Involved
            </p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
              Join the mission
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              {site.invitation}
            </p>

            <a
              href="mailto:info@mutatinasports.org"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-brand/30 transition hover:bg-brand-bright"
            >
              Talk to us
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <ul className="space-y-4">
            {ways.map((way, i) => (
              <li
                key={way.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:border-brand/50 hover:bg-white/10"
              >
                <span className="text-2xl font-black text-brand-bright tabular-nums">
                  0{i + 1}
                </span>
                <span>
                  <h3 className="text-lg font-bold uppercase tracking-wide text-white">
                    {way.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/60">
                    {way.body}
                  </p>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
