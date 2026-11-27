import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Contact Raj Resort Patna | Wedding Bookings',
  },
  description:
    'Contact Raj Resort Patna to check wedding lawn and AC banquet hall availability. Call +91 7360800001 or WhatsApp our Patliputra desk to book your event.',
  keywords: [
    'Raj Resort Patna booking',
    'wedding venue in Patna contact',
    'marriage hall in Patna booking',
    'banquet hall enquiry Patna',
    'best wedding venue in Patna booking',
    'resort for marriage in Patna contact',
  ],
  alternates: {
    canonical: 'https://www.rajresortpatna.com/contact',
  },
  openGraph: {
    title: 'Contact Raj Resort Patna | Wedding Bookings',
    description:
      'Inquire about wedding lawn availability and booking dates at Raj Resort Patna. 24/7 reception desk at Kurji Mor, Patliputra, Patna.',
    url: 'https://www.rajresortpatna.com/contact',
    siteName: 'Raj Resort Patna',
    images: [
      {
        url: 'https://www.rajresortpatna.com/images/dedicated-pages/ContactReceptionHero.webp',
        width: 1200,
        height: 630,
        alt: 'Raj Resort Patna - Wedding Venue & Banquet Hall Reception Desk',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Raj Resort Patna | Wedding Bookings',
    description:
      'Inquire about wedding lawn availability and booking dates at Raj Resort Patna. 24/7 reception desk at Kurji Mor, Patliputra, Patna.',
    images: ['https://www.rajresortpatna.com/images/dedicated-pages/ContactReceptionHero.webp'],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.rajresortpatna.com/' },
          { name: 'Contact Reception & Booking', url: 'https://www.rajresortpatna.com/contact' },
        ]}
      />
      {children}
    </>
  );
}
