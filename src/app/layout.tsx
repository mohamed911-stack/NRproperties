import type { Metadata } from 'next';
import { Raleway, Roboto } from 'next/font/google';
import { SITE_CONFIG } from '@/lib/site-config';
import { EnquiryModalProvider } from '@/components/EnquiryModalContext';
import './globals.css';

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-raleway',
  display: 'swap',
});

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-roboto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description:
    'DTCP & RERA approved residential plots and villas across Chennai — Vandalur, Kandigai, Keerapakkam, Kelambakkam, and Guduvanchery.',
  icons: {
    icon: '/images/favicon.png',
    apple: '/images/nr-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${raleway.variable} ${roboto.variable}`}>
      <body className="antialiased bg-[#f4f4f4] text-neutral-700 min-h-screen flex flex-col">
        <EnquiryModalProvider>{children}</EnquiryModalProvider>
      </body>
    </html>
  );
}

