import type { Metadata, Viewport } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://healthy-living.pazi.dev";

export const metadata: Metadata = {
  title: {
    default: "Healthy Living — Your Health Is Your Wealth",
    template: "%s · Healthy Living",
  },
  description:
    "Premium everyday wellness essentials from Healthy Living Kenya. Shea butter body creams, moisturizing shampoos, baby oils, SPF 50 sunscreen, lip balms and sanitary pads — delivered across Kenya. Your health is your wealth.",
  keywords: [
    "Healthy Living",
    "shea butter cream",
    "Kenya skincare",
    "Nairobi wellness",
    "SPF 50 sunscreen",
    "baby body oil",
    "lip balm",
    "sanitary pads",
    "moisturizing shampoo",
  ],
  authors: [{ name: "Healthy Living" }],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Healthy Living — Your Health Is Your Wealth",
    description:
      "Everyday essentials crafted to nourish, protect and enhance your lifestyle. Shop premium body, hair, lip and sun care from Kenya.",
    url: SITE_URL,
    siteName: "Healthy Living",
    type: "website",
    locale: "en_KE",
    images: [{ url: "/products/shea-butter-vanilla/poster.webp", width: 342, height: 900, alt: "Healthy Living — Shea Butter Body Cream" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Healthy Living — Your Health Is Your Wealth",
    description: "Premium everyday wellness essentials, delivered across Kenya.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080B10",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${sora.variable} ${inter.variable} antialiased bg-background text-foreground grain`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
