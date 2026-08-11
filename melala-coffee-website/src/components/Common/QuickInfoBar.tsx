'use client';

import Link from 'next/link';
import { FaMapMarkerAlt, FaPhone, FaClock } from 'react-icons/fa';
import { businessInfo, getCurrentStatus } from '@/data/businessInfo';

const QuickInfoBar = () => {
  const status = getCurrentStatus();

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Location Card */}
          <Link 
            href="/location"
            className="card p-6 text-center hover:shadow-lg transition-all duration-300 group cursor-pointer"
            aria-label="View our location"
          >
            <div className="flex justify-center mb-3">
              <FaMapMarkerAlt 
                className="w-8 h-8 text-primary-brown group-hover:text-accent-green transition-colors" 
                aria-hidden="true"
              />
            </div>
            <h3 className="font-semibold text-lg mb-2 group-hover:text-accent-green transition-colors">
              Location
            </h3>
            <p className="text-text-light">{businessInfo.address.area}</p>
            <p className="text-text-light">{businessInfo.address.city}</p>
            <p className="text-sm text-accent-green mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Get Directions →
            </p>
          </Link>
          
          {/* Contact Card */}
          <div className="card p-6 text-center">
            <div className="flex justify-center mb-3">
              <FaPhone 
                className="w-8 h-8 text-primary-brown" 
                aria-hidden="true"
              />
            </div>
            <h3 className="font-semibold text-lg mb-2">Contact</h3>
            <a 
              href={`tel:${businessInfo.contact.phone}`}
              className="text-primary-brown hover:text-accent-green transition-colors text-lg font-medium block py-2 px-4 rounded-lg hover:bg-accent-green/10"
              aria-label="Call Melala Coffee"
            >
              {businessInfo.contact.displayPhone}
            </a>
            <p className="text-sm text-text-light mt-1">
              Tap to call
            </p>
          </div>
          
          {/* Hours Card */}
          <div className="card p-6 text-center">
            <div className="flex justify-center mb-3">
              <FaClock 
                className="w-8 h-8 text-primary-brown" 
                aria-hidden="true"
              />
            </div>
            <h3 className="font-semibold text-lg mb-2">Hours</h3>
            <p className="text-text-light mb-2">Daily 7:00 AM – 10:00 PM</p>
            <span 
              className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                status.isOpen 
                  ? 'bg-accent-green text-white' 
                  : 'bg-gray-200 text-text-dark'
              }`}
              aria-label={`We are currently ${status.status.toLowerCase()}`}
            >
              {status.status}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickInfoBar;