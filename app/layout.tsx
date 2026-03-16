import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://signals.yipitdata.com/hub";

export const metadata: Metadata = {
  title: {
    default: "Signals | Private AI & Software Market Intelligence",
    template: "%s | Signals by YipitData",
  },
  description:
    "Proprietary data and research on how private AI and software companies are actually performing. Powered by real spend behavior tracked by YipitData.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Signals by YipitData",
    title: "Signals | Private AI & Software Market Intelligence",
    description:
      "Proprietary data and research on how private AI and software companies are actually performing.",
    images: [
      {
        url: "/og?title=Signals&subtitle=Private%20AI%20%26%20Software%20Market%20Intelligence",
        width: 1200,
        height: 630,
        alt: "Signals by YipitData",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Signals | Private AI & Software Market Intelligence",
    description:
      "Proprietary data and research on how private AI and software companies are actually performing.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-[calc(100vh-160px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
