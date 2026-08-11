import type { Metadata } from 'next';
import HeroSection from "@/components/Hero/HeroSection";
import QuickInfoBar from "@/components/Common/QuickInfoBar";
import FeaturedServices from "@/components/Common/FeaturedServices";
import MenuHighlights from "@/components/Common/MenuHighlights";
import AboutPreview from "@/components/Common/AboutPreview";
import GoogleReviews from "@/components/Common/GoogleReviews";

export const metadata: Metadata = {
  title: "Melala Coffee Wesen | Authentic Ethiopian Coffee in Addis Ababa",
  description: "Experience traditional Ethiopian coffee culture at Melala Coffee in Wesen, Addis Ababa. Fresh coffee ceremonies, specialty drinks & community atmosphere. Open daily 7 AM - 10 PM.",
  keywords: [
    "Melala Coffee Wesen",
    "Ethiopian coffee Addis Ababa",
    "traditional coffee ceremony",
    "Wesen coffee shop",
    "authentic Ethiopian coffee",
    "coffee ceremony Addis Ababa",
    "specialty coffee Ethiopia",
    "community café Wesen",
    "jebena coffee ceremony",
    "Ethiopian coffee culture"
  ],
  openGraph: {
    title: "Melala Coffee Wesen | Authentic Ethiopian Coffee",
    description: "Experience traditional Ethiopian coffee culture in the heart of Wesen, Addis Ababa. Fresh coffee ceremonies, specialty drinks & welcoming community atmosphere.",
    url: "https://melalacoffee.com",
    siteName: "Melala Coffee Wesen",
    images: [
      {
        url: "/hero-coffee-ceremony.jpg",
        width: 1200,
        height: 630,
        alt: "Traditional Ethiopian coffee ceremony at Melala Coffee Wesen",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melala Coffee Wesen | Authentic Ethiopian Coffee",
    description: "Experience traditional Ethiopian coffee culture in Wesen, Addis Ababa. Fresh ceremonies, specialty drinks & community atmosphere.",
    images: ["/hero-coffee-ceremony.jpg"],
  },
  alternates: {
    canonical: "https://melalacoffee.com",
  },
};

export default function Home() {
  return (
    <div className="bg-background">
      {/* Hero Section */}
      <HeroSection />
      
      {/* Quick Info Bar */}
      <QuickInfoBar />
      
      {/* Featured Services */}
      <FeaturedServices />
      
      {/* Menu Highlights */}
      <MenuHighlights />
      
      {/* About Preview */}
      <AboutPreview />
      
      {/* Google Reviews */}
      <GoogleReviews />
    </div>
  );
}
