import './globals.css'
import type { Metadata } from 'next'

const siteUrl = 'https://www.mswebdesign.be'
const siteName = 'MS Webdesign'
const title = 'MS Webdesign — Websites, apps en software voor de paardenwereld'
const description =
  "MS Webdesign ontwikkelt websites, webshops, apps en veilingplatformen voor paardenbedrijven. Op maat, zonder opstartkosten en met een maandelijks abonnement."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | MS Webdesign',
  },
  description,
  keywords: ['hippisch webdesign', 'website paardenstal', 'paarden website', 'paarden app', 'hippisch vastgoed', 'paardenveiling software', 'equestrian web design', 'equestrian software'],
  authors: [{ name: 'MS Webdesign' }],
  creator: 'MS Webdesign',
  publisher: 'MS Webdesign',
  applicationName: siteName,
  category: 'technology',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'nl_BE',
    url: siteUrl,
    siteName,
    title,
    description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MS Webdesign — Digitale oplossingen voor de paardenwereld.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.jpg'],
  },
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
  formatDetection: {
    telephone: false,
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'MS Webdesign',
  description,
  url: siteUrl,
  image: `${siteUrl}/og-image.jpg`,
  priceRange: '€',
  areaServed: {
    '@type': 'Country',
    name: 'België',
  },
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'BE',
  },
  knowsLanguage: ['nl', 'fr', 'en'],
  sameAs: [],
  makesOffer: [
    {
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: 'One-page website',
        description:
          "One-page website voor paardenbedrijven, inclusief mobiele optimalisatie, hosting en onderhoud.",
      },
      price: '19.99',
      priceCurrency: 'EUR',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '19.99',
        priceCurrency: 'EUR',
        billingDuration: 'P1M',
      },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
