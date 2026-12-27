
import '@/app/ui/global.css';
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
  title: "Landscaping Services in Salinas, CA | Tropical Landscaping Co.",
  description: "Tropical Landscaping Co. offers professional landscaping, garden maintenance, irrigation, and landscape installation in Salinas, Monterey, and surrounding areas.",
  
  openGraph: {
    title: 'Landscaping Services in Salinas, CA | Tropical Landscaping Co.',
    description:
      'Professional landscaping, garden maintenance, irrigation, and landscape installation in Salinas and Monterey County.',
    url: 'https://www.tropicallandscaping.tech',
    siteName: 'Tropical Landscaping Co.',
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
    'Professional landscaping, garden maintenance, irrigation, and landscape installation services in Salinas, CA and surrounding areas.',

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
      { '@type': 'City', name: 'Salinas' },
      { '@type': 'City', name: 'Monterey' },
      { '@type': 'City', name: 'Santa Cruz' },
      { '@type': 'AdministrativeArea', name: 'Santa Clara County' },
    ],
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
        <Script 
          id="schema-org" 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
