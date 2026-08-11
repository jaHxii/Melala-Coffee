'use client';

import { businessInfo, nearbyLandmarks } from '../../data/businessInfo';

interface ContactInfoProps {
  className?: string;
}

export default function ContactInfo({ className = '' }: ContactInfoProps) {
  const { name, address, contact } = businessInfo;

  const handlePhoneClick = () => {
    window.location.href = `tel:${contact.phone}`;
  };

  const handleEmailClick = () => {
    window.location.href = `mailto:${contact.email}`;
  };

  return (
    <div className={`space-y-6 ${className}`} data-section="contact-info">
      {/* Business Name and Address */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 p-2 bg-primary-brown text-white rounded-lg">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="heading-sm text-primary-brown mb-2">
              {name.english}
            </h3>
            <p className="text-text-light text-sm mb-1">
              {name.amharic}
            </p>
            <address className="not-italic text-text-dark">
              <div className="space-y-1">
                <p>{address.street}</p>
                <p>{address.area}, {address.subcity}</p>
                <p>{address.city}, {address.country}</p>
              </div>
            </address>
            <p className="text-text-light text-sm mt-2">
              Google Maps Code: {address.coordinates}
            </p>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 className="heading-sm text-primary-brown mb-4">Contact Us</h3>
        
        <div className="space-y-4">
          {/* Phone */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 p-2 bg-accent-green text-white rounded-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-medium text-text-dark">Phone</p>
              <button
                onClick={handlePhoneClick}
                className="text-accent-green hover:text-primary-brown transition-colors font-medium text-lg"
                aria-label={`Call ${contact.displayPhone}`}
              >
                {contact.displayPhone}
              </button>
              <p className="text-text-light text-sm">Tap to call</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0 p-2 bg-accent-gold text-primary-brown rounded-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-medium text-text-dark">Email</p>
              <button
                onClick={handleEmailClick}
                className="text-accent-green hover:text-primary-brown transition-colors font-medium"
                aria-label={`Email ${contact.email}`}
              >
                {contact.email}
              </button>
              <p className="text-text-light text-sm">Send us a message</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 p-2 bg-primary-brown text-white rounded-lg">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-medium text-text-dark mb-2">Follow Us</p>
              <div className="flex flex-wrap gap-2">
                {contact.social.facebook && (
                  <a
                    href={`https://facebook.com/${contact.social.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </a>
                )}
                {contact.social.instagram && (
                  <a
                    href={`https://instagram.com/${contact.social.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 bg-pink-600 text-white text-sm rounded-full hover:bg-pink-700 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.621 5.367 11.988 11.988 11.988s11.987-5.367 11.987-11.988C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.596-3.205-1.529l1.703-1.703c.389.389.925.63 1.502.63.577 0 1.113-.241 1.502-.63.389-.389.63-.925.63-1.502 0-.577-.241-1.113-.63-1.502-.389-.389-.925-.63-1.502-.63-.577 0-1.113.241-1.502.63l-1.703-1.703c.757-.933 1.908-1.529 3.205-1.529 2.288 0 4.141 1.853 4.141 4.141s-1.853 4.141-4.141 4.141z"/>
                    </svg>
                    Instagram
                  </a>
                )}
                {contact.social.telegram && (
                  <a
                    href={`https://t.me/${contact.social.telegram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500 text-white text-sm rounded-full hover:bg-blue-600 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                    Telegram
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Landmarks and Directions */}
      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
        <h3 className="heading-sm text-primary-brown mb-4">Finding Us</h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-text-dark mb-2">Nearby Landmarks</h4>
            <ul className="space-y-1">
              {nearbyLandmarks.map((landmark, index) => (
                <li key={index} className="flex items-start gap-2 text-text-dark">
                  <svg className="w-4 h-4 mt-0.5 text-accent-green flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {landmark}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-text-dark mb-2">Public Transport</h4>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-accent-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                  <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z" />
                </svg>
                <div>
                  <p className="text-text-dark font-medium">Blue Donkey (Bajaj)</p>
                  <p className="text-text-light text-sm">Available throughout Wesen area</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <svg className="w-4 h-4 mt-0.5 text-accent-gold flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="text-text-dark font-medium">Local Mini-bus</p>
                  <p className="text-text-light text-sm">Routes passing through Ararat-Kara Road</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}