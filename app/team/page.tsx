import type { Metadata } from 'next';
import Team from '@/components/Team';

export const metadata: Metadata = {
  title: 'Our Team',
  description:
    'Meet the leaders guiding Mutatina Sports Development Foundation and developing football talent across Sheema North.',
  alternates: { canonical: '/team/' },
  openGraph: {
    type: 'website',
    url: '/team/',
    title: 'Our Team | Mutatina Sports',
    description:
      'Meet the leaders guiding Mutatina Sports Development Foundation across Sheema North.',
    images: [
      {
        url: '/img/mut256.webp',
        width: 1080,
        height: 720,
        alt: 'Mutatina Cup medals ready for the tournament champions',
      },
    ],
  },
};

export default function TeamPage() {
  return <Team />;
}
