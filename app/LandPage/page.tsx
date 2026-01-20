import type { Metadata } from 'next';
import LandingPageClient from '../../components/LandingPageClient';

export const metadata: Metadata = {
  title: 'Gaming+ - Landing Page',
  description:
    'انضم إلى Gaming+ - اكتشف البطولات، ورش العمل، والمؤتمرات في صناعة الألعاب الإلكترونية.',
  alternates: {
    canonical: 'https://gamingplus.gg/LandPage',
  },
};

export default function LandingPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: 'Gaming+',
    description: 'الحدث الاحترافي الأول من نوعه للألعاب الإلكترونية في المملكة العربية السعودية',
    startDate: '2025-12-01T09:00:00+03:00',
    endDate: '2025-12-03T18:00:00+03:00',
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: 'جامعة الملك فهد للبترول والمعادن',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'KFUPM',
        addressLocality: 'الظهران',
        addressRegion: 'المنطقة الشرقية',
        postalCode: '31261',
        addressCountry: 'SA',
      },
    },
    image: ['https://gamingplus.gg/gaming-plus-kfupm-logo-bg.png'],
    organizer: { '@type': 'Organization', name: 'Gaming+ KFUPM', url: 'https://gamingplus.gg' },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'SAR',
      availability: 'https://schema.org/InStock',
      url: 'https://gamingplus.gg/LandPage',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <LandingPageClient />
    </>
  );
}
