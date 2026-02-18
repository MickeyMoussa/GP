import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "./providers";
import GlobalBackground from "@/components/GlobalBackground";

export const metadata: Metadata = {
  title: "Gaming+",
  description:
    "انضم إلى Gaming+ - الحدث الاحترافي الأول من نوعه للألعاب الإلكترونية في المملكة العربية السعودية. مؤتمرات، بطولات، ورش عمل في صناعة الألعاب.",
  keywords: [
    "ألعاب",
    "Gaming",
    "Saudi Arabia",
    "المملكة العربية السعودية",
    "مؤتمر الألعاب",
    "بطولة",
    "esports",
    "gaming conference",
    "الظهران",
  ],
  authors: [{ name: "Gaming+ Team" }],
  creator: "Gaming+ KFUPM",
  publisher: "Gaming+ KFUPM",
  metadataBase: new URL("https://gamingplus.gg"),
  alternates: { languages: { ar: "/ar", en: "/en" } },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://gamingplus.gg",
    title: "Gaming+",
    description:
      "انضم إلى Gaming+ - الحدث الاحترافي الأول من نوعه للألعاب الإلكترونية في المملكة العربية السعودية",
    siteName: "Gaming+",
    images: [{ url: "/gaming-plus-kfupm-logo-bg.png", width: 1200, height: 630, alt: "Gaming+ Event Logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaming+",
    description:
      "انضم إلى Gaming+ - الحدث الاحترافي الأول من نوعه للألعاب الإلكترونية في المملكة العربية السعودية",
    images: ["/gaming-plus-kfupm-logo-bg.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: "_HAgSjl-gFJy7c_SbQhH-zZfjBZ3eKO5YHq2hcWkQ2w" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "Gaming+",
    description: "الحدث الاحترافي الأول من نوعه للألعاب الإلكترونية في المملكة العربية السعودية",
    startDate: "2025-12-01T09:00:00+03:00",
    endDate: "2025-12-03T18:00:00+03:00",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "جامعة الملك فهد للبترول والمعادن",
      address: {
        "@type": "PostalAddress",
        streetAddress: "KFUPM",
        addressLocality: "الظهران",
        addressRegion: "المنطقة الشرقية",
        addressCountry: "SA",
      },
    },
    image: ["https://gamingplus.gg/gaming-plus-kfupm-logo-bg.png"],
    organizer: { "@type": "Organization", name: "Gaming+ KFUPM", url: "https://gamingplus.gg" },
  };

  return (
    <html lang="ar" dir="rtl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <meta name="google" content="notranslate" />
      </head>
      <body
        suppressHydrationWarning
        className="antialiased font-sinter"
        style={{ fontFamily: '"Sinter", "KOSans", "Mokhtar", system-ui, sans-serif' }}
      >
        <GlobalBackground />
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
