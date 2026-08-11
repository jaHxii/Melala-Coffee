import Script from 'next/script';
import { businessInfo } from '@/data/businessInfo';

interface StructuredDataProps {
  page?: 'home' | 'menu' | 'about' | 'location' | 'order';
}

export default function StructuredData({ page = 'home' }: StructuredDataProps) {
  // Base business schema
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": "https://melalacoffee.com/#restaurant",
    "name": businessInfo.name.english,
    "alternateName": businessInfo.name.amharic,
    "description": "Authentic Ethiopian coffee shop and café serving traditional coffee ceremonies, specialty drinks, and Ethiopian cuisine in Wesen, Addis Ababa.",
    "url": "https://melalacoffee.com",
    "logo": "https://melalacoffee.com/logo.png",
    "image": [
      "https://melalacoffee.com/hero-coffee-ceremony.jpg",
      "https://melalacoffee.com/gallery-interior-main.jpg",
      "https://melalacoffee.com/gallery-coffee-bar.jpg"
    ],
    "telephone": businessInfo.contact.phone,
    "email": businessInfo.contact.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": businessInfo.address.street,
      "addressLocality": businessInfo.address.area,
      "addressRegion": businessInfo.address.subcity,
      "addressCountry": "ET",
      "postalCode": "1000" // Generic Addis Ababa postal code
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "9.0417",
      "longitude": "38.7569"
    },
    "openingHours": [
      "Mo-Su 07:00-22:00"
    ],
    "servesCuisine": ["Ethiopian", "Coffee", "Café"],
    "priceRange": "$$",
    "currenciesAccepted": "ETB",
    "paymentAccepted": ["Cash", "Telebirr", "CBE"],
    "hasMenu": "https://melalacoffee.com/menu",
    "smokingPolicy": "https://schema.org/NoSmokingPolicy",
    "acceptsReservations": false,
    "menuType": "Coffee & Traditional Ethiopian Food",
    "keywords": "Ethiopian coffee, traditional coffee ceremony, jebena, Wesen, Addis Ababa, authentic Ethiopian cuisine",
    "sameAs": [
      "https://www.facebook.com/Melala-Cafe-and-Restaurant"
    ]
  };

  // Menu schema for menu page
  const menuSchema = page === 'menu' ? {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": "https://melalacoffee.com/menu#menu",
    "name": "Melala Coffee Menu",
    "description": "Authentic Ethiopian coffee and traditional cuisine menu",
    "inLanguage": "en",
    "menuAddOn": [
      {
        "@type": "MenuSection",
        "name": "Coffee & Espresso",
        "description": "Traditional Ethiopian coffee and modern espresso drinks",
        "hasMenuItem": [
          {
            "@type": "MenuItem",
            "name": "Traditional Coffee Ceremony",
            "description": "Full traditional Ethiopian coffee ceremony with jebena service",
            "offers": {
              "@type": "Offer",
              "price": "150",
              "priceCurrency": "ETB"
            }
          },
          {
            "@type": "MenuItem", 
            "name": "Ethiopian Single Origin",
            "description": "Fresh brewed single-origin Ethiopian coffee",
            "offers": {
              "@type": "Offer",
              "price": "45",
              "priceCurrency": "ETB"
            }
          }
        ]
      }
    ]
  } : null;

  // Organization schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://melalacoffee.com/#organization",
    "name": businessInfo.name.english,
    "alternateName": businessInfo.name.amharic,
    "url": "https://melalacoffee.com",
    "logo": "https://melalacoffee.com/logo.png",
    "description": "Authentic Ethiopian coffee shop preserving traditional coffee culture in Addis Ababa",
    "foundingLocation": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Wesen",
        "addressRegion": "Addis Ababa",
        "addressCountry": "ET"
      }
    },
    "areaServed": {
      "@type": "Place",
      "name": "Addis Ababa, Ethiopia"
    },
    "knowsAbout": [
      "Ethiopian Coffee",
      "Traditional Coffee Ceremony",
      "Jebena Coffee Service",
      "Ethiopian Cuisine",
      "Community Café"
    ]
  };

  // WebSite schema for SEO
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://melalacoffee.com/#website",
    "name": "Melala Coffee Wesen",
    "alternateName": businessInfo.name.amharic,
    "url": "https://melalacoffee.com",
    "description": "Official website of Melala Coffee Wesen - Authentic Ethiopian coffee in Addis Ababa",
    "publisher": {
      "@id": "https://melalacoffee.com/#organization"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://melalacoffee.com/menu?q={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "inLanguage": ["en", "am"]
  };

  // Combine schemas based on page
  const schemas: Record<string, unknown>[] = [businessSchema, organizationSchema, websiteSchema];
  if (menuSchema) {
    schemas.push(menuSchema);
  }

  const structuredDataScript = {
    __html: JSON.stringify({
      "@graph": schemas
    })
  };

  return (
    <Script
      id="structured-data"
      type="application/ld+json"
      dangerouslySetInnerHTML={structuredDataScript}
      strategy="afterInteractive"
    />
  );
}