import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';

export const metadata: Metadata = {
  title: {
    absolute: 'Wedding Venue Gallery | Raj Resort Patna',
  },
  description:
    'View real photos and wedding reels of open celebration lawns, floral walkways, mandap stages, and AC banquet halls at Raj Resort Patna near Kurji Mor.',
  keywords: [
    'wedding lawn photos Patna',
    'marriage hall in Patna photos',
    'banquet hall in Patna pictures',
    'wedding venue in Patna gallery',
    'Raj Resort Patna photos',
    'marriage lawn pictures Patna',
  ],
  alternates: {
    canonical: 'https://www.rajresortpatna.com/gallery',
  },
  openGraph: {
    title: 'Wedding Venue Gallery | Raj Resort Patna',
    description:
      'Real wedding moments, viral reels, and celebration photographs from Raj Resort Patna near Kurjee Mor, Patliputra.',
    url: 'https://www.rajresortpatna.com/gallery',
    siteName: 'Raj Resort Patna',
    images: [
      {
        url: 'https://www.rajresortpatna.com/images/dedicated-pages/GallaryHero.webp',
        width: 1200,
        height: 630,
        alt: 'Raj Resort Patna - Celebration Photo and Video Gallery of Wedding Lawns',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wedding Venue Gallery | Raj Resort Patna',
    description:
      'Real wedding moments, viral reels, and celebration photographs from Raj Resort Patna near Kurjee Mor, Patliputra.',
    images: ['https://www.rajresortpatna.com/images/dedicated-pages/GallaryHero.webp'],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.rajresortpatna.com/' },
          { name: 'Photo & Video Gallery', url: 'https://www.rajresortpatna.com/gallery' },
        ]}
      />
      {children}
    </>
  );
}
