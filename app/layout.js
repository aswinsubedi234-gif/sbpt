import './globals.css';

export const metadata = {
  metadataBase: new URL('https://schoolofbakingandpastry.com.np'),
  title: {
    default: 'School of Baking & Pastry Technology — Nepal\'s Premier Culinary Institute',
    template: '%s | SBPT Nepal'
  },
  description: 'Nepal\'s first and finest baking & pastry school. CTEVT-affiliated diploma, certificate & specialized programs. Professional training in French pastry, artisan bread, and chocolate making. Limited to 10 students per batch.',
  keywords: ['baking courses Nepal', 'pastry school Nepal', 'bakery training Kathmandu', 'CTEVT baking school', 'pastry chef training Nepal', 'culinary institute Nepal', 'bread making course', 'chocolatier program Nepal', 'SBPT Nepal', 'baking diploma Nepal'],
  authors: [{ name: 'School of Baking and Pastry Technology' }],
  creator: 'SBPT Nepal',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://schoolofbakingandpastry.com.np',
    siteName: 'School of Baking & Pastry Technology',
    title: 'School of Baking & Pastry Technology — Nepal\'s Premier Culinary Institute',
    description: 'Nepal\'s first and finest baking & pastry school. Professional training in French pastry, artisan bread, and chocolate making.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'SBPT Nepal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'School of Baking & Pastry Technology',
    description: 'Nepal\'s premier baking & pastry school. CTEVT-affiliated professional training.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'School of Baking and Pastry Technology',
    alternateName: 'SBPT',
    url: 'https://schoolofbakingandpastry.com.np',
    logo: 'https://schoolofbakingandpastry.com.np/images/logo.png',
    description: "Nepal's first and finest baking & pastry school offering CTEVT-affiliated diploma and certificate programs.",
    foundingDate: '2018',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Kumaripati',
      addressLocality: 'Lalitpur',
      addressCountry: 'NP'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+977-1-5592370',
      email: 'sudanshah.chef@gmail.com',
      contactType: 'admissions'
    },
    sameAs: [
      'https://www.facebook.com/SBPT123/',
      'https://www.instagram.com/schoolofbakingandpastry/'
    ]
  };

  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
