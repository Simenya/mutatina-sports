import Image from 'next/image';
import Link from 'next/link';
import { awards, honours } from '@/lib/content';

export default function Cup() {
  return (
    <section id="cup" className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
      <div className="absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-brand/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-sm font-bold uppercase tracking-[0.2em] text-brand-bright">
              The Tournament
            </p>
            <h2 className="mt-5 text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
              The Mutatina Cup
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Since 2022, the Mutatina Cup has turned parish football into Sheema
              North’s loudest celebration of talent and community. Sixteen teams
              arrive with one mission, fearless football and one bull trophy on
              the line. Every whistle writes a new story; every edition gives the
              next generation a bigger stage.
            </p>

            <div className="relative mt-10 aspect-[3/2] max-w-md overflow-hidden rounded-[2rem] border border-white/10">
              <Image
                src="/img/mutatina-awards.png"
                alt="Mutatina Cup award winners displaying their medals"
                fill
                sizes="(max-width: 1024px) 100vw, 36vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* min-w-0: without it this grid item sizes to the table's intrinsic
              width and the section's overflow-hidden clips the last column
              instead of letting the table scroll. */}
          <div className="min-w-0 space-y-10">
            {/* Honours roll */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-800/60">
              <h3 className="flex items-baseline justify-between gap-3 border-b border-white/10 px-6 py-4 text-sm font-bold uppercase tracking-widest text-brand-bright">
                Honours Roll
                <span className="text-[10px] font-semibold normal-case tracking-normal text-white/35 sm:hidden">
                  swipe →
                </span>
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[34rem] text-left text-sm">
                  <thead>
                    <tr className="text-xs uppercase tracking-widest text-white/45">
                      <th className="px-6 py-3 font-semibold">Edition</th>
                      <th className="px-6 py-3 font-semibold">Champion</th>
                      <th className="px-6 py-3 font-semibold">Runner-up</th>
                      <th className="px-6 py-3 font-semibold">Final</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {honours.map((row) => (
                      <tr key={row.edition} className="text-white/80">
                        <td className="px-6 py-4 font-bold text-white">{row.edition}</td>
                        <td className="px-6 py-4">{row.champion}</td>
                        <td className="px-6 py-4 text-white/55">{row.runnerUp}</td>
                        <td className="px-6 py-4 tabular-nums text-white/55">{row.final}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Individual awards */}
            <div className="grid gap-4 sm:grid-cols-3">
              {awards.map((a) => (
                <div
                  key={a.award}
                  className="rounded-2xl border border-white/10 bg-ink-800/60 p-6"
                >
                  <h4 className="text-sm font-bold uppercase tracking-widest text-brand-bright">
                    {a.award}
                  </h4>
                  <dl className="mt-4 space-y-3 text-sm">
                    {a.winners.map((winner) => (
                      <div key={winner.edition}>
                        <dt className="text-xs uppercase tracking-wide text-white/40">
                          {winner.edition}
                        </dt>
                        <dd className="font-semibold text-white">{winner.winner}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            <Link
              href="/blog/mutatina-cup-edition-4"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-xl shadow-brand/25 transition hover:bg-brand-bright"
            >
              Read the 4th Edition
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="h-4 w-4">
                <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
