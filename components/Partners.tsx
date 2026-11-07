import Image from 'next/image';
import { partners } from '@/lib/content';

export default function Partners() {
  // Duplicated once so the marquee can loop seamlessly at -50%.
  const track = [...partners, ...partners];

  return (
    <section className="border-y border-ink/5 bg-white py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-ink-700/40">
          Our Partners
        </p>
      </div>

      <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center gap-16 px-8">
          {track.map((partner, i) => (
            <li key={i} className="shrink-0">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={160}
                height={60}
                className="h-12 w-auto opacity-45 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
