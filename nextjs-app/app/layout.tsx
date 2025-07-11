import type { Metadata } from "next";
import { Geist, Geist_Mono, Cairo } from "next/font/google";
import "./globals.css";
import "@fontsource-variable/cairo";
import { Analytics } from "@vercel/analytics/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Cairo font is imported from @fontsource-variable/cairo
// It will be available as a web font

export const metadata: Metadata = {
  title: "Gaming Plus",
  description: "الحدث الاحترافي الأول من نوعه في المملكة",
  icons: {
    icon: '/GamingICON.jpg', // or '/favicon.png'
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cairo.variable} antialiased font-cairo`}
      >
        {children}
        <Analytics></Analytics>
      </body>
    </html>
  );
}
