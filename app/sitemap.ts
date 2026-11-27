import { MetadataRoute } from 'next';

const LAST_MODIFIED = new Date('2026-11-27');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rajresortpatna.com';

  return [
    { url: `${baseUrl}/`, lastModified: LAST_MODIFIED, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/weddings`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/facilities`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/wedding-venue-in-patna`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/banquet-hall-in-patna`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/birthday-party-venue-patna`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/corporate-event-venue-patna`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/rooms-and-accommodation`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/gallery`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/location`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/feedback`, lastModified: LAST_MODIFIED, changeFrequency: 'weekly', priority: 0.75 },
    { url: `${baseUrl}/cookies`, lastModified: LAST_MODIFIED, changeFrequency: 'yearly', priority: 0.3 },
  ];
}
