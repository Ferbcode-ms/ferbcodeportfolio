import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Funnel_Display, Space_Grotesk } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import { getSiteUrl, SITE_BRAND } from "@/lib/seo";
import "./globals.css";

const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-funnel-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_BRAND} — Custom Website Design & Next.js Development Agency`,
    template: `%s | ${SITE_BRAND}`,
  },
  description:
    "Ferbcode is a custom website design and Next.js development agency building fast, conversion-focused websites for US med spas, fitness coaches, home improvement, and service businesses.",
  keywords: [
    "custom website design agency",
    "premium website design",
    "Next.js development services",
    "med spa website design",
    "fitness website design",
    "service business website design",
    "professional web design services",
  ],
  authors: [{ name: SITE_BRAND, url: siteUrl }],
  creator: SITE_BRAND,
  publisher: SITE_BRAND,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: SITE_BRAND,
    title: `${SITE_BRAND} — Custom Website Design & Next.js Development Agency`,
    description:
      "Custom website design and Next.js engineering for US med spas, fitness coaches, home improvement, and service businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_BRAND} — Custom Website Design & Next.js Development Agency`,
    description:
      "Custom website design and Next.js engineering for US med spas, fitness coaches, home improvement, and service businesses.",
  },
};

export const viewport: Viewport = {
  themeColor: "#2261e9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full bg-[#2261e9] ${funnelDisplay.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-full bg-[#2261e9] text-[#fbfbf8] overflow-x-hidden">
        <Suspense fallback={null}>
          <SmoothScroll />
          <PageTransition />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
