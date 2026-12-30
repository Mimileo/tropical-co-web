
import './ui/global.css';
import { inter } from '@/app/ui/fonts';
import SideNavbar from './ui/navigation/main-nav';
import Footer from './ui/navigation/footer';
import Script from 'next/script';
import { Metadata } from 'next';
import MainNav from './ui/navigation/main-nav';
import { SessionProvider } from 'next-auth/react';
import { usePathname } from 'next/dist/client/components/navigation';
import CanonicalLink from './components/CanonicalLink';


export const metadata: Metadata = {
  metadataBase: new URL('https://www.tropicallandscaping.tech'),


  title: {
    default: 'Landscaping Services | Salinas, CA, Monterey & Bay Area | Tropical Landscaping Co.',
    template: '%s | Tropical Landscaping Co.',
  },

  description:
    'Professional landscaping services in Salinas, Monterey, Santa Clara, and Santa Cruz counties. Landscape installation, irrigation, and garden maintenance since 2004.',


  openGraph: {
    title: 'Landscaping Services | Salinas, CA, Monterey & Bay Area | Tropical Landscaping Co.',
    description:
      'Professional landscape installation, irrigation, and garden maintenance throughout Monterey, Santa Clara, and Santa Cruz counties.',
    siteName: 'Tropical Landscaping Co.',
    locale: 'en_US',
    type: 'website',
  },


  icons: {
    icon: [
      {
        url: '/vector.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/vector.svg',
        sizes: 'any',
        type: 'image/svg+xml',
        media: '(prefers-color-scheme: dark)',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
 

  const schema = {
    '@context': "https://schema.org",
    '@type': "LandscapingBusiness",
    
    '@id': 'https://www.tropicallandscaping.tech/#business',
    
    name: "Tropical Landscaping Co.",
    
    description:
    'Professional landscaping, landscape installation, irrigation, and garden maintenance services in Salinas, Monterey County, and surrounding communities.',

    telephone: "+1-831-663-4616",

    url: "https://www.tropicallandscaping.tech", // Update schema with the dynamic URL

    logo: "https://www.tropicallandscaping.tech/logo.png",


    address: {
      '@type': 'PostalAddress',
      streetAddress: '16625 Blackie Rd',
      addressLocality: 'Prunedale',
      addressRegion: 'CA',
      postalCode: '93907',
      addressCountry: 'US',
    },

    areaServed: [
      {
        '@type': 'City',
        name: 'Salinas',
      },
      {
        '@type': 'City',
        name: 'Monterey',
      },
      {
        '@type': 'City',
        name: 'Santa Cruz',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Monterey County',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Santa Clara County',
      },

      {
        '@type': 'AdministrativeArea',
        name: 'Santa Cruz County',
      },
      {
        '@type': 'AdministrativeArea',
        name: 'Alameda County',
      },
    ],

    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Landscaping Services',
      itemListElement: [
        {
          '@type': 'OfferCatalog',
          name: 'Landscape Installation',
        },
        {
          '@type': 'OfferCatalog',
          name: 'Irrigation Services',
        },
        {
          '@type': 'OfferCatalog',
          name: 'Garden Maintenance',
        },
      ],
    }
  };

  return (
    <html lang="en">
      <head>
        <CanonicalLink /> 
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-2TJXKRK8WP" />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-2TJXKRK8WP');
          `}
        </Script>
       <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body suppressHydrationWarning={true} className={`${inter.className} antialiased`}>
        <SessionProvider>
          <MainNav />
          {children}
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}
