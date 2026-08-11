'use client';

import { useState } from 'react';
import Link from 'next/link';
import { businessInfo } from '@/data/businessInfo';
import { trackEvent, trackPhoneCall } from '@/lib/analytics';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleNavigationClick = (page: string, location: string) => {
    trackEvent('navigation_click', 'navigation', `${page}_from_${location}`, 1, {
      page_destination: page,
      click_location: location,
      business_location: 'Wesen, Addis Ababa'
    });
  };

  const handlePhoneClick = (location: string) => {
    trackPhoneCall(businessInfo.contact.phone, location);
  };

  const navigationItems = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
    { href: '/about', label: 'About Us' },
    { href: '/location', label: 'Location' },
    { href: '/order', label: 'Order Ahead' },
  ];

  return (
    <header className="bg-primary-brown text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo Area */}
          <div className="flex-shrink-0">
            <Link 
              href="/" 
              className="flex flex-col focus:outline-none focus:ring-2 focus:ring-accent-gold rounded-md p-1"
              aria-label="Melala Coffee Wesen - Home"
            >
              <div className="flex items-center space-x-2">
                {/* Coffee Bean Icon */}
                <div className="w-8 h-8 bg-accent-gold rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-primary-brown rounded-full relative">
                    <div className="absolute inset-1 bg-accent-gold rounded-full"></div>
                  </div>
                </div>
                <div>
                  <h1 className="text-lg lg:text-xl font-bold leading-tight">
                    Melala Coffee
                  </h1>
                  <p className="ethiopic-text text-xs lg:text-sm opacity-90 leading-tight">
                    ሜላላ ቡና ወሰን
                  </p>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8" role="navigation" aria-label="Main navigation">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm lg:text-base font-medium hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:text-accent-gold focus:underline"
                onClick={() => {
                  handleNavigationClick(item.label.toLowerCase().replace(' ', '_'), 'desktop_header');
                  closeMenu();
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact Info & CTA - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Phone Number */}
            <a
              href={`tel:${businessInfo.contact.phone}`}
              className="text-sm font-medium hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:text-accent-gold focus:underline"
              aria-label={`Call us at ${businessInfo.contact.displayPhone}`}
              onClick={() => handlePhoneClick('desktop_header')}
            >
              📞 {businessInfo.contact.displayPhone}
            </a>

            {/* Order Now CTA */}
            <Link
              href="/order"
              className="bg-accent-green hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-gold"
              onClick={() => handleNavigationClick('order_ahead', 'desktop_header_cta')}
            >
              Order Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex flex-col items-center justify-center w-8 h-8 focus:outline-none focus:ring-2 focus:ring-accent-gold rounded-md"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
            <div className="relative w-6 h-6">
              <span
                className={`absolute left-0 top-1 w-6 h-0.5 bg-current transform transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-2.5 w-6 h-0.5 bg-current transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-4 w-6 h-0.5 bg-current transform transition-all duration-300 ease-in-out ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <div 
            className="md:hidden absolute left-0 right-0 top-full bg-primary-brown border-t border-accent-gold shadow-xl"
            id="mobile-menu"
            role="menu"
          >
            <nav className="px-4 py-6 space-y-4" role="navigation" aria-label="Mobile navigation">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block text-base font-medium hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:text-accent-gold focus:underline py-2"
                  onClick={() => {
                    handleNavigationClick(item.label.toLowerCase().replace(' ', '_'), 'mobile_header');
                    closeMenu();
                  }}
                  role="menuitem"
                >
                  {item.label}
                </Link>
              ))}
              
              {/* Mobile Contact & CTA */}
              <div className="pt-4 border-t border-accent-gold/20 space-y-3">
                <a
                  href={`tel:${businessInfo.contact.phone}`}
                  className="block text-base font-medium hover:text-accent-gold transition-colors duration-200 focus:outline-none focus:text-accent-gold focus:underline py-2"
                  aria-label={`Call us at ${businessInfo.contact.displayPhone}`}
                  onClick={() => {
                    handlePhoneClick('mobile_header');
                    closeMenu();
                  }}
                  role="menuitem"
                >
                  📞 {businessInfo.contact.displayPhone}
                </a>
                
                <Link
                  href="/order"
                  className="block bg-accent-green hover:bg-green-700 text-white px-4 py-3 rounded-md text-base font-semibold text-center transition-all duration-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-accent-gold"
                  onClick={() => {
                    handleNavigationClick('order_ahead', 'mobile_header_cta');
                    closeMenu();
                  }}
                  role="menuitem"
                >
                  Order Now
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}