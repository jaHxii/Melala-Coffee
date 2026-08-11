import type { Metadata } from 'next';
import GoogleMaps from '@/components/Location/GoogleMaps';
import ContactInfo from '@/components/Location/ContactInfo';
import ContactForm from '@/components/Location/ContactForm';
import HoursAndInfo from '@/components/Location/HoursAndInfo';
import { businessInfo } from '@/data/businessInfo';

export const metadata: Metadata = {
  title: "Location & Contact | Melala Coffee Wesen - Visit Us in Addis Ababa",
  description: "Visit Melala Coffee at Ararat-Kara Road, Wesen Area, Addis Ababa. Open daily 7 AM-10 PM. Call 091 160 91 57 for directions or orders. Google Maps, contact form & business hours.",
  keywords: [
    "Melala Coffee location",
    "Wesen coffee shop address",
    "Ararat-Kara Road coffee",
    "Addis Ababa coffee shop directions",
    "Melala Coffee contact",
    "coffee shop Yeka Sub-City",
    "Ethiopian coffee Wesen area",
    "business hours Melala Coffee",
    "contact Melala Coffee Addis Ababa",
    "coffee shop near me Wesen"
  ],
  openGraph: {
    title: "Visit Melala Coffee Wesen | Location & Contact",
    description: "Find us at Ararat-Kara Road, Wesen Area, Addis Ababa. Open daily 7 AM-10 PM. Call 091 160 91 57 for authentic Ethiopian coffee experience.",
    url: "https://melalacoffee.com/location",
    siteName: "Melala Coffee Wesen",
    images: [
      {
        url: "/gallery-outdoor-terrace.jpg",
        width: 1200,
        height: 630,
        alt: "Melala Coffee location in Wesen, Addis Ababa with outdoor terrace view",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visit Melala Coffee Wesen | Location & Contact",
    description: "Ararat-Kara Road, Wesen Area, Addis Ababa. Open daily 7 AM-10 PM. Call 091 160 91 57 for Ethiopian coffee.",
    images: ["/gallery-outdoor-terrace.jpg"],
  },
  alternates: {
    canonical: "https://melalacoffee.com/location",
  },
};

export default function LocationPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-primary-brown text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="heading-lg mb-4">
              Visit {businessInfo.name.english}
            </h1>
            <p className="text-xl text-cream-100 mb-2">
              {businessInfo.name.amharic}
            </p>
            <p className="text-lg text-cream-200">
              {businessInfo.description.tagline}
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map and Contact Info - Left Side */}
          <div className="lg:col-span-2 space-y-8">
            {/* Google Maps */}
            <section>
              <h2 className="heading-md text-primary-brown mb-6">Our Location</h2>
              <GoogleMaps className="w-full" />
            </section>

            {/* Contact Information */}
            <section>
              <h2 className="heading-md text-primary-brown mb-6">Contact Information</h2>
              <ContactInfo />
            </section>
          </div>

          {/* Contact Form and Hours - Right Side */}
          <div className="space-y-8">
            {/* Contact Form */}
            <section>
              <ContactForm />
            </section>

            {/* Hours and Additional Info */}
            <section>
              <HoursAndInfo />
            </section>
          </div>
        </div>

        {/* Call-to-Action Section */}
        <div className="mt-16 bg-gradient-to-r from-primary-brown to-accent-green text-white p-8 rounded-xl text-center">
          <h2 className="heading-md mb-4">Ready to Experience Ethiopian Coffee Culture?</h2>
          <p className="text-lg mb-6">
            Join us for an authentic coffee ceremony or simply grab your favorite drink to go.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`tel:${businessInfo.contact.phone}`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-brown font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
              Call {businessInfo.contact.displayPhone}
            </a>
            <a
              href="/menu"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-primary-brown transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
              View Our Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}