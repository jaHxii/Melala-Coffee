'use client';

import Link from 'next/link';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section 
      className="relative h-screen flex items-center justify-center overflow-hidden"
      role="banner"
      aria-labelledby="hero-heading"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        {/* Optimized Ethiopian coffee ceremony background image */}
        <Image
          src="/hero-coffee-ceremony.jpg"
          alt="Ethiopian Coffee Ceremony - Traditional Jebena coffee pot being used to prepare authentic Ethiopian coffee with aromatic spices and traditional ceremony setup"
          fill
          className="object-cover"
          priority
          quality={85}
          sizes="100vw"
          placeholder="blur"
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      </div>

      {/* Hero Content */}
      <header className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Business Name */}
        <h1 
          id="hero-heading" 
          className="heading-xl text-white mb-2"
          role="heading"
          aria-level={1}
        >
          Melala Coffee Wesen
        </h1>
        
        {/* Amharic Name */}
        <p className="ethiopic-text text-2xl md:text-3xl text-secondary-cream mb-6" lang="am" role="text">
          ሜላላ ቡና ወሰን
        </p>
        
        {/* Tagline */}
        <p className="text-lg md:text-xl text-secondary-cream mb-8 max-w-2xl mx-auto">
          Authentic Ethiopian Coffee in the Heart of Wesen
        </p>
        
        {/* CTA Buttons */}
        <nav role="navigation" aria-label="Main call to action buttons">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/menu" 
              className="btn-primary text-lg px-8 py-4 bg-accent-green hover:bg-green-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:ring-offset-2 focus:ring-offset-black"
              aria-describedby="menu-cta-description"
            >
              View Our Menu
            </Link>
            <span id="menu-cta-description" className="sr-only">Browse our selection of authentic Ethiopian coffee and traditional snacks</span>
            
            <Link 
              href="/location" 
              className="btn-secondary text-lg px-8 py-4 border-secondary-cream text-secondary-cream hover:bg-secondary-cream hover:text-primary-brown transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-gold focus:ring-offset-2 focus:ring-offset-black"
              aria-describedby="location-cta-description"
            >
              Find Us
            </Link>
            <span id="location-cta-description" className="sr-only">Get directions to our coffee shop in Wesen, Addis Ababa</span>
          </div>
        </nav>
      </header>

      {/* Scroll Indicator */}
      <div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-secondary-cream animate-bounce"
        role="presentation"
        aria-label="Scroll down to see more content"
      >
        <svg 
          className="w-6 h-6" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 14l-7 7m0 0l-7-7m7 7V3" 
          />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;