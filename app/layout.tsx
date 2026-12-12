import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BUSINESS_INFO } from '@/lib/business';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const siteUrl = process.env.APP_URL || 'https://sehgaltourandtravels.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Sehgal Tour & Travels – Travel Agency in Janakpuri, New Delhi',
  description:
    'Every journey deserves a better experience. Travel beyond destinations with Sehgal Tour & Travels in Janakpuri, New Delhi. Call +91 98913 72222.',
  keywords: [
    'Sehgal Tour & Travels',
    'सहगल टूर एंड ट्रैवल्स',
    'Travel Agency Janakpuri',
    'Travel Agency New Delhi',
    'Book Ride Janakpuri',
    'Tour and Travels Delhi 110058',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Sehgal Tour & Travels',
    title: 'Sehgal Tour & Travels – Travel Agency in Janakpuri, New Delhi',
    description:
      'Travel beyond destinations. Experience comfort, convenience and reliability with Sehgal Tour & Travels in Janakpuri, New Delhi.',
    url: siteUrl,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sehgal Tour & Travels – Travel Agency in Janakpuri, New Delhi',
    description:
      'Travel beyond destinations. Experience comfort, convenience and reliability with Sehgal Tour & Travels.',
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: BUSINESS_INFO.name,
    alternateName: BUSINESS_INFO.hindiName,
    description:
      'Travel beyond destinations. Experience comfort, convenience and reliability with Sehgal Tour & Travels in Janakpuri, New Delhi.',
    telephone: BUSINESS_INFO.phoneHref,
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'C4C/319, Pocket-14, Janakpuri',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110058',
      addressCountry: 'IN',
    },
    hasMap: BUSINESS_INFO.googleMapsDirectionsUrl,
  };

  return (
    <html lang="en" className={`${outfit.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-white text-[#182230] antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
