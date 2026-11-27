import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Banquet Hall & Event Facilities in Patna | Raj Resort',
  },
  description:
    'Explore Shahi Darbar AC banquet hall, Ganga River-view dining, 25+ guest rooms, 400+ car parking, and generator backup at Raj Resort Patna. Plan your event.',
  keywords: [
    'banquet hall in Patna',
    'banquet hall in Patna Bihar',
    'function hall in Patna',
    'event venue in Patna',
    'event venue in Patna Bihar',
    'party venue in Patna',
    'family function venue in Patna',
    'AC banquet hall in Patna',
    'best resort in Patna',
    'birthday party venue in Patna',
  ],
  alternates: {
    canonical: 'https://www.rajresortpatna.com/facilities',
  },
  openGraph: {
    title: 'Banquet Hall & Event Facilities in Patna | Raj Resort',
    description:
      'Shahi Darbar AC banquet hall in Patna, party venue & family function spaces across 3.5 acres. 400+ car parking, Ganga River-view dining, and generator backup.',
    url: 'https://www.rajresortpatna.com/facilities',
    siteName: 'Raj Resort Patna',
    images: [
      {
        url: 'https://www.rajresortpatna.com/images/dedicated-pages/Venue&FacilitiesHero.webp',
        width: 1200,
        height: 630,
        alt: 'Raj Resort Patna - AC Banquet Hall, Function Hall & Event Venue in Patna',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Banquet Hall & Event Facilities in Patna | Raj Resort',
    description:
      'Shahi Darbar AC banquet hall in Patna, party venue & family function spaces across 3.5 acres. 400+ car parking, Ganga River-view dining, and generator backup.',
    images: ['https://www.rajresortpatna.com/images/dedicated-pages/Venue&FacilitiesHero.webp'],
  },
};

export default function FacilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.rajresortpatna.com/' },
          { name: 'Venue Facilities & Infrastructure', url: 'https://www.rajresortpatna.com/facilities' },
        ]}
      />
      {children}
    </>
  );
}
