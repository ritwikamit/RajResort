import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Raj Resort Location & Directions | Patna',
  },
  description:
    'Find directions and map to Raj Resort near Gate No. 62, Kurji Mor, Patliputra, Patna. Easy access via Ganga Marine Drive, Patliputra Station, and Airport.',
  keywords: [
    'resort near Kurjee Mor Patna',
    'resort near P&M Mall Patna',
    'wedding venue near Kurjee Mor Patna',
    'resort in Patna Bihar',
    'wedding venue in Patna Bihar',
    'marriage hall in Patna Bihar',
    'Raj Resort Patna location',
    'resort near Kurji Mor Patliputra',
  ],
  alternates: {
    canonical: 'https://www.rajresortpatna.com/location',
  },
  openGraph: {
    title: 'Raj Resort Location & Directions | Patna',
    description:
      'Map & directions to Raj Resort Patna near Kurjee Mor & P&M Mall, Patliputra. Convenient riverfront access via Ganga Marine Drive.',
    url: 'https://www.rajresortpatna.com/location',
    siteName: 'Raj Resort Patna',
    images: [
      {
        url: 'https://www.rajresortpatna.com/images/dedicated-pages/Location&mapsHero.webp',
        width: 1200,
        height: 630,
        alt: 'Raj Resort Patna - Location Map near Kurjee Mor and P&M Mall Patliputra',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raj Resort Location & Directions | Patna',
    description:
      'Map & directions to Raj Resort Patna near Kurjee Mor & P&M Mall, Patliputra. Convenient riverfront access via Ganga Marine Drive.',
    images: ['https://www.rajresortpatna.com/images/dedicated-pages/Location&mapsHero.webp'],
  },
};

export default function LocationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.rajresortpatna.com/' },
          { name: 'Location & Route Directions', url: 'https://www.rajresortpatna.com/location' },
        ]}
      />
      {children}
    </>
  );
}
