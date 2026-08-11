import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import StructuredData from "@/components/SEO/StructuredData";
import ImagePreloader from "@/components/Common/ImagePreloader";
import PerformanceMonitor from "@/components/Common/PerformanceMonitor";
import GoogleAnalytics from "@/components/Analytics/GoogleAnalytics";
import GoogleMyBusiness from "@/components/Analytics/GoogleMyBusiness";
import FloatingChat from "@/components/Common/FloatingChat";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Melala Coffee Wesen | Authentic Ethiopian Coffee in Addis Ababa",
  description: "Experience authentic Ethiopian coffee culture at Melala Coffee Wesen. Traditional coffee ceremonies, specialty drinks, and community atmosphere in the heart of Wesen, Addis Ababa.",
  keywords: [
    "Ethiopian coffee",
    "Melala Coffee",
    "Wesen coffee shop",
    "Addis Ababa coffee",
    "traditional coffee ceremony",
    "specialty coffee",
    "Ethiopian culture",
    "coffee shop near me",
    "jebena ceremony",
    "authentic Ethiopian coffee",
    "community café Addis Ababa",
    "Ethiopian coffee culture"
  ],
  authors: [{ name: "Melala Coffee Wesen" }],
  openGraph: {
    title: "Melala Coffee Wesen | Authentic Ethiopian Coffee",
    description: "Experience authentic Ethiopian coffee culture at Melala Coffee Wesen in Addis Ababa.",
    url: "https://melalacoffee.com",
    siteName: "Melala Coffee Wesen",
    images: [
      {
        url: "/hero-coffee-ceremony.jpg",
        width: 1200,
        height: 630,
        alt: "Melala Coffee Wesen - Authentic Ethiopian Coffee",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melala Coffee Wesen | Authentic Ethiopian Coffee",
    description: "Experience authentic Ethiopian coffee culture in the heart of Wesen, Addis Ababa.",
    images: ["/hero-coffee-ceremony.jpg"],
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
  verification: {
    google: "google-site-verification-placeholder",
  },
  category: "Restaurant",
  applicationName: "Melala Coffee Wesen",
  referrer: "origin-when-cross-origin",
  creator: "Melala Coffee Wesen",
  publisher: "Melala Coffee Wesen",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://melalacoffee.com"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "am-ET": "/am-ET"
    }
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/* Skip to main content link for keyboard navigation */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[60] bg-primary-brown text-white px-4 py-2 rounded-md font-medium"
          aria-label="Skip to main content"
        >
          Skip to main content
        </a>
        
        <Suspense fallback={null}>
          <GoogleAnalytics />
        </Suspense>
        <GoogleMyBusiness />
        <StructuredData />
        <ImagePreloader 
          images={[
            '/hero-coffee-ceremony.jpg',
            '/gallery-interior-main.jpg',
            '/gallery-coffee-bar.jpg',
            '/gallery-outdoor-terrace.jpg',
            '/gallery-seating-area.jpg'
          ]} 
          priority={true}
          formats={['webp', 'avif', 'jpeg']}
        />
        <PerformanceMonitor 
          criticalImages={[
            '/hero-coffee-ceremony.jpg',
            '/gallery-interior-main.jpg'
          ]}
          enableWebVitals={true}
        />
        <Header />
        <main id="main-content" className="flex-1" role="main">
          {children}
        </main>
        <Footer />
        <FloatingChat />
      </body>
    </html>
  );
}
