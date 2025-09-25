import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ConsentBanner } from '@/components/ConsentBanner';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Onderhoudscontracten.com - Automatiseer je onderhoudscontracten',
  description: 'Voorkom gemiste verlengingen, automatiseer facturatie en krijg realtime inzicht in je onderhoudscontracten. Start met Pro voor €149/maand.',
  keywords: 'onderhoudscontracten, automatisering, facturatie, installateurs, ICT MSP, beveiliging',
  authors: [{ name: 'Onderhoudscontracten.com' }],
  openGraph: {
    title: 'Onderhoudscontracten.com - Automatiseer je onderhoudscontracten',
    description: 'Voorkom gemiste verlengingen, automatiseer facturatie en krijg realtime inzicht in je onderhoudscontracten.',
    url: 'https://onderhoudscontracten.com',
    siteName: 'Onderhoudscontracten.com',
    locale: 'nl_NL',
    type: 'website',
    images: [
      {
        url: 'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Onderhoudscontracten automatisering dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Onderhoudscontracten.com - Automatiseer je onderhoudscontracten',
    description: 'Voorkom gemiste verlengingen, automatiseer facturatie en krijg realtime inzicht.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Onderhoudscontracten.com",
  "url": "https://onderhoudscontracten.com",
  "logo": "https://onderhoudscontracten.com/logo.png",
  "description": "Automatiseer je onderhoudscontracten met onze professionele software oplossing.",
  "address": {
    "@type": "PostalAddress",
    "addressCountry": "NL"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+31-20-1234567",
    "contactType": "customer service",
    "availableLanguage": "Dutch"
  }
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Onderhoudscontracten Pro",
  "description": "Professionele software voor het automatiseren van onderhoudscontracten",
  "offers": {
    "@type": "Offer",
    "price": "149",
    "priceCurrency": "EUR",
    "availability": "https://schema.org/InStock"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
        />
      </head>
      <body className={inter.className}>
        {children}
        <ConsentBanner />
        <Toaster />
      </body>
    </html>
  );
}