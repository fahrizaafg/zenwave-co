import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "./(components)/layout/Navbar";
import { Footer } from "./(components)/layout/Footer";
import { BottomNav } from "./(components)/layout/BottomNav";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Zenwave Co | Urban Streetwear Label",
    template: "%s | Zenwave Co",
  },
  description: "Minimal Vibes, Maximum Impact. Stay in the Wave. Premium streetwear designed in Indonesia.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://zenwave.co"),
  openGraph: {
    title: "Zenwave Co | Urban Streetwear Label",
    description: "Minimal Vibes, Maximum Impact. Stay in the Wave.",
    url: "https://zenwave.co",
    siteName: "Zenwave Co",
    images: [
      {
        url: "/og-image.jpg", // Make sure to add an OG image to public folder or use a dynamic one
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zenwave Co | Urban Streetwear Label",
    description: "Minimal Vibes, Maximum Impact. Stay in the Wave.",
    creator: "@zenwave_co",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased bg-background text-foreground font-sans`}
      >
        <Navbar />
        <main className="min-h-screen pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
