import type { Metadata } from 'next';
import { BreadcrumbSchema } from '@/components/BreadcrumbSchema';
import { ServiceLandingPage } from '@/components/ServiceLandingPage';
import { SERVICE_PAGES } from '@/data/service-pages';

const config = SERVICE_PAGES['corporate-event-venue-patna'];

export const metadata: Metadata = {
  title: { absolute: config.title },
  description: config.description,
  alternates: { canonical: `https://www.rajresortpatna.com/${config.slug}` },
  openGraph: {
    title: config.title,
    description: config.description,
    url: `https://www.rajresortpatna.com/${config.slug}`,
    siteName: 'Raj Resort Patna',
    images: [{ url: `https://www.rajresortpatna.com${config.heroImage}`, width: 1200, height: 630, alt: config.heroAlt }],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Page() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: 'https://www.rajresortpatna.com/' },
          { name: config.breadcrumbName, url: `https://www.rajresortpatna.com/${config.slug}` },
        ]}
      />
      <ServiceLandingPage config={config} />
    </>
  );
}
