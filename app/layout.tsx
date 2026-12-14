import type { Metadata, Viewport } from "next";
import { HotelSchema } from "@/components/HotelSchema";
import { asset } from "@/lib/asset";
import { content } from "@/lib/content";
import { images } from "@/lib/images";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#141312",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kingofscoot123-png.github.io/hamalon";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: content.meta.title,
  description: content.meta.description,
  openGraph: {
    title: content.meta.title,
    description: content.meta.description,
    url: siteUrl,
    locale: "he_IL",
    type: "website",
    images: [{ url: images.og, width: 1200, height: 630, alt: `${content.brand} — חצר ואור ערב` }],
  },
  twitter: {
    card: "summary_large_image",
    title: content.meta.title,
    description: content.meta.description,
    images: [images.og],
  },
  alternates: { canonical: "/" },
  icons: { icon: asset("/favicon.svg") },
};

const GOOGLE_FONTS =
  "https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Heebo:wght@300;400;500;600&display=swap";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl" style={{ fontFamily: "Heebo, Arial, sans-serif" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={GOOGLE_FONTS} />
      </head>
      <body className="antialiased bg-[#141312] text-[#f3ebe0]">
        <HotelSchema />
        {children}
      </body>
    </html>
  );
}