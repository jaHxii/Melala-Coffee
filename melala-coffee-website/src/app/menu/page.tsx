import type { Metadata } from 'next';
import MenuPageClient from './menu-client';

export const metadata: Metadata = {
  title: "Our Menu | Melala Coffee Wesen - Authentic Ethiopian Coffee & Cuisine",
  description: "Explore our authentic Ethiopian coffee menu featuring traditional coffee ceremonies, specialty drinks, light meals & traditional snacks. Fresh daily in Wesen, Addis Ababa. Call 091 160 91 57 to order ahead.",
  keywords: [
    "Ethiopian coffee menu",
    "Melala Coffee menu",
    "Wesen coffee shop menu",
    "Ethiopian cuisine Addis Ababa",
    "traditional coffee ceremony",
    "jebena coffee service",
    "specialty coffee drinks",
    "Ethiopian breakfast menu",
    "coffee prices Addis Ababa",
    "order ahead coffee Wesen"
  ],
  openGraph: {
    title: "Our Menu | Melala Coffee Wesen",
    description: "Explore our authentic Ethiopian coffee menu and traditional cuisine. Fresh coffee ceremonies, specialty drinks & meals in Wesen, Addis Ababa.",
    url: "https://melalacoffee.com/menu",
    siteName: "Melala Coffee Wesen",
    images: [
      {
        url: "/gallery-coffee-bar.jpg",
        width: 1200,
        height: 630,
        alt: "Melala Coffee menu featuring traditional Ethiopian coffee and cuisine",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Menu | Melala Coffee Wesen",
    description: "Authentic Ethiopian coffee menu & traditional cuisine in Wesen, Addis Ababa. Order ahead: 091 160 91 57",
    images: ["/gallery-coffee-bar.jpg"],
  },
  alternates: {
    canonical: "https://melalacoffee.com/menu",
  },
};

export default function MenuPage() {
  return <MenuPageClient />;
}