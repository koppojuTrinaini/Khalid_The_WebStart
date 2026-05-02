import type { Metadata } from "next";
import { Merriweather, Montserrat } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site-data";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  metadataBase: new URL("https://drkhalidhakeem.com"),
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    url: "https://drkhalidhakeem.com/",
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: SITE.logoUrl,
        width: 1200,
        height: 630,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    creator: "@kurhakeem",
    images: [SITE.logoUrl],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-US"
      className={`${montserrat.variable} ${merriweather.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-[#fafaf9] font-sans text-neutral-950 antialiased">{children}</body>
    </html>
  );
}
