'use client';

import Link from 'next/link';
import Image from 'next/image';

const AboutPreview = () => {
  return (
    <section className="py-16 bg-secondary-cream">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Content Side */}
          <div>
            <h2 className="heading-lg text-primary-brown mb-6">
              The Heart of Ethiopian Coffee Culture
            </h2>
            
            <div className="space-y-6 text-text-light">
              <p className="text-lg leading-relaxed">
                In the highlands of Ethiopia, where coffee was first discovered, the ritual of coffee ceremony 
                has been a sacred tradition for over a thousand years. At Melala Coffee Wesen, we honor this 
                ancient heritage by bringing authentic Ethiopian coffee culture to the heart of our community.
              </p>
              
              <p className="leading-relaxed">
                Our name <b>Melala</b> means <b>to fill</b> in Amharic, representing our mission to fill your cup with 
                the finest Ethiopian coffee and your heart with the warmth of our hospitality. Every cup we serve 
                connects you to the birthplace of coffee, where each bean carries stories of generations.
              </p>
              
              <p className="leading-relaxed">
                From the traditional Jebena ceremony to our modern specialty drinks, we bridge ancient wisdom 
                with contemporary tastes, creating a space where tradition and innovation meet over the perfect cup.
              </p>
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-2 gap-4 my-8">
              <div className="text-center p-4 bg-white/50 rounded-lg">
                <div className="text-2xl font-bold text-accent-green">1000+</div>
                <div className="text-sm text-text-light">Years of Tradition</div>
              </div>
              <div className="text-center p-4 bg-white/50 rounded-lg">
                <div className="text-2xl font-bold text-accent-green">100%</div>
                <div className="text-sm text-text-light">Ethiopian Origins</div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/about" 
                className="btn-primary px-6 py-3 text-center"
                aria-label="Read our complete story"
              >
                Read Our Story
              </Link>
              <Link 
                href="/location" 
                className="btn-secondary px-6 py-3 text-center"
                aria-label="Visit our café"
              >
                Visit Our Café
              </Link>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            {/* Decorative Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-brown to-amber-800 rounded-xl transform rotate-3"></div>
            
            {/* Main Image Container */}
            <div className="relative bg-gradient-to-br from-primary-brown via-amber-800 to-amber-900 rounded-xl overflow-hidden min-h-96">
              {/* Optimized background image when available */}
              <Image
                src="/hero-coffee-ceremony.jpg"
                alt="Traditional Ethiopian coffee ceremony with Jebena pots and incense"
                fill
                className="object-cover opacity-70"
                sizes="(max-width: 1024px) 100vw, 50vw"
                loading="lazy"
                quality={75}
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              />
              
              {/* Content overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8 bg-black/20">
                <div className="text-center">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6 mx-auto backdrop-blur-sm">
                    <span className="text-4xl">☕</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Traditional Coffee Ceremony</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Experience the ancient art of Ethiopian coffee preparation, where every cup is crafted 
                    with care, patience, and reverence for tradition.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Quote Box */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-lg shadow-xl max-w-xs">
              <blockquote className="text-primary-brown italic text-sm">
                Coffee is our bread, our culture, our identity. Each cup tells the story of Ethiopia.
              </blockquote>
              <cite className="block text-xs text-text-light mt-2 not-italic">
                — Ethiopian Coffee Proverb
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;