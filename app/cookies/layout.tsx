import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Cookie Policy | Raj Resort Patna',
  },
  description:
    'Read the Raj Resort Patna Cookie Policy and manage your consent preferences for a smooth, secure, and privacy-respecting browsing experience.',
  alternates: {
    canonical: 'https://www.rajresortpatna.com/cookies',
  },
  openGraph: {
    title: 'Cookie Policy | Raj Resort Patna',
    description:
      'Read the Raj Resort Patna Cookie Policy and manage your tracking preferences.',
    url: 'https://www.rajresortpatna.com/cookies',
    siteName: 'Raj Resort Patna',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.rajresortpatna.com/' },
          { name: 'Cookie Policy', url: 'https://www.rajresortpatna.com/cookies' },
        ]}
      />
      {children}
    </>
  );
}
