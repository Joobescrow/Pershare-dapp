import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { AppShell } from '../components/AppShell';
import { Analytics } from '@vercel/analytics/next';
import { UtmTracker } from '../components/UtmTracker';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pershare.org'),
  title: 'PerShare | Group Pooling on BNB Chain',
  description: 'Pool funds as a group on BNB Chain. Pay only when the group agrees, or claim a full refund automatically. Part of the Joob ecosystem.',
  keywords: ['pershare', 'bnb chain', 'group pooling', 'collective payment', 'joob ecosystem', 'non-custodial'],
  icons: { icon: '/pershare_logo.svg', shortcut: '/pershare_logo.svg' },
  openGraph: {
    title: 'PerShare | Pool funds as a group. Pay only when the group agrees.',
    description: 'Non-custodial group pooling on BNB Chain for up to 50 members. Part of the Joob ecosystem.',
    url: 'https://www.pershare.org',
    siteName: 'PerShare',
    images: ['/pershare_banner.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PerShare | Group Pooling on BNB Chain',
    description: 'Pool funds as a group. Pay only when the group agrees. Part of the Joob ecosystem.',
    images: ['/pershare_banner.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
        <UtmTracker />
        <Analytics />
      </body>
    </html>
  );
}
