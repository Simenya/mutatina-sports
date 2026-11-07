import Image from 'next/image';
import { partners } from '@/lib/content';

export default function Partners() {
  return (
    <section className="border-y border-ink/5 bg-white py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-ink-700/40">
          Our Partners
        </p>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-14 gap-y-10 sm:gap-x-20">
          {partners.map((partner) => (
            <li key={partner.logo}>
              <Image
                src={partner.logo}
                alt={partner.name}
                width={180}
                height={70}
                className="h-12 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 sm:h-14"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
