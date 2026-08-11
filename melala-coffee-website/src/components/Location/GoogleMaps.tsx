'use client';

import Image from 'next/image';
import { mapCoordinates, businessInfo } from '../../data/businessInfo';

interface GoogleMapsProps {
  className?: string;
}

export default function GoogleMaps({ className = '' }: GoogleMapsProps) {
  const { latitude, longitude } = mapCoordinates;
  const businessName = businessInfo.name.english;
  const address = businessInfo.address.full;

  // Google Maps Embed URL with custom styling and marker
  const mapEmbedUrl = `https://www.google.com/maps/embed/v1/place?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'demo-key'}&q=${encodeURIComponent(address)}&center=${latitude},${longitude}&zoom=16&maptype=roadmap`;
  
  // Navigation URL for opening in Google Maps app
  const navigationUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

  return (
    <div className={`relative ${className}`}>
      {/* Interactive Google Map */}
      <div className="relative w-full h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden shadow-lg border border-gray-200">
        <iframe
          src={mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Location of ${businessName}`}
          aria-label={`Interactive map showing the location of ${businessName} at ${address}`}
        />
        
        {/* Navigation overlay button */}
        <div className="absolute top-4 right-4">
          <a
            href={navigationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-gray-50 text-primary-brown px-3 py-2 rounded-lg shadow-md border transition-colors duration-200 text-sm font-medium flex items-center gap-2"
            aria-label={`Get directions to ${businessName}`}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Directions
          </a>
        </div>
      </div>

      {/* Fallback static map for accessibility and slow connections */}
      <div className="sr-only">
        <Image
          src={`https://maps.googleapis.com/maps/api/staticmap?center=${latitude},${longitude}&zoom=16&size=400x300&maptype=roadmap&markers=color:brown%7Clabel:M%7C${latitude},${longitude}&key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'demo-key'}`}
          alt={`Static map showing ${businessName} location at ${address}`}
          width={400}
          height={300}
          className="w-full h-auto rounded-lg"
          loading="lazy"
          quality={80}
          unoptimized={true} // Static maps API doesn't support Next.js optimization
        />
        <p className="mt-2 text-sm text-gray-600">
          If you cannot see the interactive map above, our location is: {address}
        </p>
      </div>

      {/* Address and coordinates info */}
      <div className="mt-4 p-4 bg-secondary-cream rounded-lg">
        <h3 className="font-semibold text-primary-brown mb-2">Location Details</h3>
        <p className="text-text-dark mb-1">{address}</p>
        <p className="text-text-light text-sm">Coordinates: {businessInfo.address.coordinates}</p>
        
        {/* Quick action buttons */}
        <div className="flex flex-wrap gap-2 mt-3">
          <a
            href={navigationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary-brown text-white text-sm font-medium rounded-md hover:bg-opacity-90 transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            Open in Maps
          </a>
          
          <button
            onClick={() => navigator.clipboard.writeText(address)}
            className="inline-flex items-center gap-2 px-4 py-2 border border-primary-brown text-primary-brown text-sm font-medium rounded-md hover:bg-primary-brown hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" />
              <path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5zM15 11.586l-3-3a1 1 0 00-1.414 0L8 11.172V9a1 1 0 00-2 0v4.586l2.293-2.293A1 1 0 009.707 10L13 13.293a1 1 0 001.414-1.414L11.586 9H13a1 1 0 000-2z" />
            </svg>
            Copy Address
          </button>
        </div>
      </div>
    </div>
  );
}