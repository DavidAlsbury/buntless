import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  DM_Sans,
  Fraunces,
  JetBrains_Mono,
} from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteUrl, SITE_NAME, SITE_TAGLINE, STUDIO_NAME } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} — Verified Startup & Builder Ranking League`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Vintage-ballpark verified startup and builder ranking league featuring flippable 5-Tool trading cards, live 30-check SEO & GEO grades, 48-hour build sprints, and Moneyball VC discovery.",
  applicationName: SITE_NAME,
  authors: [{ name: STUDIO_NAME, url: "https://yellowbrickfoundry.com" }],
  creator: STUDIO_NAME,
  publisher: STUDIO_NAME,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description:
      "Verified 0-100 5-Tool collector trading cards for real software builds, live 30-check SEO & GEO scanning, 48-hour Derby sprints, and Front Office Moneyball discovery.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Buntless — Vintage-Ballpark Verified Startup & Builder Ranking League",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${SITE_TAGLINE}`,
    description:
      "Flippable 5-Tool verified startup trading cards, live 30-check SEO & GEO grading, 48-hour build sprints, and Front Office VC discovery.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF6EE",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${barlowCondensed.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-cardstock min-h-screen antialiased selection:bg-[#1F4E3D] selection:text-[#FAF6EE]">
        <SiteHeader />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
