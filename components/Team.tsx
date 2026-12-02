import Image from 'next/image';
import { team } from '@/lib/content';

export default function Team() {
  return (
    <section id="team" className="bg-brand-soft/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-sm font-bold uppercase tracking-[0.2em] text-brand">
            Our Team
          </p>
          <h1 className="mt-5 text-4xl font-black uppercase leading-tight tracking-tight text-ink sm:text-5xl">
            Meet our team
          </h1>
          <p className="mt-5 text-lg text-ink-700/70">
            Driving impact across every parish we play in.
          </p>
        </div>

        <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <li
              key={member.name}
              className="group overflow-hidden rounded-[1.75rem] bg-white shadow-sm ring-1 ring-ink/5 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink/10"
            >
              <div className="relative aspect-4/5 overflow-hidden bg-ink-800">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
                <span className="absolute bottom-4 left-5 rounded-full bg-brand px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
                  {member.role}
                </span>
              </div>

              <div className="p-7">
                <h3 className="text-xl font-black uppercase tracking-tight text-ink">
                  {member.name}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-700/70">
                  {member.bio}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
