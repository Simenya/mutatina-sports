import type { Metadata } from "next";
import { Albert_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

const albertSans = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Developing Football Talent in Sheema North`,
    template: `%s | ${site.name}`,
  },
  description:
    'Mutatina Sports Development Foundation develops youth football talent, unites communities and runs the Mutatina Cup across Sheema North, Uganda.',
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: 'sports',
  keywords: [
    'Mutatina Sports',
    'Mutatina Cup',
    'Sheema North football',
    'Uganda youth football',
    'community sports Uganda',
    'football talent development',
  ],
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_UG',
    url: '/',
    siteName: site.name,
    title: `${site.name} | Developing Football Talent in Sheema North`,
    description:
      'Developing youth football talent and bringing communities together through the Mutatina Cup in Sheema North, Uganda.',
    images: [
      {
        url: '/img/mutatina-awards.png',
        width: 1152,
        height: 768,
        alt: 'Mutatina Cup award winners displaying their medals',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Developing Football Talent in Sheema North`,
    description:
      'Developing youth football talent and bringing communities together through the Mutatina Cup.',
    images: ['/img/mutatina-awards.png'],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['SportsOrganization', 'NGO'],
  '@id': `${site.url}/#organization`,
  name: site.legalName,
  alternateName: site.name,
  url: `${site.url}/`,
  logo: `${site.url}/img/logo-white.webp`,
  image: `${site.url}/img/mutatina-awards.png`,
  description: site.mission,
  email: site.email,
  sport: 'Football',
  areaServed: {
    '@type': 'AdministrativeArea',
    name: 'Sheema North, Uganda',
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  description: site.tagline,
  publisher: { '@id': `${site.url}/#organization` },
  inLanguage: 'en-UG',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${albertSans.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]).replace(
              /</g,
              '\\u003c'
            ),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
