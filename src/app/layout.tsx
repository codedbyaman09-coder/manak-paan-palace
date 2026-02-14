import type { Metadata } from 'next';
import { Playfair_Display, Poppins } from 'next/font/google';
import './globals.css';
import ErrorBoundary from '@/components/ErrorBoundary';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Manak Paan Palace - India\'s Premium Paan Brand',
  description: 'Experience the finest quality paan with premium ingredients. Fresh, authentic, and delicious paan varieties delivered to your doorstep.',
  keywords: 'paan, meetha paan, sada paan, premium paan, indian paan, fresh paan, paan delivery',
  authors: [{ name: 'Manak Paan Palace' }],
  creator: 'Manak Paan Palace',
  publisher: 'Manak Paan Palace',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'),
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Manak Paan Palace - India\'s Premium Paan Brand',
    description: 'Experience the finest quality paan with premium ingredients. Fresh, authentic, and delicious paan varieties.',
    url: '/',
    siteName: 'Manak Paan Palace',
    images: [
      {
        url: '/images/hero-paan.jpg',
        width: 1200,
        height: 630,
        alt: 'Manak Paan Palace - Premium Paan',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manak Paan Palace - India\'s Premium Paan Brand',
    description: 'Experience the finest quality paan with premium ingredients.',
    images: ['/images/hero-paan.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-poppins bg-cream-white text-dark-black antialiased">
        <ErrorBoundary>
          <div className="min-h-screen flex flex-col">
            {children}
          </div>
        </ErrorBoundary>
      </body>
    </html>
  );
}